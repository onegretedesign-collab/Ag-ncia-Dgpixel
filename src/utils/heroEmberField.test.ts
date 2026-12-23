import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createSeededRng,
  createEmberParticles,
  stepEmberParticle,
  createObsidianShards,
} from './heroEmberField';

test('createSeededRng produces deterministic normalized sequence in [0, 1)', () => {
  const rngA = createSeededRng(12345);
  const rngB = createSeededRng(12345);

  for (let i = 0; i < 12; i++) {
    const a = rngA();
    const b = rngB();
    assert.equal(a, b);
    assert.ok(a >= 0 && a < 1);
  }
});

test('createEmberParticles generates balanced depth-layered upward embers', () => {
  const embers = createEmberParticles(60, 999);
  assert.equal(embers.length, 60);

  const layers = new Set(embers.map((e) => e.layer));
  assert.ok(layers.has('back'));
  assert.ok(layers.has('mid'));
  assert.ok(layers.has('front'));

  for (const ember of embers) {
    assert.ok(ember.x >= 0 && ember.x <= 1);
    assert.ok(ember.y >= 0 && ember.y <= 1);
    assert.ok(ember.vy < 0, 'embers should drift upward');
    assert.ok(ember.radius > 0);
    assert.ok(ember.alpha > 0 && ember.alpha <= 1);
  }
});

test('stepEmberParticle moves upward and wraps cleanly across vertical bounds', () => {
  const base = createEmberParticles(1, 42)[0];
  const nearTop = { ...base, y: 0.001, vy: -0.5, x: 0.5, vx: 0, swayAmp: 0 };
  const stepped = stepEmberParticle(nearTop, 0.1, 1.0);
  assert.equal(stepped.y, 1.04, 'ember exiting top wraps back below the bottom edge');

  const mid = { ...base, y: 0.5, vy: -0.1, x: 0.5, vx: 0, swayAmp: 0 };
  const steppedMid = stepEmberParticle(mid, 0.1, 1.0);
  assert.ok(Math.abs(steppedMid.y - 0.49) < 1e-6);
});

test('createObsidianShards returns curated glowing and dark faceted shards', () => {
  const shards = createObsidianShards();
  assert.ok(shards.length >= 8);
  assert.ok(shards.some((s) => s.glow), 'includes molten ember-lit crystal shards');
  assert.ok(shards.some((s) => !s.glow), 'includes dark silhouetted obsidian shards');
});
