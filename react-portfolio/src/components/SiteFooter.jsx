import { Link, useLocation } from "react-router-dom";

const EMAIL = "thaenukhine1234@gmail.com";
const CV = "assets/files/Dr-Thae-Nu-Khine-CV.pdf";
const YEAR = new Date().getFullYear();

function SectionLink({ id, children, className }) {
  const { pathname } = useLocation();

  const handleClick = (event) => {
    if (pathname === "/") {
      event.preventDefault();
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <Link to={`/#${id}`} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}

export default function SiteFooter() {
  return (
    <footer className="border-t border-cream/10 bg-ink text-cream">
      <div className="container-x py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="flex items-center gap-3"
              aria-label="Dr. Thae Nu Khine — home"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-cream font-display text-lg text-forest">
                TK
              </span>
              <span>
                <span className="block font-display text-lg leading-tight">
                  Thae Nu Khine
                </span>
                <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.22em] text-cream/70">
                  Healthcare · Data · AI
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/70">
              Public Health professional, marketing and business intelligence leader — building
              healthier systems and stronger brands.
            </p>
            <p className="mt-5 flex items-center gap-2 text-xs text-cream/70">
              <span className="h-1.5 w-1.5 rounded-full bg-gold"></span>
              Yangon, Myanmar · Open to opportunities for global consultation and collaboration
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/70">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <SectionLink id="about" className="footer-link">
                  About
                </SectionLink>
              </li>
              <li>
                <SectionLink id="experience" className="footer-link">
                  Experience
                </SectionLink>
              </li>
              <li>
                <SectionLink id="work" className="footer-link">
                  Selected work
                </SectionLink>
              </li>
              <li>
                <Link to="/certifications" className="footer-link">
                  Credentials
                </Link>
              </li>
              <li>
                <SectionLink id="gallery" className="footer-link">
                  Gallery
                </SectionLink>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/70">
              Get in touch
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={`mailto:${EMAIL}`} className="footer-link">
                  {EMAIL}
                </a>
              </li>
              <li>
                <a href="tel:+959976555306" className="footer-link">
                  +95 9 976 555 306
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/thaenukhine1234-netizen"
                  target="_blank"
                  rel="noopener"
                  className="footer-link"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href={CV} download className="footer-link">
                  Download CV (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-cream/10 pt-6 text-[11px] text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {YEAR} Dr. Thae Nu Khine. All rights reserved.</p>
          <p>Built with React &amp; Tailwind CSS.</p>
          <a
            href="#main"
            className="inline-flex items-center gap-1.5 text-cream/70 transition hover:text-cream"
          >
            Back to top
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                d="M12 19V5m0 0-5 5m5-5 5 5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
