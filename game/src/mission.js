// Mission system -- Sky Run.
// Sortie objectives, scoring tiers, debrief and pilot tips. Composed fresh
// for this entry; it only reads the world fields the main loop already tracks
// (rings, score, altitude, fuel, damage) and never touches the network.
export const MISSIONS = [
  { id: 'first-contact', need: 1, name: 'First contact', desc: 'Fly through one target ring.' },
  { id: 'ace', need: 5, name: 'Ace', desc: 'Collect five rings in a single sortie.' },
  { id: 'centurion', need: 20, name: 'Centurion', desc: 'Collect twenty rings in a single sortie.' },
  { id: 'high-flyer', need: 400, name: 'High flyer', desc: 'Reach an altitude of 400 metres.' },
  { id: 'clean-flight', need: 0, name: 'Clean flight', desc: 'Land with no damage and fuel to spare.' },
];

// Ring spacing used by the world generator; kept here so the briefing can
// describe the sortie without duplicating the generator's constants.
export const RING_EVERY_M = 1700;

export function ringsCollected(w) {
  return w.rings.filter((r) => r.collected).length;
}

export function peakAltitude(w) {
  return Math.max(0, Math.round(w.altitude));
}

export function missionProgress(w) {
  const collected = ringsCollected(w);
  const next = MISSIONS.find((m) => collected < m.need);
  return {
    collected,
    peak: peakAltitude(w),
    next: next ? { name: next.name, need: next.need, desc: next.desc } : null,
    complete: next === undefined,
  };
}

export function sortieRating(w) {
  const collected = ringsCollected(w);
  let rank = 'Sortie flown';
  if (w.fuel <= 0) rank = 'Fuel exhausted';
  else if (w.damage >= 100) rank = 'Crashed';
  else if (collected >= 20) rank = 'Ace of aces';
  else if (collected >= 5) rank = 'Wing commander';
  else if (collected >= 1) rank = 'Flight officer';
  return {
    rank,
    collected,
    altitude: peakAltitude(w),
    score: Math.round(w.score),
    fuel: Math.round(w.fuel),
    damage: Math.round(w.damage),
  };
}

export function debrief(w) {
  const r = sortieRating(w);
  const lines = [];
  lines.push(`Sortie debrief -- ${r.rank}`);
  lines.push(`Rings collected: ${r.collected}`);
  lines.push(`Peak altitude:   ${r.altitude} m`);
  lines.push(`Score:           ${r.score}`);
  lines.push(`Fuel remaining:  ${r.fuel}%`);
  lines.push(`Damage taken:    ${r.damage}%`);
  if (r.damage >= 100) lines.push('Verdict: airframe lost.');
  return lines.join('\n');
}

export function briefingText() {
  const names = MISSIONS.map((m) => `- ${m.name}: ${m.desc}`).join('\n');
  return `Sortie briefing\nFly the aircraft through the target rings ahead.\nManage throttle, pitch and roll; watch altitude, fuel and damage.\nObjectives:\n${names}\n`;
}

export function pilotTips() {
  return [
    'Pull up gently -- climbing too steeply bleeds speed and can stall the aircraft.',
    'Keep the target ring centered before you reach it; small corrections beat large ones.',
    'Throttle back on descent so you do not overshoot the landing threshold.',
    'Fuel drains faster at full throttle; cruise when you can afford it.',
    'Any contact with the ground inflicts damage; aim for the runway, not the dirt.',
  ];
}
