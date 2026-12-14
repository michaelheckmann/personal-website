# Woodcut Almanac

> A perfectly ordinary personal website that appears to have a subconscious.

Someone looking for a project should find it immediately. Someone who lingers might notice a fabric tag on the moon.

Start with the [roadmap](ROADMAP.md) for what to build now. The [idea index](IDEAS.md) records options for later.

## A page at rest

Aim for the intimacy of an old illustrated book. Borrow heavy contours, flat inks and expressive symbols from vintage tarot. Leave the strangeness to relationships between ordinary things. The reader should be able to ignore every illustration and still use the site.

| Element | Art direction |
| --- | --- |
| Paper | Almost-black navy. Start at `#050812`. Try irregular fibres and uneven patches of colour at low contrast. Avoid repeating stripes. |
| Ink | Warm ivory text. Faded vermilion, old gold, leaf green and blue in the illustrations. Keep small text on quiet ground. |
| Display type | Try IM FELL English for names and titles, italic for short captions. Test German glyphs, long titles and fallback fonts before committing. |
| Reading type | Start with Georgia for essays and the existing sans serif for dates, descriptions and controls. Preserve code formatting. |
| Marks | Scan real pen strokes. Keep gaps, uneven contours, crosshatching and slight offsets in colour fills. Reserve irregular lettering for short passages. |
| Photography | Keep the original image intact. Let the cut edge, halo, shadows and overlapping foliage integrate it with the page. |

### Homepage

Use a left-aligned introduction and the **Portrait in Bloom** composition. Keep Michael's real photograph visible inside the wreath. Let a few leaves cross the halo. Check the face at phone size before adding detail.

- Give **Building** and **Projects** their own climbing stems. Set a short description beneath each link. Stack the groups in reading order on narrow screens.
- Place **Connect** below both groups. Birds perch on a wire above the links. Names alone are enough.
- Beside **Writing**, give the lobster about 62 × 44 CSS pixels. A few broken ripples suggest that the darkness is water. Let the eye discover it.
- Try the moon, stone and printer's mark one at a time. If the composition feels crowded, remove a drawing before shrinking the text.

### Writing

The archive is the one place where a literal deck makes sense. Each essay earns a picture. The publication date occupies the crown and the actual title names the card. Keep both as HTML. Let long titles wrap and keep chronological browsing available. A shared framing device can carry essays awaiting individual artwork.

| Essay subject | Illustration prompt |
| --- | --- |
| Orbit becoming Memory Machine | A mirror reflecting a different sky |
| Wedding photo app | Two things held together by a ribbon |
| The gap between taste and craft | An eye and a hand that cannot quite reach one another |

Inside an essay, give the prose more room. Try a drawn initial, a marginal sketch or a chapter ornament where the writing calls for one. Keep the first letter readable when ornamentation is disabled. On the 404 page, pair one peculiar encounter with a clear way home.

## Making the pieces

Start with the existing wreath in `src/templates/home/wreath.astro`, its composition code in `wreath.ts` and the existing sprite components. Keep the photograph, halo, stems and foliage independently placeable. Use SVG for paths, transparent scans or sprites for ink detail, and CSS for placement. Choose Canvas only when a dense composition warrants it.

**First drawing session.** Try one moon, one lobster, one bird, one rose, a few leaves and a handful of stars. Scan them together, preserve the originals and evaluate the smallest marks at their actual display size. Expand to four birds, 5–8 leaves, 4–6 flowers, 10–15 stars, a sun, a stone, eyes and marginal marks as the pages need them.

**One composition, several states.** Draw the lobster once with space between its claws. Later it can hold an object without a new full illustration. Keep decisions about what it holds outside the drawing component.

## Review a composition

- Can someone find the writing, understand a project and contact Michael without discovering a secret?
- Does the page still work in English and German, at 320px wide, at 200% zoom and with JavaScript off?
- Are focus indicators visible, control names clear and decorative drawings hidden from assistive technology?
- Does the page hold together with still illustrations and reduced motion? Can a touch or keyboard user reach every functional action?
- Could we explain privately why each conspicuous object is here? Vary the grain freely. Give the golden key a reason.
