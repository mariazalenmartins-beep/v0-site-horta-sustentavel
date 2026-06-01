"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const quadrinhos = [
  {
    titulo: "A Jornada da Semente",
    paineis: [
      {
        texto: "Era uma vez uma pequena semente de tomate, dormindo na terra escura e quentinha...",
        emoji: "🌱",
        fundo: "from-chart-3/30 to-chart-3/10"
      },
      {
        texto: "Um dia, a chuva chegou! Ping, ping, ping! A semente acordou feliz!",
        emoji: "🌧️",
        fundo: "from-chart-2/30 to-chart-2/10"
      },
      {
        texto: "Com água e sol, ela começou a crescer. Primeiro, uma raizinha pequenininha...",
        emoji: "🌿",
        fundo: "from-chart-1/30 to-chart-1/10"
      },
      {
        texto: "Depois, uma folhinha verde apareceu! 'Olá, mundo!', disse a plantinha.",
        emoji: "☀️",
        fundo: "from-secondary/30 to-secondary/10"
      },
      {
        texto: "A plantinha cresceu e cresceu... Flores amarelas apareceram!",
        emoji: "🌼",
        fundo: "from-chart-5/30 to-chart-5/10"
      },
      {
        texto: "E então, tomates vermelhos e redondos nasceram! A jornada da semente estava completa!",
        emoji: "🍅",
        fundo: "from-destructive/30 to-destructive/10"
      }
    ]
  },
  {
    titulo: "As Abelhas Amigas",
    paineis: [
      {
        texto: "Na horta do Colégio Godomá, as flores estavam tristes. 'Precisamos de ajuda!', diziam.",
        emoji: "🌸",
        fundo: "from-chart-4/30 to-chart-4/10"
      },
      {
        texto: "De repente, Zum-Zum, a abelha trabalhadora, apareceu! 'Estou aqui para ajudar!'",
        emoji: "🐝",
        fundo: "from-secondary/30 to-secondary/10"
      },
      {
        texto: "Zum-Zum visitou cada flor, levando o pólen de uma para outra. Que trabalho importante!",
        emoji: "💛",
        fundo: "from-chart-5/30 to-chart-5/10"
      },
      {
        texto: "Graças à polinização, as flores se transformaram em frutas e legumes deliciosos!",
        emoji: "🍎",
        fundo: "from-destructive/30 to-destructive/10"
      },
      {
        texto: "'Obrigado, Zum-Zum!', gritaram as plantas. 'Você é a melhor amiga da horta!'",
        emoji: "🌻",
        fundo: "from-chart-1/30 to-chart-1/10"
      },
      {
        texto: "E assim, abelhas e plantas viveram felizes, ajudando umas às outras todos os dias!",
        emoji: "💚",
        fundo: "from-primary/30 to-primary/10"
      }
    ]
  }
]

export function HQSection() {
  const [historiaAtual, setHistoriaAtual] = useState(0)
  const [painelAtual, setPainelAtual] = useState(0)

  const historia = quadrinhos[historiaAtual]
  const painel = historia.paineis[painelAtual]

  const proximoPainel = () => {
    if (painelAtual < historia.paineis.length - 1) {
      setPainelAtual(painelAtual + 1)
    }
  }

  const painelAnterior = () => {
    if (painelAtual > 0) {
      setPainelAtual(painelAtual - 1)
    }
  }

  const trocarHistoria = (index: number) => {
    setHistoriaAtual(index)
    setPainelAtual(0)
  }

  return (
    <section id="hq" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            📚 História em Quadrinhos
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Aventuras na Horta
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Acompanhe histórias divertidas e educativas sobre o mundo das plantas!
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Seletor de histórias */}
          <div className="flex justify-center gap-4 mb-8">
            {quadrinhos.map((hq, index) => (
              <Button
                key={hq.titulo}
                variant={historiaAtual === index ? "default" : "outline"}
                onClick={() => trocarHistoria(index)}
                className={historiaAtual === index ? "bg-primary text-primary-foreground" : ""}
              >
                {hq.titulo}
              </Button>
            ))}
          </div>

          {/* Painel do quadrinho */}
          <Card className="overflow-hidden">
            <div className={`min-h-[400px] bg-gradient-to-br ${painel.fundo} flex flex-col items-center justify-center p-8 transition-all duration-500`}>
              <span className="text-9xl mb-6 animate-bounce">{painel.emoji}</span>
              <p className="text-xl md:text-2xl text-center text-foreground font-medium max-w-lg leading-relaxed">
                {painel.texto}
              </p>
            </div>
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <Button
                  variant="outline"
                  onClick={painelAnterior}
                  disabled={painelAtual === 0}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Anterior
                </Button>
                
                <div className="flex gap-2">
                  {historia.paineis.map((_, index) => (
                    <button
                      key={index}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        painelAtual === index ? "bg-primary" : "bg-muted"
                      }`}
                      onClick={() => setPainelAtual(index)}
                      aria-label={`Ir para painel ${index + 1}`}
                    />
                  ))}
                </div>

                <Button
                  variant="outline"
                  onClick={proximoPainel}
                  disabled={painelAtual === historia.paineis.length - 1}
                >
                  Próximo
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
