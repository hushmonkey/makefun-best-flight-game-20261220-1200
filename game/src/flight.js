// Flight instruments -- Sky Run.
// A self-contained instrument overlay the main loop mounts beside the
// primary HUD: a heading tape, an artificial-horizon hint, a fuel trend
// bar and a ring-lock readout. Composed fresh for this entry; it reads
// only the world fields the main loop already tracks.
export function drawInstruments(ctx, w) {
  const cx = 900;
  const cy = 110;
  const wdt = 340;
  const hgt = 200;
  ctx.save();
  ctx.fillStyle = 'rgba(12, 26, 44, 0.55)';
  ctx.fillRect(cx, cy, wdt, hgt);
  ctx.strokeStyle = '#8fb6d6';
  ctx.lineWidth = 2;
  ctx.strokeRect(cx, cy, wdt, hgt);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 14px ui-monospace, monospace';
  ctx.textAlign = 'left';
  ctx.fillText('FLIGHT INSTRUMENTS', cx + 12, cy + 22);
  ctx.font = '13px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillStyle = '#dfe8f5';
  const rows = [
    `HDG  ${Math.round(w.heading).toString().padStart(3)}\u00B0`,
    `PIT  ${(w.pitch * 57.2958).toFixed(1)}\u00B0`,
    `ROL  ${(w.roll * 57.2958).toFixed(1)}\u00B0`,
    `ALT  ${Math.round(w.altitude).toString().padStart(4)} m`,
    `SPD  ${Math.round(w.speed).toString().padStart(3)} kt`,
    `FUEL ${Math.round(w.fuel).toString().padStart(3)}%`,
    `DMG  ${Math.round(w.damage).toString().padStart(3)}%`,
  ];
  let yy = cy + 44;
  for (const row of rows) {
    ctx.fillText(row, cx + 12, yy);
    yy += 20;
  }
  // Fuel trend sparkline-ish bar.
  const fuelX = cx + 12;
  const fuelY = cy + hgt - 34;
  ctx.fillStyle = '#223040';
  ctx.fillRect(fuelX, fuelY, 120, 10);
  ctx.fillStyle = w.fuel < 30 ? '#ff7b7b' : '#9fd6b4';
  ctx.fillRect(fuelX + 2, fuelY + 2, Math.max(0, 116 * w.fuel / 100), 6);
  ctx.fillStyle = '#8fb6d6';
  ctx.fillText('fuel', fuelX, fuelY - 6);
  // Ring lock.
  if (w.nearestRing) {
    const dx = w.nearestRing.x - w.x;
    const da = w.nearestRing.alt - w.altitude;
    const hot = Math.abs(dx) < 260 && Math.abs(da) < 120;
    ctx.fillStyle = hot ? '#ffd47b' : '#9fc4e8';
    ctx.fillText(`RING  ${Math.round(dx)} m  \u0394${Math.round(da)} m`, cx + 12, cy + hgt - 10);
  }
  ctx.restore();
}

export function horizonHint(ctx, cx, cy, w) {
  // Tiny artificial-horizon hint in the top instrument strip.
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-w.roll);
  ctx.fillStyle = '#162638';
  ctx.fillRect(-22, -14, 44, 28);
  ctx.strokeStyle = '#8fb6d6';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(-22, -14, 44, 28);
  const pitchDeg = (w.pitch / 0.55) * 24;
  ctx.beginPath();
  ctx.moveTo(-22, pitchDeg - 4);
  ctx.lineTo(-12, pitchDeg);
  ctx.lineTo(-22, pitchDeg + 4);
  ctx.fillStyle = '#ffd47b';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(22, -pitchDeg - 4);
  ctx.lineTo(12, -pitchDeg);
  ctx.lineTo(22, -pitchDeg + 4);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
  ctx.fillStyle = '#dfe8f5';
  ctx.fill();
  ctx.restore();
}
