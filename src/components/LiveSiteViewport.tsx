import { useEffect, useRef, useState } from 'react';
import { Globe } from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';
import { extractHostname } from '../utils/portfolioLogic';

interface LiveSiteViewportProps {
  project: PortfolioProject;
  mode: 'hero' | 'monitor' | 'fullscreen';
  eager?: boolean;
  interactive?: boolean;
  isPaused?: boolean;
}

const DESKTOP_WIDTH = 1280;
const SCROLLABLE_HEIGHT = 2150;

export function LiveSiteViewport({
  project,
  mode,
  eager = false,
  interactive = false,
  isPaused = false,
}: LiveSiteViewportProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(mode === 'hero' ? 540 : 380);
  const [shouldMountIframe, setShouldMountIframe] = useState<boolean>(eager || mode === 'fullscreen');
  const [iframeLoaded, setIframeLoaded] = useState<boolean>(false);
  const [iframeFailed, setIframeFailed] = useState<boolean>(false);
  const [coverFailed, setCoverFailed] = useState<boolean>(false);

  const hostname = extractHostname(project.url);
  const showCoverOnly = Boolean(project.preferCover && project.coverImage && !coverFailed);

  // Reset load state when project URL changes (e.g. hero carousel switch)
  useEffect(() => {
    setIframeLoaded(false);
    setIframeFailed(false);
    setCoverFailed(false);
  }, [project.id, project.url, project.coverImage]);

  // Measure screen container width so 1280px desktop page scales accurately
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const updateWidth = () => {
      const rect = node.getBoundingClientRect();
      if (rect.width > 0) {
        setContainerWidth(rect.width);
      }
    };

    updateWidth();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateWidth);
      observer.observe(node);
      return () => observer.disconnect();
    }
  }, []);

  // Lazy-mount off-screen portfolio monitors to keep page scrolling silky-smooth
  useEffect(() => {
    if (shouldMountIframe || showCoverOnly) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldMountIframe(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMountIframe(true);
          observer.disconnect();
        }
      },
      { rootMargin: '260px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldMountIframe, showCoverOnly]);

  const scale = containerWidth / DESKTOP_WIDTH;
  const scrollAnimClass =
    mode === 'fullscreen'
      ? ''
      : mode === 'hero'
        ? 'animate-hero-scroll pause-on-hover'
        : 'animate-monitor-scroll pause-on-hover';

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden bg-[#0D0D12]"
    >
      {/* Architectural fallback / cover layer underneath the live iframe */}
      <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#121218] via-[#0B0B0F] to-[#18120E] p-5 text-white">
        {project.coverImage && !coverFailed ? (
          <img
            src={project.coverImage}
            alt={`Prévia de ${project.name}`}
            referrerPolicy="no-referrer"
            onError={() => setCoverFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        ) : (
          <>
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

            <div className="my-auto flex flex-col items-start gap-2.5 py-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#FF6B1A]">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                {project.category}
              </span>
              <p className="font-display text-lg font-bold leading-snug text-white">
                {project.name}
              </p>
              <div className="mt-1 grid w-full grid-cols-3 gap-2 opacity-40">
                <div className="h-12 rounded-md bg-white/10" />
                <div className="h-12 rounded-md bg-white/10" />
                <div className="h-12 rounded-md bg-[#FF6B1A]/20" />
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-white/55">
              <span>{iframeFailed ? 'Prévia protegida pelo servidor' : 'Carregando prévia ao vivo'}</span>
              <span className="font-mono text-[#FF6B1A]">{hostname}</span>
            </div>
          </>
        )}
      </div>

      {/* Scaled Live Interactive Iframe with smooth auto-scroll */}
      {!showCoverOnly && shouldMountIframe && !iframeFailed && (
        <div
          className={`absolute inset-0 ${mode === 'fullscreen' ? 'h-full w-full' : ''}`}
          style={
            mode === 'fullscreen'
              ? undefined
              : {
                  width: `${DESKTOP_WIDTH}px`,
                  height: `${SCROLLABLE_HEIGHT}px`,
                  transform: `scale(${scale})`,
                  transformOrigin: 'top left',
                }
          }
        >
          <div
            key={`${project.id}-${mode}`}
            className={`h-full w-full ${scrollAnimClass}`}
            style={isPaused ? { animationPlayState: 'paused' } : undefined}
          >
            <iframe
              src={project.url}
              title={`Prévia interativa do site ${project.name}`}
              loading={eager || mode === 'fullscreen' ? 'eager' : 'lazy'}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              referrerPolicy="no-referrer"
              onLoad={() => setIframeLoaded(true)}
              onError={() => setIframeFailed(true)}
              className={`h-full w-full border-0 bg-white transition-opacity duration-500 ${
                iframeLoaded ? 'opacity-100' : 'opacity-0'
              } ${interactive || mode === 'fullscreen' ? 'pointer-events-auto' : 'pointer-events-none group-hover:pointer-events-auto'}`}
            />
          </div>
        </div>
      )}

      {/* Subtle glass reflection overlay on non-fullscreen devices */}
      {mode !== 'fullscreen' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.08]"
        />
      )}
    </div>
  );
}
