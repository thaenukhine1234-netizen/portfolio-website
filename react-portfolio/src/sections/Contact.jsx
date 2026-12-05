import { useEffect, useRef, useState } from "react";

const EMAIL = "thaenukhine1234@gmail.com";

function legacyCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
  } catch {
    /* no-op */
  }
  document.body.removeChild(textarea);
}

export default function Contact() {
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);
  const timers = useRef([]);

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
    },
    []
  );

  const copyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        legacyCopy(EMAIL);
      }
    } catch {
      legacyCopy(EMAIL);
    }

    setCopied(true);
    timers.current.push(
      window.setTimeout(() => setCopied(false), 2200)
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    const emailSubject = "Portfolio enquiry — " + subject;
    const emailBody = `Name: ${name}\nEmail: ${email}\n\n${message}\n\n— Sent from the portfolio website`;

    const mailto =
      `mailto:${EMAIL}` +
      "?subject=" +
      encodeURIComponent(emailSubject) +
      "&body=" +
      encodeURIComponent(emailBody);

    setStatus("Opening your email app…");
    window.location.href = mailto;

    timers.current.push(
      window.setTimeout(() => setStatus("fallback"), 900)
    );
  };

  return (
    <section id="contact" className="on-dark relative overflow-hidden bg-forest-deep text-cream">
      <div className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:linear-gradient(to_right,rgba(247,243,234,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(247,243,234,0.14)_1px,transparent_1px)] [background-size:88px_88px]" aria-hidden="true"></div>
      <div className="pointer-events-none absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full bg-gold/10 blur-3xl" aria-hidden="true"></div>
      <div className="pointer-events-none absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-forest-soft/40 blur-3xl" aria-hidden="true"></div>
    
      <div className="container-x section-pad relative">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4">
              <span className="eyebrow text-gold [&::before]:bg-gold">10 — Contact</span>
              <span className="h-px w-16 bg-cream/20"></span>
            </div>
            <h2 className="display-lg reveal mt-6 max-w-xl text-balance">
              Let&rsquo;s build something that <span className="italic text-gold">matters.</span>
            </h2>
            <p className="reveal reveal-delay-1 mt-6 max-w-md text-[0.98rem] leading-relaxed text-cream/70">
              Open to opportunities for consultation, strategic partnerships and collaborative projects across healthcare marketing, business intelligence, AI transformation and digital health. If you are working to make care more accessible, I&rsquo;d love to hear from you.
            </p>
    
            <div className="reveal reveal-delay-2 mt-10 space-y-1">
              <div className="flex items-center justify-between gap-4 border-t border-cream/10 py-4">
                <a href="mailto:thaenukhine1234@gmail.com" className="group flex min-w-0 items-center gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cream/15 bg-white/5 text-gold">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-cream/70">Email</span>
                    <span className="mt-0.5 block truncate text-sm text-cream/80 transition group-hover:text-cream">thaenukhine1234@gmail.com</span>
                  </span>
                </a>
                <button type="button" onClick={copyEmail} className="copy-email shrink-0 rounded-full border border-cream/15 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-cream/70 transition hover:border-gold/50 hover:text-gold">{copied ? "Copied" : "Copy"}</button>
              </div>
    
              <a href="tel:+959976555306" className="group flex items-center gap-4 border-t border-cream/10 py-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cream/15 bg-white/5 text-gold">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M7 3h3l1.5 4.5-2 1.5a13 13 0 0 0 5.5 5.5l1.5-2L21 14v3a2 2 0 0 1-2.2 2A16.8 16.8 0 0 1 5 5.2 2 2 0 0 1 7 3Z" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
                <span>
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-cream/70">Phone</span>
                  <span className="mt-0.5 block text-sm text-cream/80 transition group-hover:text-cream">+95 9 976 555 306</span>
                </span>
              </a>
    
              <div className="flex items-center gap-4 border-t border-cream/10 py-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cream/15 bg-white/5 text-gold">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" strokeLinejoin="round"/><circle cx="12" cy="10" r="2.5"/></svg>
                </span>
                <span>
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-cream/70">Location</span>
                  <span className="mt-0.5 block text-sm text-cream/80">Yangon, Myanmar · GMT+6:30</span>
                </span>
              </div>
    
              <a href="https://github.com/thaenukhine1234-netizen" target="_blank" rel="noopener" className="group flex items-center gap-4 border-y border-cream/10 py-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cream/15 bg-white/5 text-gold">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.8 9.7.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.3 1.1 2.9.9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10.2 10.2 0 0 0 22 12.2C22 6.6 17.5 2 12 2Z"/></svg>
                </span>
                <span>
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-cream/70">GitHub</span>
                  <span className="mt-0.5 block text-sm text-cream/80 transition group-hover:text-cream">thaenukhine1234-netizen</span>
                </span>
              </a>

              <a href="https://www.linkedin.com/in/thae-nu-khine-b35926146" target="_blank" rel="noopener" className="group flex items-center gap-4 border-b border-cream/10 py-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cream/15 bg-white/5 text-sm font-semibold text-gold">in</span>
                <span>
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-cream/70">LinkedIn</span>
                  <span className="mt-0.5 block text-sm text-cream/80 transition group-hover:text-cream">thae-nu-khine-b35926146</span>
                </span>
              </a>
            </div>
    
            <div className="reveal mt-8 flex flex-wrap gap-3">
              <a href="assets/files/Dr-Thae-Nu-Khine-CV.pdf" download className="btn-light">Download CV (PDF)</a>
              <a href="https://github.com/thaenukhine1234-netizen" target="_blank" rel="noopener" className="btn-outline-light">See the code</a>
            </div>
          </div>
    
          <div className="lg:col-span-6">
            <form id="contact-form" onSubmit={handleSubmit} className="reveal reveal-delay-1 rounded-3xl bg-cream p-6 text-ink shadow-lift sm:p-8" noValidate>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl">Send a note</h3>
                  <p className="mt-1 text-xs text-ink/65">I usually reply within 2–3 working days.</p>
                </div>
                <span className="hidden text-[9px] font-medium uppercase tracking-[0.16em] text-ink/65 sm:block">No forms database</span>
              </div>
    
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="field-label">Your name</label>
                  <input id="name" name="name" type="text" autoComplete="name" required className="field" placeholder="Daw / U / Dr / Mr / Ms" />
                </div>
                <div>
                  <label htmlFor="email" className="field-label">Email</label>
                  <input id="email" name="email" type="email" autoComplete="email" required className="field" placeholder="you@example.com" />
                </div>
              </div>
    
              <div className="mt-5">
                <label htmlFor="subject" className="field-label">Subject</label>
                <input id="subject" name="subject" type="text" required className="field" placeholder="A role, a project, or a good conversation" />
              </div>
    
              <div className="mt-5">
                <label htmlFor="message" className="field-label">Message</label>
                <textarea id="message" name="message" rows="5" required className="field resize-y" placeholder="Tell me what you have in mind…"></textarea>
              </div>
    
              <button type="submit" className="btn-primary mt-6 w-full">
                Open email draft
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
    
              <p className="mt-3 text-[11px] leading-relaxed text-ink/65">This opens your email app with your message prefilled — nothing is stored on this site.</p>
              <p id="form-status" role="status" aria-live="polite" className="mt-2 text-xs font-medium text-forest">{status === "fallback" ? "If your email app did not open, email me directly at " : status}</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
