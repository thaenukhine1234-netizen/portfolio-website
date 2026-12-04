/* ==========================================================================
   Dr. Thae Nu Khine — portfolio interactions
   Vanilla JavaScript. No dependencies.
   ========================================================================== */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  /* ----------------------------------------------------------------------
     Small utilities
  ---------------------------------------------------------------------- */
  function lockScroll(lock) {
    if (lock) {
      document.documentElement.dataset.scrollLock = "true";
      document.documentElement.style.overflow = "hidden";
    } else {
      delete document.documentElement.dataset.scrollLock;
      document.documentElement.style.overflow = "";
    }
  }

  function setYear() {
    $$("[data-year]").forEach((element) => {
      element.textContent = new Date().getFullYear();
    });
  }

  /* ----------------------------------------------------------------------
     Header state + back to top
  ---------------------------------------------------------------------- */
  const header = $("#site-header");
  const backToTop = $("#back-to-top");

  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 16);
    if (backToTop) backToTop.classList.toggle("is-visible", y > 640);
  }

  let scrollTicking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        onScroll();
        updateActiveNav();
        scrollTicking = false;
      });
    },
    { passive: true }
  );

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ----------------------------------------------------------------------
     Mobile menu
  ---------------------------------------------------------------------- */
  const menu = $("#mobile-menu");
  const menuToggle = $("#menu-toggle");
  const menuClose = $("#menu-close");
  let lastFocused = null;

  function menuIsOpen() {
    return menu && !menu.classList.contains("hidden");
  }

  function openMenu() {
    if (!menu || !menuToggle) return;
    lastFocused = document.activeElement;
    menu.classList.remove("hidden");
    menuToggle.setAttribute("aria-expanded", "true");
    lockScroll(true);
    if (menuClose) menuClose.focus();
  }

  function closeMenu(returnFocus = true) {
    if (!menu || !menuToggle) return;
    menu.classList.add("hidden");
    menuToggle.setAttribute("aria-expanded", "false");
    lockScroll(false);
    if (returnFocus && lastFocused instanceof HTMLElement) lastFocused.focus();
  }

  if (menuToggle) menuToggle.addEventListener("click", openMenu);
  if (menuClose) menuClose.addEventListener("click", () => closeMenu());

  if (menu) {
    $$("a", menu).forEach((link) => {
      link.addEventListener("click", () => closeMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (!menuIsOpen()) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = $$(
        'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
        menu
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
    });
  }

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024 && menuIsOpen()) closeMenu(false);
  });

  /* ----------------------------------------------------------------------
     Scroll spy for the home page navigation
  ---------------------------------------------------------------------- */
  const navLinks = $$(".nav-link[data-nav]");

  function updateActiveNav() {
    if (!navLinks.length) return;

    const offset = 160;
    const positions = navLinks
      .map((link) => {
        const id = link.getAttribute("data-nav");
        const section = document.getElementById(id);
        if (!section) return null;
        return { link, top: section.offsetTop };
      })
      .filter(Boolean)
      .sort((a, b) => a.top - b.top);

    const y = window.scrollY + offset;
    let active = null;

    positions.forEach((item) => {
      if (y >= item.top) active = item.link;
    });

    // Near the very bottom, highlight the contact section.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
      const contact = navLinks.find((link) => link.getAttribute("data-nav") === "contact");
      if (contact) active = contact;
    }

    navLinks.forEach((link) => {
      if (link === active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  /* ----------------------------------------------------------------------
     Reveal on scroll
  ---------------------------------------------------------------------- */
  const revealItems = $$(".reveal");

  if (revealItems.length && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ----------------------------------------------------------------------
     Animated counters
  ---------------------------------------------------------------------- */
  const counters = $$("[data-count]");

  function animateCounter(element) {
    const target = parseInt(element.getAttribute("data-count"), 10);
    if (Number.isNaN(target)) return;

    if (reduceMotion) {
      element.textContent = String(target);
      return;
    }

    const duration = 1300;
    const start = performance.now();
    const from = 0;

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = String(Math.round(from + (target - from) * eased));
      if (progress < 1) window.requestAnimationFrame(tick);
    }

    window.requestAnimationFrame(tick);
  }

  if (counters.length) {
    if ("IntersectionObserver" in window && !reduceMotion) {
      const counterObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.6 }
      );
      counters.forEach((counter) => counterObserver.observe(counter));
    } else {
      counters.forEach((counter) => {
        counter.textContent = counter.getAttribute("data-count");
      });
    }
  }

  /* ----------------------------------------------------------------------
     Gallery + lightbox
  ---------------------------------------------------------------------- */
  const galleryMore = $("#gallery-more");

  if (galleryMore) {
    galleryMore.addEventListener("click", () => {
      $$(".gallery-extra").forEach((item) => item.classList.remove("is-hidden"));
      galleryMore.classList.add("is-hidden");
      const firstExtra = $(".gallery-extra");
      if (firstExtra) {
        firstExtra.focus({ preventScroll: true });
        firstExtra.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      }
    });
  }

  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightbox-image");
  const lightboxCaption = $("#lightbox-caption");
  const lightboxCategory = $("#lightbox-category");
  const lightboxCounter = $("#lightbox-counter");
  const lightboxPrev = $("#lightbox-prev");
  const lightboxNext = $("#lightbox-next");
  const lightboxClose = $("#lightbox-close");
  const galleryItems = $$(".gallery-item");
  let currentPhoto = 0;

  function renderPhoto(index) {
    if (!galleryItems.length || !lightboxImage) return;
    currentPhoto = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentPhoto];
    const img = $("img", item);

    lightboxImage.src = item.getAttribute("data-full") || (img ? img.src : "");
    lightboxImage.alt = img ? img.alt : "";
    if (lightboxCaption) {
      lightboxCaption.textContent = item.getAttribute("data-caption") || "Photograph";
    }
    if (lightboxCategory) {
      lightboxCategory.textContent = item.getAttribute("data-category") || "";
    }
    if (lightboxCounter) {
      lightboxCounter.textContent =
        String(currentPhoto + 1) + " / " + String(galleryItems.length);
    }
  }

  function openLightbox(index) {
    if (!lightbox || typeof lightbox.showModal !== "function") return;
    renderPhoto(index);
    lightbox.showModal();
    lockScroll(true);
  }

  function closeLightbox() {
    if (!lightbox) return;
    if (typeof lightbox.close === "function") lightbox.close();
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => openLightbox(index));
  });

  if (lightbox) {
    lightbox.addEventListener("close", () => lockScroll(false));
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener("click", () => renderPhoto(currentPhoto - 1));
    if (lightboxNext) lightboxNext.addEventListener("click", () => renderPhoto(currentPhoto + 1));

    lightbox.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        renderPhoto(currentPhoto - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        renderPhoto(currentPhoto + 1);
      }
    });
  }

  /* ----------------------------------------------------------------------
     Contact form — builds a mailto draft, no backend
  ---------------------------------------------------------------------- */
  const contactForm = $("#contact-form");
  const formStatus = $("#form-status");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const data = new FormData(contactForm);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const subject = String(data.get("subject") || "").trim();
      const message = String(data.get("message") || "").trim();

      const emailSubject = "Portfolio enquiry — " + subject;
      const emailBody =
        "Name: " +
        name +
        "\nEmail: " +
        email +
        "\n\n" +
        message +
        "\n\n— Sent from the portfolio website";

      const mailto =
        "mailto:thaenukhine1234@gmail.com?subject=" +
        encodeURIComponent(emailSubject) +
        "&body=" +
        encodeURIComponent(emailBody);

      if (formStatus) {
        formStatus.textContent = "Opening your email app…";
      }

      window.location.href = mailto;

      window.setTimeout(() => {
        if (formStatus) {
          formStatus.innerHTML =
            'If nothing opened, email <a class="underline underline-offset-4" href="mailto:thaenukhine1234@gmail.com">thaenukhine1234@gmail.com</a> directly.';
        }
      }, 900);
    });
  }

  /* ----------------------------------------------------------------------
     Copy email
  ---------------------------------------------------------------------- */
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
    } catch (error) {
      /* no-op */
    }
    document.body.removeChild(textarea);
  }

  $$("[data-copy-email]").forEach((button) => {
    button.addEventListener("click", async () => {
      const email = button.getAttribute("data-copy-email") || "";
      const original = button.textContent;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          legacyCopy(email);
        }
        button.textContent = "Copied";
      } catch (error) {
        legacyCopy(email);
        button.textContent = "Copied";
      }

      window.setTimeout(() => {
        button.textContent = original;
      }, 2200);
    });
  });

  /* ----------------------------------------------------------------------
     Credentials page: filter + search
  ---------------------------------------------------------------------- */
  const credentialsGrid = $("#credentials-grid");

  if (credentialsGrid) {
    const cards = $$(".credential-card", credentialsGrid);
    const filterButtons = $$("[data-filter]");
    const searchInput = $("#credential-search");
    const countLabel = $("#credential-count");
    const emptyState = $("#credentials-empty");
    const clearFilters = $("#clear-filters");
    let activeFilter = "all";

    function applyFilters() {
      const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
      let visible = 0;

      cards.forEach((card) => {
        const category = card.getAttribute("data-category") || "";
        const haystack = (card.getAttribute("data-search") || "").toLowerCase();
        const matchesCategory = activeFilter === "all" || category === activeFilter;
        const matchesQuery = !query || haystack.indexOf(query) !== -1;
        const show = matchesCategory && matchesQuery;

        card.classList.toggle("is-hidden", !show);
        if (show) {
          visible += 1;
          card.classList.add("is-visible");
        }
      });

      if (countLabel) {
        countLabel.textContent = String(visible) + " shown";
      }
      if (emptyState) {
        emptyState.classList.toggle("is-hidden", visible !== 0);
      }
    }

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        activeFilter = button.getAttribute("data-filter") || "all";
        filterButtons.forEach((item) => {
          item.setAttribute("aria-pressed", item === button ? "true" : "false");
        });
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilters);
    }

    if (clearFilters) {
      clearFilters.addEventListener("click", () => {
        activeFilter = "all";
        filterButtons.forEach((item) => {
          item.setAttribute(
            "aria-pressed",
            item.getAttribute("data-filter") === "all" ? "true" : "false"
          );
        });
        if (searchInput) searchInput.value = "";
        applyFilters();
        if (searchInput) searchInput.focus();
      });
    }

    // Highlight a credential when arriving from a deep link.
    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target && target.classList.contains("credential-card")) {
        target.classList.add("credential-highlight");
        window.setTimeout(() => target.classList.remove("credential-highlight"), 2800);
      }
    }

    applyFilters();
  }

  /* ----------------------------------------------------------------------
     Init
  ---------------------------------------------------------------------- */
  setYear();
  onScroll();
  updateActiveNav();
})();
