import { CANVAS_W, CANVAS_H } from './config.js';
import { drawAircraft } from './aircraft.js';
import { drawHud } from './hud.js';

export function drawSky(ctx, w) {
  const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
  grad.addColorStop(0, '#0c3052');
  grad.addColorStop(0.55, '#7fb8ea');
  grad.addColorStop(1, '#bfe3ff');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  for (let i = 0; i < 6; i += 1) {
    const cx = ((w.x * 0.15 + i * 260) % (CANVAS_W + 220)) - 110;
    const cy = 40 + (i * 83 % 120);
    ctx.beginPath();
    ctx.ellipse(cx, cy, 50 + i * 7, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawTerrain(ctx, w) {
  const horizon = CANVAS_H / 2 + w.pitch * 260;
  const startX = Math.floor((w.x - 900) / 60) * 60;
  const endX = w.x + CANVAS_W / 0.28 + 900;
  for (let x = startX; x <= endX; x += 60) {
    const g = w.terrain.groundY(x);
    const top = horizon - g * 0.26;
    if (top > CANVAS_H + 40 || top < -40) continue;
    ctx.fillStyle = w.terrain.color(x);
    ctx.fillRect(x - w.x + CANVAS_W * 0.34 - 30, top, 66, CANVAS_H - top + 2);
    if (x % 4200 < 720) {
      ctx.fillStyle = '#9aa3a8';
      ctx.fillRect(x - w.x + CANVAS_W * 0.34 - 30, horizon - 5, 66, 10);
      ctx.fillStyle = '#d1d8e0';
      ctx.fillRect(x - w.x + CANVAS_W * 0.34 - 28, horizon - 3, 12, 6);
    }
    if (g > 8 && g < 70 && (x / 60) % 3 === 0) {
      ctx.fillStyle = '#4a6232';
      ctx.fillRect(x - w.x + CANVAS_W * 0.34 - 6, horizon - g * 0.26 - 12, 4, 12);
    }
  }
  ctx.strokeStyle = '#9fb6d6';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, horizon);
  ctx.lineTo(CANVAS_W, horizon);
  ctx.stroke();
}

export function drawRings(ctx, w) {
  const scale = 0.28;
  const cx = CANVAS_W * 0.34;
  for (const r of w.rings) {
    if (r.collected) continue;
    const dx = r.x - w.x;
    if (dx < -300 || dx > CANVAS_W / scale + 300) continue;
    const sx = cx + dx * scale;
    const sy = CANVAS_H / 2 + w.pitch * 260 - r.alt * 0.30;
    const hot = Math.abs(dx) < 260 && Math.abs(r.alt - w.altitude) < 120;
    ctx.strokeStyle = hot ? '#ffd47b' : '#7fc6ff';
    ctx.lineWidth = hot ? 4 : 2.5;
    ctx.beginPath();
    ctx.ellipse(sx, sy, 44, 24, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(sx, sy, 30, 16, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(sx - 44, sy);
    ctx.lineTo(sx - 56, sy);
    ctx.moveTo(sx + 44, sy);
    ctx.lineTo(sx + 56, sy);
    ctx.stroke();
  }
}

export function draw(ctx, w, shot, shotTime) {
  drawSky(ctx, w);
  drawTerrain(ctx, w);
  drawRings(ctx, w);
  drawAircraft(ctx, w);
  drawHud(ctx, w);
  if (shot === 'title') {
    ctx.fillStyle = 'rgba(12, 26, 44, 0.55)';
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('SKY RUN', CANVAS_W / 2, CANVAS_H / 2 - 24);
    ctx.font = '15px ui-monospace, monospace';
    ctx.fillStyle = '#cfe0f5';
    ctx.fillText('Arrows / WASD: pitch and roll   PageUp / PageDown: throttle', CANVAS_W / 2, CANVAS_H / 2 + 12);
    ctx.fillText('Fly through the rings. Watch fuel, damage and altitude.', CANVAS_W / 2, CANVAS_H / 2 + 32);
  }
  if (w.over) {
    ctx.fillStyle = 'rgba(12, 26, 44, 0.6)';
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.fillStyle = '#ff9a9a';
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(w.fuel <= 0 ? 'FUEL EXHAUSTED' : 'CRASHED', CANVAS_W / 2, CANVAS_H / 2 - 14);
    ctx.fillStyle = '#dfe8f5';
    ctx.font = '15px ui-monospace, monospace';
    ctx.fillText(`score ${Math.round(w.score)}  distance ${Math.round(w.x)} m`, CANVAS_W / 2, CANVAS_H / 2 + 14);
    ctx.fillText('press R to fly again', CANVAS_W / 2, CANVAS_H / 2 + 36);
  }
}
