import { z } from "astro/zod";

import { spriteNames } from "./sprites";

// See docs/BLOG.md for the visual choices. Reject misspelled keys as well as
// unknown values so a typo can't silently switch an ornament to the default.
export const artSchema = z.strictObject({
  line: z.enum(["vine", "orbit", "wave", "gaze"]),
  ink: z.enum(["garden", "sky", "sea", "orbit", "sun", "amber"]),
  left: z.enum(spriteNames),
  right: z.enum(spriteNames),
});

export type EssayArt = z.infer<typeof artSchema>;

const defaults: EssayArt = {
  line: "vine",
  ink: "garden",
  left: "rose-open",
  right: "rose-open",
};

// Resolve only after loading the translations. Schema defaults on a German
// post would otherwise mask values inherited from its English original.
export function resolveArt(
  english?: Partial<EssayArt>,
  local?: Partial<EssayArt>,
): EssayArt {
  return { ...defaults, ...english, ...local };
}
