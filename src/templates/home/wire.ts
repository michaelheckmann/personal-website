export function perch(wire: HTMLElement) {
  const birds = Array.from(wire.querySelectorAll<HTMLElement>(".bird"));
  const motion = matchMedia("(prefers-reduced-motion: no-preference)");
  let timer: number;
  let resting = false;

  function wake() {
    clearTimeout(timer);
    if (resting) {
      for (const bird of birds) bird.removeAttribute("data-asleep");
      resting = false;
    }
    if (document.hidden || !motion.matches) return;
    let index = 0;
    function sleep() {
      resting = true;
      birds[index++].setAttribute("data-asleep", "");
      if (index < birds.length) timer = window.setTimeout(sleep, 900);
    }
    timer = window.setTimeout(sleep, 45000);
  }
  for (const event of [
    "pointermove",
    "pointerdown",
    "keydown",
    "scroll",
    "pageshow",
  ])
    window.addEventListener(event, wake, { passive: true });
  document.addEventListener("visibilitychange", wake);
  motion.addEventListener("change", wake);
  wake();

  // Pair adjacent perches so the reply stays on the same wire on mobile.
  let response: number;
  let listener: HTMLElement | undefined;
  birds.forEach((bird, index) => {
    bird.addEventListener("animationstart", () => {
      clearTimeout(response);
      listener?.removeAttribute("data-listening");
      listener = undefined;
      if (Math.random() > 0.55 && !bird.hasAttribute("data-reply")) return;
      const neighbour = birds[index % 2 ? index - 1 : index + 1];
      if (!neighbour) return;
      response = window.setTimeout(() => {
        listener = neighbour;
        neighbour.setAttribute("data-listening", index % 2 ? "right" : "left");
        response = window.setTimeout(
          () => neighbour.removeAttribute("data-listening"),
          1450,
        );
      }, 210);
    });
  });
}
