"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Leaf, Check, Mail, CreditCard, Lock, BookOpen, Sprout, Sun, Shield } from "lucide-react"

export default function HomePage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handlePurchase = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/create-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || "Erro ao processar pagamento")
        setLoading(false)
        return
      }

      // Redirecionar para página de pagamento do PagSeguro
      window.location.href = data.paymentUrl

    } catch (err) {
      setError("Erro ao conectar com o servidor")
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="bg-emerald-100 p-6 rounded-full">
                <Leaf className="w-16 h-16 text-emerald-600" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-emerald-900 mb-4">
              Guia Prático do Cultivo de Cannabis
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-2">Da Semente à Colheita</p>
            <p className="text-lg text-emerald-700 font-semibold">Fazenda Zerone × FreshMass710</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Imagem/Preview do eBook */}
            <div className="relative">
              <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl shadow-2xl p-8 text-white">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-8 h-8" />
                    <h3 className="text-2xl font-bold">Conteúdo Completo</h3>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2">
                      <Check className="w-5 h-5 shrink-0" />
                      <span>Seleção de Sementes e Plantas-Matriz</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-5 h-5 shrink-0" />
                      <span>Preparo do Solo de Cultivo</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-5 h-5 shrink-0" />
                      <span>Técnicas de Clonagem</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-5 h-5 shrink-0" />
                      <span>Iluminação e Ventilação</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-5 h-5 shrink-0" />
                      <span>Nutrição e Fertilização Orgânica</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-5 h-5 shrink-0" />
                      <span>Controle de Pragas Natural</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-5 h-5 shrink-0" />
                      <span>Colheita e Secagem Profissional</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Formulário de Compra */}
            <div>
              <Card className="p-8 shadow-2xl border-emerald-100">
                <div className="text-center mb-6">
                  <div className="inline-block bg-emerald-100 px-6 py-2 rounded-full mb-4">
                    <p className="text-sm text-emerald-800 font-semibold">Oferta Especial</p>
                  </div>
                  <div className="mb-4">
                    <span className="text-5xl font-bold text-emerald-900">R$ 149,90</span>
                  </div>
                  <p className="text-gray-600">Acesso vitalício ao eBook completo</p>
                </div>

                <form onSubmit={handlePurchase} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-700">Seu melhor email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="seu@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10 border-emerald-200 focus:border-emerald-500"
                        required
                      />
                    </div>
                    <p className="text-xs text-gray-500">
                      Suas credenciais de acesso serão enviadas para este email
                    </p>
                  </div>

                  {error && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                      {error}
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-6 text-lg font-semibold"
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    {loading ? "Processando..." : "Comprar Agora"}
                  </Button>

                  <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                    <Shield className="w-4 h-4 text-emerald-600" />
                    <span>Pagamento 100% seguro via PagSeguro</span>
                  </div>
                </form>

                <div className="mt-6 pt-6 border-t border-emerald-100">
                  <p className="text-center text-sm text-gray-600 mb-4">Já comprou?</p>
                  <Button
                    onClick={() => router.push("/login")}
                    variant="outline"
                    className="w-full border-emerald-300 text-emerald-700 hover:bg-emerald-50"
                  >
                    <Lock className="w-4 h-4 mr-2" />
                    Fazer Login
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-emerald-900 mb-12">
              Por que escolher este guia?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sprout className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-emerald-900">100% Orgânico</h3>
                <p className="text-gray-600">
                  Sistema No-Till Living Soil totalmente natural e sustentável
                </p>
              </div>
              <div className="text-center">
                <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sun className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-teal-900">Passo a Passo</h3>
                <p className="text-gray-600">
                  Instruções detalhadas desde a germinação até a colheita
                </p>
              </div>
              <div className="text-center">
                <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-amber-900">Acesso Vitalício</h3>
                <p className="text-gray-600">
                  Compre uma vez e tenha acesso para sempre ao conteúdo
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-4">
            <Leaf className="w-8 h-8" />
          </div>
          <p className="text-lg font-semibold mb-2">Fazenda Zerone × FreshMass710</p>
          <p className="text-emerald-200 text-sm mb-6">
            Uma parceria entre produtor e patrocinador canábico
          </p>
          <div className="flex justify-center gap-6 text-sm">
            <a 
              href="https://instagram.com/fazendazerone" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-emerald-300 transition-colors"
            >
              @fazendazerone
            </a>
            <a 
              href="https://instagram.com/freshmass710_" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-emerald-300 transition-colors"
            >
              @freshmass710_
            </a>
          </div>
          <p className="text-emerald-400 text-xs mt-8">
            © 2024 - Todos os direitos reservados
          </p>
        </div>
      </footer>
    </div>
  )
}
