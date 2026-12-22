import { getMoonIllumination } from "suncalc";

export function paintMoon(
  moon: HTMLElement,
  phase = getMoonIllumination(new Date()).phase,
) {
  // The eight drawings start at new moon and wrap back to it at phase 1.
  const index = Math.round(phase * 8) % 8;
  moon.style.setProperty("--phase-position", `${(index / 7) * 100}%`);
}
