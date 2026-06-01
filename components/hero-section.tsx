"use client"

import { Leaf, Sprout, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-primary">
      {/* Elementos decorativos */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-secondary/30 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-1/4 w-40 h-40 bg-accent/10 rounded-full blur-2xl" />
      </div>

      {/* Ícones flutuantes */}
      <div className="absolute inset-0 pointer-events-none">
        <Leaf className="absolute top-20 left-[15%] w-12 h-12 text-primary-foreground/20 animate-bounce" style={{ animationDelay: "0s" }} />
        <Sprout className="absolute top-32 right-[20%] w-10 h-10 text-primary-foreground/20 animate-bounce" style={{ animationDelay: "0.5s" }} />
        <Sun className="absolute bottom-32 left-[25%] w-14 h-14 text-secondary/40 animate-bounce" style={{ animationDelay: "1s" }} />
        <Leaf className="absolute bottom-20 right-[15%] w-8 h-8 text-primary-foreground/20 animate-bounce" style={{ animationDelay: "1.5s" }} />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-primary-foreground/10 rounded-full px-4 py-2 mb-6">
          <Sprout className="w-5 h-5 text-secondary" />
          <span className="text-primary-foreground/90 text-sm font-medium">Projeto Agrinho 2025</span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground mb-6 text-balance leading-tight">
          Horta do Colégio Godomá
          <span className="block text-secondary mt-2">Cultivando o Futuro!</span>
        </h1>

        <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8 text-pretty leading-relaxed">
          Nossa Horta Sustentável: Do Plantio à Mesa. Conectando a vida no campo com a alimentação saudável, 
          valorizando o equilíbrio entre produção e meio ambiente.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8"
            onClick={() => scrollToSection("plantas")}
          >
            <Leaf className="w-5 h-5 mr-2" />
            Conhecer a Horta
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8"
            onClick={() => scrollToSection("quiz")}
          >
            Fazer o Quiz
          </Button>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <p className="text-primary-foreground/60 text-sm">
            Responsável: <span className="font-semibold text-primary-foreground/80">Maria Eduarda Zalen Martins</span>
          </p>
        </div>
      </div>
    </section>
  )
}
