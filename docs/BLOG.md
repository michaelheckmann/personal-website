# Art for a blog post

Edit the YAML at the top of the English Markdown or MDX file in
[`src/content/blog/en/`](../src/content/blog/en/). For example, [The Gap](../src/content/blog/en/the-gap.md)
uses this combination.

```yaml
reference: "the-gap"
art:
  line: gaze
  ink: amber
  left: eye-open
  right: eye-closed
```

Keep the post's existing `cover` and `coverAlt` fields. The seal crops the center
of the cover and applies the same irregular mask as the homepage portrait.
The four optional settings control the decoration around it and the drop cap.

| Field | What to change | Default |
| --- | --- | --- |
| `line` | Choose `vine` for leafy stems, `orbit` for crossing paths and stars, `wave` for ripples, or `gaze` for two eye-shaped curves. | `vine` |
| `ink` | Choose the Initialis palette. Use `garden` for olive and gold, `sky` for navy and gold, `sea` for blue and cream, `orbit` for blue and vermilion, `sun` for red and gold, or `amber` for dark brown and yellow. | `garden` |
| `left`, `right` | Pick the two main illustrations by name from the [sprite sheet index](../src/lib/sprites.ts). Try `rose-open`, `key`, `koi`, `messenger`, `crescent` or `comet`. | `rose-open` on each side |

## Pick a custom drop cap

1. Run `bun run initials` from the project root and select a post. The newest posts appear first.
2. Review the ten numbered designs in the browser. The preview shows each distinct opening letter, with its language underneath.
3. Enter **1–10** in the terminal. Commit the resulting `initial-*.png` and `initial-*.webp` files in `src/content/blog/assets/<reference>/`.

The picker uses the English post’s `art.ink` for colors and `art.line`, `left`
and `right` for ornament cues. Each run varies the ornament seeds. Both
languages share the chosen design. The WebP plays once and the PNG supplies
the still image for reduced motion.

Cancel with Ctrl+C to keep the current assets. The temporary gallery is
removed on selection or cancellation. Run the picker again to change a design
or after editing an opening paragraph. Remove the generated files to restore
the ordinary first letter.

The command uses installed Chrome and Git. The first run downloads a pinned
copy of Initialis into `.cache/`. The site build uses only the finished images.

## German translations

Copy the exact `reference` from the English post into the German frontmatter.
Leave out `art` to follow future English changes automatically. The filename
and the `translated` flag do not control this match. Each English post must
have a unique reference.

To change just the right ornament in German, add only this to its frontmatter.

```yaml
art:
  right: moon
```

Each field uses the local value first, then the matching English value, then
the default. A post without an English match can use its own settings and the
defaults. The cover and alt text still come from the local post.

## Preview and check

Run `bun run dev` and open both languages. Check the center crop and the first
paragraph. Each language uses its own opening letter. For example, The Gap
uses P in English and L in German. A paragraph keeps its ordinary
first letter if it has no matching PNG or doesn't start with plain uppercase A–Z.

Run `bun run astro check` to check the content schema and templates.
Unknown keys inside `art`, misspelled sprite names and invalid line or ink
values fail validation. To add a new design, see the [schema and defaults](../src/lib/essay-art.ts)
and the [seal layout](../src/templates/blog/components/publisher-seal.astro).
