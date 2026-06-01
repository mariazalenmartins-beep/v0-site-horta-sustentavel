"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, ChefHat, Flame } from "lucide-react"

const receitas = [
  {
    nome: "Salada Colorida da Horta",
    descricao: "Uma salada fresca com alface, tomate e cenoura ralada da nossa horta!",
    tempo: "10 min",
    dificuldade: "Fácil",
    ingredientes: ["Alface", "Tomate", "Cenoura", "Azeite", "Sal"],
    emoji: "🥗",
    cor: "from-chart-1/20 to-chart-4/20"
  },
  {
    nome: "Suco Verde Energizante",
    descricao: "Bebida nutritiva com couve, laranja e maçã. Energia pura para o dia!",
    tempo: "5 min",
    dificuldade: "Fácil",
    ingredientes: ["Couve", "Laranja", "Maçã", "Água", "Mel"],
    emoji: "🥤",
    cor: "from-primary/20 to-chart-1/20"
  },
  {
    nome: "Bruschetta de Tomate",
    descricao: "Pãozinho torrado com tomate picado, manjericão fresco e azeite.",
    tempo: "15 min",
    dificuldade: "Fácil",
    ingredientes: ["Pão italiano", "Tomate", "Manjericão", "Alho", "Azeite"],
    emoji: "🍅",
    cor: "from-destructive/20 to-secondary/20"
  },
  {
    nome: "Bolo de Cenoura",
    descricao: "O clássico bolo de cenoura com cobertura de chocolate. Irresistível!",
    tempo: "45 min",
    dificuldade: "Médio",
    ingredientes: ["Cenoura", "Ovos", "Farinha", "Açúcar", "Chocolate"],
    emoji: "🍰",
    cor: "from-chart-5/20 to-chart-3/20"
  }
]

export function ReceitasSection() {
  return (
    <section id="receitas" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            🍳 Receitas Saudáveis
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Do Plantio à Mesa
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Transforme os alimentos da horta em receitas deliciosas! 
            Aprenda a preparar pratos nutritivos com ingredientes frescos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {receitas.map((receita) => (
            <Card key={receita.nome} className="overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className={`h-32 bg-gradient-to-br ${receita.cor} flex items-center justify-center`}>
                <span className="text-6xl">{receita.emoji}</span>
              </div>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl text-card-foreground">{receita.nome}</CardTitle>
                  <Badge variant="outline" className="text-xs">
                    {receita.dificuldade}
                  </Badge>
                </div>
                <p className="text-muted-foreground">{receita.descricao}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{receita.tempo}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <ChefHat className="w-4 h-4" />
                    <span>{receita.ingredientes.length} ingredientes</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {receita.ingredientes.map((ing) => (
                    <Badge key={ing} variant="secondary" className="text-xs">
                      {ing}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
