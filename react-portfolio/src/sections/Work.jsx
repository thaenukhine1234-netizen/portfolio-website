function CampaignPreview({ url, image, title, contain = false }) {
  return (
    <a href={url} target="_blank" rel="noopener" className="group/preview relative block h-full w-full" aria-label={`${title} — open campaign on Facebook`}>
      <img src={`/assets/images/campaigns/${image}`} alt={`${title} campaign thumbnail`} className={`h-full w-full transition duration-700 group-hover/preview:scale-105 ${contain ? "bg-sand object-contain" : "object-cover"}`} loading="lazy" decoding="async" />
      <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-cream/90 text-forest shadow-soft" aria-hidden="true">
        <svg className="ml-0.5 h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="m8 5 11 7-11 7V5Z" /></svg>
      </span>
    </a>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative">
      <div className="on-dark relative overflow-hidden bg-forest-deep text-cream">
        <div className="pointer-events-none absolute inset-0 opacity-[0.22] [background-image:linear-gradient(to_right,rgba(247,243,234,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(247,243,234,0.12)_1px,transparent_1px)] [background-size:80px_80px]" aria-hidden="true"></div>
        <div className="pointer-events-none absolute -right-40 -top-48 h-[38rem] w-[38rem] rounded-full bg-gold/10 blur-3xl" aria-hidden="true"></div>
        <div className="pointer-events-none absolute -bottom-52 -left-32 h-[34rem] w-[34rem] rounded-full bg-forest-soft/40 blur-3xl" aria-hidden="true"></div>
    
        <div className="container-x section-pad relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-4">
                <span className="eyebrow text-gold [&::before]:bg-gold">04 — Selected work</span>
                <span className="h-px flex-1 bg-cream/15"></span>
              </div>
              <h2 className="display-lg reveal mt-6 max-w-3xl text-balance">
                Work at the intersection of care, data and <span className="italic text-gold">design.</span>
              </h2>
            </div>
            <p className="body-copy reveal reveal-delay-1 max-w-md text-cream/70 lg:col-span-4 lg:pb-2">
              A live AI health product and a portfolio of national campaigns built to change behaviour — not just win attention.
            </p>
          </div>
    
          <div className="mt-14 grid items-center gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-16">
            {/* Phone mock-up */}
            <div className="reveal order-2 lg:order-1 lg:col-span-5">
              <div className="relative mx-auto w-[268px] sm:w-[300px]">
                <div className="absolute -inset-8 rounded-full border border-cream/10" aria-hidden="true"></div>
                <div className="absolute -inset-16 rounded-full border border-cream/[0.06]" aria-hidden="true"></div>
    
                <div className="phone-shell relative aspect-[9/19] overflow-hidden rounded-[2.8rem] border-[9px] border-ink p-4">
                  <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-ink/15" aria-hidden="true"></div>
    
                  <div className="text-center">
                    <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-forest/10 text-lg" aria-hidden="true">🌸</span>
                    <p lang="my" className="burmese mt-3 text-[1.65rem] font-semibold text-forest">ဟေး…မမ</p>
                    <p lang="my" className="burmese mx-auto mt-1.5 max-w-[13rem] text-[9px] leading-[1.8] text-ink/65">
                      ရာသီကျန်းမာရေးနဲ့ သားဆက်ခြားအတွက် ယုံကြည်ရတဲ့ အစ်မတစ်ယောက်
                    </p>
                  </div>
    
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <div className="phone-tile rounded-xl p-2.5">
                      <span className="text-sm" aria-hidden="true">🩸</span>
                      <p lang="my" className="burmese mt-1 text-[8px] leading-snug text-ink/70">ရာသီကျန်းမာရေး</p>
                    </div>
                    <div className="phone-tile rounded-xl p-2.5">
                      <span className="text-sm" aria-hidden="true">💊</span>
                      <p lang="my" className="burmese mt-1 text-[8px] leading-snug text-ink/70">သားဆက်ခြား</p>
                    </div>
                    <div className="phone-tile rounded-xl p-2.5">
                      <span className="text-sm" aria-hidden="true">🤰</span>
                      <p lang="my" className="burmese mt-1 text-[8px] leading-snug text-ink/70">ကိုယ်ဝန်စစ်ဆေး</p>
                    </div>
                    <div className="phone-tile rounded-xl p-2.5">
                      <span className="text-sm" aria-hidden="true">🧠</span>
                      <p lang="my" className="burmese mt-1 text-[8px] leading-snug text-ink/70">ရာသီပဟေဠိ</p>
                    </div>
                  </div>
    
                  <div className="mt-2.5 rounded-xl bg-forest p-3 text-center">
                    <p lang="my" className="burmese text-[9px] text-cream/90">📊 ဓမ္မတာမှတ်တမ်း</p>
                    <p className="mt-1 text-[6px] uppercase tracking-[0.16em] text-cream/70">Track · understand · export</p>
                  </div>
    
                  <div className="mt-4 flex items-center justify-around border-t border-ink/10 pt-3" aria-hidden="true">
                    <span className="h-1.5 w-1.5 rounded-full bg-forest"></span>
                    <span className="h-1.5 w-1.5 rounded-full bg-ink/15"></span>
                    <span className="h-1.5 w-1.5 rounded-full bg-ink/15"></span>
                  </div>
                </div>
    
                <span className="absolute -right-4 top-16 inline-flex items-center gap-2 rounded-full border border-cream/15 bg-forest-deep/85 px-4 py-2 text-[9px] font-medium uppercase tracking-[0.16em] text-cream/80 shadow-soft backdrop-blur">
                  <span className="relative flex h-1.5 w-1.5" aria-hidden="true"><span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-gold/70"></span><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold"></span></span>
                  Live demo
                </span>
              </div>
            </div>
    
            {/* Project details */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <p className="reveal text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">Featured project · 2026</p>
              <h3 className="reveal reveal-delay-1 mt-4 font-display text-5xl font-light leading-none sm:text-6xl">
                Hey <span className="italic text-gold">Ma Ma</span>
              </h3>
              <p className="reveal reveal-delay-1 mt-3 font-display text-xl font-light text-cream/70">An AI-powered women&rsquo;s health companion.</p>
    
              <p className="reveal reveal-delay-2 mt-6 max-w-xl text-[0.95rem] leading-relaxed text-cream/60">
                A Burmese-first web app that helps women understand their menstrual health and family planning options privately, at their own pace. I shaped the product concept, experience and content — then built it with AI-assisted development.
              </p>
    
              <ul className="reveal reveal-delay-2 mt-7 grid max-w-xl gap-x-8 gap-y-3 text-sm text-cream/70 sm:grid-cols-2">
                <li className="flex gap-2.5"><svg className="mt-0.5 h-4 w-4 shrink-0 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m5 12 4 4L19 6" strokeLinecap="round" strokeLinejoin="round"/></svg>Period health check &amp; guidance</li>
                <li className="flex gap-2.5"><svg className="mt-0.5 h-4 w-4 shrink-0 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m5 12 4 4L19 6" strokeLinecap="round" strokeLinejoin="round"/></svg>Contraception method guidance</li>
                <li className="flex gap-2.5"><svg className="mt-0.5 h-4 w-4 shrink-0 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m5 12 4 4L19 6" strokeLinecap="round" strokeLinejoin="round"/></svg>WHO-based pregnancy check</li>
                <li className="flex gap-2.5"><svg className="mt-0.5 h-4 w-4 shrink-0 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m5 12 4 4L19 6" strokeLinecap="round" strokeLinejoin="round"/></svg>10-question menstrual health quiz</li>
                <li className="flex gap-2.5"><svg className="mt-0.5 h-4 w-4 shrink-0 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m5 12 4 4L19 6" strokeLinecap="round" strokeLinejoin="round"/></svg>Period tracker with data export</li>
                <li className="flex gap-2.5"><svg className="mt-0.5 h-4 w-4 shrink-0 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m5 12 4 4L19 6" strokeLinecap="round" strokeLinejoin="round"/></svg>Mobile-first, Burmese-language UX</li>
              </ul>
    
              <dl className="reveal reveal-delay-3 mt-8 grid max-w-xl grid-cols-2 gap-6 border-t border-cream/10 pt-6 sm:grid-cols-3">
                <div>
                  <dt className="text-[9px] font-semibold uppercase tracking-[0.16em] text-cream/70">Role</dt>
                  <dd className="mt-1.5 text-xs text-cream/70">Product · content · build</dd>
                </div>
                <div>
                  <dt className="text-[9px] font-semibold uppercase tracking-[0.16em] text-cream/70">Stack</dt>
                  <dd className="mt-1.5 text-xs text-cream/70">HTML · CSS · JavaScript · AI</dd>
                </div>
                <div>
                  <dt className="text-[9px] font-semibold uppercase tracking-[0.16em] text-cream/70">Status</dt>
                  <dd className="mt-1.5 text-xs text-cream/70">Live · public</dd>
                </div>
              </dl>
    
              <div className="reveal reveal-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="https://thaenukhine1234-netizen.github.io/hey_mama/" target="_blank" rel="noopener" className="btn-light">
                  Launch live demo
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M7 17 17 7m0 0H8m9 0v9" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
                <a href="https://github.com/thaenukhine1234-netizen/hey_mama" target="_blank" rel="noopener" className="btn-outline-light">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.8 9.7.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.3 1.1 2.9.9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10.2 10.2 0 0 0 22 12.2C22 6.6 17.5 2 12 2Z"/></svg>
                  View on GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    
      {/* Campaigns */}
      <div className="container-x section-pad">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow-plain">Campaigns</span>
            <h3 className="display-md reveal mt-4 text-balance">Stories that changed the <span className="italic text-clay">conversation.</span></h3>
          </div>
          <p className="body-copy max-w-sm sm:text-right">
            National campaigns across influencers, film, social and clinician engagement — built on insight and measured by behaviour.
          </p>
        </div>
    
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <article className="reveal group flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
            <div className="relative aspect-[16/10] overflow-hidden bg-sand">
              <CampaignPreview url="https://fb.watch/LirELPqLLA/" image="every-stage-of-women.webp" title="Every Stage of Women's SRH campaign video" contain />
              <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-forest backdrop-blur">Mega influencer campaign</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h4 className="font-display text-2xl leading-tight">Every Stage of Women&rsquo;s SRH</h4>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink/65">A five-film influencer series following women&rsquo;s sexual and reproductive health across every life stage — from first periods to menopause.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href="https://fb.watch/LirELPqLLA/" target="_blank" rel="noopener" className="rounded-full border border-ink/15 px-3 py-1.5 text-[11px] font-medium text-ink/70 transition hover:border-forest hover:bg-forest hover:text-cream">Film 01 <span className="sr-only">of Every Stage of Women&rsquo;s SRH, opens on Facebook</span></a>
                <a href="https://fb.watch/LirFFcniAJ/" target="_blank" rel="noopener" className="rounded-full border border-ink/15 px-3 py-1.5 text-[11px] font-medium text-ink/70 transition hover:border-forest hover:bg-forest hover:text-cream">02</a>
                <a href="https://fb.watch/LirHw4V9zK/" target="_blank" rel="noopener" className="rounded-full border border-ink/15 px-3 py-1.5 text-[11px] font-medium text-ink/70 transition hover:border-forest hover:bg-forest hover:text-cream">03</a>
                <a href="https://fb.watch/LirIEdOynP/" target="_blank" rel="noopener" className="rounded-full border border-ink/15 px-3 py-1.5 text-[11px] font-medium text-ink/70 transition hover:border-forest hover:bg-forest hover:text-cream">04</a>
                <a href="https://fb.watch/LirJKX_3i9/" target="_blank" rel="noopener" className="rounded-full border border-ink/15 px-3 py-1.5 text-[11px] font-medium text-ink/70 transition hover:border-forest hover:bg-forest hover:text-cream">05</a>
              </div>
            </div>
          </article>
    
          <article className="reveal reveal-delay-1 group flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
            <div className="relative aspect-[16/10] overflow-hidden bg-sand">
              <CampaignPreview url="https://fb.watch/LiqJMFREgp/" image="pac.webp" title="Post-Abortion Care campaign video" />
              <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-forest backdrop-blur">Health promotion</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h4 className="font-display text-2xl leading-tight">Post-Abortion Care</h4>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink/65">Warm, stigma-free films that normalise post-abortion care and point women to safe, confidential services.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href="https://fb.watch/LiqJMFREgp/" target="_blank" rel="noopener" className="rounded-full border border-ink/15 px-3 py-1.5 text-[11px] font-medium text-ink/70 transition hover:border-forest hover:bg-forest hover:text-cream">Film 01 <span className="sr-only">on post-abortion care, opens on Facebook</span></a>
                <a href="https://fb.watch/LiqOoFnBNM/" target="_blank" rel="noopener" className="rounded-full border border-ink/15 px-3 py-1.5 text-[11px] font-medium text-ink/70 transition hover:border-forest hover:bg-forest hover:text-cream">02</a>
                <a href="https://fb.watch/Liq_5j9JBD/" target="_blank" rel="noopener" className="rounded-full border border-ink/15 px-3 py-1.5 text-[11px] font-medium text-ink/70 transition hover:border-forest hover:bg-forest hover:text-cream">03</a>
              </div>
            </div>
          </article>
    
          <article className="reveal reveal-delay-2 group flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
            <div className="relative aspect-[16/10] overflow-hidden bg-sand">
              <CampaignPreview url="https://fb.watch/Lire1p4lwe/" image="mhealth-dei.webp" title="M-Health for DEI campaign video" />
              <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-forest backdrop-blur">Digital inclusion</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h4 className="font-display text-2xl leading-tight">M-Health for DEI</h4>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink/65">Digital health content designed to make care more inclusive and accessible for everyone, whatever their background.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href="https://fb.watch/Lire1p4lwe/" target="_blank" rel="noopener" className="rounded-full border border-ink/15 px-3 py-1.5 text-[11px] font-medium text-ink/70 transition hover:border-forest hover:bg-forest hover:text-cream">Film 01 <span className="sr-only">on m-health for DEI, opens on Facebook</span></a>
                <a href="https://fb.watch/LirfX9YKHm/" target="_blank" rel="noopener" className="rounded-full border border-ink/15 px-3 py-1.5 text-[11px] font-medium text-ink/70 transition hover:border-forest hover:bg-forest hover:text-cream">02</a>
                <a href="https://fb.watch/Lirhl8vjIK/" target="_blank" rel="noopener" className="rounded-full border border-ink/15 px-3 py-1.5 text-[11px] font-medium text-ink/70 transition hover:border-forest hover:bg-forest hover:text-cream">03</a>
              </div>
            </div>
          </article>
    
          <article className="reveal group flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
            <div className="relative aspect-[16/10] overflow-hidden bg-sand">
              <CampaignPreview url="https://m.facebook.com/story.php?story_fbid=pfbid07GEwCrzxfBicaj8ZDLr9ptDMxRVJgc6gAfVgcBpM2e3nHuv8fvcvHWVXbm8kZWqdl&id=100064046381177" image="spread-your-wings.webp" title="Spread Your Wings campaign post" />
              <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-forest backdrop-blur">Youth campaign</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h4 className="font-display text-2xl leading-tight">Spread Your Wings</h4>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink/65">A Valentine&rsquo;s Day campaign helping young people talk openly about consent, protection and choice.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href="https://m.facebook.com/story.php?story_fbid=pfbid07GEwCrzxfBicaj8ZDLr9ptDMxRVJgc6gAfVgcBpM2e3nHuv8fvcvHWVXbm8kZWqdl&amp;id=100064046381177" target="_blank" rel="noopener" className="rounded-full border border-ink/15 px-3 py-1.5 text-[11px] font-medium text-ink/70 transition hover:border-forest hover:bg-forest hover:text-cream">Campaign post <span className="sr-only">on Facebook, opens in a new tab</span></a>
              </div>
            </div>
          </article>
    
          <article className="reveal reveal-delay-1 group flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
            <div className="relative aspect-[16/10] overflow-hidden bg-sand">
              <CampaignPreview url="https://fb.watch/LirzhQ97es/" image="cervical-cancer.webp" title="Cervical Screening Awareness campaign video" />
              <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-forest backdrop-blur">Motion campaign</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h4 className="font-display text-2xl leading-tight">Cervical Screening Awareness</h4>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink/65">A motion-graphics explainer that makes cervical screening feel simple, less frightening and worth prioritising.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href="https://fb.watch/LirzhQ97es/" target="_blank" rel="noopener" className="rounded-full border border-ink/15 px-3 py-1.5 text-[11px] font-medium text-ink/70 transition hover:border-forest hover:bg-forest hover:text-cream">Watch film <span className="sr-only">on cervical screening, opens on Facebook</span></a>
              </div>
            </div>
          </article>
    
          <article className="reveal reveal-delay-2 group flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-paper shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
            <div className="relative aspect-[16/10] overflow-hidden bg-sand">
              <CampaignPreview url="https://m.facebook.com/story.php?story_fbid=pfbid07GEwCrzxfBicaj8ZDLr9ptDMxRVJgc6gAfVgcBpM2e3nHuv8fvcvHWVXbm8kZWqdl&id=100064046381177" image="digital-initiative-pac-fp.webp" title="Digital Initiative for PAC and FP campaign post" />
              <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-forest backdrop-blur">Clinician engagement</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h4 className="font-display text-2xl leading-tight">Digital Initiative for PAC &amp; FP</h4>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink/65">A clinician-facing digital launch bringing post-abortion care and family planning into everyday general practice.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-ink/10 bg-cream px-3 py-1.5 text-[11px] font-medium text-ink/65">Programme launch</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
