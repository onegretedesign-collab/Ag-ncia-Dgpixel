export type EmberLayer = 'back' | 'mid' | 'front';

export interface EmberParticle {
  x: number; // normalized [0, 1]
  y: number; // normalized [0, 1]
  radius: number; // CSS px
  vy: number; // normalized units per second (negative = upward)
  vx: number; // base horizontal drift per second
  swayAmp: number; // horizontal wobble amplitude
  swayFreq: number; // rad/s
  phase: number;
  alpha: number;
  color: string;
  layer: EmberLayer;
  elongation: number; // slight directional spark streak
}

export interface ObsidianShard {
  id: string;
  x: number; // SVG 1920x1080 space
  y: number;
  scale: number;
  rotation: number;
  points: string;
  highlightPoints: string;
  glow: boolean;
  floatClass: string;
  opacity: number;
}

const EMBER_COLORS = [
  '#FFF2CC', // white-hot core spark
  '#FFB347', // bright molten gold
  '#FF7B1C', // neon orange ember
  '#FF4D00', // deep fire spark
  '#E03400', // cooling crimson coal
];

/**
 * Deterministic Mulberry32 PRNG so ember layout is reproducible across renders and tests.
 */
export function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates depth-layered drifting ember particles biased slightly toward the right-side eclipse corona
 * while sprinkling ambient sparks across the entire hero void.
 */
export function createEmberParticles(count: number, seed = 20261223): EmberParticle[] {
  const safeCount = Math.max(0, Math.floor(count));
  const rand = createSeededRng(seed);
  const particles: EmberParticle[] = [];

  for (let i = 0; i < safeCount; i++) {
    const layerRoll = rand();
    const layer: EmberLayer =
      layerRoll < 0.45 ? 'back' : layerRoll < 0.85 ? 'mid' : 'front';

    // Bias ~70% of embers around the solar eclipse zone (x: 0.42..1.0), 30% ambient across full width
    const isCoronaCluster = rand() < 0.72;
    const x = isCoronaCluster
      ? Math.min(0.99, Math.max(0.32, 0.72 + (rand() - 0.5) * 0.62))
      : rand();
    const y = rand();

    const radius =
      layer === 'back'
        ? 0.8 + rand() * 1.3
        : layer === 'mid'
          ? 1.3 + rand() * 1.9
          : 2.0 + rand() * 2.2;

    const vy =
      layer === 'back'
        ? -(0.012 + rand() * 0.018)
        : layer === 'mid'
          ? -(0.022 + rand() * 0.028)
          : -(0.032 + rand() * 0.036);

    const vx = (rand() - 0.46) * 0.012;
    const swayAmp = 0.004 + rand() * 0.012;
    const swayFreq = 0.7 + rand() * 1.6;
    const phase = rand() * Math.PI * 2;
    const alpha =
      layer === 'back'
        ? 0.35 + rand() * 0.4
        : layer === 'mid'
          ? 0.55 + rand() * 0.4
          : 0.7 + rand() * 0.28;

    const color = EMBER_COLORS[Math.floor(rand() * EMBER_COLORS.length)];
    const elongation = 1 + rand() * 1.4;

    particles.push({
      x,
      y,
      radius,
      vy,
      vx,
      swayAmp,
      swayFreq,
      phase,
      alpha,
      color,
      layer,
      elongation,
    });
  }

  return particles;
}

/**
 * Advances a single ember particle by dt seconds with gentle thermal upward drift and seamless wrap.
 */
export function stepEmberParticle(
  particle: EmberParticle,
  dt: number,
  elapsedSec: number
): EmberParticle {
  const safeDt = Math.max(0, Math.min(dt, 0.1));
  let nextY = particle.y + particle.vy * safeDt;
  let nextX =
    particle.x +
    (particle.vx + Math.cos(elapsedSec * particle.swayFreq + particle.phase) * particle.swayAmp) *
      safeDt;

  if (nextY < -0.04) {
    nextY = 1.04;
  } else if (nextY > 1.06) {
    nextY = -0.02;
  }

  if (nextX < -0.03) {
    nextX = 1.03;
  } else if (nextX > 1.03) {
    nextX = -0.03;
  }

  return {
    ...particle,
    x: nextX,
    y: nextY,
  };
}

/**
 * Curated faceted dark obsidian and molten-amber crystal shards hovering around the eclipse perimeter,
 * inspired by dramatic floating debris in cinematic dark-orange hero compositions.
 */
