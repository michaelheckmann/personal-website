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
        properties.className = [...(properties.className ?? []), ...cnMeta];
      },
    },
  });
};
