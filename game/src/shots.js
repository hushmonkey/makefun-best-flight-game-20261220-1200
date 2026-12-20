import { STEP } from './config.js';
import { resetWorld, step } from './world.js';

const START_STEPS = 150;
const PLAY_STEPS = 780;
const END_LIMIT_STEPS = 12000;

const HORIZON_PLAY = 0.55;
const HORIZON_END = 0.2;

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

function ringBearing(w) {
  const r = w.nearestRing;
  if (!r) return 0;
  return Math.atan2(r.alt - w.altitude, r.x - w.x);
}

// Deterministic autopilot used only to stage screenshot frames. Runs the real
// game forward a fixed number of fixed-step updates from a fresh world, so the
// same seed always paints the same frame.
export function pilotInput(w, horizon) {
  const pitchCmd = horizon === HORIZON_PLAY
    ? clamp((w.nearestRing ? w.nearestRing.alt - w.altitude : 0) / 260, -0.45, 0.45)
    : clamp((w.nearestRing ? w.nearestRing.alt - w.altitude : 0) / 340, -0.3, 0.3);
  const rollCmd = horizon === HORIZON_PLAY
    ? clamp(ringBearing(w) / 0.9 + 0.14 * Math.sin(w.frames / 50), -0.35, 0.35)
    : clamp(ringBearing(w) / 1.1, -0.25, 0.25);
  const throttleCmd = horizon === HORIZON_PLAY
    ? clamp(0.62 + (w.nearestRing ? w.nearestRing.alt - w.altitude : 0) / 400, 0.45, 0.8)
    : clamp(0.55 + (w.nearestRing ? w.nearestRing.alt - w.altitude : 0) / 500, 0.4, 0.75);
  return { pitch: pitchCmd, roll: rollCmd, throttle: throttleCmd };
}

export function stageShot(name, world) {
  resetWorld(world);
  let steps = START_STEPS;
  let horizon = HORIZON_PLAY;
  if (name === 'play') { steps = PLAY_STEPS; horizon = HORIZON_PLAY; }
  if (name === 'end') { steps = END_LIMIT_STEPS; horizon = HORIZON_END; }
  for (let i = 0; i < steps && !world.over; i += 1) {
    step(world, pilotInput(world, horizon), STEP);
  }
  return world.over ? 'over' : name === 'title' ? 'title' : 'play';
}
