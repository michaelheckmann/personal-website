import * as Lightbox from "@ramka/react/lightbox";
import * as React from "react";
import { createPortal } from "react-dom";
import { createRoot } from "react-dom/client";

import { createBunnyPreview } from "@/lib/bunny-player";

import { BunnyVideo, GalleryOpen, InlineVideo } from "./gallery-video";

type ArticleMedia = HTMLImageElement | HTMLVideoElement | HTMLDivElement;

// Use the original Astro media for the transition, not the transparent button.
function GalleryOrigin({
  source,
  imageRef,
  morphRef,
}: Pick<Lightbox.LightboxTriggerRenderState, "imageRef" | "morphRef"> & {
  source: HTMLElement;
}) {
  React.useLayoutEffect(() => {
    if (source instanceof HTMLImageElement) imageRef(source);
    morphRef(source);
    return () => {
      imageRef(null);
      morphRef(null);
    };
  }, [source, imageRef, morphRef]);
  return null;
}

function isBackdrop(target: EventTarget) {
  return (
    target instanceof Element &&
    !target.closest("[data-ramka-media], video, .gallery-bunny")
  );
}

export function mountGallery(media: ArticleMedia[]) {
  const de = document.documentElement.lang === "de";
  const handle = Lightbox.createHandle();
  const controller = new AbortController();
  const items = media.map((element, index) => {
    const id = String(index);
    const caption =
      element
        .closest("figure")
        ?.querySelector("figcaption")
        ?.textContent?.trim() ||
      (element instanceof HTMLImageElement
        ? element.alt
        : element.dataset.videoTitle ||
          element.getAttribute("aria-label") ||
          element.title);
    if (element instanceof HTMLDivElement) {
      return {
        element,
        preview: createBunnyPreview(element, controller.signal),
        caption,
        id,
      };
    }
    if (element instanceof HTMLVideoElement) {
      const options = { signal: controller.signal };
      const open = () => handle.open(id);
      element.addEventListener("click", open, options);
      const original = ["role", "tabindex", "aria-haspopup", "aria-label"].map(
        (name) => [name, element.getAttribute(name)] as const,
      );
      element.tabIndex = 0;
      element.setAttribute("role", "button");
      element.setAttribute("aria-haspopup", "dialog");
      element.setAttribute(
        "aria-label",
        [de ? "Video vergrößern" : "Expand video", caption]
          .filter(Boolean)
          .join(": "),
      );
      element.addEventListener(
        "keydown",
        (event) => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          if (!event.repeat) open();
        },
        options,
      );
      controller.signal.addEventListener("abort", () => {
        for (const [name, value] of original) {
          if (value === null) element.removeAttribute(name);
          else element.setAttribute(name, value);
        }
      });
      return { element, caption, id };
    }
    const source = element.closest("picture") ?? element;
    const standalone = source.matches("p > :only-child");
    const host = standalone
      ? source.parentElement!
      : document.createElement("span");
    if (!standalone) {
      source.parentNode!.insertBefore(host, source);
      host.appendChild(source);
    }
    host.classList.add("gallery-source");
    return { element, source, host, caption, id };
  });
  const root = createRoot(document.createDocumentFragment());
  const controls =
    "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-black/60 text-2xl hover:text-sun disabled:cursor-default disabled:opacity-40";
  // The article and slide definitions are fixed for the lifetime of the page.
  const itemIds = items.map(({ id }) => id);
  const triggers = items.map(({ element, host, caption, id, preview }) => {
    const container = preview?.host ?? host;
    if (!container) return null;
    const label = preview
      ? de
        ? "Video vergrößern"
        : "Expand video"
      : de
        ? "Bild vergrößern"
        : "Enlarge image";
    return createPortal(
      <Lightbox.Trigger
        itemId={id}
        className="absolute inset-0 size-full cursor-zoom-in"
        aria-label={[label, caption].filter(Boolean).join(": ")}
      >
        {({ imageRef, morphRef }) => (
          <GalleryOrigin
            source={preview?.frameBox ?? element}
            imageRef={imageRef}
            morphRef={morphRef}
          />
        )}
      </Lightbox.Trigger>,
      container,
      id,
    );
  });
  let backdropPress: { x: number; y: number } | null = null;
  const slides = (
    <Lightbox.Slides
      className="size-full"
      aria-label={de ? "Medien" : "Media"}
      aria-roledescription={de ? "Karussell" : "carousel"}
    >
      {items.map(({ id, element, caption, preview }, index) => (
        <Lightbox.Slide
          key={id}
          className="basis-full shrink-0 px-3 pt-16 pb-20 sm:px-16"
          onPointerDownCapture={(event) => {
            backdropPress =
              event.isPrimary && event.button === 0 && isBackdrop(event.target)
                ? { x: event.clientX, y: event.clientY }
                : null;
          }}
          onPointerCancel={() => {
            backdropPress = null;
          }}
          onClick={(event) => {
            // A drag off a control or the media can end in a click
            // on its parent. Only dismiss a tap on empty space.
            const start = backdropPress;
            backdropPress = null;
            if (
              start &&
              isBackdrop(event.target) &&
              Math.hypot(event.clientX - start.x, event.clientY - start.y) < 8
            )
              handle.close();
          }}
        >
          <Lightbox.Item
            index={index}
            itemId={id}
            caption={caption}
            aria-roledescription={de ? "Folie" : "slide"}
            aria-label={`${index + 1} ${de ? "von" : "of"} ${items.length}`}
          >
            {element instanceof HTMLImageElement ? (
              <Lightbox.Zoom>
                <Lightbox.Media
                  width={Number(element.getAttribute("width"))}
                  height={Number(element.getAttribute("height"))}
                >
                  <img
                    src={element.src}
                    srcSet={element.srcset || undefined}
                    sizes="100vw"
                    alt={element.alt}
                    decoding="async"
                    draggable={false}
                    className="object-contain"
                  />
                </Lightbox.Media>
              </Lightbox.Zoom>
            ) : (
              ({ active, morphRef }) => (
                <div className="flex size-full items-center justify-center [container-type:size]">
                  {preview ? (
                    active && (
                      <BunnyVideo preview={preview} morphRef={morphRef} />
                    )
                  ) : (
                    <InlineVideo
                      active={active}
                      source={element}
                      caption={caption}
                    />
                  )}
                </div>
              )
            )}
          </Lightbox.Item>
        </Lightbox.Slide>
      ))}
    </Lightbox.Slides>
  );
  const previews = items.flatMap((item) =>
    item.preview ? [item.preview] : [],
  );
  const inlineVideos = media.filter(
    (el): el is HTMLVideoElement => el instanceof HTMLVideoElement,
  );
  function Gallery() {
    const [open, setOpen] = React.useState(false);
    const [activeIndex, setActiveIndex] = React.useState(0);
    const active = media[activeIndex];
    const zoom = active instanceof HTMLImageElement;
    React.useLayoutEffect(() => {
      for (const preview of previews) preview.setCovered(open);
      if (!open) return;
      const playing = inlineVideos.filter((video) => !video.paused);
      for (const video of playing) video.pause();
      return () => {
        for (const video of playing) void video.play().catch(() => {});
      };
    }, [open]);
    return (
      <Lightbox.Root
        onOpenChange={setOpen}
        onValueChange={(_, details) => setActiveIndex(details.index)}
        finalFocus={({ trigger }) =>
          active instanceof HTMLVideoElement ? active : trigger
        }
        handle={handle}
        itemIds={itemIds}
      >
        {triggers}
        <Lightbox.Portal>
          <Lightbox.Backdrop className="fixed inset-0 z-[100] bg-zinc-950/95" />
          <Lightbox.Content
            aria-label={de ? "Medienansicht" : "Media viewer"}
            className="fixed inset-0 z-[101] text-white"
          >
            <Lightbox.Close
              className={controls + " absolute top-3 right-3 z-10"}
              aria-label={de ? "Schließen" : "Close"}
            >
              ×
            </Lightbox.Close>
            <GalleryOpen.Provider value={open}>{slides}</GalleryOpen.Provider>
            {items.length > 1 && (
              <>
                <Lightbox.Previous
                  aria-label={de ? "Zurück" : "Previous item"}
                  className={
                    controls +
                    " absolute left-2 bottom-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
                  }
                >
                  ‹
                </Lightbox.Previous>
                <Lightbox.Next
                  aria-label={de ? "Weiter" : "Next item"}
                  className={
                    controls +
                    " absolute right-2 bottom-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
                  }
                >
                  ›
                </Lightbox.Next>
              </>
            )}
            <div className="pointer-events-none absolute inset-x-16 bottom-5 flex min-h-11 items-center justify-center text-center">
              <Lightbox.Caption className="pointer-events-auto mx-auto line-clamp-2 max-w-prose select-text text-zinc-300" />
            </div>
            <div className="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-3">
              {zoom && (
                <Lightbox.ZoomOut
                  className={controls}
                  aria-label={de ? "Verkleinern" : "Zoom out"}
                >
                  −
                </Lightbox.ZoomOut>
              )}
              {media.length > 1 && <Lightbox.Counter />}
              {zoom && (
                <Lightbox.ZoomIn
                  className={controls}
                  aria-label={de ? "Vergrößern" : "Zoom in"}
                >
                  +
                </Lightbox.ZoomIn>
              )}
            </div>
          </Lightbox.Content>
        </Lightbox.Portal>
      </Lightbox.Root>
    );
  }
  root.render(<Gallery />);
  function dispose() {
    root.unmount();
    controller.abort();
    for (const { host, source } of items) {
      if (!host) continue;
      host.classList.remove("gallery-source");
      if (host.tagName === "SPAN") host.replaceWith(source);
    }
  }
  document.addEventListener("astro:before-swap", dispose, { once: true });
  if (import.meta.hot) import.meta.hot.dispose(dispose);
}
