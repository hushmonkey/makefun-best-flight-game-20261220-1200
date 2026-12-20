import { CANVAS_W, CANVAS_H } from './config.js';
import { createWorld, resetWorld, step } from './world.js';
import { bindInput, readInput } from './input.js';
import { draw } from './render.js';
import { drawInstruments, horizonHint } from './flight.js';
import { sortieRating, briefingText } from './mission.js';
import { stageShot } from './shots.js';

const canvas = document.createElement('canvas');
canvas.width = CANVAS_W;
canvas.height = CANVAS_H;
document.body.appendChild(canvas);
const ctx = canvas.getContext('2d');

const params = new URLSearchParams(location.search);
const shot = params.get('shot') || null;
const seed = Number(params.get('seed') || 7);

bindInput();
const world = createWorld(seed);

if (shot) {
  // Screenshot mode: stage one deterministic frame and draw it once, then stop.
  const screen = stageShot(shot, world);
  draw(ctx, world, shot, 0);
  drawInstruments(ctx, world);
} else {
  let last = null;
  function frame(now) {
    if (!last) last = now;
    const dt = Math.min(0.12, (now - last) / 1000);
    last = now;
    step(world, readInput(), dt);
    draw(ctx, world, null, 0);
    drawInstruments(ctx, world);
    if (!world.over) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

window.addEventListener('keydown', (e) => {
  if (!shot && e.key === 'r' && world.over) resetWorld(world);
});
