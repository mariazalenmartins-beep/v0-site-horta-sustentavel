"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Lightbulb } from "lucide-react"

const curiosidades = [
  {
    fato: "O tomate é uma fruta!",
    descricao: "Botanicamente, o tomate é classificado como fruta porque se desenvolve da flor e contém sementes.",
    emoji: "🍅"
  },
  {
    fato: "Plantas conversam!",
    descricao: "As plantas se comunicam através de substâncias químicas liberadas no ar e no solo, alertando outras sobre pragas.",
    emoji: "🌿"
  },
  {
    fato: "Cenouras eram roxas!",
    descricao: "As primeiras cenouras cultivadas eram roxas! A cenoura laranja foi desenvolvida na Holanda no século XVII.",
    emoji: "🥕"
  },
  {
    fato: "Minhocas são super-heróis!",
    descricao: "Uma minhoca pode comer o equivalente ao seu peso em terra por dia, criando um solo super fértil!",
    emoji: "🪱"
  },
  {
    fato: "Manjericão repele mosquitos!",
    descricao: "O aroma forte do manjericão afasta naturalmente mosquitos e outros insetos. Plante perto das janelas!",
    emoji: "🌱"
  },
  {
    fato: "Água da chuva é especial!",
    descricao: "A água da chuva contém nitrogênio, um nutriente natural que ajuda as plantas a crescerem mais verdes!",
    emoji: "🌧️"
  }
]

export function CuriosidadesSection() {
  return (
    <section id="curiosidades" className="py-20 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            <Lightbulb className="w-4 h-4 mr-1" />
            Você Sabia?
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Curiosidades Incríveis
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Fatos surpreendentes sobre o mundo das plantas que vão deixar você de boca aberta!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {curiosidades.map((curiosidade) => (
            <Card key={curiosidade.fato} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  {curiosidade.emoji}
                </div>
                <h3 className="text-lg font-bold text-card-foreground mb-2">{curiosidade.fato}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{curiosidade.descricao}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
