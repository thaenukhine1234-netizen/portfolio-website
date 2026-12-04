import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const EMAIL = "thaenukhine1234@gmail.com";
const CV = "assets/files/Dr-Thae-Nu-Khine-CV.pdf";

function ThemeToggle({ compact = false }) {
  const [dark, setDark] = useState(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    window.localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button
      type="button"
      className={compact ? "flex items-center gap-3 border-b border-cream/10 py-4 text-cream/85 transition hover:text-cream" : "theme-toggle grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink transition hover:border-ink/35"}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={dark}
      onClick={() => setDark((value) => !value)}
    >
      {dark ? (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" strokeLinecap="round" /></svg>
      ) : (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.7 15.4A8.5 8.5 0 0 1 8.6 3.3 8.5 8.5 0 1 0 20.7 15.4Z" /></svg>
      )}
      {compact && <span className="text-lg">{dark ? "Light theme" : "Dark theme"}</span>}
    </button>
  );
}

function SectionLink({ id, children, onClick, ...props }) {
  const { pathname } = useLocation();

  const handleClick = (event) => {
    onClick?.(event);

    if (pathname === "/") {
      event.preventDefault();
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <Link to={`/#${id}`} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}

const NAV_ITEMS = [
  { id: "about", label: "About", number: "01" },
  { id: "experience", label: "Experience", number: "02" },
  { id: "work", label: "Work", number: "03" },
  { id: "credentials", label: "Credentials", number: "04" },
  { id: "gallery", label: "Gallery", number: "05" },
  { id: "contact", label: "Contact", number: "06" },
];

export default function SiteHeader() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeButtonRef = useRef(null);
  const menuRef = useRef(null);
  const isCredentials = location.pathname === "/certifications";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;

    const previous = document.activeElement;
    document.documentElement.style.overflow = "hidden";
    document.documentElement.dataset.scrollLock = "true";
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab" || !menuRef.current) return;

      const focusable = Array.from(
        menuRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.offsetParent !== null);

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      delete document.documentElement.dataset.scrollLock;
      document.documentElement.style.overflow = "";
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:text-cream"
      >
        Skip to content
      </a>

      <header
        className={`site-header fixed inset-x-0 top-0 z-50 border-b border-transparent bg-cream/80 backdrop-blur-md ${
          scrolled ? "is-scrolled" : ""
        }`}
      >
        <div className="container-x flex h-20 items-center justify-between gap-6">
          <Link
            to="/"
            className="group flex items-center gap-3"
            aria-label="Dr. Thae Nu Khine — home"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-forest font-display text-lg text-cream transition duration-300 group-hover:bg-forest-deep">
              TK
            </span>
            <span className="hidden leading-none sm:block">
              <span className="block font-display text-[1.15rem] tracking-tight">
                Thae Nu Khine
              </span>
              <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.22em] text-moss">
                Healthcare · Data · AI
              </span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-0.5 lg:flex"
            aria-label="Main navigation"
          >
            {NAV_ITEMS.slice(0, 3).map((item) => (
              <SectionLink
                key={item.id}
                id={item.id}
                className="nav-link"
                data-nav={item.id}
              >
                {item.label}
              </SectionLink>
            ))}

            {isCredentials ? (
              <Link
                to="/certifications"
                className="nav-link"
                aria-current="page"
              >
                Credentials
              </Link>
            ) : (
              <SectionLink
                id="credentials"
                className="nav-link"
                data-nav="credentials"
              >
                Credentials
              </SectionLink>
            )}

            {NAV_ITEMS.slice(4).map((item) => (
              <SectionLink
                key={item.id}
                id={item.id}
                className="nav-link"
                data-nav={item.id}
              >
                {item.label}
              </SectionLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <ThemeToggle />
            <a
              href={CV}
              download
              className="btn-ghost !px-5 !py-2.5"
            >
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
              Download CV
            </a>
            <SectionLink id="contact" className="btn-primary !px-5 !py-2.5">
              Let&rsquo;s talk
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
            </SectionLink>
          </div>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink transition hover:border-ink/35 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <span className="sr-only">Open menu</span>
            <span className="menu-icon" aria-hidden="true">
              <span></span>
              <span></span>
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu fixed inset-0 z-[60] ${
          menuOpen ? "" : "hidden"
        } lg:hidden`}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        <div className="container-x flex h-20 items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-3"
            aria-label="Dr. Thae Nu Khine — home"
            onClick={closeMenu}
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-cream font-display text-lg text-forest">
              TK
            </span>
            <span className="leading-none">
              <span className="block font-display text-lg text-cream">
                Thae Nu Khine
              </span>
              <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.22em] text-cream/70">
                Healthcare · Data · AI
              </span>
            </span>
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream transition hover:border-cream/50"
            onClick={closeMenu}
          >
            <span className="sr-only">Close menu</span>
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

        <div className="container-x flex h-[calc(100%-5rem)] flex-col overflow-y-auto pb-8">
          <nav className="mt-6 flex flex-col" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) =>
              item.id === "credentials" ? (
                <Link
                  key={item.id}
                  to="/certifications"
                  className="flex items-center justify-between border-b border-cream/10 py-4 text-cream/85 transition hover:text-cream"
                  onClick={closeMenu}
                >
                  <span className="font-display text-3xl">{item.label}</span>
                  <span className="text-[10px] tracking-[0.2em] text-gold">
                    {item.number}
                  </span>
                </Link>
              ) : (
                <SectionLink
                  key={item.id}
                  id={item.id}
                  className="flex items-center justify-between border-b border-cream/10 py-4 text-cream/85 transition hover:text-cream"
                  onClick={closeMenu}
                >
                  <span className="font-display text-3xl">{item.label}</span>
                  <span className="text-[10px] tracking-[0.2em] text-gold">
                    {item.number}
                  </span>
                </SectionLink>
              )
            )}
            <ThemeToggle compact />
          </nav>

          <div className="mt-auto pt-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cream/70">
              Currently
            </p>
            <p className="mt-2 text-sm text-cream/75">
              Senior Manager, MedSafe Innovation Myanmar
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <SectionLink
                id="contact"
                className="btn-light w-full"
                onClick={closeMenu}
              >
                Start a conversation
              </SectionLink>
              <a
                href={CV}
                download
                className="btn-outline-light w-full"
                onClick={closeMenu}
              >
                Download CV (PDF)
              </a>
            </div>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-6 inline-block text-sm text-cream/70 underline underline-offset-4 hover:text-cream"
            >
              {EMAIL}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
