import { CANVAS_W, CANVAS_H } from './config.js';

function bar(ctx, x, y, w, h, value, color, warn) {
  ctx.fillStyle = '#223040';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = value < 30 && warn ? '#ff7b7b' : color;
  ctx.fillRect(x + 2, y + 2, Math.max(0, (w - 4) * value / 100), h - 4);
}

export function drawHud(ctx, w) {
  const cx = CANVAS_W / 2;
  const cy = CANVAS_H / 2 + 90;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-w.roll * 0.9);
  ctx.fillStyle = '#162638';
  ctx.fillRect(-46, -26, 92, 52);
  ctx.strokeStyle = '#8fb6d6';
  ctx.lineWidth = 2;
  ctx.strokeRect(-46, -26, 92, 52);
  const pitchDeg = (w.pitch / 0.5) * 40;
  ctx.beginPath();
  ctx.moveTo(-46, pitchDeg - 6);
  ctx.lineTo(-34, pitchDeg);
  ctx.lineTo(-46, pitchDeg + 6);
  ctx.fillStyle = '#ffd47b';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(46, -pitchDeg - 6);
  ctx.lineTo(34, -pitchDeg);
  ctx.lineTo(46, -pitchDeg + 6);
  ctx.fill();
  const rollRad = w.roll;
  ctx.beginPath();
  ctx.moveTo(Math.cos(rollRad) * -40, Math.sin(rollRad) * -40);
  ctx.lineTo(Math.cos(rollRad) * 40, Math.sin(rollRad) * 40);
  ctx.strokeStyle = '#dfe8f5';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#dfe8f5';
  ctx.beginPath();
  ctx.arc(0, 0, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.font = '13px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#dfe8f5';
  const vs = w.speed * Math.sin(w.pitch);
  const lines = [
    `ALT  ${Math.round(w.altitude).toString().padStart(4)} m`,
    `SPD  ${Math.round(w.speed).toString().padStart(3)} kt`,
    `HDG  ${Math.round(w.heading).toString().padStart(3)}\u00B0`,
    `V/S  ${(vs >= 0 ? '+' : '') + vs.toFixed(0)} m/s`,
    `FUEL ${Math.round(w.fuel).toString().padStart(3)}%`,
    `DMG  ${Math.round(w.damage).toString().padStart(3)}%`,
    `THR  ${Math.round(w.throttle * 100).toString().padStart(3)}%`,
    `SCORE ${Math.round(w.score)}`
  ];
  let yy = 10;
  for (const line of lines) {
    ctx.fillText(line, 10, yy);
    yy += 19;
  }
  if (w.nearestRing) {
    const dx = w.nearestRing.x - w.x;
    const da = w.nearestRing.alt - w.altitude;
    const hot = Math.abs(dx) < 260 && Math.abs(da) < 120;
    ctx.fillStyle = hot ? '#ffd47b' : '#9fc4e8';
    ctx.fillText(`RING  ${Math.round(dx)} m  \u0394 ${Math.round(da)} m`, 10, yy + 6);
    if (hot) ctx.fillText('TARGET AHEAD', 10, yy + 26);
  }
  ctx.fillStyle = '#7fb2d6';
  ctx.fillRect(10, CANVAS_H - 24, 210, 2);
  ctx.fillStyle = '#dfe8f5';
  ctx.fillText('throttle', 10, CANVAS_H - 30);
  bar(ctx, 10, CANVAS_H - 22, 210, 10, w.throttle * 100, '#9fd6b4', false);
}
