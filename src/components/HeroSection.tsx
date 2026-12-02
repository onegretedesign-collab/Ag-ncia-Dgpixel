import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Globe } from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';
import { extractHostname } from '../utils/portfolioLogic';

interface HeroSectionProps {
  projects: PortfolioProject[];
}

export function HeroSection({ projects }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const safeLength = projects.length;
  const currentIndex = safeLength > 0 ? activeIndex % safeLength : 0;
  const activeProject = projects[currentIndex] ?? null;

  // Automatic 5-second carousel cycle (pauses while hovering the laptop)
  useEffect(() => {
    if (safeLength <= 1 || isHovered) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeLength);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [safeLength, isHovered]);

  const handlePrev = () => {
    if (safeLength <= 1) return;
    setActiveIndex((prev) => (prev - 1 + safeLength) % safeLength);
  };

  const handleNext = () => {
    if (safeLength <= 1) return;
    setActiveIndex((prev) => (prev + 1) % safeLength);
  };

  // Mount active, previous, and next slides simultaneously for a zero-flash 700ms crossfade
  const prevIndex = safeLength > 0 ? (currentIndex - 1 + safeLength) % safeLength : 0;
  const nextIndex = safeLength > 0 ? (currentIndex + 1) % safeLength : 0;

  return (
    <section id="inicio" className="piano-surface relative overflow-hidden pt-12 pb-24 text-white sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32">
      {/* Subtle glossy studio specular light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[520px] rounded-full bg-[#FF6B1A]/[0.09] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: High-impact typography & primary CTA */}
          <div className="lg:col-span-5">
            <p className="mb-4 text-sm font-medium tracking-wide text-[#FF8433]">
              Agência de Engenharia Digital · Sites &amp; Aplicativos
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.9rem)] font-extrabold leading-[1.06] tracking-tight text-white [text-wrap:balance]">
              Construa sua{' '}
              <span className="text-[#FF6B1A]">Presença Digital</span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#C9CCD6] sm:text-lg">
              Soluções modernas em sites institucionais, landing pages de alta conversão e aplicativos sob medida para impulsionar o seu negócio.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#orcamento"
                className="inline-flex min-h-12 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl bg-[#FF6B1A] px-6 py-3 text-sm font-bold text-[#08080A] shadow-[0_10px_30px_rgba(255,107,26,0.28)] transition-all duration-150 hover:bg-[#FF7F33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
              >
                <span>Solicitar Orçamento</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#portfolio"
                className="inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#FF6B1A]/50 hover:bg-white/[0.08]"
              >
                <span>Explorar Portfólio</span>
              </a>
            </div>

            {/* Quiet proof metrics row */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="font-display text-xl font-bold whitespace-nowrap tabular-nums text-white sm:text-2xl">
                  {projects.length}+
                </p>
                <p className="mt-0.5 text-xs text-[#9EA3B0]">Projetos no ar</p>
              </div>
              <div>
                <p className="font-display text-xl font-bold whitespace-nowrap tabular-nums text-white sm:text-2xl">
                  100%
                </p>
                <p className="mt-0.5 text-xs text-[#9EA3B0]">Responsivos</p>
              </div>
              <div>
                <p className="font-display text-xl font-bold whitespace-nowrap tabular-nums text-[#FF6B1A] sm:text-2xl">
                  24h
                </p>
                <p className="mt-0.5 text-xs text-[#9EA3B0]">Retorno ágil</p>
              </div>
            </div>
          </div>

          {/* Right Column: Realistic MacBook Pro Interactive Carousel */}
          <div
            className="group lg:col-span-7"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="relative mx-auto w-full max-w-[660px]">
              {/* Laptop Lid / Bezel */}
              <div className="relative rounded-t-[20px] border-[3px] border-[#2B2B34] bg-[#0B0B0F] p-2.5 pb-3 shadow-[0_32px_70px_-15px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.08)] sm:rounded-t-[24px] sm:p-3.5 sm:pb-4">
                {/* Camera notch */}
                <div
                  aria-hidden="true"
                  className="mx-auto mb-2 flex h-3 w-20 items-center justify-center rounded-b-lg bg-[#050507]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#24242E] ring-1 ring-white/10" />
                </div>

                {/* Screen Viewport (16:10 MacBook aspect) with Stacked Smooth Crossfade */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-[#0A0A0E] ring-1 ring-white/10">
                  {safeLength === 0 ? (
                    <div className="flex h-full items-center justify-center text-sm text-[#9EA3B0]">
                      Nenhum projeto cadastrado ainda.
                    </div>
                  ) : (
                    projects.map((proj, index) => {
                      const isActive = index === currentIndex;
                      const shouldRender =
                        isActive || index === prevIndex || index === nextIndex;
                      if (!shouldRender) return null;

                      const hasCover = Boolean(proj.coverImage && !failedIds[proj.id]);
                      const hostname = extractHostname(proj.url);

                      return (
                        <div
                          key={proj.id}
                          aria-hidden={!isActive}
                          className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isActive ? 'z-10 opacity-100' : 'z-0 opacity-0 pointer-events-none'
                          }`}
                        >
                          {hasCover ? (
                            <img
                              src={proj.coverImage}
                              alt={`Página inicial do site ${proj.name}`}
                              loading="eager"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedIds((prev) => ({ ...prev, [proj.id]: true }))
                              }
                              style={isHovered ? { animationPlayState: 'paused' } : undefined}
                              className={`h-full w-full object-cover object-top ${
                                isActive ? 'animate-hero-pan pause-on-hover' : ''
                              }`}
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#14141B] via-[#0B0B0F] to-[#1A120D] p-6 text-white">
                              <span className="font-mono text-[10px] text-white/55">
                                {hostname}
                              </span>
                              <div>
                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FF6B1A]">
                                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                                  {proj.category}
                                </span>
                                <p className="mt-1 font-display text-xl font-bold text-white">
                                  {proj.name}
                                </p>
                              </div>
                              <span className="text-xs text-white/45">{hostname}</span>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}

                  {/* Subtle glass sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-transparent via-white/[0.015] to-white/[0.06]"
                  />

                  {/* Discreet Previous / Next Carousel Arrows */}
                  {safeLength > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Projeto anterior no notebook"
                        className="absolute top-1/2 left-2.5 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#08080A]/75 text-white backdrop-blur-md transition-all duration-200 hover:border-[#FF6B1A] hover:bg-[#FF6B1A] hover:text-[#08080A] focus-visible:outline-2 focus-visible:outline-[#FF6B1A]"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Próximo projeto no notebook"
                        className="absolute top-1/2 right-2.5 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#08080A]/75 text-white backdrop-blur-md transition-all duration-200 hover:border-[#FF6B1A] hover:bg-[#FF6B1A] hover:text-[#08080A] focus-visible:outline-2 focus-visible:outline-[#FF6B1A]"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* MacBook Metallic Obsidian Hinge & Base Deck */}
              <div
                aria-hidden="true"
                className="relative h-4 w-full rounded-b-[14px] border-t border-white/15 bg-gradient-to-b from-[#2B2B33] via-[#1B1B22] to-[#0E0E12] shadow-[0_18px_35px_rgba(0,0,0,0.65)] sm:mx-[-2.5%] sm:h-5 sm:w-[105%]"
              >
                <div className="mx-auto h-1.5 w-24 rounded-b-md bg-[#0A0A0D] ring-1 ring-white/10" />
              </div>

              {/* Carousel Info & Dot Indicators */}
              {activeProject && (
                <div className="mt-5 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#C9CCD6]">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="truncate font-semibold text-white"
                        data-testid="hero-active-project"
                      >
                        {activeProject.name}
                      </span>
                      <span aria-hidden="true" className="text-white/30">·</span>
                      <span className="truncate text-[#9EA3B0]">{activeProject.category}</span>
                    </div>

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

                  {/* Single-row dot pagination with tabular counter */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] tabular-nums text-[#9EA3B0]">
                      {String(currentIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                    </span>

                    <div
                      className="flex items-center gap-1.5"
                      role="tablist"
                      aria-label="Selecionar projeto no notebook"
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
                                : 'w-1.5 bg-white/25 hover:bg-white/50'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Organic curved wave divider transitioning from Black Piano to Crisp White */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 overflow-hidden leading-none"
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
