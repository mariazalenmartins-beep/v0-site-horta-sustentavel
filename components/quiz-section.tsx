"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle, RotateCcw, Trophy } from "lucide-react"

const perguntas = [
  {
    pergunta: "O tomate é uma fruta ou legume?",
    opcoes: ["Legume", "Fruta", "Verdura", "Raiz"],
    correta: 1,
    explicacao: "Isso mesmo! Botanicamente, o tomate é uma fruta porque se desenvolve a partir da flor da planta e contém sementes!"
  },
  {
    pergunta: "O que é adubo orgânico?",
    opcoes: [
      "Produto químico para plantas",
      "Fertilizante feito de materiais naturais",
      "Tipo de terra especial",
      "Água com nutrientes"
    ],
    correta: 1,
    explicacao: "Perfeito! O adubo orgânico é feito de materiais naturais como restos de alimentos, folhas e esterco. É amigo do meio ambiente!"
  },
  {
    pergunta: "Qual é a importância da água para as plantas?",
    opcoes: [
      "Só serve para deixar a terra molhada",
      "Transporta nutrientes e realiza fotossíntese",
      "Não é muito importante",
      "Serve apenas para as raízes"
    ],
    correta: 1,
    explicacao: "Exato! A água é essencial para transportar nutrientes pela planta e é fundamental no processo de fotossíntese!"
  },
  {
    pergunta: "Qual planta ajuda a repelir insetos naturalmente?",
    opcoes: ["Alface", "Tomate", "Manjericão", "Cenoura"],
    correta: 2,
    explicacao: "Muito bem! O manjericão tem um aroma forte que afasta muitos insetos. É uma ótima companheira na horta!"
  },
  {
    pergunta: "Qual é o melhor horário para regar as plantas?",
    opcoes: [
      "Meio-dia, com sol forte",
      "Início da manhã ou fim da tarde",
      "À noite",
      "Qualquer horário"
    ],
    correta: 1,
    explicacao: "Correto! Regar no início da manhã ou fim da tarde evita que a água evapore rapidamente e protege as plantas de queimaduras!"
  }
]

export function QuizSection() {
  const [perguntaAtual, setPerguntaAtual] = useState(0)
  const [respostaSelecionada, setRespostaSelecionada] = useState<number | null>(null)
  const [mostrarResultado, setMostrarResultado] = useState(false)
  const [pontuacao, setPontuacao] = useState(0)
  const [quizFinalizado, setQuizFinalizado] = useState(false)

  const handleResposta = (index: number) => {
    if (mostrarResultado) return
    
    setRespostaSelecionada(index)
    setMostrarResultado(true)
    
    if (index === perguntas[perguntaAtual].correta) {
      setPontuacao(pontuacao + 1)
    }
  }

  const proximaPergunta = () => {
    if (perguntaAtual < perguntas.length - 1) {
      setPerguntaAtual(perguntaAtual + 1)
      setRespostaSelecionada(null)
      setMostrarResultado(false)
    } else {
      setQuizFinalizado(true)
    }
  }

  const reiniciarQuiz = () => {
    setPerguntaAtual(0)
    setRespostaSelecionada(null)
    setMostrarResultado(false)
    setPontuacao(0)
    setQuizFinalizado(false)
  }

  const pergunta = perguntas[perguntaAtual]
  const acertou = respostaSelecionada === pergunta.correta

  return (
    <section id="quiz" className="py-20 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            🎯 Teste Seus Conhecimentos
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Quiz da Horta
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Vamos ver o quanto você aprendeu sobre hortas e plantas? 
            Responda as perguntas e descubra!
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {!quizFinalizado ? (
            <Card className="overflow-hidden">
              <CardHeader className="bg-primary/5">
                <div className="flex items-center justify-between mb-2">
                  <Badge>Pergunta {perguntaAtual + 1} de {perguntas.length}</Badge>
                  <Badge variant="outline">Pontos: {pontuacao}</Badge>
                </div>
                <CardTitle className="text-xl text-card-foreground">{pergunta.pergunta}</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="grid gap-3">
                  {pergunta.opcoes.map((opcao, index) => {
                    let buttonClass = "w-full justify-start text-left h-auto py-4 px-4"
                    let variant: "outline" | "default" | "secondary" = "outline"
                    
                    if (mostrarResultado) {
                      if (index === pergunta.correta) {
                        buttonClass += " bg-chart-1/20 border-chart-1 text-foreground"
                      } else if (index === respostaSelecionada && !acertou) {
                        buttonClass += " bg-destructive/20 border-destructive text-foreground"
                      }
                    }

                    return (
                      <Button
                        key={index}
                        variant={variant}
                        className={buttonClass}
                        onClick={() => handleResposta(index)}
                        disabled={mostrarResultado}
                      >
                        <span className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-bold text-muted-foreground">
                            {String.fromCharCode(65 + index)}
                          </span>
                          <span>{opcao}</span>
                          {mostrarResultado && index === pergunta.correta && (
                            <CheckCircle2 className="w-5 h-5 text-chart-1 ml-auto" />
                          )}
                          {mostrarResultado && index === respostaSelecionada && !acertou && (
                            <XCircle className="w-5 h-5 text-destructive ml-auto" />
                          )}
                        </span>
                      </Button>
                    )
                  })}
                </div>

                {mostrarResultado && (
                  <div className={`p-4 rounded-lg ${acertou ? "bg-chart-1/10 border border-chart-1/30" : "bg-secondary/30 border border-secondary"}`}>
                    <p className="font-medium mb-1 text-foreground">
                      {acertou ? "🎉 Parabéns!" : "💪 Quase lá!"}
                    </p>
                    <p className="text-sm text-muted-foreground">{pergunta.explicacao}</p>
                  </div>
                )}

                {mostrarResultado && (
                  <Button 
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90" 
                    onClick={proximaPergunta}
                  >
                    {perguntaAtual < perguntas.length - 1 ? "Próxima Pergunta" : "Ver Resultado"}
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card className="text-center overflow-hidden">
              <CardHeader className="bg-gradient-to-br from-primary/10 to-secondary/20 py-12">
                <div className="w-20 h-20 mx-auto bg-secondary rounded-full flex items-center justify-center mb-4">
                  <Trophy className="w-10 h-10 text-secondary-foreground" />
                </div>
                <CardTitle className="text-3xl text-card-foreground">Quiz Finalizado!</CardTitle>
                <CardDescription className="text-lg text-muted-foreground">
                  Você acertou {pontuacao} de {perguntas.length} perguntas
                </CardDescription>
              </CardHeader>
              <CardContent className="py-8 space-y-6">
                <div className="text-6xl">
                  {pontuacao === perguntas.length 
                    ? "🏆" 
                    : pontuacao >= perguntas.length * 0.6 
                    ? "🌟" 
                    : "🌱"}
                </div>
                <p className="text-muted-foreground">
                  {pontuacao === perguntas.length 
                    ? "Incrível! Você é um expert em hortas!" 
                    : pontuacao >= perguntas.length * 0.6 
                    ? "Muito bem! Você sabe bastante sobre hortas!" 
                    : "Continue aprendendo! A prática leva à perfeição!"}
                </p>
                <Button onClick={reiniciarQuiz} className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Tentar Novamente
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  )
}
