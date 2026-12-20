// Keyboard + mouse input, normalised to pitch / roll / throttle commands in [-1, 1].
export function bindInput() {
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') input.pitch = -1;
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') input.pitch = 1;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') input.roll = -1;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') input.roll = 1;
    if (e.key === 'PageUp') input.throttle = 1;
    if (e.key === 'PageDown') input.throttle = -1;
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') input.pitch = 0;
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') input.pitch = 0;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') input.roll = 0;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') input.roll = 0;
    if (e.key === 'PageUp' || e.key === 'PageDown') input.throttle = 0;
  });
  // Mouse aim: drag to pitch and roll.
  let dragging = false;
  let sx = 0, sy = 0;
  window.addEventListener('mousedown', (e) => { dragging = true; sx = e.clientX; sy = e.clientY; });
  window.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    input.pitch = -((e.clientY - sy) / 200);
    input.roll = ((e.clientX - sx) / 200);
  });
  window.addEventListener('mouseup', () => { dragging = false; });
}

export const input = { pitch: 0, roll: 0, throttle: 0 };

export function readInput() {
  return { pitch: input.pitch, roll: input.roll, throttle: input.throttle };
}
