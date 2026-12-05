import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { credentials, credentialCategories } from "../data/credentials";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { useReveal } from "../hooks/usePageEffects";

const CV = "assets/files/Dr-Thae-Nu-Khine-CV.pdf";

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path
        d="M7 17 17 7m0 0H8m9 0v9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CredentialCard({ credential, index }) {
  const delay =
    index % 3 === 1
      ? " reveal-delay-1"
      : index % 3 === 2
        ? " reveal-delay-2"
        : "";

  return (
    <article
      id={credential.id}
      className={`credential-card reveal${delay} flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-card`}
    >
      <div className={`credential-preview ${credential.previewExtra}`}>
        <span className="absolute left-4 top-4 z-10 rounded-full bg-cream/90 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-forest backdrop-blur">
          {credential.label}
        </span>
        {credential.image ? (
          <img
            src={credential.image.src}
            width={credential.image.width}
            height={credential.image.height}
            alt={credential.image.alt}
            className={
              credential.image.type === "certificate"
                ? "cert-preview-image"
                : "badge-image"
            }
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="text-center text-cream">
            <p className="font-display text-6xl font-light leading-none">
              7<span className="text-gold">w</span>
            </p>
            <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.2em] text-cream/70">
              Build a real product with AI
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-clay">
          {credential.issuer}
        </p>
        <h2 className="mt-2 font-display text-xl leading-snug">
          {credential.title}
        </h2>
        <p className="mt-2 text-[11px] text-ink/65">{credential.issued}</p>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/10 pt-4">
          {credential.links.map((link) => (
            <a
              key={`${credential.id}-${link.href}`}
              href={link.href}
              target="_blank"
              rel="noopener"
              className="credential-link"
            >
              {link.label}
              <ArrowIcon />
            </a>
          ))}
          {credential.note && (
            <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-ink/65">
              {credential.note}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function CredentialsPage() {
  const { hash } = useLocation();
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  useDocumentMeta(
    "Credentials — Dr. Thae Nu Khine",
    "Nineteen professional credentials held by Dr. Thae Nu Khine across AI, data, marketing and leadership — including a Google AI Professional Certificate and verified digital badges."
  );

  const normalizedQuery = query.trim().toLowerCase();

  const visible = useMemo(
    () =>
      credentials.filter((credential) => {
        const categoryMatch =
          category === "all" || credential.category === category;
        const queryMatch =
          !normalizedQuery ||
          `${credential.title} ${credential.issuer} ${credential.search}`
            .toLowerCase()
            .includes(normalizedQuery);
        return categoryMatch && queryMatch;
      }),
    [category, normalizedQuery]
  );

  useReveal([visible]);

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const highlightTimer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (!target?.classList.contains("credential-card")) return;
      target.classList.add("credential-highlight");
      window.setTimeout(
        () => target.classList.remove("credential-highlight"),
        2800
      );
    }, 120);

    return () => window.clearTimeout(highlightTimer);
  }, [hash]);

  const clearFilters = () => {
    setCategory("all");
    setQuery("");
  };

  return (
    <main id="main">
      <section className="relative overflow-hidden pb-12 pt-32 sm:pt-36 lg:pb-14 lg:pt-40">
        <div
          className="pointer-events-none absolute inset-0 bg-grid opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
          aria-hidden="true"
        ></div>
        <div
          className="pointer-events-none absolute -right-48 -top-56 h-[38rem] w-[38rem] rounded-full bg-sage/25 blur-3xl"
          aria-hidden="true"
        ></div>
        <div
          className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
          aria-hidden="true"
        ></div>

        <div className="container-x relative">
          <nav
            className="reveal flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-ink/65"
            aria-label="Breadcrumb"
          >
            <Link to="/" className="transition hover:text-ink">
              Portfolio
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink/65">Credentials</span>
          </nav>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-8">
              <p className="eyebrow reveal">Credentials</p>
              <h1 className="display-xl reveal reveal-delay-1 mt-5 text-balance">
                A practice of
                <br />
                <span className="italic text-clay">lifelong learning.</span>
              </h1>
            </div>
            <div className="reveal reveal-delay-2 lg:col-span-4 lg:pb-3">
              <p className="body-lg max-w-md">
                Nineteen credentials across AI, data, marketing and leadership —
                with the verified badges and certificates to show for it.
              </p>
              <a href={CV} download className="text-link mt-5">
                Download the full CV
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <path
                    d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>

          <div className="reveal reveal-delay-2 mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 sm:mt-14 lg:grid-cols-4">
            <div className="bg-cream p-5 sm:p-6">
              <p className="font-display text-4xl font-light leading-none">
                <span data-count="19">19</span>
              </p>
              <p className="mt-2.5 text-[9px] font-medium uppercase tracking-[0.15em] text-ink/65">
                Professional credentials
              </p>
            </div>
            <div className="bg-cream p-5 sm:p-6">
              <p className="font-display text-4xl font-light leading-none">
                <span data-count="9">9</span>
              </p>
              <p className="mt-2.5 text-[9px] font-medium uppercase tracking-[0.15em] text-ink/65">
                Digital badges
              </p>
            </div>
            <div className="bg-cream p-5 sm:p-6">
              <p className="font-display text-4xl font-light leading-none">
                <span data-count="5">5</span>
              </p>
              <p className="mt-2.5 text-[9px] font-medium uppercase tracking-[0.15em] text-ink/65">
                Learning categories
              </p>
            </div>
            <div className="bg-cream p-5 sm:p-6">
              <p className="font-display text-4xl font-light leading-none">
                2020<span className="text-clay">–</span>26
              </p>
              <p className="mt-2.5 text-[9px] font-medium uppercase tracking-[0.15em] text-ink/65">
                Continuous learning
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="sticky top-20 z-30 border-y border-ink/10 bg-cream/92 backdrop-blur-md">
        <div className="container-x flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-1"
            role="group"
            aria-label="Filter credentials by category"
          >
            {credentialCategories.map((item) => (
              <button
                key={item.id}
                type="button"
                className="filter-button"
                aria-pressed={category === item.id}
                onClick={() => setCategory(item.id)}
              >
                {item.label}{" "}
                <span className="ml-1 opacity-50">{item.count}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative min-w-0 flex-1 lg:w-64">
              <span
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/65"
                aria-hidden="true"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m16.5 16.5 4 4" strokeLinecap="round" />
                </svg>
              </span>
              <label htmlFor="credential-search" className="sr-only">
                Search credentials
              </label>
              <input
                id="credential-search"
                type="search"
                className="field !rounded-full !border-ink/10 !bg-white/60 !py-2.5 !pl-10 !pr-4"
                placeholder="Search credentials…"
                autoComplete="off"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <p
              className="hidden shrink-0 text-[10px] font-medium uppercase tracking-[0.14em] text-ink/65 sm:block"
              aria-live="polite"
            >
              {visible.length} shown
            </p>
          </div>
        </div>
      </div>

      <section className="pb-16 pt-10 sm:pt-12">
        <div className="container-x">
          {visible.length > 0 ? (
            <div
              id="credentials-grid"
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {visible.map((credential, index) => (
                <CredentialCard
                  key={credential.id}
                  credential={credential}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-forest/[0.07] text-forest">
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m16.5 16.5 4 4" strokeLinecap="round" />
                </svg>
              </span>
              <h2 className="mt-5 font-display text-2xl">
                No credentials match that search.
              </h2>
              <p className="mx-auto mt-2 max-w-sm text-sm text-ink/65">
                Try a different keyword, or reset the filters to see all
                nineteen credentials.
              </p>
              <button
                type="button"
                className="btn-ghost mt-6"
                onClick={clearFilters}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="container-x">
          <div className="on-dark relative overflow-hidden rounded-3xl bg-forest p-8 text-cream shadow-lift sm:p-12">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl"
              aria-hidden="true"
            ></div>
            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                  The short version
                </p>
                <h2 className="display-md mt-3 max-w-xl text-balance">
                  Everything above, on{" "}
                  <span className="italic text-gold">one page.</span>
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-cream/70">
                  A full CV with the roles, results and references behind the
                  credentials.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
                <a href={CV} download className="btn-light">
                  Download CV
                </a>
                <Link to="/" className="btn-outline-light">
                  Back to portfolio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
