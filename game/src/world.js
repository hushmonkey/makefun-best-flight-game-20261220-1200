import { createRandom } from './random.js';
import { makeTerrain, makeRings } from './terrain.js';
import {
  DRAG, THRUST_MAX, PITCH_RATE, ROLL_RATE, PITCH_LIMIT, ROLL_LIMIT,
  GRAVITY, LIFT, FUEL_DRAIN, DAMAGE_RATE, MIN_CLEARANCE, WORLD_SPEED_SCALE,
  MAX_SPEED, RUNWAY_EVERY, RUNWAY_LEN
} from './config.js';

export function createWorld(seed) {
  const random = createRandom(seed);
  return {
    seed,
    x: 0,
    speed: 120,
    altitude: 220,
    pitch: 0,
    roll: 0,
    heading: 0,
    throttle: 0.6,
    fuel: 100,
    damage: 0,
    score: 0,
    frames: 0,
    over: false,
    nearestRing: null,
    terrain: makeTerrain(seed),
    rings: makeRings(seed)
  };
}

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

export function resetWorld(w) {
  w.x = 0;
  w.speed = 120;
  w.altitude = 220;
  w.pitch = 0;
  w.roll = 0;
  w.heading = 0;
  w.throttle = 0.6;
  w.fuel = 100;
  w.damage = 0;
  w.score = 0;
  w.frames = 0;
  w.over = false;
  w.nearestRing = null;
  w.terrain = makeTerrain(w.seed);
  w.rings = makeRings(w.seed);
}

export function step(w, cmd, dt) {
  if (w.over) return;
  const pitchCmd = clamp(cmd.pitch, -PITCH_LIMIT, PITCH_LIMIT);
  const rollCmd = clamp(cmd.roll, -ROLL_LIMIT, ROLL_LIMIT);
  w.pitch += (pitchCmd - w.pitch) * PITCH_RATE * dt;
  w.roll += (rollCmd - w.roll) * ROLL_RATE * dt;
  const drag = DRAG * w.speed * w.speed;
  const accel = w.throttle * THRUST_MAX - drag - w.pitch * LIFT * 0.45;
  w.speed = Math.max(28, Math.min(MAX_SPEED, w.speed + accel * dt));
  w.altitude += w.speed * Math.sin(w.pitch) * dt;
  w.heading = (w.heading + w.roll * 30 * dt) % 360;
  if (w.heading < 0) w.heading += 360;
  w.fuel = Math.max(0, w.fuel - FUEL_DRAIN * w.throttle * dt);
  w.x += w.speed * WORLD_SPEED_SCALE * dt;
  const g = w.terrain.groundY(w.x);
  const clearance = w.altitude - g;
  if (clearance < MIN_CLEARANCE) {
    w.damage = Math.min(100, w.damage + DAMAGE_RATE * dt * (MIN_CLEARANCE - clearance) / MIN_CLEARANCE);
    if (clearance < -2) w.over = true;
  }
  if (w.speed > MAX_SPEED - 6) w.damage = Math.min(100, w.damage + 0.5 * dt);
  let nearest = null;
  for (const r of w.rings) {
    if (!r.collected && r.x > w.x - 70 && (nearest === null || r.x < nearest.x)) nearest = r;
  }
  w.nearestRing = nearest;
  if (nearest && Math.abs(nearest.x - w.x) < 46 && Math.abs(w.altitude - nearest.alt) < 52) {
    nearest.collected = true;
    w.score += 50;
    w.fuel = Math.min(100, w.fuel + 20);
  }
  if (w.fuel <= 0 || w.damage >= 100) w.over = true;
  w.frames += 1;
}
