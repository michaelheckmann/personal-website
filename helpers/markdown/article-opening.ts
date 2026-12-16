import type { Root } from "hast";

// The post template supplies the page heading. Keep the first word intact for
// screen readers, text selection and readers without stylesheets.
export function articleOpening() {
  return (tree: Root, file: { path?: string }) => {
    if (!file.path?.includes("content/blog/")) return;
    const heading = tree.children.findIndex(
      (node) => node.type === "element" && node.tagName === "h1",
    );
    if (heading >= 0) tree.children.splice(heading, 1);

    const paragraph = tree.children.find(
      (node) => node.type === "element" && node.tagName === "p",
    );
    if (paragraph?.type !== "element") return;
    const first = paragraph.children[0];
    if (first?.type !== "text" || !/^[A-Z]/.test(first.value)) return;
    // Keep the text visible until this exact letter has artwork.
    const letter = first.value[0];
    paragraph.properties.className = ["illuminated"];
    paragraph.properties.style = [
      `--initial: var(--initial-${letter}, none)`,
      `--initial-float: var(--float-${letter}, none)`,
      `--initial-scale: var(--scale-${letter}, 0)`,
      `--growing: var(--growing-${letter}, var(--initial))`,
    ].join("; ");
  };
}
