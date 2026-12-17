import * as React from "react";

import type { BunnyPreview } from "@/lib/bunny-player";

export const GalleryOpen = React.createContext(false);

export function InlineVideo({
  source,
  active,
  caption,
}: {
  source: HTMLVideoElement;
  active: boolean;
  caption: string;
}) {
  const ref = React.useRef<HTMLVideoElement>(null);
  React.useLayoutEffect(() => {
    if (!active) return;
    const video = ref.current!;
    if (video.currentTime !== source.currentTime)
      video.currentTime = source.currentTime;
    void video.play().catch(() => {});
    return () => {
      video.pause();
      if (video.readyState >= 1) source.currentTime = video.currentTime;
    };
  }, [source, active]);
  return (
    <video
      ref={ref}
      className="max-h-full max-w-full rounded-lg object-contain"
      src={
        source.currentSrc || source.src || source.querySelector("source")?.src
      }
      poster={source.poster || undefined}
      aria-label={caption || undefined}
      preload="none"
      controls={active}
      muted={source.muted}
      playsInline
      loop={source.loop}
    />
  );
}

export function BunnyVideo({
  preview,
  morphRef,
}: {
  preview: BunnyPreview;
  morphRef: React.RefCallback<HTMLDivElement>;
}) {
  const open = React.useContext(GalleryOpen);
  const ref = React.useRef<HTMLDivElement>(null);
  const german = document.documentElement.lang === "de";
  React.useLayoutEffect(() => {
    morphRef(ref.current);
    return () => {
      morphRef(null);
    };
  }, [morphRef]);
  React.useLayoutEffect(() => {
    // Ramka mounts the destination before it snapshots the preview.
    // Transfer the live iframe only when it reveals the slide.
    if (!open) return;
    const bunny = ref.current!;
    const slot = bunny.querySelector<HTMLDivElement>(".player-slot")!;
    const play = bunny.querySelector<HTMLButtonElement>("[data-video-play]")!;
    const seek = bunny.querySelector<HTMLInputElement>("[data-video-seek]")!;
    const error = bunny.querySelector<HTMLElement>("[data-video-error]")!;
    const controller = new AbortController();
    const { signal } = controller;
    const options = { signal };

    let playing = false;
    let displayedSecond = -1;
    let duration = 0;
    let lastScrubTime = -Infinity;
    let lastScrubPosition: number | undefined;
    const setPlaying = (value: boolean) => {
      if (playing === value) return;
      playing = value;
      play.toggleAttribute("data-playing", value);
      play.setAttribute(
        "aria-label",
        value
          ? german
            ? "Pausieren"
            : "Pause"
          : german
            ? "Abspielen"
            : "Play",
      );
    };
    const setTime = (seconds: number) => {
      seek.value = String(seconds);
      seek.style.setProperty(
        "--seek-progress",
        `${duration > 0 ? (100 * seek.valueAsNumber) / duration : 0}%`,
      );
      const wholeSeconds = Math.floor(seconds);
      if (wholeSeconds === displayedSecond) return;
      displayedSecond = wholeSeconds;
      seek.setAttribute(
        "aria-valuetext",
        `${Math.floor(wholeSeconds / 60)}:${String(wholeSeconds % 60).padStart(2, "0")}`,
      );
    };
    const timeout = window.setTimeout(() => {
      error.hidden = false;
    }, 15000);
    const { session, restore } = preview.expand(slot, (state) => {
      if (state.ready || state.error) window.clearTimeout(timeout);
      if (error.hidden === state.error) error.hidden = !state.error;
      if (play.disabled === state.ready) play.disabled = !state.ready;
      setPlaying(state.playing);
      if (!seek.matches(":active")) {
        if (
          state.duration !== duration &&
          Number.isFinite(state.duration) &&
          state.duration > 0
        ) {
          duration = state.duration;
          seek.max = String(duration);
          seek.disabled = false;
        }
        if (Number.isFinite(state.seconds)) setTime(state.seconds);
      }
    });
    const togglePlayback = () => {
      if (play.disabled) return;
      if (playing) session.pause();
      else session.play();
    };
    play.addEventListener("click", togglePlayback, options);
    bunny.addEventListener(
      "click",
      (event) => {
        if (event.target === bunny) togglePlayback();
      },
      options,
    );
    seek.addEventListener(
      "change",
      () => {
        const seconds = seek.valueAsNumber;
        if (seconds !== lastScrubPosition) session.seek(seconds);
        lastScrubPosition = undefined;
        lastScrubTime = -Infinity;
      },
      options,
    );
    seek.addEventListener(
      "input",
      () => {
        const seconds = seek.valueAsNumber;
        setTime(seconds);
        const now = performance.now();
        // Drag events can arrive faster than the embedded player can seek.
        if (now - lastScrubTime < 80) return;
        session.seek(seconds);
        lastScrubTime = now;
        lastScrubPosition = seconds;
      },
      options,
    );

    return () => {
      controller.abort();
      window.clearTimeout(timeout);
      restore();
    };
  }, [open, preview, german]);
  return (
    <div
      ref={ref}
      className="gallery-bunny min-w-0"
      style={
        {
          "--video-aspect-ratio": preview.host.dataset.videoAspectRatio,
        } as React.CSSProperties
      }
    >
      <div className="player-slot pointer-events-none size-full rounded-lg" />
      <div className="video-controls">
        <button
          type="button"
          data-video-play
          aria-label={german ? "Abspielen" : "Play"}
          disabled
        >
          <svg
            className="play-icon"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M9.24394 2.36758C7.41419 1.18362 5 2.49701 5 4.67639V19.3238C5 21.5032 7.41419 22.8166 9.24394 21.6326L20.5624 14.3089C22.2371 13.2253 22.2372 10.775 20.5624 9.69129L9.24394 2.36758Z"></path>
          </svg>
          <svg
            className="pause-icon"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M6.75 3C5.23122 3 4 4.23122 4 5.75V18.25C4 19.7688 5.23122 21 6.75 21H7.25C8.76878 21 10 19.7688 10 18.25V5.75C10 4.23122 8.76878 3 7.25 3H6.75Z"></path>
            <path d="M16.75 3C15.2312 3 14 4.23122 14 5.75V18.25C14 19.7688 15.2312 21 16.75 21H17.25C18.7688 21 20 19.7688 20 18.25V5.75C20 4.23122 18.7688 3 17.25 3H16.75Z"></path>
          </svg>
        </button>
        <input
          type="range"
          data-video-seek
          aria-label={german ? "Wiedergabeposition" : "Playback position"}
          min="0"
          max="0"
          defaultValue="0"
          step="any"
          disabled
        />
      </div>
      <p
        data-video-error
        className="absolute top-3 left-3 rounded bg-zinc-950/90 px-3 py-2 text-sm text-zinc-100"
        role="status"
        hidden
      >
        {german
          ? "Das Video kann nicht abgespielt werden."
          : "Unable to play this video."}
      </p>
    </div>
  );
}
