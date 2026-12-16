import { randomInt } from "node:crypto";

import type { EssayArt } from "../../src/lib/essay-art";

// Use a third ink for light details. Initialis treats paper as transparent.
const palettes = {
  garden: ["#303b19", "#9baa45", "#ffe3a2"],
  sky: ["#142452", "#eea22d", "#ffedc3"],
  sea: ["#122c58", "#78afbf", "#ffe2b7"],
  orbit: ["#101e51", "#ff7144", "#ffda96"],
  sun: ["#791e12", "#ec8227", "#ffdf85"],
  amber: ["#32190f", "#ac3418", "#ffc24b"],
};

const motifs = {
  vine: ["ivy", "rose"],
  orbit: ["dot", "star"],
  wave: ["willow", "dotring"],
  gaze: ["teardrop", "target"],
};

function flower(sprite: EssayArt["left"], fallback: string) {
  if (/star|comet|moon|crescent/.test(sprite)) return "star";
  if (/rose|bud/.test(sprite)) return "rose";
  if (sprite === "sun") return "burst";
  if (sprite.startsWith("eye")) return "target";
  return fallback;
}

export function designs(art: EssayArt) {
  const [inkA, inkB, inkC] = palettes[art.ink];
  const [leaf, bloom] = motifs[art.line];
  const round = art.line === "orbit" || art.line === "gaze";
  const styles = [
    ["im-fell-great-primer-400", round ? "circle" : "rect", "none"],
    ["cinzel-900", "octagon", "beads"],
    ["linden-hill-400", "arch", "none"],
    ["playfair-display-900", "circle", "pearls"],
    ["della-respira-400", "rounded", "wave"],
    ["eb-garamond-700", "rect", "laurel"],
    ["federo-400", "scallop", "none"],
    ["cinzel-decorative-700", "pointed", "dots"],
    ["abril-fatface-400", "circle", "none"],
    ["cormorant-garamond-700", "rounded", "rope"],
  ];
  return styles.map(([font, frame, fBand], i) => {
    const reverse = i % 2 === 0;
    const ground = reverse ? "A" : "C";
    const foreground = reverse ? "C" : "A";
    const outlined = i % 3 === 0;
    return {
      seed: randomInt(1, 100000000),
      font,
      frame,
      fBand,
      inkA,
      inkB,
      inkC,
      size: frame === "pointed" ? 0.58 : 0.66,
      embolden: 7,
      letterGap: 26,
      lFill: foreground,
      lHalo: 25,
      lHaloColor: ground,
      lOutline: 3,
      lOutlineColor: foreground,
      fMargin: 24,
      fField: ground,
      fRuleColor: i % 3 ? "B" : "A",
      fRules: fBand === "none" ? 1 : 2,
      fGap: 24,
      oFill: outlined ? ground : i % 3 === 1 ? "B" : foreground,
      oStroke: outlined ? "B" : "none",
      oStrokeW: 5,
      oLeaf: i % 4 === 1 ? "none" : leaf,
      oFlower: flower(reverse ? art.left : art.right, bloom),
      oFlowerChance: 0.62,
      oFlowerSize: 1.4,
      oSym: i % 3 === 1 || art.line === "gaze" ? "mirror" : "none",
      oDensity: 0.42 + (i % 4) * 0.1,
      oTurns: art.line === "wave" ? 1.6 : 1.1,
      oCurl: round ? 0.9 : 0.6,
      grain: 0.25,
    };
  });
}
