import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import BackToTop from "./components/BackToTop";
import Hero from "./sections/Hero";
import Marquee from "./sections/Marquee";
import About from "./sections/About";
import Expertise from "./sections/Expertise";
import Experience from "./sections/Experience";
import Work from "./sections/Work";
import Research from "./sections/Research";
import Recognition from "./sections/Recognition";
import CredentialsPreview from "./sections/CredentialsPreview";
import Gallery from "./components/Gallery";
import Contact from "./sections/Contact";
import { useCounters, useReveal, useScrollSpy } from "./hooks/usePageEffects";
import { credentials, credentialCategories } from "./data/credentials";
import { useEffect, useMemo, useState } from "react";

const ISSUER_LOGOS = [
  { match: "Google", name: "Google", mark: "G", tone: "google" },
  { match: "Coursera", name: "Coursera", mark: "C", tone: "coursera" },
  { match: "Meta", name: "Meta", mark: "∞", tone: "meta" },
  { match: "Harvard", name: "Harvard ManageMentor", mark: "H", tone: "harvard" },
  { match: "MSI", name: "MSI", mark: "MSI", tone: "msi" },
  { match: "UNDP", name: "UNDP", mark: "UNDP", tone: "undp" },
  { match: "MMDT", name: "MMDT", mark: "M", tone: "mmdt" },
  { match: "AIM ASEAN", name: "AIM ASEAN", mark: "AIM", tone: "aim" },
  { match: "CaLP", name: "CaLP / IRC", mark: "IRC", tone: "irc" },
];

function IssuerLogos({ issuer }) {
  const logos = ISSUER_LOGOS.filter((logo) => issuer.includes(logo.match));
  return <div className="flex flex-wrap items-center gap-2" aria-label={`Certified by ${issuer}`}>
    {logos.map((logo) => <span key={logo.name} className={`issuer-logo issuer-logo-${logo.tone}`} title={logo.name}><span className="issuer-logo-mark" aria-hidden="true">{logo.mark}</span><span>{logo.name}</span></span>)}
  </div>;
}

function Effects() {
  const { pathname } = useLocation();
  useReveal([pathname]);
  useCounters([pathname]);
  useScrollSpy(pathname);
  return null;
}

function PageTransition({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return <div key={pathname} className="page-transition">{children}</div>;
}

function Home() {
  useEffect(() => {
    if (window.location.hash) {
      requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView());
    }
  }, []);

  return (
    <>
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Expertise />
        <Experience />
        <Work />
        <Research />
        <Recognition />
        <CredentialsPreview />
        <Gallery />
        <Contact />
      </main>
    </>
  );
}

function CredentialsPage() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const visible = useMemo(() => credentials.filter((credential) => {
    const categoryMatch = category === "all" || credential.category === category;
    const queryMatch = !normalizedQuery || `${credential.title} ${credential.issuer} ${credential.search}`.toLowerCase().includes(normalizedQuery);
    return categoryMatch && queryMatch;
  }), [category, normalizedQuery]);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "center" }));
  }, []);

  return (
    <main id="main">
      <section className="relative overflow-hidden pb-12 pt-32 sm:pt-36 lg:pb-14 lg:pt-40">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
        <div className="container-x relative">
          <p className="eyebrow reveal">Credentials</p>
          <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
            <h1 className="display-xl reveal reveal-delay-1 text-balance lg:col-span-8">A practice of<br /><span className="italic text-clay">lifelong learning.</span></h1>
            <p className="body-lg reveal reveal-delay-2 max-w-md lg:col-span-4">Nineteen credentials across AI, data, marketing and leadership — with the verified badges and certificates to show for it.</p>
          </div>
        </div>
      </section>

      <div className="sticky top-20 z-30 border-y border-ink/10 bg-cream/92 backdrop-blur-md">
        <div className="container-x flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar flex gap-2 overflow-x-auto" role="group" aria-label="Filter credentials by category">
            {credentialCategories.map((item) => <button key={item.id} type="button" className="filter-button shrink-0" aria-pressed={category === item.id} onClick={() => setCategory(item.id)}>{item.label} <span className="ml-1 opacity-50">{item.count}</span></button>)}
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="credential-search" className="sr-only">Search credentials</label>
            <input id="credential-search" type="search" className="field !rounded-full !border-ink/10 !bg-white/60 !py-2.5" placeholder="Search credentials…" value={query} onChange={(event) => setQuery(event.target.value)} />
            <p className="hidden shrink-0 text-[10px] font-medium uppercase tracking-[0.14em] text-ink/65 sm:block" aria-live="polite">{visible.length} shown</p>
          </div>
        </div>
      </div>

      <section className="pb-20 pt-10 sm:pt-12">
        <div className="container-x">
          {visible.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{visible.map((credential) => <CredentialCard key={credential.id} credential={credential} />)}</div> : <div className="rounded-3xl border border-ink/10 bg-paper p-12 text-center"><h2 className="font-display text-3xl">No credentials found</h2><button type="button" className="text-link mt-5" onClick={() => { setCategory("all"); setQuery(""); }}>Clear filters</button></div>}
        </div>
      </section>
    </main>
  );
}

function CredentialCard({ credential }) {
  return <article id={credential.id} className="credential-card reveal flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-card">
    <div className="credential-preview"><span className="absolute left-4 top-4 z-10 rounded-full bg-cream/90 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-forest backdrop-blur">{credential.label}</span>{credential.image ? <img src={`/${credential.image.src}`} width={credential.image.width} height={credential.image.height} alt={credential.image.alt} className="badge-image" loading="lazy" decoding="async" /> : <span className="font-display text-5xl font-light text-cream/80">MMDT</span>}</div>
    <div className="flex flex-1 flex-col p-6"><IssuerLogos issuer={credential.issuer} /><h2 className="mt-3 font-display text-xl leading-snug">{credential.title}</h2><p className="mt-2 text-[11px] text-ink/65">{credential.issued}</p><div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 border-t border-ink/10 pt-4">{credential.links.map((link) => <a key={link.href} href={link.external ? link.href : `/${link.href}`} target="_blank" rel="noopener" className="credential-link">{link.label} <span aria-hidden="true">↗</span></a>)}</div></div>
  </article>;
}

export default function App() {
  return <BrowserRouter><SiteHeader /><Effects /><PageTransition><Routes><Route path="/" element={<Home />} /><Route path="/certifications" element={<CredentialsPage />} /><Route path="*" element={<Home />} /></Routes></PageTransition><SiteFooter /><BackToTop /></BrowserRouter>;
}
