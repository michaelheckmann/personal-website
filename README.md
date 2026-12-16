# Personal Website

Simple personal website, built with the vanilla-ts vite starter. Design is heavily inspired by [paco.me](https://paco.me/).

<img width="1367" alt="image" src="https://github.com/user-attachments/assets/1f446395-3413-4c54-829a-43982f69ecfa">

## Writing

See [Art for a blog post](docs/BLOG.md) for seal settings, illustrated initials and German translation overrides.

## Frozen v1 archive

Visit `/v1/` for the English homepage or `/v1/de/` for German. Astro copies
[`public/v1/`](public/v1/) as static files. Keep this directory intact when
redesigning the site. Continue editing posts in `src/content/blog/`.

The snapshot comes from commit `fa89227` (tag `v1.0.0`). It includes local
fonts, responsive images, full-resolution WebP gallery images and 11 videos.
`local-player.js` connects the original video controls to native playback.
External links and newsletter submissions still use live services.

The archive uses `noindex` and stays out of the generated sitemap and feeds.
Reserve `/v1/*` when adding redirects or catch-all routes. After deployment
changes, check both languages, blog pagination, gallery zoom and video playback.
