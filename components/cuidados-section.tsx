"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Droplets, Sun, Leaf, Bug, Recycle, Heart } from "lucide-react"

const cuidados = [
  {
    icon: Droplets,
    titulo: "Rega Adequada",
    descricao: "Regamos nossas plantas no início da manhã ou fim da tarde, evitando o sol forte. A quantidade varia conforme a planta!",
    dica: "Coloque o dedo na terra - se estiver seca, é hora de regar!"
  },
  {
    icon: Sun,
    titulo: "Luz Solar",
    descricao: "Cada planta precisa de uma quantidade diferente de sol. Algumas preferem sombra, outras adoram sol pleno!",
    dica: "Observe suas plantas - folhas amarelas podem indicar muito sol."
  },
  {
    icon: Leaf,
    titulo: "Adubo Orgânico",
    descricao: "Usamos compostagem com restos de alimentos da cozinha da escola. É natural e nutritivo para as plantas!",
    dica: "Cascas de banana e borra de café são ótimos adubos!"
  },
  {
    icon: Bug,
    titulo: "Controle Natural de Pragas",
    descricao: "Plantamos manjericão e cravo para repelir insetos. Também preparamos calda de alho como repelente natural.",
    dica: "Joaninhas são amigas da horta - elas comem pulgões!"
  },
  {
    icon: Recycle,
    titulo: "Sustentabilidade",
    descricao: "Reaproveitamos garrafas PET como vasos e coletamos água da chuva para irrigação. Cada gota conta!",
    dica: "Reutilize embalagens como mini estufas para mudas."
  },
  {
    icon: Heart,
    titulo: "Amor e Dedicação",
    descricao: "O segredo mais importante é o carinho! Visitamos a horta diariamente e observamos cada plantinha crescer.",
    dica: "Converse com suas plantas - elas gostam de companhia!"
  }
]

export function CuidadosSection() {
  return (
    <section id="cuidados" className="py-20 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            💚 Como Cuidamos
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Os Segredos da Nossa Horta
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Aprenda conosco as melhores práticas para cuidar de uma horta sustentável. 
            São dicas simples que fazem toda a diferença!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cuidados.map((cuidado, index) => (
            <Card key={cuidado.titulo} className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <cuidado.icon className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-xl text-card-foreground">{cuidado.titulo}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">{cuidado.descricao}</p>
                <div className="bg-secondary/30 rounded-lg p-3 border-l-4 border-secondary">
                  <p className="text-sm text-secondary-foreground font-medium">
                    💡 Dica: {cuidado.dica}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