export function createObsidianShards(): ObsidianShard[] {
  return [
    // Prominent glowing molten crystal shard — lower-right foreground accent
    {
      id: 'shard-crystal-br',
      x: 1742,
      y: 838,
      scale: 1.18,
      rotation: 12,
      points: '0,-64 44,-14 26,64 -30,44 -48,-18',
      highlightPoints: '0,-64 44,-14 8,6 -22,-22',
      glow: true,
      floatClass: 'animate-shard-float-slow',
      opacity: 0.94,
    },
    // Secondary molten ember shard — mid-right edge
    {
      id: 'shard-crystal-mr',
      x: 1852,
      y: 678,
      scale: 0.72,
      rotation: -24,
      points: '0,-48 34,-6 14,48 -28,26 -34,-20',
      highlightPoints: '0,-48 34,-6 -2,12 -18,-18',
      glow: true,
      floatClass: 'animate-shard-float-mid',
      opacity: 0.82,
    },
    // Dark silhouetted volcanic shards drifting around right & lower eclipse perimeter
    {
      id: 'shard-dark-r1',
      x: 1790,
      y: 475,
      scale: 0.68,
      rotation: 32,
      points: '-26,-24 22,-34 38,8 6,34 -32,12',
      highlightPoints: '-26,-24 22,-34 8,-4',
      glow: false,
      floatClass: 'animate-shard-float-mid',
      opacity: 0.88,
    },
    {
      id: 'shard-dark-r2',
      x: 1858,
      y: 552,
      scale: 0.56,
      rotation: -14,
      points: '-18,-28 24,-14 30,24 -14,32 -28,0',
      highlightPoints: '-18,-28 24,-14 0,4',
      glow: false,
      floatClass: 'animate-shard-float-slow',
      opacity: 0.82,
    },
    {
      id: 'shard-dark-r3',
      x: 1695,
      y: 658,
      scale: 0.44,
      rotation: 48,
      points: '-20,-18 18,-24 28,12 -6,26 -24,4',
      highlightPoints: '-20,-18 18,-24 2,-2',
      glow: false,
      floatClass: 'animate-shard-float-fast',
      opacity: 0.78,
    },
    {
      id: 'shard-dark-br2',
      x: 1875,
      y: 928,
      scale: 0.64,
      rotation: -36,
      points: '-24,-30 28,-12 20,34 -22,22 -32,-8',
      highlightPoints: '-24,-30 28,-12 -4,8',
      glow: true,
      floatClass: 'animate-shard-float-slow',
      opacity: 0.75,
    },
    // Left-of-portrait glowing & dark debris bridging the nebula toward center-left
    {
      id: 'shard-glow-l1',
      x: 892,
      y: 668,
      scale: 0.46,
      rotation: -28,
      points: '0,-34 26,-4 10,32 -24,18 -20,-16',
      highlightPoints: '0,-34 26,-4 -2,8',
      glow: true,
      floatClass: 'animate-shard-float-mid',
      opacity: 0.76,
    },
    {
      id: 'shard-dark-l2',
      x: 978,
      y: 782,
      scale: 0.58,
      rotation: 19,
      points: '-26,-20 20,-30 34,10 2,32 -30,10',
      highlightPoints: '-26,-20 20,-30 6,-2',
      glow: false,
      floatClass: 'animate-shard-float-slow',
      opacity: 0.8,
    },
    {
      id: 'shard-dark-l3',
      x: 1036,
      y: 912,
      scale: 0.42,
      rotation: -42,
      points: '-18,-22 22,-14 18,26 -20,18',
      highlightPoints: '-18,-22 22,-14 0,0',
      glow: false,
      floatClass: 'animate-shard-float-fast',
      opacity: 0.72,
    },
    {
      id: 'shard-dark-tl',
      x: 965,
      y: 235,
      scale: 0.34,
      rotation: 27,
      points: '-16,-18 20,-12 14,22 -18,14',
      highlightPoints: '-16,-18 20,-12 2,2',
      glow: false,
      floatClass: 'animate-shard-float-mid',
      opacity: 0.62,
    },
    {
      id: 'shard-glow-tr',
      x: 1785,
      y: 245,
      scale: 0.38,
      rotation: -18,
      points: '0,-28 22,-4 8,28 -20,12',
      highlightPoints: '0,-28 22,-4 0,4',
      glow: true,
      floatClass: 'animate-shard-float-fast',
      opacity: 0.68,
    },
  ];
}
