import { Lightbulb, MessageCircle, ShieldCheck, TrendingUp, Users } from 'lucide-react';
import { AGENCY_CONTACT } from '../data/seedProjects';
import { buildDirectWhatsAppUrl } from '../utils/portfolioLogic';

const DIFFERENTIALS = [
  { label: 'Soluções Criativas', icon: Lightbulb },
  { label: 'Suporte Confiável', icon: ShieldCheck },
  { label: 'Foco no Cliente', icon: Users },
  { label: 'Crescimento Contínuo', icon: TrendingUp },
];

export function Footer() {
  const year = new Date().getFullYear();
  const directWhatsAppUrl = buildDirectWhatsAppUrl(AGENCY_CONTACT.whatsappDigits);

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

        {/* Bottom Copyright, Contact & Brand Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 lg:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <a
              href="#inicio"
              className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B1A]"
            >
              <img
                src="/assets/logo-dgpixel-light.png"
                alt="Agência Dgpixel"
                width={862}
                height={161}
                decoding="async"
                className="h-7 w-auto object-contain"
              />
            </a>

            <span aria-hidden="true" className="hidden text-[#D1D5DB] sm:inline">
              |
            </span>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B0B0E] transition-colors hover:text-[#D44700]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#FF6B1A]" aria-hidden="true" />
              <span>{AGENCY_CONTACT.name}</span>
              <span aria-hidden="true" className="text-[#9CA3AF]">
                ·
              </span>
              <span className="font-mono">{AGENCY_CONTACT.phoneDisplay}</span>
            </a>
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
            <a href="#parceiros" className="hover:text-[#D44700]">
              Parceiros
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
