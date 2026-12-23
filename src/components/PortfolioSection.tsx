import { type CSSProperties, type KeyboardEvent, type MouseEvent, type TouchEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ExternalLink,
  Globe,
  Maximize2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  X,
} from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';
import {
  computeParallaxProgress,
  extractHostname,
  getCircularOffset,
  getUniqueCategories,
  stepCircularIndex,
} from '../utils/portfolioLogic';
import { LiveSiteViewport } from './LiveSiteViewport';

interface PortfolioSectionProps {
  projects: PortfolioProject[];
}

interface CoverImageFrameProps {
  project: PortfolioProject;
  eager?: boolean;
}

function CoverImageFrame({ project, eager = false }: CoverImageFrameProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const hostname = extractHostname(project.url);
  const hasImage = Boolean(project.coverImage && !failed);

  useEffect(() => {
    setFailed(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [project.coverImage, project.id]);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] border border-white/12 bg-[#0C0C10]">
      {/* Architectural loading / fallback state */}
      <div
        className={`absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#19161D] via-[#0E0D12] to-[#1F140E] p-4 text-white transition-opacity duration-300 ${
          hasImage && loaded ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#FF8A47]">
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            {project.category}
          </span>
          <span className="truncate font-mono text-[10px] text-white/55">
            {hostname}
          </span>
        </div>

        <div className="my-auto">
          <p className="font-display text-base font-bold text-white">{project.name}</p>
          <p className="mt-1 text-xs text-white/60">
            {hasImage ? 'Carregando página inicial...' : 'Prévia interativa disponível'}
          </p>
        </div>

        <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
          {hasImage && (
            <div className="animate-shimmer h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#FF6B1A]/75 to-transparent" />
          )}
        </div>
      </div>

      {hasImage && (
        <img
          ref={imgRef}
          src={project.coverImage}
          alt={`Página inicial do site ${project.name}`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover object-top transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}

function getCoverflowCardStyle(offset: number): CSSProperties {
  if (offset === 0) {
    return {
      transform:
        'translate3d(calc(var(--pf-px, 0) * 10px), calc(var(--pf-scroll, 0) * -14px + var(--pf-py, 0) * 6px), 0px) scale(1) rotateY(calc(var(--pf-px, 0) * 4deg)) rotateX(calc(var(--pf-py, 0) * -3deg))',
      zIndex: 40,
      opacity: 1,
      filter: 'brightness(1)',
    };
  }
  if (offset === -1) {
    return {
      transform:
        'translate3d(calc(var(--cf-step-1) * -1 + var(--pf-px, 0) * -10px), calc(4px + var(--pf-scroll, 0) * 10px), -90px) scale(0.84) rotateY(calc(20deg + var(--pf-px, 0) * 3deg))',
      zIndex: 30,
      opacity: 0.96,
      filter: 'brightness(0.84)',
    };
  }
  if (offset === 1) {
    return {
      transform:
        'translate3d(calc(var(--cf-step-1) + var(--pf-px, 0) * -10px), calc(4px + var(--pf-scroll, 0) * 10px), -90px) scale(0.84) rotateY(calc(-20deg + var(--pf-px, 0) * 3deg))',
      zIndex: 30,
      opacity: 0.96,
      filter: 'brightness(0.84)',
    };
  }
  if (offset === -2) {
    return {
      transform:
        'translate3d(calc(var(--cf-step-2) * -1 + var(--pf-px, 0) * -22px), calc(10px + var(--pf-scroll, 0) * 24px), -180px) scale(0.69) rotateY(calc(29deg + var(--pf-px, 0) * 2.5deg))',
      zIndex: 20,
      opacity: 0.82,
      filter: 'brightness(0.72)',
    };
  }
  if (offset === 2) {
    return {
      transform:
        'translate3d(calc(var(--cf-step-2) + var(--pf-px, 0) * -22px), calc(10px + var(--pf-scroll, 0) * 24px), -180px) scale(0.69) rotateY(calc(-29deg + var(--pf-px, 0) * 2.5deg))',
      zIndex: 20,
      opacity: 0.82,
      filter: 'brightness(0.72)',
    };
  }
  if (offset === -3) {
    return {
      transform:
        'translate3d(calc(var(--cf-step-3) * -1 + var(--pf-px, 0) * -32px), calc(16px + var(--pf-scroll, 0) * 36px), -260px) scale(0.56) rotateY(36deg)',
      zIndex: 10,
      opacity: 0.54,
      filter: 'brightness(0.6)',
    };
  }
  if (offset === 3) {
    return {
      transform:
        'translate3d(calc(var(--cf-step-3) + var(--pf-px, 0) * -32px), calc(16px + var(--pf-scroll, 0) * 36px), -260px) scale(0.56) rotateY(-36deg)',
      zIndex: 10,
      opacity: 0.54,
      filter: 'brightness(0.6)',
    };
  }
  if (offset < -3) {
    return {
      transform: 'translate3d(calc(var(--cf-step-4) * -1), 20px, -320px) scale(0.46) rotateY(42deg)',
      zIndex: 1,
      opacity: 0,
      filter: 'brightness(0.5)',
      pointerEvents: 'none',
    };
  }
  return {
    transform: 'translate3d(var(--cf-step-4), 20px, -320px) scale(0.46) rotateY(-42deg)',
    zIndex: 1,
    opacity: 0,
    filter: 'brightness(0.5)',
    pointerEvents: 'none',
  };
}

export function PortfolioSection({ projects }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);
  const [isStageHovered, setIsStageHovered] = useState<boolean>(false);
  const [expandedProject, setExpandedProject] = useState<PortfolioProject | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const categories = useMemo(() => getUniqueCategories(projects), [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'Todos') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const total = filteredProjects.length;
  const safeActiveIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;
  const activeProject = total > 0 ? filteredProjects[safeActiveIndex] : null;

  // Reset filter if active category no longer exists after admin edits
  useEffect(() => {
    if (selectedCategory !== 'Todos' && !categories.includes(selectedCategory)) {
      setSelectedCategory('Todos');
      setActiveIndex(0);
    }
  }, [categories, selectedCategory]);

  // Keep active index within bounds when project list changes
  useEffect(() => {
    if (total === 0) {
      setActiveIndex(0);
    } else if (activeIndex >= total) {
      setActiveIndex(0);
    }
  }, [activeIndex, total]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setActiveIndex(0);
  };

  const handleStep = useCallback(
    (delta: number) => {
      if (total <= 1) return;
      setActiveIndex((prev) => stepCircularIndex(prev, delta, total));
    },
    [total]
  );

  // Optional smooth auto-play cycling (pauses on hover or open modal)
  useEffect(() => {
    if (!isAutoPlaying || isStageHovered || expandedProject || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => stepCircularIndex(prev, 1, total));
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isStageHovered, expandedProject, total]);

  // Close fullscreen interactive modal on Escape
  useEffect(() => {
    if (!expandedProject) return;
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpandedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [expandedProject]);

  const handleStageKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleStep(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handleStep(-1);
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) >= 40) {
      handleStep(diff < 0 ? 1 : -1);
    }
  };

  // Mount cards within distance <= 4 (7 visible across full width + 2 invisible seamless transition slots)
  const stagedProjects = useMemo(() => {
    if (total === 0) return [];
    const maxDistance = Math.min(4, Math.floor(total / 2));
    return filteredProjects
      .map((project, index) => ({
        project,
        index,
        offset: getCircularOffset(index, safeActiveIndex, total),
      }))
      .filter((item) => Math.abs(item.offset) <= maxDistance);
  }, [filteredProjects, safeActiveIndex, total]);

  // Scroll-linked parallax updating CSS custom property directly (60fps, zero React re-renders)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--pf-scroll', '0');
      el.style.setProperty('--pf-px', '0');
      el.style.setProperty('--pf-py', '0');
      return;
    }

    let rafId = 0;
    const updateScrollParallax = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const progress = computeParallaxProgress(rect.top, rect.height, window.innerHeight);
      el.style.setProperty('--pf-scroll', progress.toFixed(4));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollParallax);
      }
    };

    updateScrollParallax();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleStageMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty('--pf-px', Math.max(-1, Math.min(1, nx)).toFixed(3));
    el.style.setProperty('--pf-py', Math.max(-1, Math.min(1, ny)).toFixed(3));
  };

  const handleStageMouseLeave = () => {
    setIsStageHovered(false);
    const el = sectionRef.current;
    if (el) {
      el.style.setProperty('--pf-px', '0');
      el.style.setProperty('--pf-py', '0');
    }
  };

  const progressPercent = total > 0 ? ((safeActiveIndex + 1) / total) * 100 : 0;
  const formattedIndex = String(safeActiveIndex + 1).padStart(2, '0');
  const formattedTotal = String(total).padStart(2, '0');

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative overflow-hidden border-y border-[#E6E8EC] bg-[#F7F8FA] py-16 sm:py-20 lg:py-24"
    >
      {/* Parallax Architectural Grid Backdrop */}
      <div
        aria-hidden="true"
        className="portfolio-parallax-bg pointer-events-none absolute -inset-y-20 -inset-x-6"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <h2 className="font-display text-sm font-bold text-[#D44700]">
                Projetos Desenvolvidos
              </h2>
              <span aria-hidden="true" className="h-[2px] w-12 rounded-full bg-[#FF6B1A]" />
            </div>
            <p className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B0B0E] sm:text-4xl [text-wrap:balance]">
              Vitrine interativa em <span className="text-[#D44700]">tempo real</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4E535B] sm:text-base">
              Navegue pelos projetos clicando nos cards laterais, nas setas abaixo ou deslizando para o lado. Clique na imagem em destaque para ampliar a prévia interativa ou acesse o site na íntegra.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 text-sm text-[#4E535B]">
            <span className="font-mono text-lg font-semibold tabular-nums text-[#0B0B0E]">
              {total}
            </span>
            <span>
              {total === 1 ? 'projeto exibido' : 'projetos exibidos'}
            </span>
          </div>
        </div>

        {/* Interactive Category Filter Bar */}
        {categories.length > 1 && (
          <div
            role="tablist"
            aria-label="Filtrar projetos por categoria"
            className="mt-8 flex flex-wrap items-center gap-2 rounded-xl border border-black/8 bg-white/75 p-1.5 backdrop-blur-md"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'Todos'}
              onClick={() => handleCategoryChange('Todos')}
              className={`min-h-9 shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                selectedCategory === 'Todos'
                  ? 'bg-[#0B0B0E] text-[#FF6B1A] shadow-sm'
                  : 'text-[#4E535B] hover:bg-black/5 hover:text-[#0B0B0E]'
              }`}
            >
              Todos ({projects.length})
            </button>

            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat)}
                  className={`min-h-9 shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                    active
                      ? 'bg-[#0B0B0E] text-[#FF6B1A] shadow-sm'
                      : 'text-[#4E535B] hover:bg-black/5 hover:text-[#0B0B0E]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Full-Width Transparent 3D Depth-Stacked Coverflow Gallery */}
      {total === 0 || !activeProject ? (
        <div className="mx-auto mt-10 max-w-7xl px-5 sm:px-8">
          <div className="rounded-2xl border border-black/10 bg-white/70 p-12 text-center backdrop-blur-md">
            <p className="font-display text-lg font-bold text-[#0B0B0E]">
              Nenhum projeto encontrado nesta categoria
            </p>
            <p className="mt-1 text-sm text-[#525760]">
              Selecione outra categoria ou cadastre novos projetos na Área Admin.
            </p>
          </div>
        </div>
      ) : (
        <div
          data-testid="portfolio-coverflow"
          tabIndex={0}
          aria-roledescription="carrossel"
          aria-label="Galeria interativa de projetos em destaque"
          onKeyDown={handleStageKeyDown}
          onMouseEnter={() => setIsStageHovered(true)}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="coverflow-stage relative z-10 mt-8 w-full overflow-x-clip bg-transparent pt-6 pb-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B1A] sm:mt-10 sm:pt-8"
        >
          {/* Full-Bleed 3D Fanned Card Deck */}
          <div className="relative flex h-[390px] w-full items-center justify-center sm:h-[445px] lg:h-[485px]">
            {stagedProjects.map(({ project, index, offset }) => {
              const isCenter = offset === 0;
              const isVisible = Math.abs(offset) <= 3;
              const hostname = extractHostname(project.url);

              return (
                <article
                  key={project.id}
                  data-testid={isVisible ? 'portfolio-card' : 'portfolio-card-staging'}
                  data-active={isCenter ? 'true' : 'false'}
                  data-offset={offset}
                  aria-hidden={!isVisible}
                  style={getCoverflowCardStyle(offset)}
                  className={`coverflow-card absolute w-[min(84vw,336px)] rounded-[22px] border p-3 backdrop-blur-2xl sm:w-[450px] sm:p-3.5 lg:w-[520px] ${
                    isCenter
                      ? 'border-white/20 bg-[#0D0D12]/92 shadow-[0_34px_70px_-18px_rgba(11,11,14,0.48)]'
                      : 'border-white/14 bg-[#121218]/88 shadow-[0_24px_48px_-16px_rgba(11,11,14,0.36)]'
                  }`}
                >
                  {isCenter ? (
                    <div className="flex flex-col">
                      {/* Clickable Preview Frame -> Opens Fullscreen Interactive Preview */}
                      <button
                        type="button"
                        onClick={() => setExpandedProject(project)}
                        aria-label={`Ampliar prévia de ${project.name}`}
                        className="group/thumb relative block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
                      >
                        <CoverImageFrame project={project} eager />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 flex items-end justify-end rounded-[14px] bg-gradient-to-t from-[#08080A]/60 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover/thumb:opacity-100"
                        >
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B0B0E]/88 px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
                            <Maximize2 className="h-3 w-3 text-[#FF6B1A]" />
                            Prévia interativa
                          </span>
                        </div>
                      </button>

                      {/* Preserved Project Info & Actions */}
                      <div className="mt-3.5 flex flex-col gap-3 px-0.5">
                        <div className="min-w-0 text-center sm:text-left">
                          <h3 className="truncate font-display text-lg font-bold tracking-tight text-white sm:text-xl">
                            {project.name}
                          </h3>
                          <div className="mt-0.5 flex flex-wrap items-center justify-center gap-1.5 text-xs text-white/75 sm:justify-start">
                            <span className="font-semibold text-[#FF8A47]">
                              {project.category}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="truncate font-mono text-[11px] text-white/75">
                              {hostname}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#FF6B1A] px-4 py-2 text-xs font-bold text-[#08080A] transition-colors duration-200 hover:bg-[#FF853D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                          >
                            <span>Acessar Site na Íntegra</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>

                          <button
                            type="button"
                            onClick={() => setExpandedProject(project)}
                            aria-label={`Abrir prévia interativa de ${project.name}`}
                            className="inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-xl border border-white/22 bg-white/10 px-3.5 text-xs font-semibold text-white transition-colors duration-200 hover:border-[#FF6B1A] hover:bg-white/16 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
                          >
                            Ampliar
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Side Stacked Card -> Single Clean Button to Bring Forward */
                    <button
                      type="button"
                      tabIndex={isVisible ? 0 : -1}
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Selecionar projeto ${project.name}`}
                      className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
                    >
                      <CoverImageFrame project={project} eager={Math.abs(offset) <= 3} />
                      <div className="mt-3.5 px-1 pb-1 text-center">
                        <p className="truncate font-display text-base font-bold text-white/95">
                          {project.name}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-white/65">
                          {project.category} · {hostname}
                        </p>
                      </div>
                    </button>
                  )}
                </article>
              );
            })}
          </div>

          {/* Floating Smoked-Glass Control Dock */}
          <div className="relative z-40 mx-auto mt-6 max-w-3xl px-5 sm:px-8">
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-black/15 bg-[#0D0D12]/88 p-2.5 shadow-[0_24px_56px_-16px_rgba(11,11,14,0.38)] backdrop-blur-2xl sm:flex-row sm:justify-between sm:rounded-full sm:px-3.5 sm:py-2">
              {/* Transport Controls: Previous / Autoplay / Next */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  disabled={total <= 1}
                  aria-label="Projeto anterior"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
                >
                  <SkipBack className="h-4 w-4 fill-current" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsAutoPlaying((prev) => !prev)}
                  disabled={total <= 1}
                  aria-label={
                    isAutoPlaying
                      ? 'Pausar apresentação automática'
                      : 'Iniciar apresentação automática'
                  }
                  aria-pressed={isAutoPlaying}
                  className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] ${
                    isAutoPlaying
                      ? 'bg-[#FF6B1A] text-[#08080A] hover:bg-[#FF853D]'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  {isAutoPlaying ? (
                    <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                  ) : (
                    <Play className="h-4 w-4 translate-x-[1px] fill-current" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  disabled={total <= 1}
                  aria-label="Próximo projeto"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
                >
                  <SkipForward className="h-4 w-4 fill-current" aria-hidden="true" />
                </button>
              </div>

              {/* Center Dark Glass "Now Showing" Capsule */}
              <div className="relative flex w-full min-w-0 flex-1 items-center gap-3 overflow-hidden rounded-xl border border-white/12 bg-black/55 px-3 py-2 sm:max-w-[380px] sm:rounded-full sm:px-3.5">
                {activeProject.coverImage && (
                  <img
                    src={activeProject.coverImage}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="h-9 w-12 shrink-0 rounded-md object-cover object-top"
                  />
                )}

                <div className="min-w-0 flex-1">
                  <p
                    data-testid="coverflow-active-title"
                    className="truncate font-display text-xs font-bold text-white sm:text-sm"
                  >
                    {activeProject.name}
                  </p>
                  <p className="truncate text-[11px] text-white/65">
                    {activeProject.category} · {extractHostname(activeProject.url)}
                  </p>
                </div>

                <span
                  data-testid="coverflow-counter"
                  className="shrink-0 font-mono text-xs font-semibold tabular-nums text-[#FF8A47]"
                >
                  {formattedIndex}/{formattedTotal}
                </span>

                {/* Subtle progress rail along bottom of capsule */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 bottom-0 left-3 h-[2px] overflow-hidden rounded-full bg-white/12"
                >
                  <div
                    style={{ width: `${progressPercent}%` }}
                    className="h-full rounded-full bg-[#FF6B1A] transition-all duration-300"
                  />
                </div>
              </div>

              {/* Right Functional Quick Actions */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setExpandedProject(activeProject)}
                  aria-label={`Ampliar prévia de ${activeProject.name}`}
                  title="Ampliar prévia interativa"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15 hover:text-[#FF8A47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Acessar site ${activeProject.name} em nova aba`}
                  title="Acessar Site na Íntegra"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15 hover:text-[#FF8A47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Transparent Glass Fullscreen Interactive Preview Modal (Lazy-loaded iframe on click) */}
      {expandedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Prévia ampliada de ${expandedProject.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060608]/75 p-4 backdrop-blur-md sm:p-6"
          onClick={() => setExpandedProject(null)}
        >
          <div
            className="flex h-[83vh] w-full max-w-[1094px] flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#0D0D12]/90 shadow-[0_32px_80px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 px-5 py-3.5 text-white">
              <div className="min-w-0">
                <h3 className="truncate font-display text-base font-bold text-white">
                  {expandedProject.name}
                </h3>
                <p className="truncate text-xs text-[#A5AAB6]">
                  {expandedProject.category} · {extractHostname(expandedProject.url)}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={expandedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#FF6B1A] px-4 py-2 text-xs font-bold text-[#08080A] transition-colors hover:bg-[#FF7F33]"
                >
                  <span>Acessar Site na Íntegra</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setExpandedProject(null)}
                  aria-label="Fechar prévia ampliada"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-[#FF6B1A] hover:text-[#FF6B1A]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Interactive Lazy-Loaded Live Frame with Loading Placeholder */}
            <div className="relative flex-1 bg-[#08080B]">
              <LiveSiteViewport
                project={expandedProject}
                mode="fullscreen"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
