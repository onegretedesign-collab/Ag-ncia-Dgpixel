import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Partner } from '../types/portfolio';
import { extractHostname } from '../utils/portfolioLogic';

interface PartnersSectionProps {
  partners: Partner[];
}

function PartnerLogoItem({ partner }: { partner: Partner }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <a
      href={partner.url}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="partner-logo-link"
      aria-label={`Acessar site de ${partner.name}`}
      title={`${partner.name} · ${extractHostname(partner.url)}`}
      className="group inline-flex shrink-0 items-center justify-center px-3 py-2 transition-transform duration-200 hover:-translate-y-0.5 hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF6B1A]"
    >
      {imgFailed ? (
        <span className="font-display text-base font-bold text-[#0B0B0E]">
          {partner.name}
        </span>
      ) : (
        <img
          src={partner.logoUrl}
          alt={partner.name}
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className={`h-auto w-auto object-contain opacity-95 transition-opacity duration-200 group-hover:opacity-100 ${
            partner.size === 'lg'
              ? 'max-h-[112px] max-w-[230px] sm:max-h-[128px] sm:max-w-[260px]'
              : 'max-h-[78px] max-w-[210px] sm:max-h-[88px] sm:max-w-[250px]'
          }`}
        />
      )}
    </a>
  );
}

export function PartnersSection({ partners }: PartnersSectionProps) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [hasOverflow, setHasOverflow] = useState(false);

  useEffect(() => {
    const checkOverflow = () => {
      const el = railRef.current;
      if (!el) return;
      setHasOverflow(el.scrollWidth > el.clientWidth + 4);
    };

    checkOverflow();
    window.addEventListener('resize', checkOverflow);
    return () => window.removeEventListener('resize', checkOverflow);
  }, [partners]);

  const handleScroll = (direction: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 280, behavior: 'smooth' });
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
              {hasOverflow && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleScroll(-1)}
                    aria-label="Rolar parceiros para a esquerda"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E2E5EB] bg-white text-[#0B0B0E] transition-colors hover:border-[#FF6B1A] hover:text-[#D44700] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleScroll(1)}
                    aria-label="Rolar parceiros para a direita"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E2E5EB] bg-white text-[#0B0B0E] transition-colors hover:border-[#FF6B1A] hover:text-[#D44700] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B1A]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Clean Horizontal Static Strip — Pure Transparent PNG Logos (No Background Box) */}
        {partners.length === 0 ? (
          <div
            data-testid="partners-empty-state"
            className="mt-6 rounded-2xl border border-dashed border-[#D6DAE2] bg-[#F7F8FA] px-6 py-7 text-center"
          >
            <p className="font-display text-sm font-bold text-[#0B0B0E]">
              Espaço reservado para logos de parceiros
            </p>
            <p className="mt-1 text-xs text-[#525760]">
              Acesse a Área Admin para adicionar logos e links clicáveis que aparecerão nesta faixa.
            </p>
          </div>
        ) : (
          <div
            ref={railRef}
            data-testid="partners-strip"
            className={`no-scrollbar mt-8 flex items-center gap-10 overflow-x-auto py-2 sm:gap-16 lg:gap-24 ${
              hasOverflow ? 'justify-start' : 'justify-around'
            }`}
          >
            {partners.map((partner) => (
              <PartnerLogoItem key={partner.id} partner={partner} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
