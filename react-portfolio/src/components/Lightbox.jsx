import { useEffect, useRef } from "react";

export default function Lightbox({ items, index, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(onClose);
  const navigateRef = useRef(onNavigate);

  closeRef.current = onClose;
  navigateRef.current = onNavigate;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!dialog.open) dialog.showModal();
    document.documentElement.style.overflow = "hidden";

    const handleClose = () => closeRef.current();
    const handleKeyDown = (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        navigateRef.current(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        navigateRef.current(1);
      }
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("keydown", handleKeyDown);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("keydown", handleKeyDown);
      if (dialog.open) dialog.close();
      document.documentElement.style.overflow = "";
    };
  }, []);

  const item = items[index];

  if (!item) return null;

  return (
    <dialog
      ref={dialogRef}
      className="lightbox fixed inset-0 z-[80] m-auto w-[calc(100%-1.5rem)] max-w-5xl rounded-3xl border-0 bg-transparent p-0 text-cream"
      aria-labelledby="lightbox-caption"
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
    >
      <div className="flex max-h-[calc(100dvh-2rem)] flex-col overflow-hidden rounded-3xl border border-cream/15 bg-forest-deep/95 p-4 shadow-lift backdrop-blur sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-cream/70">
            {index + 1} / {items.length}
          </p>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/70 transition hover:border-cream/40 hover:text-cream"
            onClick={() => dialogRef.current?.close()}
          >
            <span className="sr-only">Close gallery</span>
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="relative mt-4 flex min-h-0 flex-1 items-center justify-center">
          <button
            type="button"
            className="absolute left-0 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-cream/15 bg-forest-deep/70 text-cream/70 backdrop-blur transition hover:border-cream/40 hover:text-cream sm:-left-2"
            onClick={() => onNavigate(-1)}
          >
            <span className="sr-only">Previous photograph</span>
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path
                d="m15 5-7 7 7 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <img
            key={item.full}
            src={item.full}
            alt={item.alt}
            className="lightbox-image rounded-xl"
            width="1400"
            height="1000"
          />

          <button
            type="button"
            className="absolute right-0 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-cream/15 bg-forest-deep/70 text-cream/70 backdrop-blur transition hover:border-cream/40 hover:text-cream sm:-right-2"
            onClick={() => onNavigate(1)}
          >
            <span className="sr-only">Next photograph</span>
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path
                d="m9 5 7 7-7 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div className="mt-4 flex items-end justify-between gap-4 border-t border-cream/10 pt-4">
          <div>
            <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-gold">
              {item.category}
            </p>
            <p
              id="lightbox-caption"
              className="mt-1 font-display text-xl"
            >
              {item.caption || "Photograph"}
            </p>
          </div>
          <p className="hidden text-[10px] uppercase tracking-[0.14em] text-cream/70 sm:block">
            Use ← → to browse · Esc to close
          </p>
        </div>
      </div>
    </dialog>
  );
}
