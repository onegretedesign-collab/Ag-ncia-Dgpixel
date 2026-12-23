import { useEffect, useRef } from 'react';
import {
  createEmberParticles,
  createSeededRng,
  stepEmberParticle,
  type EmberParticle,
} from '../utils/heroEmberField';

interface SmokePuff {
  x: number;
  y: number;
  r: number;
  colorInner: string;
  colorMid: string;
  alpha: number;
  scaleX: number;
  scaleY: number;
  angle: number;
}

/**
 * Pre-bakes a tiny 48x48 radial ember halo sprite once on mount so per-frame
 * rendering uses fast drawImage stamps instead of allocating gradients per particle.
 */
function createEmberSpriteCanvas(): HTMLCanvasElement {
  const sprite = document.createElement('canvas');
  sprite.width = 48;
  sprite.height = 48;
  const ctx = sprite.getContext('2d');
  if (!ctx) return sprite;

  const grad = ctx.createRadialGradient(24, 24, 0, 24, 24, 24);
  grad.addColorStop(0, 'rgba(255, 244, 206, 0.95)');
  grad.addColorStop(0.22, 'rgba(255, 168, 56, 0.65)');
  grad.addColorStop(0.52, 'rgba(255, 84, 12, 0.24)');
  grad.addColorStop(1, 'rgba(255, 48, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 48, 48);
  return sprite;
}

/**
 * Pre-bakes a rich volumetric crimson/molten-orange fiery smoke nebula once onto a
 * lightweight offscreen canvas so runtime frames stay effortless (<0.5ms drawImage).
 */
function createVolumetricNebulaCanvas(
  width: number,
  height: number,
  isMobileLayout: boolean
): HTMLCanvasElement {
  const offscreen = document.createElement('canvas');
  offscreen.width = width;
  offscreen.height = height;
  const ctx = offscreen.getContext('2d');
  if (!ctx) return offscreen;

  const rand = createSeededRng(4092026);
  const puffs: SmokePuff[] = [];
  const focusX = isMobileLayout ? 0.5 : 0.72;
  const focusY = isMobileLayout ? 0.24 : 0.52;
  const spreadX = isMobileLayout ? 1.35 : 1.18;
  const spreadY = isMobileLayout ? 0.62 : 0.94;

  // Billowing fiery crimson, burnt orange, and hot amber clouds swirling around the synchronized eclipse
  for (let i = 0; i < 86; i++) {
    const angleRing = rand() * Math.PI * 2;
    const dist = 0.06 + rand() * 0.36;
    const cx = focusX + Math.cos(angleRing) * dist * spreadX;
    const cy = focusY + Math.sin(angleRing) * dist * spreadY;
    const roll = rand();

    puffs.push({
      x: cx * width,
      y: cy * height,
      r: (0.032 + rand() * 0.11) * width,
      colorInner:
        roll < 0.18
          ? 'rgba(255, 186, 72, 0.38)'
          : roll < 0.56
            ? 'rgba(255, 92, 14, 0.3)'
            : 'rgba(176, 32, 4, 0.26)',
      colorMid: roll < 0.56 ? 'rgba(192, 40, 4, 0.13)' : 'rgba(94, 14, 0, 0.09)',
      alpha: 0.42 + rand() * 0.45,
      scaleX: 0.65 + rand() * 1.15,
      scaleY: 0.5 + rand() * 0.85,
      angle: rand() * Math.PI * 2,
    });
  }

  // Secondary billowing fire plumes trailing outward
  for (let i = 0; i < 34; i++) {
    puffs.push({
      x: (isMobileLayout ? 0.08 + rand() * 0.84 : 0.34 + rand() * 0.66) * width,
      y: (isMobileLayout ? 0.02 + rand() * 0.46 : 0.1 + rand() * 0.86) * height,
      r: (0.045 + rand() * 0.095) * width,
      colorInner: 'rgba(218, 56, 8, 0.22)',
      colorMid: 'rgba(104, 18, 2, 0.09)',
      alpha: 0.36 + rand() * 0.36,
      scaleX: 1.0 + rand() * 0.8,
      scaleY: 0.45 + rand() * 0.55,
      angle: (rand() - 0.5) * 1.4,
    });
  }

  ctx.globalCompositeOperation = 'lighter';
  for (const puff of puffs) {
    ctx.save();
    ctx.translate(puff.x, puff.y);
    ctx.rotate(puff.angle);
    ctx.scale(puff.scaleX, puff.scaleY);
    ctx.globalAlpha = puff.alpha;

    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, puff.r);
    grad.addColorStop(0, puff.colorInner);
    grad.addColorStop(0.46, puff.colorMid);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, puff.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Carve dark volumetric smoke ridges & churning embers texture for photographic depth
  ctx.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 58; i++) {
    const px = (isMobileLayout ? 0.08 + rand() * 0.84 : 0.38 + rand() * 0.6) * width;
    const py = (isMobileLayout ? 0.04 + rand() * 0.48 : 0.06 + rand() * 0.9) * height;
    const pr = (0.018 + rand() * 0.058) * width;
    const darkGrad = ctx.createRadialGradient(px, py, 0, px, py, pr);
    darkGrad.addColorStop(0, 'rgba(3, 2, 2, 0.68)');
    darkGrad.addColorStop(0.55, 'rgba(3, 2, 2, 0.28)');
    darkGrad.addColorStop(1, 'rgba(3, 2, 2, 0)');
    ctx.fillStyle = darkGrad;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine hot ember dust stippled directly into the smoke billows
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 160; i++) {
    const dx = (isMobileLayout ? rand() : 0.3 + rand() * 0.7) * width;
    const dy = rand() * height;
    const dr = 0.5 + rand() * 1.25;
    ctx.globalAlpha = 0.18 + rand() * 0.52;
    ctx.fillStyle = rand() < 0.35 ? '#FFE099' : '#FF7A1C';
    ctx.beginPath();
    ctx.arc(dx, dy, dr, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
  return offscreen;
}

/**
 * Renders the fiery crimson/amber volumetric smoke atmosphere and real-time drifting
 * ember sparks on a single hardware-friendly canvas that pauses when scrolled out of view.
 */
export function HeroEclipseBackdrop() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let isMobileLayout = window.innerWidth < 1024;
    let nebulaOffscreen = createVolumetricNebulaCanvas(640, 360, isMobileLayout);
    const emberSprite = createEmberSpriteCanvas();
    let particles: EmberParticle[] = createEmberParticles(104, 20261223);

    let width = 1;
    let height = 1;
    let dpr = 1;
    let isVisible = true;

    const syncCanvasSize = () => {
      const nextMobile = window.innerWidth < 1024;
      if (nextMobile !== isMobileLayout) {
        isMobileLayout = nextMobile;
        nebulaOffscreen = createVolumetricNebulaCanvas(640, 360, isMobileLayout);
      }
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (elapsedSec: number) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Blit pre-baked volumetric fire-smoke nebula with gentle organic breathing drift
      const driftX = Math.sin(elapsedSec * 0.24) * 14;
      const driftY = Math.cos(elapsedSec * 0.19) * 10;
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 0.95;
      ctx.drawImage(nebulaOffscreen, driftX - 24, driftY - 16, width + 48, height + 32);

      // 2. Render drifting hot sparks & glowing embers with pre-baked additive sprites
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const px = p.x * width;
        const py = p.y * height;
        const flicker = 0.74 + 0.26 * Math.sin(elapsedSec * (2.4 + p.swayFreq) + p.phase);
        const alpha = Math.min(1, p.alpha * flicker);

        if (p.radius >= 1.3) {
          const haloSize = p.radius * (p.layer === 'front' ? 9.2 : 6.4);
          ctx.globalAlpha = alpha * 0.72;
          ctx.drawImage(emberSprite, px - haloSize / 2, py - haloSize / 2, haloSize, haloSize);
        }

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(-0.18 + Math.sin(p.phase) * 0.24);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.radius * 0.85, p.radius * p.elongation, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    syncCanvasSize();
    drawFrame(0);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;
    let lastRender = performance.now();
    let elapsed = 0;
    const FRAME_INTERVAL_MS = 40; // smooth 25fps thermal drift with minimal CPU load

    const tick = (now: number) => {
      if (
        isVisible &&
        !document.hidden &&
        !reducedMotionQuery.matches &&
        now - lastRender >= FRAME_INTERVAL_MS
      ) {
        const dt = Math.min(0.08, Math.max(0.001, (now - lastRender) / 1000));
        elapsed += dt;
        particles = particles.map((p) => stepEmberParticle(p, dt, elapsed));
        drawFrame(elapsed);
        lastRender = now;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    if (!reducedMotionQuery.matches) {
      rafId = window.requestAnimationFrame(tick);
    }

    const handleResize = () => {
      syncCanvasSize();
      drawFrame(elapsed);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-testid="hero-eclipse-backdrop"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#030203]"
    >
      {/* Base deep crimson & molten orange atmospheric light field */}
      <div className="hero-nebula-base absolute inset-0" />

      {/* Pre-baked volumetric fire-smoke nebula + drifting embers canvas */}
      <canvas
        ref={canvasRef}
        data-testid="hero-ember-canvas"
        className="absolute inset-0 h-full w-full"
      />

      {/* Secondary warm volumetric radial bloom */}
      <div className="hero-nebula-bloom animate-nebula-drift-b absolute inset-0 mix-blend-screen" />
    </div>
  );
}
