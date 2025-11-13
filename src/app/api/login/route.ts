import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    // MODO TESTE: Aceita qualquer e-mail com senha "teste123"
    // Isso permite testar o fluxo completo sem precisar de compra real
    if (password === "teste123") {
      return NextResponse.json({
        success: true,
        token: `fake-token-${Date.now()}`,
        email: email,
        message: "Login de teste bem-sucedido!"
      })
    }

    // Validação básica
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email e senha são obrigatórios" },
        { status: 400 }
      )
    }

    // TODO: Aqui você integraria com o Supabase para verificar credenciais reais
    // Por enquanto, retorna erro para senhas diferentes de "teste123"
    return NextResponse.json(
      { error: "Email ou senha incorretos. Use senha 'teste123' para testar." },
      { status: 401 }
    )

  } catch (error) {
    console.error("Erro no login:", error)
    return NextResponse.json(
      { error: "Erro ao processar login" },
      { status: 500 }
    )
  }
}
