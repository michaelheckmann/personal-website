import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import {
  createMarkdownProcessor,
  parseFrontmatter,
} from "@astrojs/markdown-remark";
import * as p from "@clack/prompts";

import { artSchema, resolveArt } from "../../src/lib/essay-art";
import { articleOpening } from "../markdown/article-opening";
import { designs } from "./initial-designs";
import { animate, launchRenderer, renderStrip } from "./initial-renderer";

const blog = resolve("src/content/blog");

function posts(lang: string) {
  return readdirSync(join(blog, lang))
    .filter((name) => /\.mdx?$/.test(name))
    .map((name) => {
      const file = join(blog, lang, name);
      const { frontmatter, content } = parseFrontmatter(
        readFileSync(file, "utf8"),
      );
      const { reference, title, pubDate, art } = frontmatter;
      if (typeof reference !== "string" || !/^[\w-]+$/.test(reference))
        throw new Error(`Invalid reference in ${file}`);
      return {
        lang,
        file,
        reference,
        title: String(title),
        date: new Date(String(pubDate)).toISOString().slice(0, 10),
        art,
        content,
      };
    });
}

type Post = ReturnType<typeof posts>[number];

async function openings(posts: Post[]) {
  const markdown = await createMarkdownProcessor({
    syntaxHighlight: false,
    rehypePlugins: [articleOpening],
  });
  const letters = new Map<string, string[]>();
  for (const { file, content, lang } of posts) {
    // Skip MDX imports before the title, then use the site's paragraph rule.
    const body = content.replace(/^[\s\S]*?(?=^# )/m, "");
    const { code } = await markdown.render(body, {
      fileURL: pathToFileURL(file),
    });
    const letter = code.match(/--initial: var\(--initial-([A-Z]),/)?.[1];
    if (letter)
      letters.set(letter, [...(letters.get(letter) ?? []), lang.toUpperCase()]);
    else p.log.warn(`No uppercase opening in ${file}`);
  }
  if (!letters.size) throw new Error("This post has no A–Z opening.");
  return letters;
}

function gallery(
  title: string,
  letters: Map<string, string[]>,
  renders: Buffer[][],
) {
  const cards = renders.map((row, index) => {
    const images = [...letters]
      .map(
        ([letter, langs], i) =>
          `<figure><img alt="${letter}" src="data:image/png;base64,${row[i].toString("base64")}"><figcaption>${langs.join(" / ")} · ${letter}</figcaption></figure>`,
      )
      .join("");
    return `<article><b>${index + 1}</b><div>${images}</div></article>`;
  });
  return `<!doctype html><html lang="en"><meta charset="utf-8">
 <meta name="viewport" content="width=device-width,initial-scale=1">
 <title>Illustrated initials</title>
 <style>
 /* Match the article sky without baking it into the artwork. */
 html{min-height:100%;color-scheme:dark;background:
   radial-gradient(ellipse at 18% 22%,#1b2e523d,transparent 46%),
   radial-gradient(ellipse at 88% 85%,#24264c38,transparent 50%),
   #050710}
 body{color:#d9d5ca;margin:3vw auto;width:94%;max-width:1480px;font:16px system-ui}
 h1{font:normal clamp(24px,3vw,42px) Georgia;margin:0}
 p{margin:10px 0 24px;color:#dfc697}
 main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr));gap:14px}
 article{border:1px solid #dfc69740;border-radius:10px;padding:12px}
 b{display:block;color:#efd096;font: bold 22px Georgia}
 div{display:flex;justify-content:center;gap:8px}
 figure{margin:0;min-width:0;text-align:center}
 img{width:100%;max-width:160px}
 figcaption{font-size:12px;letter-spacing:1px;margin-top:8px}
 </style>
 <h1>${Bun.escapeHTML(title)}</h1><p>Enter a number from 1 to 10 in the terminal to keep that design.</p>
 <main>${cards.join("")}</main></html>`;
}

const progress = p.spinner();

async function main() {
  p.intro("Illustrated initials");
  const all = [...posts("en"), ...posts("de")];
  // English comes first, so translations share their original's title and art.
  const groups = Map.groupBy(all, (post) => post.reference);
  const originals = [...groups.values()].map(([first]) => first);
  originals.sort((a, b) => b.date.localeCompare(a.date));
  const post = await p.select({
    message: "Choose a post",
    maxItems: 10,
    options: originals.map((value) => ({
      value,
      label: `${value.date}  ${value.title}`,
    })),
  });
  if (p.isCancel(post)) return p.cancel("No changes made.");
  const translations = groups.get(post.reference)!;
  const letters = await openings(translations);
  const variants = designs(
    resolveArt(artSchema.partial().parse(post.art ?? {})),
  );
  progress.start("Preparing Initialis");
  const page = await launchRenderer();
  try {
    const renders: Buffer[][] = [];
    for (const params of variants) {
      progress.message(`Rendering design ${renders.length + 1} of 10`);
      renders.push(
        await Promise.all(
          [...letters.keys()].map((text) =>
            renderStrip(page, { ...params, text }),
          ),
        ),
      );
    }
    progress.stop("Ten designs ready");
    const temp = mkdtempSync(join(tmpdir(), "initials-"));
    const preview = join(temp, "index.html");
    const clean = () => rmSync(temp, { recursive: true, force: true });
    process.once("exit", clean);
    let choice;
    try {
      writeFileSync(preview, gallery(post.title, letters, renders));
      try {
        execFileSync(process.platform === "darwin" ? "open" : "xdg-open", [
          preview,
        ]);
      } catch {
        p.log.warn(`Open ${preview} to review the designs.`);
      }
      choice = await p.text({
        message: "Which design should I keep? (1–10)",
        validate: (value) =>
          /^(10|[1-9])$/.test(value?.trim() ?? "")
            ? undefined
            : "Enter a whole number from 1 to 10.",
      });
    } finally {
      clean();
      process.off("exit", clean);
    }
    if (p.isCancel(choice)) return p.cancel("No changes made.");
    const index = Number(choice) - 1;
    progress.start(`Animating design ${index + 1}`);
    const files = new Map<string, Buffer>();
    for (const [i, text] of [...letters.keys()].entries()) {
      files.set(`initial-${text}.png`, renders[index][i]);
      files.set(
        `initial-${text}.webp`,
        await animate(page, { ...variants[index], text }),
      );
    }
    const folder = join(blog, "assets", post.reference);
    mkdirSync(folder, { recursive: true });
    for (const [name, data] of files) writeFileSync(join(folder, name), data);
    progress.stop(`Saved ${[...files.keys()].join(", ")}`);
    p.outro(`src/content/blog/assets/${post.reference}/`);
  } finally {
    await page.context().browser()?.close();
  }
}

main().catch((error) => {
  progress.clear();
  p.log.error(error.message);
  process.exitCode = 1;
});
