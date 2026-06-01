import { HeroSection } from "@/components/hero-section"
import { PlantasSection } from "@/components/plantas-section"
import { CuidadosSection } from "@/components/cuidados-section"
import { ReceitasSection } from "@/components/receitas-section"
import { QuizSection } from "@/components/quiz-section"
import { HQSection } from "@/components/hq-section"
import { CuriosidadesSection } from "@/components/curiosidades-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <PlantasSection />
      <CuidadosSection />
      <CuriosidadesSection />
      <ReceitasSection />
      <QuizSection />
      <HQSection />
      <Footer />
    </main>
  )
}
