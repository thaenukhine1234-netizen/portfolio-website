export default function Recognition() {
  return (
    <section id="recognition" className="section-pad">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-4">
              <span className="eyebrow">07 — Recognition &amp; foundations</span>
              <span className="section-rule"></span>
            </div>
            <h2 className="display-lg reveal mt-6 max-w-3xl text-balance">
              Awards are evidence of <span className="italic text-clay">teams</span>, not just outcomes.
            </h2>
          </div>
          <p className="body-copy reveal reveal-delay-1 max-w-md lg:col-span-4 lg:pb-2">
            Five MSI awards across sales growth, market share, HIV prevention and team performance — built on a medical foundation and a postgraduate lens on international relations.
          </p>
        </div>
    
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <article className="reveal card p-7 sm:p-9 lg:col-span-7">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-display text-2xl">Selected recognition</h3>
              <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-ink/65">2017 — 2025</span>
            </div>
            <ul className="mt-5">
              <li className="flex gap-5 border-t border-ink/10 py-4">
                <span className="w-12 shrink-0 font-display text-xl text-clay">2025</span>
                <div><p className="text-sm font-semibold leading-snug text-ink/85">Finalist, Social Marketing Excellence Award</p><p className="mt-1 text-xs text-ink/65">Operational Excellence · MSI Global</p></div>
              </li>
              <li className="flex gap-5 border-t border-ink/10 py-4">
                <span className="w-12 shrink-0 font-display text-xl text-clay">2024</span>
                <div><p className="text-sm font-semibold leading-snug text-ink/85">Sale Excellence Award</p><p className="mt-1 text-xs text-ink/65">Best Improvement in Sales / Productivity · MSI Global</p></div>
              </li>
              <li className="flex gap-5 border-t border-ink/10 py-4">
                <span className="w-12 shrink-0 font-display text-xl text-clay">2023</span>
                <div><p className="text-sm font-semibold leading-snug text-ink/85">Best Overall Team</p><p className="mt-1 text-xs text-ink/65">MSI Reproductive Choices Global</p></div>
              </li>
              <li className="flex gap-5 border-t border-ink/10 py-4">
                <span className="w-12 shrink-0 font-display text-xl text-clay">2022</span>
                <div><p className="text-sm font-semibold leading-snug text-ink/85">Sale Excellence</p><p className="mt-1 text-xs text-ink/65">Preselling &amp; Regaining Market Share · MSI Global</p></div>
              </li>
              <li className="flex gap-5 border-y border-ink/10 py-4">
                <span className="w-12 shrink-0 font-display text-xl text-clay">2017</span>
                <div><p className="text-sm font-semibold leading-snug text-ink/85">Best Team Performance in HIV Prevention</p><p className="mt-1 text-xs text-ink/65">MSI Country Level</p></div>
              </li>
            </ul>
          </article>
    
          <article className="reveal reveal-delay-1 relative overflow-hidden rounded-3xl border border-ink/10 bg-sand/60 p-7 sm:p-9 lg:col-span-5">
            <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-gold/15 blur-3xl" aria-hidden="true"></div>
            <div className="relative">
              <h3 className="font-display text-2xl">Education</h3>
              <div className="mt-6 space-y-6">
                <div className="border-t border-ink/10 pt-5">
                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-clay">2008 — 2015</p>
                  <p className="mt-1.5 font-display text-xl leading-snug">M.B., B.S.</p>
                  <p className="mt-1 text-xs text-ink/65">University of Medicine 2, Yangon</p>
                </div>
                <div className="border-t border-ink/10 pt-5">
                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-clay">2018 — 2019</p>
                  <p className="mt-1.5 font-display text-xl leading-snug">Postgraduate Diploma in International Relations</p>
                  <p className="mt-1 text-xs text-ink/65">University of Yangon</p>
                </div>
              </div>
    
              <div className="mt-7 border-t border-ink/10 pt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/65">Languages</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="chip !bg-white/50"><span role="img" aria-label="Myanmar flag">🇲🇲</span> Burmese · native</span>
                  <span className="chip !bg-white/50"><span role="img" aria-label="United Kingdom flag">🇬🇧</span> English · Advanced C1</span>
                  <span className="chip !bg-white/50"><span role="img" aria-label="France flag">🇫🇷</span> French · B1</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
