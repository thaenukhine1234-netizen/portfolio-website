import { Link } from "react-router-dom";
import { useDocumentMeta } from "../hooks/useDocumentMeta";

export default function NotFoundPage() {
  useDocumentMeta(
    "Page not found — Dr. Thae Nu Khine",
    "This page could not be found. Return to the portfolio of Dr. Thae Nu Khine.",
    { noindex: true }
  );

  return (
    <main
      id="main"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute -right-48 -top-56 h-[38rem] w-[38rem] rounded-full bg-sage/25 blur-3xl"
        aria-hidden="true"
      ></div>
      <div
        className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      ></div>

      <div className="container-x relative py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center reveal">404 — Page not found</p>
          <p
            className="reveal reveal-delay-1 mt-8 font-display text-[clamp(7rem,28vw,15rem)] font-light leading-[0.78] tracking-[-0.06em] text-forest/10"
            aria-hidden="true"
          >
            404
          </p>
          <h1 className="display-lg reveal reveal-delay-1 -mt-6 text-balance sm:-mt-10">
            This page has moved on to{" "}
            <span className="italic text-clay">somewhere else.</span>
          </h1>
          <p className="body-lg reveal reveal-delay-2 mx-auto mt-6 max-w-xl">
            The link may be old, or the page may never have existed. The work,
            the story and the credentials are all still a click away.
          </p>

          <div className="reveal reveal-delay-3 mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/" className="btn-primary">
              Back to the portfolio
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                aria-hidden="true"
              >
                <path
                  d="M5 12h14m-5-5 5 5-5 5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link to="/certifications" className="btn-ghost">
              Browse credentials
            </Link>
          </div>

          <div className="reveal reveal-delay-3 mx-auto mt-12 grid max-w-lg grid-cols-1 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 sm:grid-cols-3">
            <Link
              to="/#experience"
              className="group bg-cream p-5 text-left transition hover:bg-paper"
            >
              <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-clay">
                01
              </span>
              <span className="mt-2 block font-display text-xl leading-tight">
                Experience
              </span>
              <span className="mt-1 block text-xs text-ink/65">
                A decade of delivery
              </span>
            </Link>
            <Link
              to="/#work"
              className="group bg-cream p-5 text-left transition hover:bg-paper"
            >
              <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-clay">
                02
              </span>
              <span className="mt-2 block font-display text-xl leading-tight">
                Selected work
              </span>
              <span className="mt-1 block text-xs text-ink/65">
                Campaigns &amp; products
              </span>
            </Link>
            <Link
              to="/#contact"
              className="group bg-cream p-5 text-left transition hover:bg-paper"
            >
              <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-clay">
                03
              </span>
              <span className="mt-2 block font-display text-xl leading-tight">
                Contact
              </span>
              <span className="mt-1 block text-xs text-ink/65">
                Start a conversation
              </span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
