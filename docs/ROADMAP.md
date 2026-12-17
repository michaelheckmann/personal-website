# Website redesign roadmap

**Current scope — phases 0 and 1.** Ship the illustrated site at rest. Each later phase is optional and should leave the site ready to publish. The [design guide](DESIGN.md) describes the intended result. Numbers refer to the [idea index](IDEAS.md).

## 0 · Establish the visual language

The current homepage experiment already composes a wreath, sprites, a halo and a photograph. Start there. A single fixed composition is enough to judge the design.

- [ ] Compare the portrait with a real introduction, a project description and an article title in both languages.
- [ ] Choose the paper, ink colours, type samples and photograph edge. Try a small batch of scanned marks at phone and desktop sizes.
- [ ] Use a development-only workshop to compare samples side by side. Reuse the current development controls where useful. Keep workshop pages and tools out of production.
- [ ] Save one approved still composition as a visual reference.

**Exit check.** The portrait, text and drawings look like they belong on the same sheet. Reading and navigation hold up without texture or custom fonts.

## 1 · Ship the static site

- [ ] Restore the complete introduction and links around the wreath in `src/pages/[lang]/index.astro`. Add the two vine groups, birds on a wire and a small lobster beside Writing.
- [ ] Make one essay card work with the longest title and a translated date. Apply it to `src/pages/[lang]/blog/index.astro`. Use a centered crop of the landscape cover.
- [ ] Style `src/pages/[lang]/blog/[...slug].astro` with an actual long essay, code, images and headings. Preserve the existing content and URLs.
- [ ] Compose `src/pages/404.astro` with a clear return link. Leave the gallery out of scope.
- [ ] Run `bun run build`. Check the built English and German pages, language links, article URLs, RSS feeds, keyboard navigation, zoom and no-JavaScript rendering. Verify the workshop is absent.

**Release check.** The site is worth publishing even if no later phase happens. Bespoke art can arrive one essay at a time.

## 2 · Vary the craftsmanship

Start with one seeded stem. Keep a reproducible seed for visual reviews and try several seeds at narrow widths. Expand to star fields, ink, initials and card backs only after the stem holds up. Keep meaningful objects and their locations under editorial control.

**Exit check.** The same inputs reproduce the same picture. Changing seeds never obscures text or changes the story.

## 3 · Add immediate responses

Try one interaction first, such as a lobster retreating into the water. Evaluate stillness and timing before adding plant movement, sleeping birds, printing effects or a random essay draw. Offer keyboard and touch equivalents for controls. Respect reduced motion.

**Exit check.** Navigation works throughout an interaction and all content remains reachable without motion.

## 4 · Let time enter

Start with the moon. Give illustrations a shared clock that can be set in the workshop. Add local daylight, approximate shadows, seasons and selected dates independently. Choose a neutral fallback where location is unknown. A timezone alone cannot establish precise eclipse visibility or hemisphere.

**Exit check.** Preview day, night, date boundaries and an exceptional event without changing the device clock or requesting precise location.

## 5 · Remember visits

Begin with one bud that blooms after an essay visit. Define a stable essay identifier across translations. Keep history local, provide a reset and handle unavailable storage. Add wear, transported objects or returning memories one rule at a time.

**Exit check.** Verify a first visit, a return, a reset and storage disabled. A unique object cannot occupy two places at once.

## 6 · Author dreams and exceptions

Write one sequence with a cause, a visible consequence and a way back. Reuse earlier illustrations, time and memory. Add specific workshop controls only as needed. Keep personal reasons in the private mythology notes, outside the site and its source history.

**Exit check.** Rehearse entry, interruption, waking, reload and reduced motion. Verify what remains after each. A secret may go unwitnessed without breaking the website.

## Keeping scope small

Keep new possibilities in IDEAS.md until selected. A pin preserves an idea for review. It does not put it on the release checklist. Defer a general simulation engine, visitor accounts, shared storage and a full set of animated assets until a concrete feature needs them.

## Article to-do list

Continuing the numbering from the newsletter and article design discussion.

- [x] 9. Integrate Ramka for article images, Bunny Stream embeds and inline videos.
- [x] 10. Theme the lightbox.
- [x] 11. Animate the article opening.
- [x] 12. Build themed video controls for Bunny Stream in the lightbox.
- [ ] 13. Align text link colors and hover colors across the site.
- [ ] 14. Review one-off colors and replace them with shared theme colors where appropriate.
- [ ] 15. Style bullet points in articles.
- [ ] 16. Bring related posts into the site's illustrated theme.
- [ ] 17. Review “Writing,” “Articles” and “Posts” across navigation, headings and related content. Agree on consistent wording in English and German.
