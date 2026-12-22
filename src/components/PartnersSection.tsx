import { useState } from 'react';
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
              ? 'max-h-[96px] max-w-[190px] sm:max-h-[112px] sm:max-w-[215px]'
              : 'max-h-[68px] max-w-[195px] sm:max-h-[78px] sm:max-w-[225px]'
          }`}
        />
      )}
    </a>
  );
}

export function PartnersSection({ partners }: PartnersSectionProps) {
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
            <p className="text-xs font-medium text-[#525760]">
              Clique em uma logo para visitar o site
            </p>
          )}
        </div>

        {/* Clean Responsive Showcase — Pure Transparent PNG Logos (Zero Clipping) */}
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
            data-testid="partners-strip"
            className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-8 px-2 py-3 sm:gap-x-10 lg:justify-between lg:gap-x-8"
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
