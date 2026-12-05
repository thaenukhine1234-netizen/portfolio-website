export default function About() {
  return (
    <section id="about" className="section-pad relative overflow-hidden">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <span className="eyebrow">01 — About</span>
              <span className="section-rule"></span>
            </div>
            <h2 className="display-lg reveal mt-6 text-balance">
              A doctor&rsquo;s lens.<br />
              A <span className="italic text-clay">builder&rsquo;s</span> mindset.
            </h2>
    
            <figure className="about-photo reveal reveal-delay-1 relative mt-10" tabIndex={0}>
              <div className="absolute -inset-3 -rotate-2 rounded-[2rem] border border-forest/10" aria-hidden="true"></div>
              <div className="relative overflow-hidden rounded-[1.75rem] bg-sand shadow-soft">
                <img
                  src="assets/images/gallery/burmese-attire.webp"
                  width="1037"
                  height="1551"
                  alt="Dr. Thae Nu Khine in Burmese attire"
                  className="aspect-[3/4] w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="photo-caption absolute inset-x-0 bottom-0 p-5 text-cream">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-cream/85">Roots &amp; heritage</span>
                  <p className="mt-1 font-display text-xl">Identity keeps the work human.</p>
                </figcaption>
              </div>
            </figure>
          </div>
    
          <div className="lg:col-span-7 lg:pt-20">
            <div className="space-y-5">
              <p className="body-lg reveal text-pretty">
                I bring more than 10 years of public health experience together with a deep enthusiasm for digital transformation. My work spans research, evidence-based practice and data-driven decision making — from running mobile clinics in Magway Region to leading national marketing, digital innovation and data teams, and now building digital and organisational foundations at MedSafe Innovation Myanmar.
              </p>
              <p className="body-copy reveal reveal-delay-1 text-pretty">
                I work where research, evidence, data and technology meet: asking better questions, designing systems that make the answers visible, and turning insight into digital solutions that help women in Myanmar access more choices, quality information and quality products.
              </p>
              <p className="body-copy reveal reveal-delay-1 text-pretty">
                I care about the details that make care accessible: a clearer referral, a more honest message, a dashboard that surfaces the right decision, or an AI tool that answers a question a young woman was too shy to ask.
              </p>
            </div>
    
            <blockquote className="reveal reveal-delay-2 mt-10 border-l-2 border-clay pl-6">
              <p className="font-display text-2xl font-light italic leading-snug text-forest sm:text-[1.7rem]">
                &ldquo;I am committed to building digital solutions that put choice in women&rsquo;s hands—expanding access to trusted information, quality products and the power to decide for themselves.&rdquo;
              </p>
            </blockquote>
    
            <dl className="reveal reveal-delay-2 mt-10 grid gap-x-8 gap-y-6 border-t border-ink/10 pt-8 sm:grid-cols-2">
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/65">Based in</dt>
                <dd className="mt-1.5 text-sm text-ink/80">Yangon, Myanmar</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/65">Languages</dt>
                <dd className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1.5 text-sm leading-relaxed text-ink/80"><span><span role="img" aria-label="Myanmar flag">🇲🇲</span> Burmese (native)</span><span><span role="img" aria-label="United Kingdom flag">🇬🇧</span> English (Advanced C1)</span><span><span role="img" aria-label="France flag">🇫🇷</span> French (B1)</span></dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/65">Education</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-ink/80">M.B., B.S. · Postgraduate Diploma in International Relations</dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/65">Currently</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-ink/80">Senior Manager, MedSafe Innovation Myanmar</dd>
              </div>
            </dl>
    
            <div className="reveal reveal-delay-3 mt-8 flex flex-wrap gap-2">
              <span className="chip">Healthcare marketing</span>
              <span className="chip">Business intelligence</span>
              <span className="chip">AI transformation</span>
              <span className="chip">Data governance</span>
              <span className="chip">Digital health</span>
              <span className="chip">People leadership</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
