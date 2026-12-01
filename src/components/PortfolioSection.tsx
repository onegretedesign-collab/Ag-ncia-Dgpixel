import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Maximize2, Pause, Play, X } from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';
import { extractHostname, getUniqueCategories } from '../utils/portfolioLogic';
import { LiveSiteViewport } from './LiveSiteViewport';

interface PortfolioSectionProps {
  projects: PortfolioProject[];
}

export function PortfolioSection({ projects }: PortfolioSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [expandedProject, setExpandedProject] = useState<PortfolioProject | null>(null);
  const [pausedIds, setPausedIds] = useState<Record<string, boolean>>({});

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

  const togglePause = (id: string) => {
    setPausedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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
              Explore os sites navegando automaticamente lado a lado nos monitores. Passe o mouse sobre qualquer tela para pausar ou abra o projeto na íntegra.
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
              className={`min-h-9 shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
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
                  className={`min-h-9 shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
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

        {/* Transparent Glassmorphic Side-by-Side Monitors Grid */}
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
            className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3"
          >
            {filteredProjects.map((project, index) => {
              const isPaused = Boolean(pausedIds[project.id]);
              const hostname = extractHostname(project.url);

              return (
                <article
                  key={project.id}
                  data-testid="portfolio-card"
                  className="group flex flex-col rounded-2xl border border-black/10 bg-white/62 p-5 shadow-[0_18px_40px_-24px_rgba(11,11,14,0.22)] backdrop-blur-xl transition-all duration-200 hover:border-[#FF6B1A]/50 hover:bg-white/80 hover:shadow-[0_24px_48px_-22px_rgba(11,11,14,0.28)]"
                >
                  {/* Realistic Desktop Monitor (Black Piano iMac / Studio Display) */}
                  <div className="flex flex-col items-center">
                    {/* Monitor Head */}
                    <div className="w-full rounded-[14px] border border-white/15 bg-[#0A0A0E] p-2 pb-2.5 shadow-[0_18px_36px_-12px_rgba(0,0,0,0.45)] ring-1 ring-black/20">
                      {/* Slim Browser/Camera Bar */}
                      <div className="mb-1.5 flex items-center justify-between px-1.5">
                        <div className="flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                          <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
                        </div>
                        <span className="max-w-[180px] truncate font-mono text-[10px] text-white/55">
                          {hostname}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => togglePause(project.id)}
                            aria-label={
                              isPaused
                                ? `Retomar rolagem de ${project.name}`
                                : `Pausar rolagem de ${project.name}`
                            }
                            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded text-white/60 transition-colors hover:bg-white/10 hover:text-[#FF6B1A]"
                          >
                            {isPaused ? (
                              <Play className="h-3 w-3" aria-hidden="true" />
                            ) : (
                              <Pause className="h-3 w-3" aria-hidden="true" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => setExpandedProject(project)}
                            aria-label={`Ampliar prévia de ${project.name}`}
                            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded text-white/60 transition-colors hover:bg-white/10 hover:text-[#FF6B1A]"
                          >
                            <Maximize2 className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      {/* Monitor Display Aperture */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] bg-[#060608] ring-1 ring-white/10">
                        <LiveSiteViewport
                          project={project}
                          mode="monitor"
                          eager={index < 6}
                          isPaused={isPaused}
                        />
                      </div>

                      {/* Subtle Black Piano Chin Accent */}
                      <div className="mt-2 flex items-center justify-center">
                        <span
                          aria-hidden="true"
                          className="h-1 w-7 rounded-full bg-gradient-to-r from-transparent via-[#FF6B1A]/75 to-transparent"
                        />
                      </div>
                    </div>

                    {/* Monitor Neck & Base Stand */}
                    <div
                      aria-hidden="true"
                      className="h-4 w-14 bg-gradient-to-b from-[#17171E] to-[#2B2B34]"
                    />
                    <div
                      aria-hidden="true"
                      className="h-1.5 w-28 rounded-full bg-gradient-to-r from-[#1A1A22] via-[#3A3A46] to-[#1A1A22] shadow-sm"
                    />
                  </div>

                  {/* Project Info & Direct Action Below Monitor */}
                  <div className="mt-5 flex flex-1 flex-col justify-between gap-4 border-t border-black/8 pt-4">
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-tight text-[#0B0B0E]">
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
                        className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0B0B0E] px-4 py-2 text-xs font-bold text-white transition-all duration-150 hover:bg-[#FF6B1A] hover:text-[#08080A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
                      >
                        <span>Acessar Site na Íntegra</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() => setExpandedProject(project)}
                        aria-label={`Abrir monitor ampliado de ${project.name}`}
                        className="inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-black/12 bg-white/80 px-3 text-xs font-semibold text-[#0B0B0E] transition-colors hover:border-[#FF6B1A] hover:text-[#D44700]"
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

      {/* Transparent Glass Fullscreen Monitor Inspection Modal */}
      {expandedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Prévia ampliada de ${expandedProject.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060608]/70 p-4 backdrop-blur-md sm:p-6"
          onClick={() => setExpandedProject(null)}
        >
          <div
            className="flex h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#0D0D12]/88 shadow-[0_32px_80px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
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

            {/* Interactive Fullscreen Live Frame */}
            <div className="relative flex-1 bg-[#08080B]">
              <LiveSiteViewport
                project={expandedProject}
                mode="fullscreen"
                eager
                interactive
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
