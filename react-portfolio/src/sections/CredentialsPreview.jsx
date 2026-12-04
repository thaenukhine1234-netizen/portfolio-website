import { Link } from 'react-router-dom';

export default function CredentialsPreview() {
  return (
    <section id="credentials" className="section-pad border-y border-ink/10 bg-paper">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <span className="eyebrow">07 — Credentials</span>
              <span className="section-rule"></span>
            </div>
            <h2 className="display-lg reveal mt-6 text-balance">
              Credentialed in AI.<br />
              Grounded in <span className="italic text-clay">evidence.</span>
            </h2>
            <p className="body-copy reveal reveal-delay-1 mt-6 max-w-md">
              Nineteen credentials across AI, data, marketing and leadership — including a Google AI Professional Certificate, a Harvard ManageMentor certificate and verified digital badges.
            </p>
    
            <div className="reveal reveal-delay-2 mt-7 grid max-w-sm grid-cols-3 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10">
              <div className="bg-cream p-4 text-center">
                <p className="font-display text-2xl">19</p>
                <p className="mt-1 text-[8px] font-medium uppercase tracking-[0.12em] text-ink/65">Credentials</p>
              </div>
              <div className="bg-cream p-4 text-center">
                <p className="font-display text-2xl">9</p>
                <p className="mt-1 text-[8px] font-medium uppercase tracking-[0.12em] text-ink/65">Badges</p>
              </div>
              <div className="bg-cream p-4 text-center">
                <p className="font-display text-2xl">5</p>
                <p className="mt-1 text-[8px] font-medium uppercase tracking-[0.12em] text-ink/65">Categories</p>
              </div>
            </div>
    
            <div className="reveal reveal-delay-2 mt-7 flex flex-wrap gap-2">
              <span className="chip">AI &amp; automation</span>
              <span className="chip">Data &amp; analytics</span>
              <span className="chip">Marketing &amp; digital</span>
              <span className="chip">Leadership</span>
              <span className="chip">Social impact</span>
            </div>
    
            <div className="reveal reveal-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/certifications" className="btn-primary">
                Explore the credential wall
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Link>
              <a href="assets/files/Dr-Thae-Nu-Khine-CV.pdf" download className="btn-ghost">Full CV</a>
            </div>
          </div>
    
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              <Link to="/certifications#google-ai-professional-certificate" className="reveal group flex flex-col items-center rounded-2xl border border-ink/10 bg-cream p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-forest/25 hover:shadow-soft">
                <img src="assets/images/badges/google-ai-professional-certificate.webp" width="520" height="520" alt="Google AI Professional Certificate badge" className="h-20 w-20 object-contain sm:h-24 sm:w-24" loading="lazy" decoding="async" />
                <span className="mt-3 text-[11px] font-medium leading-snug">Google AI Professional</span>
                <span className="mt-1 text-[9px] uppercase tracking-[0.12em] text-ink/65">2026</span>
              </Link>
              <Link to="/certifications#google-ai-app-building" className="reveal reveal-delay-1 group flex flex-col items-center rounded-2xl border border-ink/10 bg-cream p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-forest/25 hover:shadow-soft">
                <img src="assets/images/badges/google-ai-app-building.webp" width="520" height="520" alt="Google AI for App Building badge" className="h-20 w-20 object-contain sm:h-24 sm:w-24" loading="lazy" decoding="async" />
                <span className="mt-3 text-[11px] font-medium leading-snug">AI for App Building</span>
                <span className="mt-1 text-[9px] uppercase tracking-[0.12em] text-ink/65">2026</span>
              </Link>
              <Link to="/certifications#google-ai-data-analysis" className="reveal reveal-delay-2 group flex flex-col items-center rounded-2xl border border-ink/10 bg-cream p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-forest/25 hover:shadow-soft">
                <img src="assets/images/badges/google-ai-data-analysis.webp" width="520" height="520" alt="Google AI for Data Analysis badge" className="h-20 w-20 object-contain sm:h-24 sm:w-24" loading="lazy" decoding="async" />
                <span className="mt-3 text-[11px] font-medium leading-snug">AI for Data Analysis</span>
                <span className="mt-1 text-[9px] uppercase tracking-[0.12em] text-ink/65">2026</span>
              </Link>
              <Link to="/certifications#google-ai-content-creation" className="reveal reveal-delay-3 group flex flex-col items-center rounded-2xl border border-ink/10 bg-cream p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-forest/25 hover:shadow-soft">
                <img src="assets/images/badges/google-ai-content-creation.webp" width="520" height="520" alt="Google AI for Content Creation badge" className="h-20 w-20 object-contain sm:h-24 sm:w-24" loading="lazy" decoding="async" />
                <span className="mt-3 text-[11px] font-medium leading-snug">AI for Content Creation</span>
                <span className="mt-1 text-[9px] uppercase tracking-[0.12em] text-ink/65">2026</span>
              </Link>
              <Link to="/certifications#google-ai-writing-communicating" className="reveal group flex flex-col items-center rounded-2xl border border-ink/10 bg-cream p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-forest/25 hover:shadow-soft">
                <img src="assets/images/badges/google-ai-writing-communicating.webp" width="520" height="520" alt="Google AI for Writing and Communicating badge" className="h-20 w-20 object-contain sm:h-24 sm:w-24" loading="lazy" decoding="async" />
                <span className="mt-3 text-[11px] font-medium leading-snug">AI for Writing</span>
                <span className="mt-1 text-[9px] uppercase tracking-[0.12em] text-ink/65">2026</span>
              </Link>
              <Link to="/certifications#google-ai-brainstorming-planning" className="reveal reveal-delay-1 group flex flex-col items-center rounded-2xl border border-ink/10 bg-cream p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-forest/25 hover:shadow-soft">
                <img src="assets/images/badges/google-ai-brainstorming-planning.webp" width="520" height="520" alt="Google AI for Brainstorming and Planning badge" className="h-20 w-20 object-contain sm:h-24 sm:w-24" loading="lazy" decoding="async" />
                <span className="mt-3 text-[11px] font-medium leading-snug">AI for Brainstorming</span>
                <span className="mt-1 text-[9px] uppercase tracking-[0.12em] text-ink/65">2026</span>
              </Link>
              <Link to="/certifications#google-ai-fundamentals" className="reveal reveal-delay-2 group flex flex-col items-center rounded-2xl border border-ink/10 bg-cream p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-forest/25 hover:shadow-soft">
                <img src="assets/images/badges/google-ai-fundamentals.webp" width="520" height="520" alt="Google AI Fundamentals badge" className="h-20 w-20 object-contain sm:h-24 sm:w-24" loading="lazy" decoding="async" />
                <span className="mt-3 text-[11px] font-medium leading-snug">AI Fundamentals</span>
                <span className="mt-1 text-[9px] uppercase tracking-[0.12em] text-ink/65">2026</span>
              </Link>
              <Link to="/certifications#google-ai-essentials" className="reveal reveal-delay-3 group flex flex-col items-center rounded-2xl border border-ink/10 bg-cream p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-forest/25 hover:shadow-soft">
                <img src="assets/images/badges/google-ai-essentials.webp" width="520" height="520" alt="Google AI Essentials badge" className="h-20 w-20 object-contain sm:h-24 sm:w-24" loading="lazy" decoding="async" />
                <span className="mt-3 text-[11px] font-medium leading-snug">AI Essentials</span>
                <span className="mt-1 text-[9px] uppercase tracking-[0.12em] text-ink/65">2024</span>
              </Link>
            </div>
            <div className="reveal mt-6 flex flex-wrap justify-end gap-2 border-t border-ink/10 pt-5" aria-label="Certified bodies">
              <span className="issuer-logo issuer-logo-google"><span className="issuer-logo-mark" aria-hidden="true">G</span>Google</span>
              <span className="issuer-logo issuer-logo-coursera"><span className="issuer-logo-mark" aria-hidden="true">C</span>Coursera</span>
              <span className="issuer-logo issuer-logo-meta"><span className="issuer-logo-mark" aria-hidden="true">∞</span>Meta</span>
              <span className="issuer-logo issuer-logo-harvard"><span className="issuer-logo-mark" aria-hidden="true">H</span>Harvard</span>
              <span className="issuer-logo issuer-logo-undp"><span className="issuer-logo-mark" aria-hidden="true">UNDP</span>UNDP</span>
              <span className="issuer-logo issuer-logo-msi"><span className="issuer-logo-mark" aria-hidden="true">MSI</span>MSI</span>
            </div>
            <p className="reveal mt-4 text-right text-[10px] uppercase tracking-[0.14em] text-ink/65">Digital badges · Credly &amp; Coursera</p>
          </div>
        </div>
      </div>
    </section>
  );
}
