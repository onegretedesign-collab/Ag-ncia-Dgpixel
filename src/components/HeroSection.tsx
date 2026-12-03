import { ArrowRight } from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';

interface HeroSectionProps {
  projects: PortfolioProject[];
}

export function HeroSection({ projects }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#000000] pt-16 pb-28 text-white sm:pt-24 sm:pb-36 lg:pt-28 lg:pb-40"
    >
      {/* Animated Floating Hero Portrait + Rotating "WEB DESIGNER" Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[#000000]"
      >
        <div className="mx-auto flex h-full w-full max-w-[1560px] origin-right -translate-y-[5%] scale-90 items-center justify-end">
          <div className="animate-hero-float relative h-full w-full">
            {/* Synchronized SVG sharing exact 1920x1080 coordinate space for both the portrait and the rotating ring */}
            <svg
              viewBox="0 0 1920 1080"
              preserveAspectRatio="xMaxYMax meet"
              data-testid="hero-rotating-ring"
              className="h-full w-full opacity-45 sm:opacity-65 md:opacity-90 lg:opacity-100"
            >
              <defs>
                {/* Circle path centered on the portrait ring (cx=1380, cy=564, r=381) */}
                <path
                  id="hero-ring-band"
                  d="M 1380,564 m -381,0 a 381,381 0 1,1 762,0 a 381,381 0 1,1 -762,0"
                />
                {/* Text baseline centered inside the 61px ring band */}
                <path
                  id="hero-ring-text-path"
                  d="M 1380,564 m -371,0 a 371,371 0 1,1 742,0 a 371,371 0 1,1 -742,0"
                />
                {/* Smooth bottom fade so lifting the portrait blends seamlessly into the pure black backdrop */}
                <linearGradient id="hero-portrait-bottom-fade" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="white" />
                  <stop offset="88%" stopColor="white" />
                  <stop offset="100%" stopColor="black" />
                </linearGradient>
                <mask id="hero-portrait-fade-mask">
                  <rect x="0" y="0" width="1920" height="1080" fill="url(#hero-portrait-bottom-fade)" />
                </mask>
                {/* Mask that hides the top arc of the rotating ring behind the head & sunglasses */}
                <mask id="hero-head-occlusion-mask">
                  <rect x="0" y="0" width="1920" height="1080" fill="white" />
                  <path
                    d="M 1134,402 L 1137,325 C 1150,150 1245,82 1365,82 C 1485,82 1545,155 1561,260 L 1573,305 L 1625,332 L 1632,354 L 1380,460 Z"
                    fill="black"
                  />
                </mask>
              </defs>

              <image
                href="/assets/hero-portrait.png"
                x="0"
                y="0"
                width="1920"
                height="1080"
                preserveAspectRatio="none"
                mask="url(#hero-portrait-fade-mask)"
                data-testid="hero-static-banner"
              />

              <g mask="url(#hero-head-occlusion-mask)">
                <g className="animate-hero-ring-spin">
                  <use
                    href="#hero-ring-band"
                    fill="none"
                    stroke="#E85C1F"
                    strokeWidth="61"
                  />
                  <text
                    fill="#FFFFFF"
                    fontSize="33"
                    fontWeight="700"
                    letterSpacing="1.6px"
                    className="font-display"
                  >
                    <textPath
                      href="#hero-ring-text-path"
                      startOffset="0%"
                      textLength="2331"
                      lengthAdjust="spacing"
                    >
                      WEB DESIGNER &#8211; WEB DESIGNER &#8211; WEB DESIGNER &#8211; WEB DESIGNER &#8211; WEB DESIGNER &#8211; WEB DESIGNER &#8211;&#160;
                    </textPath>
                  </text>
                </g>
              </g>
            </svg>
          </div>
        </div>

        {/* Left-to-right readability gradient: protects text on smaller screens while leaving the right portrait 100% crisp */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#000000] via-[#000000]/80 to-transparent lg:via-[#000000]/35" />

        {/* Subtle bottom transition toward the curved white wave divider */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#000000]/75 to-transparent" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-xl lg:max-w-[600px]">
          <p className="mb-4 text-sm font-medium tracking-wide text-[#FF8433]">
            Agência de Engenharia Digital · Sites &amp; Aplicativos
          </p>

          <h1 className="font-display text-[clamp(2.5rem,4.8vw,4.15rem)] font-extrabold leading-[1.06] tracking-tight text-white [text-wrap:balance]">
            Construa sua{' '}
            <span className="text-[#FF6B1A]">Presença Digital</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#D4D7E0] sm:text-lg">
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
              className="inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/20 bg-[#08080C]/70 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-150 hover:border-[#FF6B1A]/60 hover:bg-[#0B0B10]/90"
            >
              <span>Explorar Portfólio</span>
            </a>
          </div>

          {/* Quiet proof metrics aligned on the left so the right side of the banner stays completely unobstructed */}
          <div className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-white/12 pt-7 sm:mt-14">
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
