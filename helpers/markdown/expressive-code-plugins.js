// @ts-check

import { definePlugin } from "astro-expressive-code";

export const addClassnamesPlugin = () => {
  return definePlugin({
    name: "Code block classes",
    hooks: {
      postprocessRenderedBlock: ({ codeBlock, renderData }) => {
        const cnMeta = codeBlock.meta
          .split(" ")
          .filter((m) => m.startsWith("cn-"));
        if (!cnMeta.length) return;
        const { properties } = renderData.blockAst;
        const classes = properties.className;
        properties.className = Array.isArray(classes)
          ? [...classes, ...cnMeta]
          : [classes, ...cnMeta].filter(Boolean).join(" ");
      },
    },
  });
};
