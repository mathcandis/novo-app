"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Download, Menu, X, Leaf, Sprout, Sun, Droplets, Bug, Scissors, BookOpen, LogOut } from "lucide-react"

export default function EbookPage() {
  const router = useRouter()
  const [activeChapter, setActiveChapter] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [userEmail, setUserEmail] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Verificar autenticação
    const token = localStorage.getItem("authToken")
    const email = localStorage.getItem("userEmail")

    if (!token || !email) {
      router.push("/login")
      return
    }

    setUserEmail(email)
    setLoading(false)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("authToken")
    localStorage.removeItem("userEmail")
    router.push("/")
  }

  const chapters = [
    { id: 0, title: "Capa", icon: BookOpen },
    { id: 1, title: "Apresentação", icon: Leaf },
    { id: 2, title: "1. Seleção de Sementes", icon: Sprout },
    { id: 3, title: "2. Preparo do Solo", icon: Droplets },
    { id: 4, title: "3. Clonagem", icon: Sprout },
    { id: 5, title: "4. Iluminação e Ventilação", icon: Sun },
    { id: 6, title: "5. Nutrição", icon: Droplets },
    { id: 7, title: "6. Controle de Pragas", icon: Bug },
    { id: 8, title: "7. Colheita e Secagem", icon: Scissors },
    { id: 9, title: "Agradecimentos", icon: Leaf },
  ]

  const handleDownloadPDF = () => {
    window.print()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <Leaf className="w-16 h-16 text-emerald-600 animate-pulse mx-auto mb-4" />
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-emerald-100 print:hidden">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-emerald-600" />
            <span className="font-bold text-lg text-emerald-900">Fazenda Zerone × FreshMass710</span>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            <span className="text-sm text-gray-600">{userEmail}</span>
            <Button onClick={handleDownloadPDF} className="bg-emerald-600 hover:bg-emerald-700">
              <Download className="w-4 h-4 mr-2" />
              Baixar PDF
            </Button>
            <Button onClick={handleLogout} variant="outline" className="border-red-300 text-red-700 hover:bg-red-50">
              <LogOut className="w-4 h-4 mr-2" />
              Sair
            </Button>
          </div>

          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 hover:bg-emerald-50 rounded-lg transition-colors"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-emerald-100 p-4">
            <div className="mb-4 pb-4 border-b border-emerald-100">
              <p className="text-sm text-gray-600 mb-2">{userEmail}</p>
              <Button onClick={handleLogout} variant="outline" className="w-full border-red-300 text-red-700 hover:bg-red-50 mb-2">
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </div>
            <Button onClick={handleDownloadPDF} className="w-full bg-emerald-600 hover:bg-emerald-700 mb-4">
              <Download className="w-4 h-4 mr-2" />
              Baixar PDF
            </Button>
            <nav className="space-y-2">
              {chapters.map((chapter) => {
                const Icon = chapter.icon
                return (
                  <button
                    key={chapter.id}
                    onClick={() => {
                      setActiveChapter(chapter.id)
                      setMenuOpen(false)
                    }}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                      activeChapter === chapter.id
                        ? "bg-emerald-100 text-emerald-900 font-semibold"
                        : "hover:bg-emerald-50 text-gray-700"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {chapter.title}
                  </button>
                )
              })}
            </nav>
          </div>
        )}
      </header>

      <div className="container mx-auto px-4 py-8 flex gap-8">
        {/* Sidebar Navigation - Desktop */}
        <aside className="hidden md:block w-64 shrink-0 print:hidden">
          <div className="sticky top-24 bg-white rounded-2xl shadow-lg border border-emerald-100 p-6">
            <h3 className="font-bold text-lg mb-4 text-emerald-900">Índice</h3>
            <nav className="space-y-2">
              {chapters.map((chapter) => {
                const Icon = chapter.icon
                return (
                  <button
                    key={chapter.id}
                    onClick={() => setActiveChapter(chapter.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                      activeChapter === chapter.id
                        ? "bg-emerald-100 text-emerald-900 font-semibold"
                        : "hover:bg-emerald-50 text-gray-700"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{chapter.title}</span>
                  </button>
                )
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 max-w-4xl mx-auto">
          <Card className="bg-white shadow-xl border-emerald-100 overflow-hidden print:shadow-none print:border-0">
            <div className="p-8 md:p-12">
              
              {/* Capa */}
              {activeChapter === 0 && (
                <div className="min-h-[600px] flex flex-col items-center justify-center text-center space-y-8 bg-gradient-to-br from-emerald-600 to-teal-700 -m-8 md:-m-12 p-8 md:p-12 text-white">
                  <Leaf className="w-24 h-24 animate-pulse" />
                  <div className="space-y-4">
                    <h1 className="text-5xl md:text-6xl font-bold">Guia Prático do Cultivo de Cannabis</h1>
                    <p className="text-2xl md:text-3xl font-light">Da Semente à Colheita</p>
                  </div>
                  <Separator className="w-32 bg-white/30" />
                  <p className="text-xl font-semibold">Fazenda Zerone × FreshMass710</p>
                  <p className="text-sm opacity-80 max-w-md">
                    Uma parceria entre produtor e patrocinador canábico — inspirada pela natureza, movida pela paixão e guiada pela ciência do solo vivo.
                  </p>
                </div>
              )}

              {/* Apresentação */}
              {activeChapter === 1 && (
                <div className="space-y-6">
                  <h2 className="text-4xl font-bold text-emerald-900 mb-6">Apresentação da Colaboração</h2>
                  <div className="prose prose-lg max-w-none">
                    <p className="text-gray-700 leading-relaxed">
                      Este eBook é fruto da união entre duas forças que compartilham o mesmo propósito:
                      <strong className="text-emerald-700"> a Fazenda Zerone</strong>, produtora artesanal dedicada à excelência do cultivo orgânico,
                      e <strong className="text-teal-700">a FreshMass710</strong>, patrocinadora canábica comprometida em apoiar projetos sustentáveis e educativos.
                    </p>
                    <p className="text-gray-700 leading-relaxed mt-4">
                      Juntas, elas desenvolvem este guia com o objetivo de <strong>compartilhar conhecimento, valorizar o cultivo consciente</strong> e fortalecer a cultura canábica de forma ética, responsável e acessível.
                    </p>
                    <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 mt-6 rounded-r-lg">
                      <p className="text-emerald-900 font-semibold flex items-center gap-2">
                        <Leaf className="w-5 h-5" />
                        Uma parceria entre um produtor e um patrocinador canábico — inspirada pela natureza, movida pela paixão e guiada pela ciência do solo vivo.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Capítulo 1 - Seleção de Sementes */}
              {activeChapter === 2 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Sprout className="w-10 h-10 text-emerald-600" />
                    <h2 className="text-4xl font-bold text-emerald-900">1. Seleção de Sementes e Plantas-Matriz</h2>
                  </div>
                  
                  <div className="space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                      Escolher sementes de qualidade é fundamental para o sucesso do cultivo. As plantas-matriz devem ser selecionadas com cuidado.
                    </p>

                    <div className="bg-white border border-emerald-200 rounded-xl p-6 mt-6">
                      <h3 className="text-2xl font-bold text-emerald-800 mb-4">Processo de Germinação</h3>
                      <ol className="space-y-3 text-gray-700">
                        <li className="flex gap-3">
                          <span className="font-bold text-emerald-600 shrink-0">1.</span>
                          <span>Pote escuro com tampa.</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="font-bold text-emerald-600 shrink-0">2.</span>
                          <span>Folha de papel toalha no fundo, borrifar água.</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="font-bold text-emerald-600 shrink-0">3.</span>
                          <span>Colocar sementes.</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="font-bold text-emerald-600 shrink-0">4.</span>
                          <span>Cobrir com mais uma folha de papel toalha e borrifar água.</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="font-bold text-emerald-600 shrink-0">5.</span>
                          <span>Acomodar suavemente com a mão e fechar o pote.</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="font-bold text-emerald-600 shrink-0">6.</span>
                          <span>Deixar no escuro por 36 horas.</span>
                        </li>
                        <li className="flex gap-3">
                          <span className="font-bold text-emerald-600 shrink-0">7.</span>
                          <span>Se não brotar, aguardar mais 12 horas no escuro.</span>
                        </li>
                      </ol>
                    </div>
                  </div>
                </div>
              )}

              {/* Capítulo 2 - Preparo do Solo */}
              {activeChapter === 3 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Droplets className="w-10 h-10 text-teal-600" />
                    <h2 className="text-4xl font-bold text-teal-900">2. Preparo do Solo de Cultivo</h2>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-teal-800">Base do Solo</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse bg-white rounded-lg overflow-hidden shadow-md">
                        <thead className="bg-teal-600 text-white">
                          <tr>
                            <th className="p-4 text-left">Componente</th>
                            <th className="p-4 text-left">Percentual</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-teal-100">
                          <tr className="hover:bg-teal-50">
                            <td className="p-4">Substrato Sphagnotec (50% turfa + 50% perlita)</td>
                            <td className="p-4 font-semibold text-teal-700">70%</td>
                          </tr>
                          <tr className="hover:bg-teal-50">
                            <td className="p-4">Terra preta</td>
                            <td className="p-4 font-semibold text-teal-700">10%</td>
                          </tr>
                          <tr className="hover:bg-teal-50">
                            <td className="p-4">Húmus de minhoca</td>
                            <td className="p-4 font-semibold text-teal-700">10%</td>
                          </tr>
                          <tr className="hover:bg-teal-50">
                            <td className="p-4">Guano de morcego</td>
                            <td className="p-4 font-semibold text-teal-700">10%</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <h3 className="text-2xl font-bold text-teal-800 mt-8">Nutrientes Adicionados</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse bg-white rounded-lg overflow-hidden shadow-md">
                        <thead className="bg-teal-600 text-white">
                          <tr>
                            <th className="p-4 text-left">Nutriente</th>
                            <th className="p-4 text-left">Quantidade por litro de solo</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-teal-100">
                          <tr className="hover:bg-teal-50">
                            <td className="p-4">Gesso agrícola</td>
                            <td className="p-4 font-semibold text-teal-700">2%</td>
                          </tr>
                          <tr className="hover:bg-teal-50">
                            <td className="p-4">Sulfato de potássio</td>
                            <td className="p-4 font-semibold text-teal-700">1,2 ml</td>
                          </tr>
                          <tr className="hover:bg-teal-50">
                            <td className="p-4">Rocha fosfórica</td>
                            <td className="p-4 font-semibold text-teal-700">2,5 ml</td>
                          </tr>
                          <tr className="hover:bg-teal-50">
                            <td className="p-4">Nitrogênio (soja ou farinha de sangue)</td>
                            <td className="p-4 font-semibold text-teal-700">3 ml</td>
                          </tr>
                          <tr className="hover:bg-teal-50">
                            <td className="p-4">Casca de arroz carbonizada</td>
                            <td className="p-4 font-semibold text-teal-700">1%</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* Capítulo 3 - Clonagem */}
              {activeChapter === 4 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Sprout className="w-10 h-10 text-emerald-600" />
                    <h2 className="text-4xl font-bold text-emerald-900">3. Clonagem de Plantas</h2>
                  </div>

                  <div className="bg-white border border-emerald-200 rounded-xl p-6">
                    <ol className="space-y-4 text-gray-700">
                      <li className="flex gap-3">
                        <span className="font-bold text-emerald-600 shrink-0">1.</span>
                        <span>Hidratar células de germinação.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="font-bold text-emerald-600 shrink-0">2.</span>
                        <span>Cortar as melhores mudas com ~2 nós de comprimento.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="font-bold text-emerald-600 shrink-0">3.</span>
                        <span>Deixar os clones descansar 5 minutos em copo com água.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="font-bold text-emerald-600 shrink-0">4.</span>
                        <span>Colocar cada clone em pedaço de folha de babosa (aloe vera) e descansar 5 minutos.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="font-bold text-emerald-600 shrink-0">5.</span>
                        <span>Transferir para célula de germinação dentro de caixa organizadora transparente por 7 dias (borrifar bastante água na tampa para manter 95% de umidade).</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="font-bold text-emerald-600 shrink-0">6.</span>
                        <span>Após enraizarem, transferir para vasos provisórios de 7L por 23 dias de fase vegetativa.</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="font-bold text-emerald-600 shrink-0">7.</span>
                        <span>Depois, transferir para vasos definitivos até a colheita.</span>
                      </li>
                    </ol>
                  </div>
                </div>
              )}

              {/* Capítulo 4 - Iluminação e Ventilação */}
              {activeChapter === 5 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Sun className="w-10 h-10 text-amber-600" />
                    <h2 className="text-4xl font-bold text-amber-900">4. Iluminação, Ventilação e Dimmer</h2>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-r-lg">
                      <h3 className="text-xl font-bold text-amber-900 mb-3">Exaustores</h3>
                      <ul className="space-y-2 text-gray-700">
                        <li>• 1 entrada de ar</li>
                        <li>• 1 saída de ar</li>
                      </ul>
                    </div>

                    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-r-lg">
                      <h3 className="text-xl font-bold text-amber-900 mb-3">Ventilação das Raízes</h3>
                      <p className="text-gray-700">Vasos de feltro suspensos do chão.</p>
                    </div>

                    <h3 className="text-2xl font-bold text-amber-800 mt-8">Dimmer e Intensidade da Luz</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse bg-white rounded-lg overflow-hidden shadow-md">
                        <thead className="bg-amber-600 text-white">
                          <tr>
                            <th className="p-4 text-left">Fase</th>
                            <th className="p-4 text-left">Intensidade</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-amber-100">
                          <tr className="hover:bg-amber-50">
                            <td className="p-4">Clones (7 dias)</td>
                            <td className="p-4 font-semibold text-amber-700">15%</td>
                          </tr>
                          <tr className="hover:bg-amber-50">
                            <td className="p-4">Vegetativa (23 dias)</td>
                            <td className="p-4 font-semibold text-amber-700">40%</td>
                          </tr>
                          <tr className="hover:bg-amber-50">
                            <td className="p-4">Floração</td>
                            <td className="p-4 font-semibold text-amber-700">Aumentar gradualmente até 100% na 6ª semana</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <h3 className="text-2xl font-bold text-amber-800 mt-8">Tempo de Luz</h3>
                    <div className="space-y-3">
                      <div className="bg-white border border-amber-200 rounded-lg p-4">
                        <p className="font-semibold text-amber-900">Clones:</p>
                        <p className="text-gray-700">24h ligada</p>
                      </div>
                      <div className="bg-white border border-amber-200 rounded-lg p-4">
                        <p className="font-semibold text-amber-900">Vegetativa:</p>
                        <p className="text-gray-700">18h ligada / 6h desligada</p>
                      </div>
                      <div className="bg-white border border-amber-200 rounded-lg p-4">
                        <p className="font-semibold text-amber-900">Floração:</p>
                        <p className="text-gray-700">12h ligada / 12h desligada</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Capítulo 5 - Nutrição */}
              {activeChapter === 6 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Droplets className="w-10 h-10 text-blue-600" />
                    <h2 className="text-4xl font-bold text-blue-900">5. Nutrição e Fertilização</h2>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
                      <p className="text-blue-900 font-semibold mb-2">Sistema No-till Living Soil</p>
                      <p className="text-gray-700">Totalmente orgânico e sustentável.</p>
                    </div>

                    <div className="bg-white border border-blue-200 rounded-xl p-6">
                      <h3 className="text-xl font-bold text-blue-800 mb-3">Aplicação</h3>
                      <ul className="space-y-2 text-gray-700">
                        <li>• Aplicar <strong>Top 10</strong> (mesmos nutrientes do solo) após transferência para vasos definitivos.</li>
                        <li>• Uso do <strong>Gorilla Microbes</strong> conforme instrução do rótulo.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Capítulo 6 - Controle de Pragas */}
              {activeChapter === 7 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Bug className="w-10 h-10 text-red-600" />
                    <h2 className="text-4xl font-bold text-red-900">6. Controle de Pragas e Prevenção</h2>
                  </div>

                  <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg">
                    <h3 className="text-xl font-bold text-red-900 mb-3">Ácaro Predador</h3>
                    <p className="text-gray-700 mb-2">Controla pragas de forma natural sem químicos.</p>
                    <p className="text-gray-700">Inserir no início da fase vegetativa e monitorar regularmente.</p>
                  </div>
                </div>
              )}

              {/* Capítulo 7 - Colheita e Secagem */}
              {activeChapter === 8 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Scissors className="w-10 h-10 text-purple-600" />
                    <h2 className="text-4xl font-bold text-purple-900">7. Colheita e Secagem</h2>
                  </div>

                  <div className="space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                      Colher quando os pistilos estiverem âmbar.
                    </p>

                    <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-r-lg">
                      <h3 className="text-xl font-bold text-purple-900 mb-3">Processo de Secagem (7 dias)</h3>
                      <ul className="space-y-2 text-gray-700">
                        <li>• Ambiente a <strong>18°C</strong></li>
                        <li>• Umidade <strong>24%</strong></li>
                        <li>• <strong>Escuro</strong>, sem ventilador para preservar terpenos</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Agradecimentos */}
              {activeChapter === 9 && (
                <div className="space-y-6 text-center">
                  <Leaf className="w-16 h-16 text-emerald-600 mx-auto" />
                  <h2 className="text-4xl font-bold text-emerald-900">Agradecimento Especial</h2>
                  
                  <div className="prose prose-lg max-w-none">
                    <p className="text-gray-700 leading-relaxed">
                      A Fazenda Zerone e a FreshMass710 agradecem por fazer parte deste movimento de cultivo consciente e sustentável.
                    </p>
                    <p className="text-gray-700 leading-relaxed mt-4">
                      Que este guia te inspire a plantar com propósito, respeitando o tempo da natureza e o poder do solo vivo. 🌱
                    </p>
                  </div>

                  <Separator className="w-32 mx-auto" />

                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 mt-8">
                    <h3 className="text-2xl font-bold text-emerald-900 mb-4">Siga e acompanhe nossos projetos:</h3>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                      <a 
                        href="https://instagram.com/fazendazerone" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                      >
                        📸 @fazendazerone
                      </a>
                      <a 
                        href="https://instagram.com/freshmass710_" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                      >
                        📸 @freshmass710_
                      </a>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Footer - Page Number */}
            <div className="px-8 md:px-12 pb-6 flex justify-between items-center text-sm text-gray-500 print:block">
              <span className="hidden print:inline">Fazenda Zerone × FreshMass710</span>
              <span>Página {activeChapter + 1} de {chapters.length}</span>
            </div>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 print:hidden">
            <Button
              onClick={() => setActiveChapter(Math.max(0, activeChapter - 1))}
              disabled={activeChapter === 0}
              variant="outline"
              className="border-emerald-300 hover:bg-emerald-50"
            >
              ← Anterior
            </Button>
            <Button
              onClick={() => setActiveChapter(Math.min(chapters.length - 1, activeChapter + 1))}
              disabled={activeChapter === chapters.length - 1}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              Próximo →
            </Button>
          </div>
        </main>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          @page {
            margin: 2cm;
          }
        }
      `}</style>
    </div>
  )
}
