import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// Função para gerar senha aleatória
function generatePassword(length: number = 12): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%'
  let password = ''
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return password
}

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json({ error: 'Email é obrigatório' }, { status: 400 })
    }

    // Gerar senha aleatória
    const password = generatePassword()

    // Token do PagBank
    const pagbankToken = process.env.PAGBANK_TOKEN || '8d1c4e8f-0306-42f1-9a98-16b84424ff1de3f3252e402095287101e72faf381497b3be-6c79-476e-9aa8-f49fe71f819a'

    if (!pagbankToken) {
      return NextResponse.json({ error: 'Configuração do PagBank incompleta' }, { status: 500 })
    }

    // Obter URL base da aplicação dinamicamente
    const protocol = request.headers.get('x-forwarded-proto') || 'https'
    const host = request.headers.get('host') || 'localhost:3000'
    const baseUrl = `${protocol}://${host}`

    // Criar pedido no PagBank (API v4)
    const orderData = {
      reference_id: `ebook_${Date.now()}`,
      customer: {
        email: email,
        name: email.split('@')[0]
      },
      items: [
        {
          reference_id: 'ebook_001',
          name: 'Guia Prático do Cultivo de Cannabis - eBook',
          quantity: 1,
          unit_amount: 14990 // R$ 149,90 em centavos
        }
      ],
      qr_codes: [
        {
          amount: {
            value: 14990
          }
        }
      ],
      notification_urls: [
        `${baseUrl}/api/payment-notification`
      ]
    }

    // Fazer requisição para PagBank API v4
    const pagbankResponse = await fetch('https://sandbox.api.pagseguro.com/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${pagbankToken}`
      },
      body: JSON.stringify(orderData)
    })

    const responseData = await pagbankResponse.json()

    if (!pagbankResponse.ok) {
      console.error('Erro ao criar pedido PagBank:', responseData)
      return NextResponse.json({ error: 'Erro ao criar pagamento' }, { status: 500 })
    }

    const orderId = responseData.id
    const qrCodeText = responseData.qr_codes?.[0]?.text
    const qrCodeLink = responseData.qr_codes?.[0]?.links?.[0]?.href

    // Salvar no banco de dados
    const { data, error } = await supabase
      .from('purchases')
      .insert({
        email,
        password,
        payment_id: orderId,
        payment_status: 'pending'
      })
      .select()
      .single()

    if (error) {
      console.error('Erro ao salvar no banco:', error)
      return NextResponse.json({ error: 'Erro ao processar compra' }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      orderId,
      qrCode: qrCodeText,
      qrCodeImage: qrCodeLink,
      purchaseId: data.id
    })

  } catch (error) {
    console.error('Erro ao criar pagamento:', error)
    return NextResponse.json({ error: 'Erro interno do servidor' }, { status: 500 })
  }
}
