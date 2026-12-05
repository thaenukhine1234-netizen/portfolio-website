import { useEffect, useRef, useState } from "react";
import { galleryItems } from "../data/gallery";
import Lightbox from "./Lightbox";

const reduceMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Gallery() {
  const orderedItems = [...galleryItems].sort((a, b) => Number(a.extra) - Number(b.extra));
  const [expanded, setExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const gridRef = useRef(null);

  useEffect(() => {
    if (!expanded) return;

    const firstExtra = gridRef.current?.querySelector(".gallery-extra");
    if (!firstExtra) return;

    firstExtra.focus({ preventScroll: true });
    firstExtra.scrollIntoView({
      behavior: reduceMotion() ? "auto" : "smooth",
      block: "center",
    });
  }, [expanded]);

  const navigate = (delta) => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return (
        (current + delta + orderedItems.length) % orderedItems.length
      );
    });
  };

  return (
    <section id="gallery" className="section-pad relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-sand/25"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-sage/20 blur-3xl"
        aria-hidden="true"
      ></div>

      <div className="container-x relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-4">
              <span className="eyebrow">09 — Beyond the boardroom</span>
              <span className="section-rule"></span>
            </div>
            <h2 className="display-lg reveal mt-6 max-w-3xl text-balance">
              A life beyond the <span className="italic text-clay">boardroom.</span>
            </h2>
          </div>
          <p className="body-copy reveal reveal-delay-1 max-w-md lg:col-span-4 lg:pb-2">
            Clinics, communities and the people met along the way. Creativity,
            nature and heritage keep the work human.
          </p>
        </div>

        <div
          id="gallery-grid"
          ref={gridRef}
          className="mt-12 columns-2 gap-3 sm:gap-4 md:columns-3 xl:columns-4"
        >
          {orderedItems.map((item, index) => (
            <button
              key={item.full}
              type="button"
              className={`gallery-item group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-sand text-left sm:mb-4 ${
                item.extra && !expanded ? "gallery-extra is-hidden" : ""
              }`}
              aria-label={`View larger: ${item.caption}`}
              onClick={() => setActiveIndex(index)}
            >
              <img
                src={item.thumb}
                width={item.width}
                height={item.height}
                alt={item.alt}
                className="w-full"
                loading="lazy"
                decoding="async"
              />
              <span className="gallery-caption pointer-events-none absolute inset-x-0 bottom-0 p-4 text-cream">
                <span className="block text-[8px] font-medium uppercase tracking-[0.18em] text-cream/85">
                  {item.category}
                </span>
                <span className="mt-1 block font-display text-lg leading-tight">
                  {item.caption}
                </span>
              </span>
            </button>
          ))}
        </div>

        {!expanded && (
          <div className="mt-8 text-center">
            <button
              type="button"
              className="btn-ghost"
              onClick={() => setExpanded(true)}
            >
              Show 5 more photographs
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <path
                  d="M12 5v14m0 0 5-5m-5 5-5-5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        )}
      </div>

      {activeIndex !== null && (
        <Lightbox
          items={orderedItems}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={navigate}
        />
      )}
    </section>
  );
}
