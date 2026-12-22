// @ts-check
import expressiveCode from "astro-expressive-code";
import { defineConfig, fontProviders } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import rehypeExternalLinks from "rehype-external-links";

import { articleOpening } from "./helpers/markdown/article-opening";
import { addClassnamesPlugin } from "./helpers/markdown/expressive-code-plugins";
import shikiTheme from "./helpers/markdown/shiki.json";
import { baseLocale, locales } from "./src/i18n/i18n-util";

const sitemapLocales = Object.fromEntries(
  locales.map((_, i) => [locales[i], locales[i]]),
); // Create an object with keys and values based on locales

// https://astro.build/config
export default defineConfig({
  site: "https://heckmann.app",
  session: false,
  devToolbar: { enabled: false },
  fonts: [
    {
      name: "Crimson Pro",
      cssVariable: "--crimson-pro",
      provider: fontProviders.local(),
      fallbacks: ["Georgia", "serif"],
      options: {
        variants: [
          {
            src: [
              "@fontsource-variable/crimson-pro/files/crimson-pro-latin-wght-normal.woff2",
            ],
            weight: "200 900",
            style: "normal",
          },
          {
            src: [
              "@fontsource-variable/crimson-pro/files/crimson-pro-latin-wght-italic.woff2",
            ],
            weight: "200 900",
            style: "italic",
          },
        ],
      },
    },
    {
      name: "IM Fell English",
      cssVariable: "--im-fell",
      provider: fontProviders.local(),
      fallbacks: ["Georgia", "serif"],
      options: {
        variants: [
          {
            src: [
              "@fontsource/im-fell-english/files/im-fell-english-latin-400-normal.woff2",
            ],
          },
          {
            src: [
              "@fontsource/im-fell-english/files/im-fell-english-latin-400-italic.woff2",
            ],
            style: "italic",
          },
        ],
      },
    },
    {
      name: "Monaspace Xenon",
      cssVariable: "--xenon",
      provider: fontProviders.local(),
      fallbacks: ["monospace"],
      options: {
        variants: [
          {
            src: [
              "@fontsource/monaspace-xenon/files/monaspace-xenon-latin-400-normal.woff2",
            ],
          },
          {
            src: [
              "@fontsource/monaspace-xenon/files/monaspace-xenon-latin-400-italic.woff2",
            ],
          },
        ],
      },
    },
  ],
  adapter: cloudflare({
    imageService: "compile",
  }),
  integrations: [
    {
      name: "isolate-dev-cache",
      hooks: {
        "astro:config:setup"({ command, updateConfig }) {
          // Astro check and sync otherwise evict the running Cloudflare server entry.
          if (command === "dev") {
            updateConfig({
              vite: { cacheDir: "node_modules/.vite-astro-dev" },
            });
          }
        },
      },
    },
    sitemap({
      filter: (page) => new URL(page).pathname !== "/",
      i18n: {
        defaultLocale: baseLocale,
        locales: sitemapLocales,
      },
      serialize: (item) => {
        const englishAlternate = item.links?.find(
          ({ lang }) => lang === baseLocale,
        );

        if (!englishAlternate) return item;

        return {
          ...item,
          links: [
            ...(item.links ?? []),
            { lang: "x-default", url: englishAlternate.url },
          ],
        };
      },
    }),
    expressiveCode({
      themes: [shikiTheme],
      plugins: [addClassnamesPlugin()],
      styleOverrides: {
        codeBackground: "var(--code-panel)",
        codeFontFamily: "var(--xenon)",
        codeFontSize: "0.8125rem",
        scrollbarThumbColor: "var(--code-scroll-thumb)",
        scrollbarThumbHoverColor: "var(--code-scroll-thumb-hover)",
        frames: {
          terminalBackground: "var(--code-panel)",
          editorTabBarBackground: "var(--code-titlebar)",
          editorActiveTabBackground: "var(--code-panel)",
          inlineButtonBackground: "var(--code-panel)",
          inlineButtonBorder: "var(--color-twine)",
          inlineButtonForeground: "var(--color-fibre)",
          editorTabBorderRadius: "0.5em",
          frameBoxShadowCssValue: "none",
        },
        borderRadius: "0.5rem",
      },
    }),
    mdx(),
  ],
  i18n: {
    locales,
    defaultLocale: baseLocale,
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: true,
    },
    // A locale fallback also redirects unknown German URLs before the 404 renders.
  },
  trailingSlash: "always",
  vite: {
    plugins: [tailwindcss()],
    resolve: { dedupe: ["react", "react-dom"] },
    optimizeDeps: { include: ["@ramka/react/lightbox"] },
  },
  markdown: {
    processor: unified({
      rehypePlugins: [
        articleOpening,
        [rehypeExternalLinks, { target: "_blank" }],
      ],
    }),
  },
  build: {
    // Expressive Code also uses this prefix for its dev server assets.
    assetsPrefix:
      process.env.NODE_ENV === "production"
        ? "https://heckmann-app.b-cdn.net"
        : undefined,
  },
});
