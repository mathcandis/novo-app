import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const notificationCode = formData.get('notificationCode') as string
    const notificationType = formData.get('notificationType') as string

    if (notificationType !== 'transaction') {
      return NextResponse.json({ received: true })
    }

    // Consultar detalhes da transação no PagSeguro
    const pagseguroToken = process.env.PAGSEGURO_TOKEN
    const pagseguroEmail = process.env.PAGSEGURO_EMAIL

    const transactionUrl = `https://ws.pagseguro.uol.com.br/v3/transactions/notifications/${notificationCode}?email=${pagseguroEmail}&token=${pagseguroToken}`

    const response = await fetch(transactionUrl)
    const xmlText = await response.text()

    // Parse XML (simplificado)
    const statusMatch = xmlText.match(/<status>(.*?)<\/status>/)
    const codeMatch = xmlText.match(/<code>(.*?)<\/code>/)
    const emailMatch = xmlText.match(/<email>(.*?)<\/email>/)

    const status = statusMatch ? statusMatch[1] : null
    const transactionCode = codeMatch ? codeMatch[1] : null
    const buyerEmail = emailMatch ? emailMatch[1] : null

    // Status 3 = Pago, 4 = Disponível
    if (status === '3' || status === '4') {
      // Atualizar status no banco
      const { data: purchase } = await supabase
        .from('purchases')
        .select('*')
        .eq('payment_id', transactionCode)
        .single()

      if (purchase) {
        await supabase
          .from('purchases')
          .update({ payment_status: 'approved' })
          .eq('id', purchase.id)

        // Enviar email com credenciais
        await sendCredentialsEmail(purchase.email, purchase.password)
      }
    }

    return NextResponse.json({ received: true })

  } catch (error) {
    console.error('Erro ao processar notificação:', error)
    return NextResponse.json({ error: 'Erro ao processar notificação' }, { status: 500 })
  }
}

async function sendCredentialsEmail(email: string, password: string) {
  // Aqui você pode integrar com serviços como SendGrid, Resend, etc.
  // Por enquanto, apenas log
  console.log(`
    ===== CREDENCIAIS DE ACESSO =====
    Email: ${email}
    Senha: ${password}
    Link: ${process.env.NEXT_PUBLIC_APP_URL}/login
    =================================
  `)

  // Exemplo com Resend (você precisaria instalar: npm install resend)
  /*
  const resend = new Resend(process.env.RESEND_API_KEY)
  
  await resend.emails.send({
    from: 'noreply@seudominio.com',
    to: email,
    subject: 'Suas credenciais de acesso ao eBook',
    html: `
      <h1>Bem-vindo!</h1>
      <p>Obrigado pela sua compra. Aqui estão suas credenciais de acesso:</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Senha:</strong> ${password}</p>
      <p><a href="${process.env.NEXT_PUBLIC_APP_URL}/login">Clique aqui para acessar</a></p>
    `
  })
  */
}
