import { Lightbulb, ShieldCheck, TrendingUp, Users } from 'lucide-react';
import { BrandMark } from './BrandMark';

const DIFFERENTIALS = [
  { label: 'Soluções Criativas', icon: Lightbulb },
  { label: 'Suporte Confiável', icon: ShieldCheck },
  { label: 'Foco no Cliente', icon: Users },
  { label: 'Crescimento Contínuo', icon: TrendingUp },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white pt-6 pb-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* 4 Minimalist Differentials Strip */}
        <div className="grid grid-cols-2 gap-6 border-b border-[#E6E8EC] pb-10 sm:grid-cols-4">
          {DIFFERENTIALS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex flex-col items-center gap-2.5 text-center sm:border-r sm:border-[#E6E8EC] sm:last:border-r-0"
              >
                <Icon className="h-6 w-6 text-[#FF6B1A]" strokeWidth={1.8} aria-hidden="true" />
                <span className="font-display text-sm font-bold text-[#0B0B0E]">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Bottom Copyright & Brand Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <BrandMark size={28} />
            <span className="font-display text-sm font-extrabold tracking-tight text-[#0B0B0E]">
              Agência <span className="text-[#D44700]">Dgpixel</span>
            </span>
          </div>

          <p className="text-xs text-[#525760]">
            © {year} Agência Dgpixel. Todos os direitos reservados.
          </p>

          <div className="flex items-center gap-5 text-xs font-medium text-[#4E535B]">
            <a href="#inicio" className="hover:text-[#D44700]">
              Início
            </a>
            <a href="#servicos" className="hover:text-[#D44700]">
              Serviços
            </a>
            <a href="#portfolio" className="hover:text-[#D44700]">
              Portfólio
            </a>
            <a href="#orcamento" className="hover:text-[#D44700]">
              Orçamento
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
