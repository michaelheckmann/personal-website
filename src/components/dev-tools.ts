import { Agentation } from "agentation";
import { createElement } from "react";
import { createRoot } from "react-dom/client";

const mount = document.body.appendChild(document.createElement("div"));
const root = createRoot(mount);
root.render(createElement(Agentation));

if (import.meta.hot)
  import.meta.hot.dispose(() => {
    root.unmount();
    mount.remove();
  });
