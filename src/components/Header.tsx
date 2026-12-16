import { useState } from 'react';
import { Lock, Menu, X } from 'lucide-react';
import type { ActivePage } from '../types/portfolio';

interface HeaderProps {
  activePage: ActivePage;
  consultoriaPublished: boolean;
  onNavigatePage: (page: ActivePage, sectionId?: string) => void;
  onOpenAdmin: () => void;
}

interface NavItem {
  label: string;
  href: string;
  page: ActivePage;
  sectionId?: string;
}

export function Header({
  activePage,
  consultoriaPublished,
  onNavigatePage,
  onOpenAdmin,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: NavItem[] =
    activePage === 'consultoria'
      ? [
          { label: 'Portfólio', href: '#inicio', page: 'home', sectionId: 'inicio' },
          { label: 'Soluções', href: '#solucoes', page: 'consultoria', sectionId: 'solucoes' },
          { label: 'Treinamentos', href: '#treinamentos', page: 'consultoria', sectionId: 'treinamentos' },
          { label: 'O Mentor', href: '#mentor', page: 'consultoria', sectionId: 'mentor' },
          { label: 'Conteúdos', href: '#conteudos', page: 'consultoria', sectionId: 'conteudos' },
          { label: 'Lista VIP', href: '#lista-vip', page: 'consultoria', sectionId: 'lista-vip' },
        ]
      : consultoriaPublished
        ? [
            { label: 'Portfólio', href: '#portfolio', page: 'home', sectionId: 'portfolio' },
            { label: 'Serviços', href: '#servicos', page: 'home', sectionId: 'servicos' },
            { label: 'Consultoria', href: '#consultoria', page: 'consultoria' },
            { label: 'Parceiros', href: '#parceiros', page: 'home', sectionId: 'parceiros' },
            { label: 'Orçamento', href: '#orcamento', page: 'home', sectionId: 'orcamento' },
          ]
        : [
            { label: 'Início', href: '#inicio', page: 'home', sectionId: 'inicio' },
            { label: 'Portfólio', href: '#portfolio', page: 'home', sectionId: 'portfolio' },
            { label: 'Serviços', href: '#servicos', page: 'home', sectionId: 'servicos' },
            { label: 'Parceiros', href: '#parceiros', page: 'home', sectionId: 'parceiros' },
            { label: 'Solicitar Orçamento', href: '#orcamento', page: 'home', sectionId: 'orcamento' },
          ];

  const handleNavClick = (item: NavItem) => {
    setMobileMenuOpen(false);
    onNavigatePage(item.page, item.sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#060608]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:gap-8 sm:px-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#inicio"
          onClick={(e) => {
            if (activePage !== 'home') {
              e.preventDefault();
              onNavigatePage('home', 'inicio');
            }
          }}
          className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B1A]"
        >
          <img
            src="/assets/logo-dgpixel.png"
            alt="Agência Dgpixel"
            width={862}
            height={161}
            decoding="async"
            className="h-7 w-auto object-contain sm:h-9"
          />
        </a>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={`${item.page}-${item.label}`}
              href={item.href}
              onClick={(e) => {
                if (item.page !== activePage) {
                  e.preventDefault();
                  handleNavClick(item);
                } else {
                  setMobileMenuOpen(false);
                }
              }}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#D2D4DC] transition-colors duration-150 hover:text-[#FF6B1A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B1A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single discreet Admin action + Mobile toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.04] px-2.5 py-2 text-xs font-semibold text-[#E5E7EB] transition-colors duration-150 hover:border-[#FF6B1A]/60 hover:bg-[#FF6B1A]/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] sm:gap-2 sm:px-3.5"
          >
            <Lock className="h-3.5 w-3.5 text-[#FF6B1A]" aria-hidden="true" />
            <span>Área Admin</span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-[#FF6B1A]/60 hover:text-[#FF6B1A] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile collapsible navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegação móvel"
          className="border-t border-white/10 bg-[#0A0A0E] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={`${item.page}-${item.label}`}
                href={item.href}
                onClick={(e) => {
                  if (item.page !== activePage) {
                    e.preventDefault();
                    handleNavClick(item);
                  } else {
                    setMobileMenuOpen(false);
                  }
                }}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-[#E5E7EB] transition-colors hover:bg-white/5 hover:text-[#FF6B1A]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
