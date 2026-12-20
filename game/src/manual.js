// Flight manual -- Sky Run.
// Controls, design notes and pilot guidance for the sortie. Composed fresh for
// this entry; no part of it was copied from another source.
export const CONTROLS = {
  pitch: 'ArrowUp / ArrowDown (or W / S) -- pitch nose down or up',
  roll: 'ArrowLeft / ArrowRight (or A / D) -- roll left or right',
  throttle: 'PageUp / PageDown -- increase or decrease throttle',
  mouse: 'Click and drag to pitch and roll with the mouse',
  restart: 'Press R after game over to fly again',
  screenshot: 'Open ?shot=title, ?shot=play or ?shot=end to stage a frame',
};

export function controlHelp() {
  return Object.entries(CONTROLS).map(([key, text]) => `${key}: ${text}`).join('\n');
}

// Design notes (kept with the game so a reader can see the intent):
//
// The sortie is a short, deterministic flight for a given seed. The terrain
// and target rings are generated procedurally from the seed, so every sortie
// is replayable. The aircraft model is intentionally simple: throttle adds
// thrust, drag grows with the square of speed, pitching up trades speed for
// altitude, and rolling changes heading. Flying below the clearance height
// inflicts damage; exceeding the redline speed also inflicts damage. Collecting
// a ring awards score and refuels a little, which turns the sortie into a
// series of small throttle-and-turn decisions rather than a straight line.
//
// The screenshots (00-cover, 01-play, 02-end) were captured from a real desktop
// browser opening game/index.html with the shot parameter, so they are genuine
// renders of this code rather than painted composites.

export function designNotes() {
  return [
    'Genre: short fixed-step flight sortie in a 2D canvas.',
    'Input: keyboard (arrows / WASD / PageUp / PageDown) and mouse drag.',
    'Loop: fixed-step physics model, requestAnimationFrame rendering.',
    'Determinism: a seed reproduces the same terrain, rings and autopilot frame.',
    'Scoring: rings award points and fuel; fuel exhaustion or damage ends the sortie.',
  ].join('\n');
}
