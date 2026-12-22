import { seededRandom } from "@/lib/random";
import type { SpriteName } from "@/lib/sprites";

const leaves = [
  "leaf-straight",
  "leaf-curled",
  "leaf-small",
  "leaf-torn",
] as const;

const anchors: Partial<Record<SpriteName, [number, number]>> = {
  bud: [50, 88],
  "rose-side": [58, 69],
  "leaf-straight": [14, 50],
  "leaf-curled": [15, 50],
  "leaf-torn": [14, 50],
  "leaf-small": [14, 50],
};

// 400 × 400 design coordinates. All placements scale with the frame.
export function composeWreath() {
  const density = 30;
  // Scale the whole wreath around the fixed portrait and its rays.
  const scale = 0.78;
  const project = (value: number) => 200 + (value - 200) * scale;
  const sprites: { name: SpriteName; style: Record<string, string> }[] = [];
  function place(
    name: SpriteName,
    x: number,
    y: number,
    size: number,
    angle = 0,
    mirror?: "x" | "y",
  ) {
    // Anchor the painted stem tips, including the off-centre calyx of the side rose.
    const [ax, ay] = anchors[name] ?? [50, 50];
    sprites.push({
      name,
      style: {
        left: project(x) / 4 + "%",
        "--y": project(y) / 4 + "%",
        width: (size * scale) / 4 + "%",
        transformOrigin: `${ax}% ${ay}%`,
        transform: `translate(-${ax}%, -${ay}%) rotate(${angle}deg) scale(${mirror === "x" ? -1 : 1}, ${mirror === "y" ? -1 : 1})`,
      },
    });
  }
  const variation = 0.1;
  const stems = [-1, 1].map((side) => {
    const random = seededRandom(1);
    const bend = (random() - 0.5) * 16 + side * variation * 17;
    const reach = side > 0 ? 111 : 117;
    function point(t: number) {
      const theta = Math.PI * t;
      return {
        x:
          200 +
          side * (21 + reach * Math.sin(theta) + bend * Math.sin(theta * 2)),
        y: 200 - 156 * Math.cos(theta) + 12 * (t - 0.5),
      };
    }
    const path = Array.from({ length: 65 }, (_, i) => {
      const { x, y } = point(i / 64);
      return (
        (i ? "L" : "M") + project(x).toFixed(2) + " " + project(y).toFixed(2)
      );
    }).join("");
    for (let i = 1; i <= density; i++) {
      const t = (i + (random() - 0.5) * 0.38) / (density + 1);
      const { x, y } = point(t);
      const next = point(t + 0.001);
      const tangent = (Math.atan2(next.y - y, next.x - x) * 180) / Math.PI;
      const angle =
        tangent +
        side *
          ((i % 2 ? 1 : -1) * (34 + random() * 32) + variation * side * 20);
      const leaf = leaves[Math.floor(random() * leaves.length)];
      if (Math.abs(t - 0.59) < 0.035 || Math.abs(t - 0.76) < 0.03) continue;
      place(leaf, x, y, 32 + random() * 15, angle, side < 0 ? "y" : undefined);
    }
    for (const [t, name, size] of [
      [0.25, "rose-open", 50],
      [0.76, "rose-side", 46],
    ] as const) {
      const { x, y } = point(t + side * variation * 0.05);
      place(
        name,
        x,
        y,
        size,
        side * (name === "rose-side" ? 110 : 16),
        side < 0 ? "x" : undefined,
      );
    }
    const bud = point(0.59);
    place("bud", bud.x, bud.y, 48, side * 48, side < 0 ? "x" : undefined);
    place("spark", 200 + side * 88, 150 + side * variation * 30, 14);
    place("star-tall", 200 + side * 94, 250, 21, side * 9);
    place("spark", 200 + side * 63, 313, 11);
    return path;
  });
  place("sun", 200, 38, 42);
  place("crescent", 200, 362, 38);
  return { stems, sprites };
}
