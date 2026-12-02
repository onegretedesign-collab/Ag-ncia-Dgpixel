import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';
import { extractHostname } from '../utils/portfolioLogic';

interface HeroSectionProps {
  projects: PortfolioProject[];
}

export function HeroSection({ projects }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const safeLength = projects.length;
  const currentIndex = safeLength > 0 ? activeIndex % safeLength : 0;
  const activeProject = projects[currentIndex] ?? null;

  // Automatic 5-second background slideshow cycle (pure crossfade, zero zoom)
  useEffect(() => {
    if (safeLength <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeLength);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [safeLength, isPaused]);

  const handlePrev = () => {
    if (safeLength <= 1) return;
    setActiveIndex((prev) => (prev - 1 + safeLength) % safeLength);
  };

  const handleNext = () => {
    if (safeLength <= 1) return;
    setActiveIndex((prev) => (prev + 1) % safeLength);
  };

  const prevIndex = safeLength > 0 ? (currentIndex - 1 + safeLength) % safeLength : 0;
  const nextIndex = safeLength > 0 ? (currentIndex + 1) % safeLength : 0;

  return (
    <section
      id="inicio"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden bg-[#050507] pt-16 pb-28 text-white sm:pt-24 sm:pb-32 lg:pt-28 lg:pb-36"
    >
      {/* Full-bleed static homepage slideshow in the dark background (NO zoom / NO scale) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {projects.map((proj, index) => {
          const isActive = index === currentIndex;
          const shouldRender = isActive || index === prevIndex || index === nextIndex;
          if (!shouldRender || !proj.coverImage || failedIds[proj.id]) return null;

          return (
            <img
              key={proj.id}
              src={proj.coverImage}
              alt=""
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedIds((prev) => ({ ...prev, [proj.id]: true }))
              }
              className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-45' : 'opacity-0'
              }`}
            />
          );
        })}

        {/* Directional Black Piano scrim: strong legibility on the left, subtle clarity on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050507]/95 via-[#07070B]/78 to-[#07070B]/48" />

        {/* Vertical top/bottom vignette for seamless header & curved wave integration */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050507]/70 via-transparent to-[#050507]/90" />

        {/* Subtle warm Neon Orange studio edge accent */}
        <div className="absolute -top-28 right-0 h-[380px] w-[480px] rounded-full bg-[#FF6B1A]/[0.09] blur-[120px]" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium tracking-wide text-[#FF8433]">
            Agência de Engenharia Digital · Sites &amp; Aplicativos
          </p>

          <h1 className="font-display text-[clamp(2.5rem,5vw,4.25rem)] font-extrabold leading-[1.06] tracking-tight text-white [text-wrap:balance]">
            Construa sua{' '}
            <span className="text-[#FF6B1A]">Presença Digital</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D4D7E0] sm:text-lg">
            Soluções modernas em sites institucionais, landing pages de alta conversão e aplicativos sob medida para impulsionar o seu negócio.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#orcamento"
              className="inline-flex min-h-12 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl bg-[#FF6B1A] px-6 py-3 text-sm font-bold text-[#08080A] shadow-[0_10px_30px_rgba(255,107,26,0.3)] transition-colors duration-150 hover:bg-[#FF7F33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
            >
              <span>Solicitar Orçamento</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#portfolio"
              className="inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-[#08080C]/65 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-150 hover:border-[#FF6B1A]/60 hover:bg-[#0B0B10]/85"
            >
              <span>Explorar Portfólio</span>
            </a>
          </div>
        </div>

        {/* Bottom row: quiet proof metrics on left + subtle background-site indicator & controls on right */}
        <div className="mt-14 flex flex-col justify-between gap-8 border-t border-white/12 pt-7 lg:flex-row lg:items-end">
          <div className="grid max-w-md grid-cols-3 gap-6">
            <div>
              <p className="font-display text-xl font-bold whitespace-nowrap tabular-nums text-white sm:text-2xl">
                {projects.length}+
              </p>
              <p className="mt-0.5 text-xs text-[#B2B7C4]">Projetos no ar</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold whitespace-nowrap tabular-nums text-white sm:text-2xl">
                100%
              </p>
              <p className="mt-0.5 text-xs text-[#B2B7C4]">Responsivos</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold whitespace-nowrap tabular-nums text-[#FF6B1A] sm:text-2xl">
                24h
              </p>
              <p className="mt-0.5 text-xs text-[#B2B7C4]">Retorno ágil</p>
            </div>
          </div>

          {activeProject && (
            <div className="flex flex-col gap-3 sm:items-end">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#D4D7E0]">
                <span className="text-[#9EA3B0]">Em destaque no fundo:</span>
                <span
                  className="font-semibold text-white"
                  data-testid="hero-active-project"
                >
                  {activeProject.name}
                </span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-medium text-[#FF6B1A] hover:underline"
                >
                  <span>{extractHostname(activeProject.url)}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] tabular-nums text-[#B2B7C4]">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                </span>

                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Selecionar projeto de fundo do banner"
                >
                  {projects.map((proj, index) => {
                    const isActive = index === currentIndex;
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Exibir ${proj.name}`}
                        onClick={() => setActiveIndex(index)}
                        className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] ${
                          isActive
                            ? 'w-5 bg-[#FF6B1A]'
                            : 'w-1.5 bg-white/30 hover:bg-white/60'
                        }`}
                      />
                    );
                  })}
                </div>

                {safeLength > 1 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Projeto anterior no banner"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#08080A]/75 text-white backdrop-blur-md transition-colors hover:border-[#FF6B1A] hover:bg-[#FF6B1A] hover:text-[#08080A]"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Próximo projeto no banner"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#08080A]/75 text-white backdrop-blur-md transition-colors hover:border-[#FF6B1A] hover:bg-[#FF6B1A] hover:text-[#08080A]"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Organic curved wave divider transitioning from Black Piano to Crisp White */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 86"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="h-12 w-full sm:h-16 lg:h-20"
        >
          <path
            d="M0 32C280 86 640 86 980 42C1180 16 1330 6 1440 14V86H0V32Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
