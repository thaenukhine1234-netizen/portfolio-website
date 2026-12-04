import { useEffect } from "react";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Reveal elements marked with `.reveal` as they enter the viewport.
 * Elements added after mount (for example, filtered credential cards) are
 * handled by calling this hook again with a dependency key.
 */
export function useReveal(deps = []) {
  useEffect(() => {
    const items = Array.from(
      document.querySelectorAll(".reveal:not(.is-visible)")
    );

    if (!items.length) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, instance) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          instance.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Count from zero to the value in `[data-count]` when scrolled into view. */
export function useCounters(deps = []) {
  useEffect(() => {
    const counters = Array.from(document.querySelectorAll("[data-count]"));
    if (!counters.length) return;

    const setFinal = (element) => {
      element.textContent = element.getAttribute("data-count");
      element.dataset.counted = "true";
    };

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      counters.forEach(setFinal);
      return;
    }

    const animate = (element) => {
      if (element.dataset.counted === "true") return;
      element.dataset.counted = "true";

      const target = Number.parseInt(element.getAttribute("data-count"), 10);
      if (Number.isNaN(target)) return;

      const duration = 1300;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = String(Math.round(target * eased));
        if (progress < 1) window.requestAnimationFrame(tick);
      };

      window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries, instance) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animate(entry.target);
          instance.unobserve(entry.target);
        });
      },
      { threshold: 0.6 }
    );

    counters.forEach((counter) => observer.observe(counter));

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Highlight the current home-page section in the header navigation. */
export function useScrollSpy(pathname) {
  useEffect(() => {
    if (pathname !== "/") return;

    const links = Array.from(document.querySelectorAll(".nav-link[data-nav]"));
    if (!links.length) return;

    let ticking = false;

    const update = () => {
      const positions = links
        .map((link) => {
          const section = document.getElementById(link.dataset.nav);
          return section ? { link, top: section.offsetTop } : null;
        })
        .filter(Boolean)
        .sort((a, b) => a.top - b.top);

      const y = window.scrollY + 160;
      let active = null;

      positions.forEach((item) => {
        if (y >= item.top) active = item.link;
      });

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        active =
          links.find((link) => link.dataset.nav === "contact") || active;
      }

      links.forEach((link) => {
        if (link === active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);
}
