import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-10 pt-32 sm:pb-14 sm:pt-36 lg:pb-16 lg:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" aria-hidden="true"></div>
      <div className="pointer-events-none absolute -right-48 -top-56 h-[42rem] w-[42rem] rounded-full bg-sage/25 blur-3xl" aria-hidden="true"></div>
      <div className="pointer-events-none absolute -left-40 top-1/2 h-96 w-96 rounded-full bg-gold/10 blur-3xl" aria-hidden="true"></div>
    
      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10 xl:gap-16">
          <div className="lg:col-span-6 xl:col-span-6">
            <p className="eyebrow reveal">Public Health professional · Marketing &amp; BI Leader · AI Builder</p>
    
            <h1 className="display-xl reveal reveal-delay-1 mt-5 text-balance">
              Dr. Thae Nu
              <span className="block italic text-clay">Khine</span>
            </h1>
    
            <p className="body-lg reveal reveal-delay-2 mt-7 max-w-xl text-pretty">
              I blend more than 10 years of public health experience with digital transformation, research and evidence-based practice to make better decisions and build solutions that expand women&rsquo;s choices in Myanmar.
            </p>
    
            <div className="reveal reveal-delay-2 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/#work" className="btn-primary group">
                Explore my work
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Link>
              <a href="assets/files/Dr-Thae-Nu-Khine-CV.pdf" download className="btn-ghost">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Download CV
              </a>
            </div>
    
            <p className="reveal reveal-delay-3 mt-8 flex items-start gap-2.5 text-xs leading-relaxed text-ink/65">
              <span className="relative mt-1 flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-forest/50"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-forest"></span>
              </span>
              <span>Currently leading marketing, business intelligence &amp; AI at <span className="font-medium text-ink/75">MedSafe Innovation Myanmar</span> · Open to global collaborations</span>
            </p>
          </div>
    
          <div className="reveal reveal-delay-2 relative lg:col-span-6">
            <figure className="hero-photo relative overflow-hidden rounded-[2rem] bg-sand shadow-lift" tabIndex={0}>
              <img
                src="assets/images/portrait-1600.webp"
                srcSet="assets/images/portrait-900.webp 900w, assets/images/portrait-1600.webp 1600w"
                sizes="(min-width: 1024px) 46vw, 100vw"
                width="1600"
                height="1067"
                alt="Dr. Thae Nu Khine"
              className="aspect-[4/3] w-full scale-[1.2] object-cover object-[68%_center]"
                fetchPriority="high"
                decoding="async"
              />
              <figcaption className="photo-caption absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-cream sm:p-6">
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-cream/80">Yangon, Myanmar</span>
                <span className="rounded-full border border-cream/40 bg-transparent px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-cream">M.B., B.S. · 2015</span>
              </figcaption>
            </figure>
    
            <div className="absolute -right-2 -top-6 hidden items-center gap-3 rounded-2xl border border-ink/10 bg-paper/95 px-4 py-3 shadow-soft backdrop-blur sm:flex lg:-right-6">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gold/15 text-gold">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.6 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9L12 2.6Z"/></svg>
              </span>
              <span>
                <span className="block text-sm font-semibold leading-tight">5 MSI awards &amp; honours</span>
                <span className="mt-0.5 block text-[10px] uppercase tracking-[0.14em] text-ink/65">Sales · Team · Impact</span>
              </span>
            </div>
    
            <div className="animate-float transition duration-300 hover:-translate-y-2 hover:shadow-lift absolute -bottom-7 -left-2 hidden items-center gap-3 rounded-2xl border border-ink/10 bg-paper/95 px-4 py-3 shadow-soft backdrop-blur sm:flex lg:-left-6">
              <img src="assets/images/badges/google-ai-professional-certificate.webp" width="40" height="40" alt="" className="h-10 w-10 object-contain" loading="lazy" decoding="async" />
              <span>
                <span className="block text-sm font-semibold leading-tight">Google AI Professional</span>
                <span className="mt-0.5 block text-[10px] uppercase tracking-[0.14em] text-ink/65">Certificate · 2026</span>
              </span>
            </div>
          </div>
        </div>
    
        {/* Impact stats */}
        <div className="reveal mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 sm:mt-24 lg:grid-cols-4">
          <div className="bg-cream p-6 sm:p-7">
            <p className="font-display text-4xl font-light leading-none sm:text-5xl"><span data-count="11">11</span><span className="text-clay">+</span></p>
            <p className="mt-2.5 text-[10px] font-medium uppercase leading-relaxed tracking-[0.15em] text-ink/65">Years in healthcare &amp; social impact</p>
          </div>
          <div className="bg-cream p-6 sm:p-7">
            <p className="font-display text-4xl font-light leading-none sm:text-5xl"><span data-count="5">5</span></p>
            <p className="mt-2.5 text-[10px] font-medium uppercase leading-relaxed tracking-[0.15em] text-ink/65">Global &amp; national honours</p>
          </div>
          <div className="bg-cream p-6 sm:p-7">
            <p className="font-display text-4xl font-light leading-none sm:text-5xl"><span data-count="19">19</span></p>
            <p className="mt-2.5 text-[10px] font-medium uppercase leading-relaxed tracking-[0.15em] text-ink/65">Professional credentials</p>
          </div>
          <div className="bg-cream p-6 sm:p-7">
            <p className="font-display text-4xl font-light leading-none sm:text-5xl"><span data-count="4">4</span></p>
            <p className="mt-2.5 text-[10px] font-medium uppercase leading-relaxed tracking-[0.15em] text-ink/65">Countries of collaboration</p>
          </div>
        </div>
      </div>
    </section>
  );
}
