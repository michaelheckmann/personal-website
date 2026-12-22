const motion = matchMedia("(prefers-reduced-motion: no-preference)");

export function ripple(pool: HTMLElement, x: number, y: number) {
  if (!motion.matches) return;
  // Crop the painted strokes from the lower third of the original sprite.
  const source = pool.querySelector<HTMLElement>(
    Math.random() < 0.5 ? ".wide" : ".narrow",
  );
  if (!source) return;
  const ring = document.createElement("span");
  ring.className = "absolute pointer-events-none overflow-hidden w-24 h-7";
  ring.style.left = x + "px";
  ring.style.top = y + "px";
  const strokes = source.cloneNode(false) as HTMLElement;
  strokes.className = "absolute left-0 -top-[50px] size-24 bg-no-repeat";
  ring.appendChild(strokes);
  pool.appendChild(ring);

  const tilt = Math.random() * 8 - 4;
  const direction = Math.random() < 0.5 ? 1 : -1;
  const pose = (width: number, height: number) =>
    `translate(-50%, -50%) rotate(${tilt}deg) scale(${direction * width}, ${height})`;
  const wave = ring.animate(
    [
      { opacity: 0, transform: pose(0.24, 0.45) },
      { opacity: 1, transform: pose(0.54, 0.74), offset: 0.26 },
      { opacity: 0, transform: pose(1, 1) },
    ],
    { duration: 1150, easing: "ease-out" },
  );
  function cleanup() {
    motion.removeEventListener("change", cleanup);
    ring.remove();
  }
  motion.addEventListener("change", cleanup);
  wave.onfinish = cleanup;
}

// A single dive takes the key underwater with its owner.
export function dive(pool: HTMLElement) {
  pool.removeAttribute("data-surfacing");
  pool.setAttribute("data-diving", "");
  ripple(pool, pool.clientWidth / 2, 80);
  const timer = window.setTimeout(() => {
    pool.removeAttribute("data-diving");
    pool.setAttribute("data-surfacing", "");
  }, 1900);
  return () => clearTimeout(timer);
}

export function disturb(pool: HTMLElement) {
  let previous: PointerEvent | undefined;
  let lastRipple = -Infinity;

  function move(event: PointerEvent) {
    if (!motion.matches) return;
    const rect = pool.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const now = event.timeStamp;
    if (y > 52 && y < 102 && now - lastRipple > 105) {
      ripple(pool, x, y);
      lastRipple = now;
    }

    const last = previous;
    previous = event;
    if (!last || !pool.hasAttribute("data-surfacing")) return;
    const elapsed = now - last.timeStamp;
    if (elapsed > 120 || elapsed <= 0) return;
    const distance = Math.hypot(
      event.clientX - last.clientX,
      event.clientY - last.clientY,
    );
    const near = Math.hypot(x - rect.width / 2, y - 64);
    if (near > 48 || distance / elapsed < 0.7) return;
    if (pool.querySelector(".catch")?.getAnimations().length) return;
    dive(pool);
  }
  pool.addEventListener("pointermove", move);
  pool.addEventListener("pointerdown", move);
  pool.addEventListener("pointerleave", () => {
    previous = undefined;
  });
}
