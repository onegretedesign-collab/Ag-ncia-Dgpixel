import { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, Globe, Maximize2, X } from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';
import { extractHostname, getUniqueCategories } from '../utils/portfolioLogic';
import { LiveSiteViewport } from './LiveSiteViewport';

interface PortfolioSectionProps {
  projects: PortfolioProject[];
}

interface StaticSiteThumbnailProps {
  project: PortfolioProject;
  onExpand: (project: PortfolioProject) => void;
}

function StaticSiteThumbnail({ project, onExpand }: StaticSiteThumbnailProps) {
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
    <button
      type="button"
      onClick={() => onExpand(project)}
      aria-label={`Ampliar prévia de ${project.name}`}
      className="group/thumb relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl border border-black/10 bg-[#0D0D12] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
    >
      {/* Shimmer loading placeholder / architectural fallback */}
      <div
        className={`absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#14141B] via-[#0C0C11] to-[#1A120D] p-5 text-white transition-opacity duration-500 ${
          hasImage && loaded ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#FF6B1A]">
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            {project.category}
          </span>
          <span className="truncate font-mono text-[10px] text-white/55">
            {hostname}
          </span>
        </div>

        <div className="my-auto">
          <p className="font-display text-lg font-bold text-white">{project.name}</p>
          <p className="mt-1 text-xs text-white/55">
            {hasImage ? 'Carregando página inicial...' : 'Clique para abrir a prévia interativa'}
          </p>
        </div>

        <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
          {hasImage && (
            <div className="animate-shimmer h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#FF6B1A]/70 to-transparent" />
          )}
        </div>
      </div>

      {/* Crisp Static Homepage Image (No monitor frames or stands) */}
      {hasImage && (
        <img
          ref={imgRef}
          src={project.coverImage}
          alt={`Página inicial do site ${project.name}`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover object-top transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/thumb:scale-[1.03] ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Subtle hover affordance overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#08080A]/55 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover/thumb:opacity-100"
      >
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B0B0E]/88 px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
          <Maximize2 className="h-3 w-3 text-[#FF6B1A]" />
          Prévia interativa
        </span>
      </div>
    </button>
  );
}

export function PortfolioSection({ projects }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [expandedProject, setExpandedProject] = useState<PortfolioProject | null>(null);

  const categories = useMemo(() => getUniqueCategories(projects), [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'Todos') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  // Reset filter if active category no longer exists after admin edits
  useEffect(() => {
    if (selectedCategory !== 'Todos' && !categories.includes(selectedCategory)) {
      setSelectedCategory('Todos');
    }
  }, [categories, selectedCategory]);

  // Close transparent preview modal on Escape
  useEffect(() => {
    if (!expandedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpandedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [expandedProject]);

  return (
    <section
      id="portfolio"
      className="showcase-grid-bg relative border-y border-[#E6E8EC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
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
              Confira a página inicial de cada projeto desenvolvido pela Agência Dgpixel. Clique em qualquer imagem para abrir a prévia interativa ou acesse o site na íntegra.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 text-sm text-[#4E535B]">
            <span className="font-mono text-lg font-semibold tabular-nums text-[#0B0B0E]">
              {filteredProjects.length}
            </span>
            <span>
              {filteredProjects.length === 1 ? 'projeto exibido' : 'projetos exibidos'}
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
              onClick={() => setSelectedCategory('Todos')}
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
                  onClick={() => setSelectedCategory(cat)}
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

        {/* Transparent Glassmorphic Grid with Static Homepage Images (No Monitors) */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-black/10 bg-white/70 p-12 text-center backdrop-blur-md">
            <p className="font-display text-lg font-bold text-[#0B0B0E]">
              Nenhum projeto encontrado nesta categoria
            </p>
            <p className="mt-1 text-sm text-[#525760]">
              Selecione outra categoria ou cadastre novos projetos na Área Admin.
            </p>
          </div>
        ) : (
          <div
            data-testid="portfolio-grid"
            className="mx-auto mt-9 grid max-w-[1160px] grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {filteredProjects.map((project) => {
              const hostname = extractHostname(project.url);

              return (
                <article
                  key={project.id}
                  data-testid="portfolio-card"
                  className="group flex flex-col rounded-2xl border border-black/10 bg-white/70 p-3.5 shadow-[0_18px_40px_-24px_rgba(11,11,14,0.18)] backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#FF6B1A]/50 hover:bg-white/90 hover:shadow-[0_24px_48px_-22px_rgba(11,11,14,0.24)]"
                >
                  {/* Static Homepage Preview Image (No desktop monitor bezel or stand) */}
                  <StaticSiteThumbnail
                    project={project}
                    onExpand={setExpandedProject}
                  />

                  {/* Project Info & Direct Actions */}
                  <div className="mt-3.5 flex flex-1 flex-col justify-between gap-3.5 pt-0.5">
                    <div>
                      <h3 className="font-display text-[17px] font-bold tracking-tight text-[#0B0B0E]">
                        {project.name}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-[#525760]">
                        <span className="font-medium text-[#D44700]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate font-mono text-[11px]">{hostname}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-9 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0B0B0E] px-3.5 py-2 text-xs font-bold text-white transition-all duration-200 hover:bg-[#FF6B1A] hover:text-[#08080A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
                      >
                        <span>Acessar Site na Íntegra</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() => setExpandedProject(project)}
                        aria-label={`Abrir prévia interativa de ${project.name}`}
                        className="inline-flex min-h-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-black/12 bg-white/85 px-3 text-xs font-semibold text-[#0B0B0E] transition-colors duration-200 hover:border-[#FF6B1A] hover:text-[#D44700]"
                      >
                        Ampliar
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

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
