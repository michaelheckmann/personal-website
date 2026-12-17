import * as Lightbox from "@ramka/react/lightbox";
import * as React from "react";
import { createPortal } from "react-dom";
import { createRoot } from "react-dom/client";

// Keep Astro's decoded, responsive image in place as the morph origin.
function SourceImage({
  image,
  imageRef,
  morphRef,
}: Pick<Lightbox.LightboxTriggerRenderState, "imageRef" | "morphRef"> & {
  image: HTMLImageElement;
}) {
  React.useLayoutEffect(() => {
    imageRef(image);
    morphRef(image);
    return () => {
      imageRef(null);
      morphRef(null);
    };
  }, [image, imageRef, morphRef]);
  return null;
}

export function mountGallery(images: HTMLImageElement[]) {
  const de = document.documentElement.lang === "de";
  const items = images.map((image, index) => {
    const source = image.closest("picture") ?? image;
    const standalone = source.matches("p > :only-child");
    const host = standalone
      ? source.parentElement!
      : document.createElement("span");
    if (!standalone) {
      source.parentNode!.insertBefore(host, source);
      host.appendChild(source);
    }
    host.classList.add("gallery-source");
    const caption =
      image
        .closest("figure")
        ?.querySelector("figcaption")
        ?.textContent?.trim() || image.alt;
    return { image, source, host, caption, id: String(index) };
  });
  const root = createRoot(document.createDocumentFragment());
  const handle = Lightbox.createHandle();
  const controls =
    "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-black/60 text-2xl hover:text-sun disabled:cursor-default disabled:opacity-40";
  root.render(
    <Lightbox.Root handle={handle} itemIds={items.map((item) => item.id)}>
      {items.map(({ image, host, caption, id }) =>
        createPortal(
          <Lightbox.Trigger
            itemId={id}
            className="absolute inset-0 size-full cursor-zoom-in"
            aria-label={[de ? "Bild vergrößern" : "Enlarge image", caption]
              .filter(Boolean)
              .join(": ")}
          >
            {({ imageRef, morphRef }) => (
              <SourceImage
                image={image}
                imageRef={imageRef}
                morphRef={morphRef}
              />
            )}
          </Lightbox.Trigger>,
          host,
          id,
        ),
      )}
      <Lightbox.Portal>
        <Lightbox.Backdrop className="fixed inset-0 z-[100] bg-zinc-950/95 backdrop-blur-sm" />
        <Lightbox.Content
          aria-label={de ? "Bildansicht" : "Image viewer"}
          className="fixed inset-0 z-[101] text-white"
        >
          <Lightbox.Close
            className={controls + " absolute top-3 right-3 z-10"}
            aria-label={de ? "Schließen" : "Close"}
          >
            ×
          </Lightbox.Close>
          <Lightbox.Slides
            className="size-full"
            aria-label={de ? "Bilder" : "Images"}
            aria-roledescription={de ? "Karussell" : "carousel"}
          >
            {items.map(({ id, image, caption }, index) => (
              <Lightbox.Slide
                key={id}
                className="basis-full shrink-0 px-3 pt-16 pb-20 sm:px-16"
                onClick={(event) => {
                  if (!(event.target as Element).closest("[data-ramka-media]"))
                    handle.close();
                }}
              >
                <Lightbox.Item
                  index={index}
                  itemId={id}
                  caption={caption}
                  aria-roledescription={de ? "Bild" : "slide"}
                  aria-label={`${index + 1} ${de ? "von" : "of"} ${items.length}`}
                >
                  <Lightbox.Zoom>
                    <Lightbox.Media
                      width={Number(image.getAttribute("width"))}
                      height={Number(image.getAttribute("height"))}
                    >
                      <img
                        src={image.src}
                        srcSet={image.srcset || undefined}
                        sizes="100vw"
                        alt={image.alt}
                        draggable={false}
                        className="object-contain"
                      />
                    </Lightbox.Media>
                  </Lightbox.Zoom>
                </Lightbox.Item>
              </Lightbox.Slide>
            ))}
          </Lightbox.Slides>
          {items.length > 1 && (
            <>
              <Lightbox.Previous
                aria-label={de ? "Vorheriges Bild" : "Previous image"}
                className={
                  controls + " absolute left-2 bottom-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
                }
              >
                ‹
              </Lightbox.Previous>
              <Lightbox.Next
                aria-label={de ? "Nächstes Bild" : "Next image"}
                className={
                  controls + " absolute right-2 bottom-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
                }
              >
                ›
              </Lightbox.Next>
            </>
          )}
          <div className="absolute inset-x-16 bottom-5 flex min-h-11 items-center justify-center text-center">
            <Lightbox.Caption className="mx-auto line-clamp-2 max-w-prose select-text text-zinc-300" />
          </div>
          <div className="absolute top-3 left-1/2 -translate-x-1/2 flex items-center gap-3">
            <Lightbox.ZoomOut
              className={controls}
              aria-label={de ? "Verkleinern" : "Zoom out"}
            >
              −
            </Lightbox.ZoomOut>
            {items.length > 1 && <Lightbox.Counter />}
            <Lightbox.ZoomIn
              className={controls}
              aria-label={de ? "Vergrößern" : "Zoom in"}
            >
              +
            </Lightbox.ZoomIn>
          </div>
        </Lightbox.Content>
      </Lightbox.Portal>
    </Lightbox.Root>,
  );
  function dispose() {
    root.unmount();
    for (const { host, source } of items) {
      host.classList.remove("gallery-source");
      if (host.tagName === "SPAN") host.replaceWith(source);
    }
  }
  document.addEventListener("astro:before-swap", dispose, { once: true });
  if (import.meta.hot) import.meta.hot.dispose(dispose);
}
