type PlayerEvents = {
  ready: undefined;
  play: undefined;
  pause: undefined;
  ended: undefined;
  timeupdate: { seconds: number; duration: number };
  error: { code?: number } | undefined;
};

type Player = {
  on<Event extends keyof PlayerEvents>(
    event: Event,
    callback: (data: PlayerEvents[Event]) => void,
  ): void;
  off(event: string): void;
  play(): void;
  pause(): void;
  getDuration(callback: (duration: number) => void): void;
  setCurrentTime(seconds: number): void;
  destroy?(): void;
};
type PlayerApi = { Player: new (frame: HTMLIFrameElement) => Player };
type PlayerWindow = Window & { playerjs?: PlayerApi };
let apiPromise: Promise<PlayerApi> | undefined;

function loadPlayerApi() {
  return (apiPromise ??= new Promise<PlayerApi>((resolve, reject) => {
    const existing = (window as PlayerWindow).playerjs;
    if (existing) return resolve(existing);
    const script = document.createElement("script");
    script.src =
      "https://assets.mediadelivery.net/playerjs/playerjs-latest.min.js";
    script.onload = () => {
      const api = (window as PlayerWindow).playerjs;
      if (api) resolve(api);
      else {
        apiPromise = undefined;
        script.remove();
        reject(new Error("Video controls unavailable"));
      }
    };
    script.onerror = () => {
      apiPromise = undefined;
      script.remove();
      reject(new Error("Video controls unavailable"));
    };
    document.head.appendChild(script);
  }));
}

type Playback = {
  ready: boolean;
  playing: boolean;
  seconds: number;
  duration: number;
  error: boolean;
};

function connectFrame(
  frame: HTMLIFrameElement,
  update: (state: Playback) => void,
) {
  let player: Player | undefined;
  let disposed = false;
  let autoplay = false;
  let state: Playback = {
    ready: false,
    playing: false,
    seconds: 0,
    duration: 0,
    error: false,
  };
  function publish(change: Partial<Playback>) {
    if (disposed) return;
    state = { ...state, ...change };
    update(state);
  }
  void loadPlayerApi()
    .then((api) => {
      if (disposed) return;
      frame.src = frame.dataset.src!;
      const current = new api.Player(frame);
      player = current;
      current.on("ready", () => {
        publish({ ready: true, error: false });
        if (autoplay) current.play();
        current.getDuration((duration) => publish({ duration }));
      });
      current.on("play", () => publish({ playing: true, error: false }));
      current.on("pause", () => publish({ playing: false }));
      current.on("ended", () => publish({ playing: false }));
      current.on("timeupdate", ({ seconds, duration }) =>
        publish({ seconds, duration }),
      );
      current.on("error", (error) =>
        publish({ playing: false, error: error?.code !== 5 }),
      );
    })
    .catch(() => publish({ error: true }));
  return {
    get state() {
      return state;
    },
    play() {
      autoplay = true;
      if (state.ready) player?.play();
    },
    pause() {
      autoplay = false;
      if (state.ready) player?.pause();
    },
    seek(seconds: number) {
      player?.setCurrentTime(seconds);
    },
    dispose() {
      disposed = true;
      for (const event of [
        "ready",
        "play",
        "pause",
        "ended",
        "timeupdate",
        "error",
      ])
        player?.off(event);
      player?.destroy?.();
      frame.removeAttribute("src");
    },
  };
}

export function createBunnyPreview(host: HTMLDivElement, signal: AbortSignal) {
  const frame = host.querySelector("iframe")!;
  const home = frame.parentElement!;
  const status = host
    .closest("figure")!
    .querySelector<HTMLElement>(".video-status")!;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  let expanded = false;
  let covered = false;
  let listener: ((state: Playback) => void) | undefined;
  const preview = connectFrame(frame, (state) => {
    if (status.hidden === state.error) status.hidden = !state.error;
    listener?.(state);
  });
  const sync = () => {
    if (expanded) return;
    if (!covered && visible && !motion.matches && !document.hidden)
      preview.play();
    else preview.pause();
  };
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.intersectionRatio >= 0.25;
      sync();
    },
    { threshold: [0, 0.25] },
  );
  observer.observe(host);
  motion.addEventListener("change", sync, { signal });
  document.addEventListener("visibilitychange", sync, { signal });
  signal.addEventListener("abort", () => {
    observer.disconnect();
    preview.dispose();
  });

  return {
    host,
    frameBox: home,
    setCovered(value: boolean) {
      if (covered === value) return;
      covered = value;
      sync();
    },
    expand(target: HTMLDivElement, update: (state: Playback) => void) {
      expanded = true;
      let session = preview;
      // Reparenting with appendChild reloads the iframe and loses the stream.
      // Keep the preview intact on browsers without state-preserving moves.
      const move = (target as HTMLElement & Partial<MoveContainer>).moveBefore;
      if (move) {
        move.call(target, frame, null);
        listener = update;
        update(preview.state);
      } else {
        preview.pause();
        const copy = frame.cloneNode(false) as HTMLIFrameElement;
        copy.removeAttribute("src");
        const url = new URL(frame.dataset.src!);
        url.searchParams.set("instance", crypto.randomUUID());
        copy.dataset.src = url.href;
        target.appendChild(copy);
        session = connectFrame(copy, update);
      }
      if (!motion.matches) session.play();
      return {
        session,
        restore() {
          listener = undefined;
          if (move) move.call(home, frame, null);
          else {
            session.dispose();
            target.replaceChildren();
          }
          expanded = false;
          sync();
        },
      };
    },
  };
}

type MoveContainer = {
  moveBefore(node: Node, before: Node | null): void;
};
export type BunnyPreview = ReturnType<typeof createBunnyPreview>;
