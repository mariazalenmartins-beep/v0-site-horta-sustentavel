import { Leaf, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo e descrição */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                <Leaf className="w-6 h-6 text-secondary-foreground" />
              </div>
              <span className="text-xl font-bold">Horta Godomá</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Nossa Horta Sustentável: Do Plantio à Mesa. Um projeto que conecta educação, 
              sustentabilidade e alimentação saudável.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Navegação</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li><a href="#plantas" className="hover:text-primary-foreground transition-colors">Nossas Plantas</a></li>
              <li><a href="#cuidados" className="hover:text-primary-foreground transition-colors">Como Cuidamos</a></li>
              <li><a href="#receitas" className="hover:text-primary-foreground transition-colors">Receitas</a></li>
              <li><a href="#quiz" className="hover:text-primary-foreground transition-colors">Quiz</a></li>
              <li><a href="#hq" className="hover:text-primary-foreground transition-colors">História em Quadrinhos</a></li>
            </ul>
          </div>

          {/* Informações */}
          <div className="space-y-4">
            <h3 className="font-semibold">Projeto Agrinho 2025</h3>
            <div className="text-sm text-primary-foreground/70 space-y-2">
              <p><strong className="text-primary-foreground">Escola:</strong> Colégio Godomá</p>
              <p><strong className="text-primary-foreground">Responsável:</strong> Maria Eduarda Zalen Martins</p>
              <p><strong className="text-primary-foreground">Tema:</strong> Nossa Horta Sustentável: Do Plantio à Mesa</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-sm text-primary-foreground/60 flex items-center justify-center gap-1">
            Feito com <Heart className="w-4 h-4 text-destructive fill-destructive" /> para o Projeto Agrinho 2025
          </p>
          <p className="text-xs text-primary-foreground/40 mt-2">
            © 2025 Colégio Godomá - Todos os direitos reservados
          </p>
        </div>
      </div>
    </footer>
  )
}
