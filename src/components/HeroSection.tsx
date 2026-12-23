import { ArrowRight } from 'lucide-react';
import { useMemo } from 'react';
import type { PortfolioProject } from '../types/portfolio';
import { createObsidianShards } from '../utils/heroEmberField';
import { HeroEclipseBackdrop } from './HeroEclipseBackdrop';

interface HeroSectionProps {
  projects: PortfolioProject[];
}

export function HeroSection({ projects }: HeroSectionProps) {
  const shards = useMemo(() => createObsidianShards(), []);
  const backgroundShards = useMemo(
    () => shards.filter((s) => s.id !== 'shard-crystal-br' && s.id !== 'shard-crystal-mr'),
    [shards]
  );
  const foregroundShards = useMemo(
    () => shards.filter((s) => s.id === 'shard-crystal-br' || s.id === 'shard-crystal-mr'),
    [shards]
  );

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#030203] pt-16 pb-28 text-white sm:pt-24 sm:pb-36 lg:pt-28 lg:pb-40"
    >
      {/* Fiery Solar-Eclipse Nebula, Drifting Embers & Floating Portrait Assembly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[#030203]"
      >
        {/* Layer 1: Volumetric fiery crimson/orange smoke clouds + real-time embers canvas */}
        <HeroEclipseBackdrop />

        {/* Layer 2: Synchronized 1920x1080 Eclipse Halo, Obsidian Shards, Portrait & Rotating Ring */}
        <div className="mx-auto flex h-full w-full max-w-[1560px] origin-right -translate-y-[5%] scale-90 items-center justify-end">
          <div className="animate-hero-float relative h-full w-full">
            <svg
              viewBox="0 0 1920 1080"
              preserveAspectRatio="xMaxYMax meet"
              data-testid="hero-rotating-ring"
              className="h-full w-full opacity-55 sm:opacity-75 md:opacity-95 lg:opacity-100"
            >
              <defs>
                {/* Blazing solar-eclipse ring gradients (white-hot solar core tapering to molten orange) */}
                <linearGradient id="hero-eclipse-core-grad" x1="0" y1="0" x2="0.15" y2="1">
                  <stop offset="0%" stopColor="#FFFBE8" />
                  <stop offset="28%" stopColor="#FFC25C" />
                  <stop offset="62%" stopColor="#FF6B1A" />
                  <stop offset="100%" stopColor="#FF3D00" />
                </linearGradient>

                {/* Synchronized radial solar corona centered on (1380, 564), peaking cleanly past the rotating ring (r=411.5 / 590 ≈ 69.8%) */}
                <radialGradient id="hero-eclipse-radial-corona" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#050202" stopOpacity="0.88" />
                  <stop offset="53%" stopColor="#080202" stopOpacity="0.78" />
                  <stop offset="58.5%" stopColor="#FF6B1A" stopOpacity="0.58" />
                  <stop offset="60.5%" stopColor="#FFAE34" stopOpacity="0.44" />
                  <stop offset="66%" stopColor="#FF5900" stopOpacity="0.72" />
                  <stop offset="70.2%" stopColor="#FFF0C2" stopOpacity="1" />
                  <stop offset="72.2%" stopColor="#FF8A24" stopOpacity="0.95" />
                  <stop offset="76.5%" stopColor="#FF5200" stopOpacity="0.58" />
                  <stop offset="83.5%" stopColor="#B82400" stopOpacity="0.26" />
                  <stop offset="92%" stopColor="#520D00" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#030203" stopOpacity="0" />
                </radialGradient>

                {/* Radial flare ray gradient extending past the rotating ring outer rim */}
                <linearGradient id="hero-solar-ray-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFF3C4" stopOpacity="0" />
                  <stop offset="22%" stopColor="#FF9A2E" stopOpacity="0.28" />
                  <stop offset="62%" stopColor="#FF6B1A" stopOpacity="0.52" />
                  <stop offset="100%" stopColor="#FFF6D6" stopOpacity="0.85" />
                </linearGradient>

                {/* Molten crystal shard & dark obsidian shard fills */}
                <linearGradient id="hero-shard-molten" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFD88A" />
                  <stop offset="28%" stopColor="#FF6A14" />
                  <stop offset="68%" stopColor="#7A1804" />
                  <stop offset="100%" stopColor="#120504" />
                </linearGradient>

                <linearGradient id="hero-shard-molten-facet" x1="0" y1="0" x2="0.8" y2="1">
                  <stop offset="0%" stopColor="#FFF4D1" stopOpacity="0.96" />
                  <stop offset="55%" stopColor="#FF7E24" stopOpacity="0.68" />
                  <stop offset="100%" stopColor="#5C1202" stopOpacity="0.1" />
                </linearGradient>

                <radialGradient id="hero-shard-aura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FF7A1A" stopOpacity="0.48" />
                  <stop offset="55%" stopColor="#FF4800" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#FF4800" stopOpacity="0" />
                </radialGradient>

                <linearGradient id="hero-shard-obsidian" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#26130D" />
                  <stop offset="42%" stopColor="#0B0708" />
                  <stop offset="100%" stopColor="#040304" />
                </linearGradient>

                <linearGradient id="hero-shard-obsidian-rim" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FF7B1F" stopOpacity="0.56" />
                  <stop offset="100%" stopColor="#2A0B04" stopOpacity="0.06" />
                </linearGradient>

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

                {/* Mask that hides the top arc of the rotating ring behind the head & sunglasses */}
                <mask id="hero-head-occlusion-mask">
                  <rect x="0" y="0" width="1920" height="1080" fill="white" />
                  <path
                    d="M 1134,402 L 1137,325 C 1150,150 1245,82 1365,82 C 1485,82 1545,155 1561,260 L 1573,305 L 1625,332 L 1632,354 L 1380,460 Z"
                    fill="black"
                  />
                </mask>
              </defs>

              {/* Synchronized Solar-Eclipse Circle & Radiating Corona behind the portrait & rotating ring */}
              <g data-testid="hero-solar-eclipse-ring">
                {/* Wide concentric solar corona centered at (1380, 564) glowing past the rotating ring */}
                <circle
                  cx="1380"
                  cy="564"
                  r="590"
                  fill="url(#hero-eclipse-radial-corona)"
                  className="animate-eclipse-pulse"
                />

                {/* Subtle solar corona flare rays rotating in exact sync around (1380, 564) and protruding beyond r=412 */}
                <g className="animate-hero-ring-spin" opacity="0.58">
                  {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                    <polygon
                      key={deg}
                      points="1380,14 1396,154 1364,154"
                      fill="url(#hero-solar-ray-grad)"
                      transform={`rotate(${deg} 1380 564)`}
                      opacity={deg % 60 === 0 ? 0.55 : 0.3}
                    />
                  ))}
                </g>

                {/* Crisp blazing outer solar filament kissing & protruding beyond the rotating ring outer rim (r=411.5 -> 414) */}
                <circle
                  cx="1380"
                  cy="564"
                  r="414"
                  fill="none"
                  stroke="url(#hero-eclipse-core-grad)"
                  strokeWidth="5.5"
                  opacity="0.98"
                />

                {/* White-hot incandescent outer edge highlight */}
                <circle
                  cx="1380"
                  cy="564"
                  r="414"
                  fill="none"
                  stroke="#FFFBE8"
                  strokeWidth="2.2"
                  opacity="0.88"
                />

                {/* Inner backlit solar rim glowing softly along the inner edge of the rotating ring (r=350.5 -> 349) */}
                <circle
                  cx="1380"
                  cy="564"
                  r="349"
                  fill="none"
                  stroke="#FFB84D"
                  strokeWidth="3"
                  opacity="0.62"
                />
              </g>

              {/* Background floating obsidian & ember shards hovering around the eclipse */}
              <g data-testid="hero-obsidian-shards">
                {backgroundShards.map((shard) => (
                  <g key={shard.id} className={shard.floatClass} opacity={shard.opacity}>
                    <g
                      transform={`translate(${shard.x} ${shard.y}) rotate(${shard.rotation}) scale(${shard.scale})`}
                    >
                      {shard.glow && (
                        <circle cx="0" cy="0" r="68" fill="url(#hero-shard-aura)" />
                      )}
                      <polygon
                        points={shard.points}
                        fill={shard.glow ? 'url(#hero-shard-molten)' : 'url(#hero-shard-obsidian)'}
                        stroke={shard.glow ? '#FFB852' : '#FF6B1A'}
                        strokeOpacity={shard.glow ? 0.88 : 0.24}
                        strokeWidth="1.4"
                      />
                      <polygon
                        points={shard.highlightPoints}
                        fill={
                          shard.glow
                            ? 'url(#hero-shard-molten-facet)'
                            : 'url(#hero-shard-obsidian-rim)'
                        }
                      />
                    </g>
                  </g>
                ))}
              </g>

              {/* Original founder portrait — 100% preserved with pre-feathered studio alpha matte */}
              <image
                href="/assets/hero-portrait-masked.png"
                x="0"
                y="0"
                width="1920"
                height="1080"
                preserveAspectRatio="none"
                data-testid="hero-static-banner"
              />

              {/* Preserved rotating orange "WEB DESIGNER" ring */}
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

              {/* Foreground molten-crystal shards hovering off the lower-right shoulder edge */}
              <g>
                {foregroundShards.map((shard) => (
                  <g key={shard.id} className={shard.floatClass} opacity={shard.opacity}>
                    <g
                      transform={`translate(${shard.x} ${shard.y}) rotate(${shard.rotation}) scale(${shard.scale})`}
                    >
                      <circle cx="0" cy="0" r="82" fill="url(#hero-shard-aura)" />
                      <polygon
                        points={shard.points}
                        fill="url(#hero-shard-molten)"
                        stroke="#FFD27A"
                        strokeOpacity="0.92"
                        strokeWidth="1.6"
                      />
                      <polygon
                        points={shard.highlightPoints}
                        fill="url(#hero-shard-molten-facet)"
                      />
                    </g>
                  </g>
                ))}
              </g>
            </svg>
          </div>
        </div>

        {/* Left-to-right readability gradient: protects hero copy contrast while keeping the fiery eclipse radiant */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#030203] via-[#030203]/82 to-transparent lg:via-[#030203]/45" />

        {/* Subtle bottom transition toward the curved white wave divider */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#030203]/80 to-transparent" />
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
