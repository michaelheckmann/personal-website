import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { join, resolve, sep } from "node:path";
import { chromium, type Page } from "playwright-core";
import sharp from "sharp";

// Renderer and fonts are only needed by this command, never by Astro.
const revision = "6cf93f7d3d2922efdbeb86cafa27f39758be9398";
const cache = resolve(".cache", "initialis", revision);

function prepareRenderer() {
  if (existsSync(join(cache, "lib/initialis.js"))) return;
  mkdirSync(cache, { recursive: true });
  const git = (...args: string[]) =>
    execFileSync("git", args, { cwd: cache, stdio: "inherit" });
  git("init", "-q");
  git("fetch", "--depth=1", "https://github.com/azlen/initialis.git", revision);
  git("checkout", "-q", revision, "--", "lib", "render", "src");
}

export async function launchRenderer() {
  prepareRenderer();
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    // A local origin lets Initialis start workers without a listening server.
    await page.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.origin !== "http://localhost") return route.abort();
      if (url.pathname === "/")
        return route.fulfill({
          contentType: "text/html",
          body: "<!doctype html>",
        });
      const path = resolve(cache, "." + decodeURIComponent(url.pathname));
      if (!path.startsWith(cache + sep) || !existsSync(path))
        return route.abort();
      return route.fulfill({ path });
    });
    await page.goto("http://localhost/");
    return page;
  } catch (error) {
    await browser.close();
    throw error;
  }
}

const size = 160;
export async function renderStrip(
  page: Page,
  params: Record<string, unknown>,
  frames = 1,
) {
  const data = await page.evaluate(
    async ({ params, frames, size }) => {
      const modulePath = "/lib/initialis.js";
      const { render, settings } = await import(modulePath);
      const style = await settings(params);
      // Render Initialis's own growth timeline, keeping the letter readable
      // from frame one. Pass a vertical strip to Sharp for one-shot playback.
      const strip = document.createElement("canvas");
      strip.width = size;
      strip.height = size * frames;
      const ctx = strip.getContext("2d")!;
      ctx.imageSmoothingQuality = "high";
      for (let i = 0; i < frames; i++) {
        const time =
          frames === 1 ? 1 : (1 - Math.cos((Math.PI * i) / (frames - 1))) / 2;
        const bitmap = await render(style, { size: 640, paper: false, time });
        ctx.drawImage(bitmap, 0, i * size, size, size);
        bitmap.close();
      }
      return strip.toDataURL("image/png").split(",")[1];
    },
    { params, frames, size },
  );

  return Buffer.from(data, "base64");
}

export async function animate(page: Page, params: Record<string, unknown>) {
  const frames = 18;
  const strip = await renderStrip(page, params, frames);
  const pixels = await sharp(strip).ensureAlpha().raw().toBuffer();
  const raw = {
    width: size,
    height: frames * size,
    pageHeight: size,
    channels: 4 as const,
  };
  return sharp(pixels, { raw })
    .webp({ quality: 90, loop: 1, delay: 80, effort: 3 })
    .toBuffer();
}
