import { CELL, RUNWAY_LEN, RUNWAY_EVERY, RING_FIRST, RING_EVERY } from './config.js';

const G_WAVE1 = 48;
const G_WAVE2 = 30;
const G_NOISE = 55;

function cellValue(map, random, cx) {
  let v = map.get(cx);
  if (v === undefined) { v = random(); map.set(cx, v); }
  return v;
}

export function makeTerrain(seed) {
  const random = createRandom(seed);
  const cells = new Map();
  return {
    groundY(wx) {
      const cx = Math.floor(wx / CELL);
      const f = (wx / CELL) - cx;
      const a = cellValue(cells, random, cx);
      const b = cellValue(cells, random, cx + 1);
      const h = G_WAVE1 * Math.sin(wx / 700)
        + G_WAVE2 * Math.sin(wx / 330 + 2.4)
        + G_NOISE * (a + (b - a) * f);
      return h;
    },
    color(wx) {
      const g = this.groundY(wx);
      if (g < 8) return '#6fa3c8';
      if (g > 64) return '#9c7b44';
      return '#74a63f';
    }
  };
}

export function makeRings(seed) {
  const random = createRandom(seed + 1);
  const rings = [];
  let x = RING_FIRST;
  for (let i = 0; i < 40; i += 1) {
    rings.push({
      x,
      alt: 150 + 90 * Math.sin(i / 5.2) + 35 * (random() - 0.5),
      collected: false
    });
    x += RING_EVERY + 160 * (random() - 0.5);
  }
  return rings;
}

function runwayAt(x) {
  return x % RUNWAY_EVERY < RUNWAY_LEN;
}

export function terrainAt(terrain, wx) {
  return {
    groundY: terrain.groundY(wx),
    color: terrain.color(wx),
    runway: runwayAt(wx)
  };
}
