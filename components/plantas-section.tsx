"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Droplets, Sun, Thermometer, Clock } from "lucide-react"

const plantas = [
  {
    nome: "Alface",
    descricao: "Folhas verdes crocantes, ricas em vitaminas A e K. Perfeita para saladas frescas!",
    cuidados: "Regar diariamente",
    sol: "Meia-sombra",
    tempo: "30-45 dias",
    cor: "bg-chart-1",
    emoji: "🥬"
  },
  {
    nome: "Tomate",
    descricao: "Você sabia que o tomate é uma fruta? Rico em licopeno e vitamina C!",
    cuidados: "Regar 2x ao dia",
    sol: "Sol pleno",
    tempo: "60-90 dias",
    cor: "bg-destructive",
    emoji: "🍅"
  },
  {
    nome: "Cenoura",
    descricao: "Raiz alaranjada cheia de betacaroteno, ótima para a visão!",
    cuidados: "Regar regularmente",
    sol: "Sol pleno",
    tempo: "70-80 dias",
    cor: "bg-chart-5",
    emoji: "🥕"
  },
  {
    nome: "Manjericão",
    descricao: "Erva aromática essencial na culinária, repele insetos naturalmente!",
    cuidados: "Regar moderadamente",
    sol: "Sol pleno",
    tempo: "20-30 dias",
    cor: "bg-chart-1",
    emoji: "🌿"
  },
  {
    nome: "Couve",
    descricao: "Super alimento rico em ferro, cálcio e fibras. Excelente para sucos verdes!",
    cuidados: "Regar diariamente",
    sol: "Meia-sombra",
    tempo: "60-70 dias",
    cor: "bg-primary",
    emoji: "🥗"
  },
  {
    nome: "Morango",
    descricao: "Fruta doce e nutritiva, rica em vitamina C e antioxidantes!",
    cuidados: "Regar 2x ao dia",
    sol: "Sol pleno",
    tempo: "90-120 dias",
    cor: "bg-destructive",
    emoji: "🍓"
  }
]

export function PlantasSection() {
  const [plantaAtiva, setPlantaAtiva] = useState<number | null>(null)

  return (
    <section id="plantas" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            🌱 Nossas Plantas
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            O Que Cultivamos na Nossa Horta
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Conheça as plantas que cultivamos com carinho no Colégio Godomá. 
            Cada uma tem sua história e benefícios especiais!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plantas.map((planta, index) => (
            <Card 
              key={planta.nome}
              className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                plantaAtiva === index ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setPlantaAtiva(plantaAtiva === index ? null : index)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{planta.emoji}</span>
                  <div>
                    <CardTitle className="text-xl text-card-foreground">{planta.nome}</CardTitle>
                    <CardDescription className="text-muted-foreground">{planta.descricao}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div className="flex flex-col items-center p-2 bg-muted rounded-lg">
                    <Droplets className="w-4 h-4 text-chart-2 mb-1" />
                    <span className="text-xs text-muted-foreground text-center">{planta.cuidados}</span>
                  </div>
                  <div className="flex flex-col items-center p-2 bg-muted rounded-lg">
                    <Sun className="w-4 h-4 text-secondary mb-1" />
                    <span className="text-xs text-muted-foreground text-center">{planta.sol}</span>
                  </div>
                  <div className="flex flex-col items-center p-2 bg-muted rounded-lg">
                    <Clock className="w-4 h-4 text-primary mb-1" />
                    <span className="text-xs text-muted-foreground text-center">{planta.tempo}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
