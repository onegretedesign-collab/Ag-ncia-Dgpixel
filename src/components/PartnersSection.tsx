import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import type { Partner } from '../types/portfolio';
import { extractHostname } from '../utils/portfolioLogic';

interface PartnersSectionProps {
  partners: Partner[];
}

function PartnerLogoCard({
  partner,
  isDuplicate,
}: {
  partner: Partner;
  isDuplicate: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <a
      href={partner.url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={isDuplicate ? -1 : 0}
      aria-hidden={isDuplicate ? true : undefined}
      data-testid={isDuplicate ? 'partner-logo-clone' : 'partner-logo-link'}
      aria-label={`Acessar site de ${partner.name}`}
      title={`${partner.name} · ${extractHostname(partner.url)}`}
      className="group relative flex h-24 w-48 shrink-0 items-center justify-center rounded-xl border border-[#E6E8EC] bg-[#F7F8FA] px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF6B1A]/50 hover:bg-white hover:shadow-[0_12px_28px_-14px_rgba(11,11,14,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A] sm:w-52"
    >
      {imgFailed ? (
        <span className="truncate font-display text-sm font-bold text-[#0B0B0E]">
          {partner.name}
        </span>
      ) : (
        <img
          src={partner.logoUrl}
          alt={partner.name}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="max-h-12 max-w-full object-contain transition-transform duration-200 group-hover:scale-[1.04]"
        />
      )}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-md bg-[#FF6B1A]/10 text-[#D44700] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      >
        <ExternalLink className="h-3 w-3" />
      </span>
    </a>
  );
}

export function PartnersSection({ partners }: PartnersSectionProps) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);
  const posRef = useRef(0);
  const resumeTimerRef = useRef<number | null>(null);

  // Repeat base items enough times so each half-track comfortably exceeds the viewport
  const repeatedBase = useMemo(() => {
    if (partners.length === 0) return [];
    const repeatCount = Math.max(1, Math.ceil(6 / partners.length));
    const list: { partner: Partner; key: string; isClone: boolean }[] = [];
    for (let r = 0; r < repeatCount; r += 1) {
      for (const partner of partners) {
        list.push({
          partner,
          key: `${r}-${partner.id}`,
          isClone: r > 0,
        });
      }
    }
    return list;
  }, [partners]);

  useEffect(() => {
    const el = railRef.current;
    if (!el || partners.length === 0) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    posRef.current = el.scrollLeft;
    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 42;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (!pausedRef.current) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          posRef.current += speedPxPerSec * dt;
          if (posRef.current >= halfWidth) {
            posRef.current -= halfWidth;
          }
          el.scrollLeft = posRef.current;
        }
      } else {
        posRef.current = el.scrollLeft;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, [partners]);

  const handleNudge = (direction: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    pausedRef.current = true;
    const halfWidth = el.scrollWidth / 2;
    if (direction < 0 && el.scrollLeft < 260 && halfWidth > 0) {
      el.scrollLeft += halfWidth;
      posRef.current = el.scrollLeft;
    }
    el.scrollBy({ left: direction * 260, behavior: 'smooth' });
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      if (railRef.current) {
        posRef.current = railRef.current.scrollLeft;
      }
      pausedRef.current = false;
    }, 900);
  };

  return (
    <section
      id="parceiros"
      aria-labelledby="partners-heading"
      className="border-y border-[#E6E8EC] bg-white py-12 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Compact Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-display text-sm font-bold text-[#D44700]">
                Parceiros
              </span>
              <span aria-hidden="true" className="h-[2px] w-10 rounded-full bg-[#FF6B1A]" />
            </div>
            <h2
              id="partners-heading"
              className="mt-2 font-display text-xl font-extrabold tracking-tight text-[#0B0B0E] sm:text-2xl"
            >
              Marcas &amp; Parceiros
            </h2>
          </div>

          {partners.length > 0 && (
            <div className="flex items-center gap-3">
              <p className="text-xs font-medium text-[#525760]">
                Clique em uma logo para visitar o site
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleNudge(-1)}
                  aria-label="Rolar parceiros para a esquerda"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E2E5EB] bg-white text-[#0B0B0E] transition-colors hover:border-[#FF6B1A] hover:text-[#D44700] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNudge(1)}
                  aria-label="Rolar parceiros para a direita"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E2E5EB] bg-white text-[#0B0B0E] transition-colors hover:border-[#FF6B1A] hover:text-[#D44700] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Horizontal Auto-Scrolling Partners Strip */}
        {partners.length === 0 ? (
          <div
            data-testid="partners-empty-state"
            className="mt-6 rounded-2xl border border-dashed border-[#D6DAE2] bg-[#F7F8FA] px-6 py-7 text-center"
          >
            <p className="font-display text-sm font-bold text-[#0B0B0E]">
              Espaço reservado para logos de parceiros
            </p>
            <p className="mt-1 text-xs text-[#525760]">
              Acesse a Área Admin para adicionar logos e links clicáveis que aparecerão nesta faixa com rolagem automática.
            </p>
          </div>
        ) : (
          <div className="relative mt-6">
            {/* Soft horizontal edge fades */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-14"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-14"
            />

            <div
              ref={railRef}
              data-testid="partners-marquee-rail"
              onMouseEnter={() => {
                pausedRef.current = true;
              }}
              onMouseLeave={() => {
                if (railRef.current) {
                  posRef.current = railRef.current.scrollLeft;
                }
                pausedRef.current = false;
              }}
              onTouchStart={() => {
                pausedRef.current = true;
              }}
              onTouchEnd={() => {
                if (railRef.current) {
                  posRef.current = railRef.current.scrollLeft;
                }
                pausedRef.current = false;
              }}
              onFocusCapture={() => {
                pausedRef.current = true;
              }}
              onBlurCapture={() => {
                if (railRef.current) {
                  posRef.current = railRef.current.scrollLeft;
                }
                pausedRef.current = false;
              }}
              className="no-scrollbar flex overflow-x-auto py-1"
            >
              {/* Two identical halves enable seamless continuous horizontal wrap */}
              {[0, 1].map((halfIndex) => (
                <div
                  key={halfIndex}
                  className="flex shrink-0 items-center gap-4 pr-4"
                  aria-hidden={halfIndex === 1 ? true : undefined}
                >
                  {repeatedBase.map((entry) => (
                    <PartnerLogoCard
                      key={`${halfIndex}-${entry.key}`}
                      partner={entry.partner}
                      isDuplicate={halfIndex === 1 || entry.isClone}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
