// Sky Run -- a short flight sortie.
// Canvas size and tuned flight physics. Kept in one module so the numbers
// that make the plane feel right are easy to find and adjust.
export const CANVAS_W = 1280;
export const CANVAS_H = 720;

// Fixed simulation step (seconds) so replays and screenshot staging are
// deterministic for a given seed.
export const STEP = 1 / 60;

// Flight model
export const DRAG = 0.00014;
export const THRUST_MAX = 4.6;
export const PITCH_RATE = 1.6;
export const ROLL_RATE = 1.9;
export const PITCH_LIMIT = 0.55;
export const ROLL_LIMIT = 0.55;
export const LIFT = 1.15;
export const FUEL_DRAIN = 14;
export const DAMAGE_RATE = 1.6;
export const MIN_CLEARANCE = 4;
export const WORLD_SPEED_SCALE = 0.9;
export const MAX_SPEED = 300;

// World layout
export const CELL = 60;
export const RUNWAY_EVERY = 4200;
export const RUNWAY_LEN = 720;
export const RING_FIRST = 900;
export const RING_EVERY = 1700;
