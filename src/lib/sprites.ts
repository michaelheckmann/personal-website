// One-based cell numbers match the drawing sheets.
const cells = {
  lobster: 1,
  halo: 2,
  "ripple-narrow": 3,
  "ripple-wide": 4,
  "leaf-straight": 5,
  "leaf-curled": 6,
  "leaf-torn": 7,
  "leaf-small": 8,
  "rose-open": 9,
  "rose-side": 10,
  bud: 11,
  sprig: 12,
  "star-tall": 13,
  "star-squat": 14,
  spark: 15,
  crescent: 16,
  songbird: 17,
  messenger: 18,
  key: 19,
  crown: 20,
  sun: 21,
  moon: 22,
  "eye-open": 23,
  "eye-closed": 24,
  serpent: 25,
  koi: 26,
  chalice: 27,
  moth: 28,
  "north-star": 29,
  "evening-star": 30,
  comet: 31,
  "watching-star": 32,
};

export type SpriteName = keyof typeof cells;

// Object.keys loses the literal key types of the sprite sheet.
export const spriteNames = Object.keys(cells) as SpriteName[];

export function spritePosition(name: SpriteName) {
  const columns = 4;
  const rows = 8;
  const index = cells[name] - 1;
  const x = ((index % columns) / (columns - 1)) * 100;
  const y = (Math.floor(index / columns) / (rows - 1)) * 100;
  return {
    backgroundSize: `${columns * 100}% ${rows * 100}%`,
    backgroundPosition: `${x}% ${y}%`,
  };
}
