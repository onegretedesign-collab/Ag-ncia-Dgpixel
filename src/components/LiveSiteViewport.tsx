import { useEffect, useState } from 'react';
import { Globe, Loader2, Play } from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';
import { extractHostname } from '../utils/portfolioLogic';

interface LiveSiteViewportProps {
  project: PortfolioProject;
  mode: 'hero' | 'fullscreen';
  isPaused?: boolean;
}

export function LiveSiteViewport({
  project,
  mode,
  isPaused = false,
}: LiveSiteViewportProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  // Lazy-loaded interactive iframe strictly for fullscreen user-initiated preview
  const [iframeRequested, setIframeRequested] = useState(mode === 'fullscreen');
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeFailed, setIframeFailed] = useState(false);

  const hostname = extractHostname(project.url);

  useEffect(() => {
    setImageLoaded(false);
    setImageFailed(false);
    setIframeLoaded(false);
    setIframeFailed(false);
    setIframeRequested(mode === 'fullscreen');
  }, [project.id, project.url, project.coverImage, mode]);

  if (mode === 'hero') {
    const hasCover = Boolean(project.coverImage && !imageFailed);

    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0A0A0E]">
        {/* Architectural loading shimmer / fallback */}
        <div
          className={`absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#14141B] via-[#0B0B0F] to-[#1A120D] p-6 text-white transition-opacity duration-500 ${
            hasCover && imageLoaded ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/25" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
            </div>
            <span className="truncate font-mono text-[10px] text-white/55">
              {hostname}
            </span>
          </div>

          <div className="my-auto flex flex-col items-start gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FF6B1A]">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              {project.category}
            </span>
            <p className="font-display text-xl font-bold text-white">
              {project.name}
            </p>
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className="animate-shimmer h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#FF6B1A]/60 to-transparent" />
          </div>
        </div>

        {/* Full-resolution static homepage image with silky crossfade & gentle pan */}
        {hasCover && (
          <img
            key={project.id}
            src={project.coverImage}
            alt={`Página inicial do site ${project.name}`}
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageFailed(true)}
            style={isPaused ? { animationPlayState: 'paused' } : undefined}
            className={`animate-hero-pan pause-on-hover absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Subtle glass sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.015] to-white/[0.06]"
        />
      </div>
    );
  }

  // Fullscreen modal mode: lazy-mounted live iframe with smooth loading placeholder
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0A0A0E]">
      {/* Smooth Loading Placeholder overlay while live site finishes loading */}
      <div
        className={`absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-[#0B0B10] px-6 text-center transition-opacity duration-500 ${
          iframeLoaded && !iframeFailed ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        {project.coverImage && !imageFailed && (
          <img
            src={project.coverImage}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-top opacity-20 blur-sm"
          />
        )}

        <div className="relative z-10 flex flex-col items-center gap-3 rounded-2xl border border-white/12 bg-[#0D0D14]/90 px-7 py-6 shadow-2xl backdrop-blur-xl">
          {iframeFailed ? (
            <>
              <Globe className="h-7 w-7 text-[#FF6B1A]" aria-hidden="true" />
              <p className="font-display text-base font-bold text-white">
                Prévia protegida pelo servidor
              </p>
              <p className="max-w-sm text-xs leading-relaxed text-[#A5AAB6]">
                Este site utiliza cabeçalhos de segurança que limitam a exibição incorporada. Utilize o botão acima para abrir diretamente em uma nova aba.
              </p>
            </>
          ) : iframeRequested ? (
            <>
              <Loader2 className="h-7 w-7 animate-spin text-[#FF6B1A]" aria-hidden="true" />
              <p className="font-display text-sm font-bold text-white">
                Carregando versão interativa de {project.name}...
              </p>
              <p className="font-mono text-xs text-[#9EA3B0]">{hostname}</p>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setIframeRequested(true)}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl bg-[#FF6B1A] px-5 text-sm font-bold text-[#08080A] transition-colors hover:bg-[#FF7F33]"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>Carregar prévia interativa</span>
            </button>
          )}
        </div>
      </div>

      {/* Live interactive iframe mounted strictly on user interaction */}
      {iframeRequested && !iframeFailed && (
        <iframe
          src={project.url}
          title={`Prévia interativa do site ${project.name}`}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          referrerPolicy="no-referrer"
          onLoad={() => setIframeLoaded(true)}
          onError={() => setIframeFailed(true)}
          className={`h-full w-full border-0 bg-white transition-opacity duration-500 ${
            iframeLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
