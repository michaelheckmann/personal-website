// @ts-check
import expressiveCode from "astro-expressive-code";
import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import rehypeExternalLinks from "rehype-external-links";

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
  adapter: cloudflare({
    imageService: "compile",
  }),
  integrations: [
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
        frames: {
          terminalBackground: "#18181b", // zinc-900
          terminalTitlebarBackground: "#27272a", // zinc-800
          editorBackground: "#18181b", // zinc-900
          inlineButtonBackground: "#18181b", // zinc-900
          inlineButtonBorder: "#52525b", // zinc-600
          inlineButtonForeground: "#a1a1aa", // zinc-400
          editorTabBorderRadius: "0.5em",
          frameBoxShadowCssValue:
            "0px 5.5px 3.6px rgba(0, 0, 0, 0.024), 0px 15.2px 10px rgba(0, 0, 0, 0.035), 0px 36.5px 24.1px rgba(0, 0, 0, 0.046), 0px 121px 80px rgba(0, 0, 0, 0.07)",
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
    fallback: { de: "en" },
  },
  trailingSlash: "always",
  image: {
    domains: [
      "app-uploads.krea.ai",
      "gen.krea.ai",
      "test1-emgndhaqd0c9h2db.a01.azurefd.net",
    ],
  },
  vite: { plugins: [tailwindcss()] },
  markdown: {
    processor: unified({
      rehypePlugins: [[rehypeExternalLinks, { target: "_blank" }]],
    }),
  },
  build: {
    assetsPrefix: "https://heckmann-app.b-cdn.net",
  },
});
