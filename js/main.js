/**
 * Satokia Cargo Packers & Movers — Global Navigation, Recurring 30s Popup Timer,
 * Floating Action Labels, Gallery Carousel & Shared Interactions
 */
(function () {
  "use strict";

  const cfg = window.SATOKIA_CONFIG;

  function initHeaderAndDrawer() {
    const header = document.getElementById("siteHeader");
    const hamburger = document.getElementById("hamburgerBtn");
    const drawer = document.getElementById("mobileDrawer");
    const drawerClose = document.getElementById("drawerCloseBtn");
    const drawerBackdrop = document.getElementById("drawerBackdrop");
    const backToTop = document.getElementById("backToTopBtn");

    function onScroll() {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 20);
      if (backToTop) backToTop.classList.toggle("is-visible", y > 260);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    backToTop?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const dropdown = document.querySelector(".nav-dropdown");
    const dropdownBtn = dropdown?.querySelector(".nav-dropdown__toggle");
    if (dropdown && dropdownBtn) {
      dropdownBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = dropdown.classList.toggle("is-open");
        dropdownBtn.setAttribute("aria-expanded", String(isOpen));
      });
      document.addEventListener("click", (e) => {
        if (!dropdown.contains(e.target)) {
          dropdown.classList.remove("is-open");
          dropdownBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    function openDrawer() {
      if (!drawer) return;
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      hamburger?.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      drawerClose?.focus();
    }

    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      hamburger?.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    hamburger?.addEventListener("click", openDrawer);
    drawerClose?.addEventListener("click", closeDrawer);
    drawerBackdrop?.addEventListener("click", closeDrawer);

    const mobileSvcToggle = document.getElementById("mobileServicesToggle");
    const mobileSvcSub = document.getElementById("mobileServicesSublist");
    mobileSvcToggle?.addEventListener("click", () => {
      const expanded = mobileSvcToggle.getAttribute("aria-expanded") === "true";
      mobileSvcToggle.setAttribute("aria-expanded", String(!expanded));
      if (mobileSvcSub) mobileSvcSub.hidden = expanded;
    });

    drawer?.querySelectorAll("a, [data-open-quote]").forEach((el) => {
      el.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer?.classList.contains("is-open")) closeDrawer();
    });
  }

  function initOptionalBrandLinks() {
    const email = (cfg.business.email || "").trim();
    document.querySelectorAll("[data-email-slot]").forEach((slot) => {
      if (!email) {
        slot.hidden = true;
      } else {
        slot.hidden = false;
        const link = slot.querySelector("a") || slot;
        if (link.tagName === "A") {
          link.href = `mailto:${email}`;
          const span = link.querySelector("span");
          if (span) span.textContent = email;
          else link.textContent = email;
        }
      }
    });

    const links = Array.isArray(cfg.socialLinks) ? cfg.socialLinks.filter((s) => s.url) : [];
    document.querySelectorAll("[data-social-slot]").forEach((slot) => {
      const wrap = slot.querySelector(".social-circles");
      if (!links.length) {
        slot.hidden = true;
        return;
      }
      slot.hidden = false;
      if (wrap) {
        wrap.innerHTML = links
          .map(
            (item) =>
              `<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="social-circle" aria-label="${item.label}">${item.label.slice(0, 2).toUpperCase()}</a>`
          )
          .join("");
      }
    });
  }

  function initRecurringQuotePopup() {
    const popupModal = document.getElementById("quotePopupModal");
    const popupForm = document.getElementById("popupQuoteForm");
    const popupClose = document.getElementById("quotePopupClose");
    const popupBackdrop = popupModal?.querySelector("[data-modal-close]");
    if (!popupModal || !popupForm) return;

    const delayMs = cfg.popup.delayMs || 30000;
    const completedKey = cfg.popup.completedSessionKey || "satokia_quote_handoff_done";
    const draftKey = cfg.popup.draftStorageKey || "satokia_popup_draft";
    const popupDraft = {};

    let remainingMs = delayMs;
    let lastTickStart = null;
    let timerId = null;

    function isHandoffCompleted() {
      try {
        return sessionStorage.getItem(completedKey) === "1";
      } catch {
        return false;
      }
    }

    function saveDraft() {
      const fields = [
        "name",
        "mobile",
        "customerCategory",
        "serviceType",
        "pickup",
        "drop",
        "shiftingDate",
        "requirements",
      ];
      fields.forEach((field) => {
        if (popupForm.elements[field]) {
          popupDraft[field] = popupForm.elements[field].value;
        }
      });
      try {
        sessionStorage.setItem(draftKey, JSON.stringify(popupDraft));
      } catch {
        // Ignore
      }
    }

    function restoreDraft() {
      let stored = {};
      try {
        const raw = sessionStorage.getItem(draftKey);
        if (raw) stored = JSON.parse(raw) || {};
      } catch {
        stored = {};
      }
      const merged = { ...stored, ...popupDraft };
      Object.entries(merged).forEach(([field, val]) => {
        if (popupForm.elements[field] && val !== undefined && val !== "") {
          popupForm.elements[field].value = val;
        }
      });
    }

    popupForm.addEventListener("input", saveDraft);
    popupForm.addEventListener("change", saveDraft);

    function isUserEditingAnotherForm() {
      const active = document.activeElement;
      if (active && active.closest) {
        const activeForm = active.closest("[data-quote-form]");
        if (activeForm && activeForm !== popupForm) return true;
      }
      return false;
    }

    function isAnyOverlayVisible() {
      return Boolean(
        document.querySelector(".modal.is-open, .mobile-drawer.is-open, .lightbox:not([hidden])")
      );
    }

    function clearCountdown() {
      if (timerId) {
        clearTimeout(timerId);
        timerId = null;
      }
      if (lastTickStart !== null) {
        remainingMs = Math.max(0, remainingMs - (Date.now() - lastTickStart));
        lastTickStart = null;
      }
    }

    function schedulePopup(resetFullDelay) {
      clearCountdown();
      if (isHandoffCompleted() || popupModal.classList.contains("is-open")) return;
      if (resetFullDelay) remainingMs = delayMs;
      if (document.visibilityState === "hidden") return;

      lastTickStart = Date.now();
      timerId = setTimeout(() => {
        timerId = null;
        lastTickStart = null;
        if (isHandoffCompleted()) return;
        if (isAnyOverlayVisible() || isUserEditingAnotherForm()) {
          schedulePopup(true);
          return;
        }
        openQuotePopup();
      }, Math.max(500, remainingMs));
    }

    function openQuotePopup(preselectService, preselectCategory) {
      if (popupModal.classList.contains("is-open")) return;
      clearCountdown();
      restoreDraft();

      const svcSelect = popupForm.elements.serviceType;
      const catSelect = popupForm.elements.customerCategory;
      if (preselectService && svcSelect) svcSelect.value = preselectService;
      if (preselectCategory && catSelect) catSelect.value = preselectCategory;

      popupModal.classList.add("is-open");
      popupModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      popupForm.elements.name?.focus();
    }

    function closeQuotePopup() {
      if (!popupModal.classList.contains("is-open")) return;
      saveDraft();
      popupModal.classList.remove("is-open");
      popupModal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (!isHandoffCompleted()) {
        schedulePopup(true);
      }
    }

    document.querySelectorAll("[data-open-quote]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openQuotePopup(btn.dataset.service || "", btn.dataset.category || "");
      });
    });

    popupClose?.addEventListener("click", closeQuotePopup);
    popupBackdrop?.addEventListener("click", closeQuotePopup);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && popupModal.classList.contains("is-open")) {
        closeQuotePopup();
      }
    });

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        clearCountdown();
      } else if (!popupModal.classList.contains("is-open") && !isHandoffCompleted()) {
        schedulePopup(false);
      }
    });

    // Reset countdown if visitor starts interacting inside another form on the page
    document.addEventListener("focusin", (e) => {
      const form = e.target?.closest?.("[data-quote-form]");
      if (form && form !== popupForm && !isHandoffCompleted()) {
        schedulePopup(true);
      }
    });

    // Quick service strip selects service on hero form when present
    const heroServiceSelect = document.querySelector('#heroQuoteForm select[name="serviceType"]');
    document.querySelectorAll("[data-select-service]").forEach((el) => {
      el.addEventListener("click", () => {
        const svc = el.dataset.selectService;
        if (!svc) return;
        document.querySelectorAll(".quick-service-item").forEach((item) => {
          item.classList.toggle("is-selected", item.dataset.selectService === svc);
        });
        if (heroServiceSelect) {
          heroServiceSelect.value = svc;
        }
      });
    });

    restoreDraft();
    if (!isHandoffCompleted()) {
      schedulePopup(true);
    }
  }

  function initGalleryCarouselAndLightbox() {
    const track = document.getElementById("galleryTrack");
    const prevArrow = document.getElementById("galleryPrevBtn");
    const nextArrow = document.getElementById("galleryNextBtn");
    const lightbox = document.getElementById("galleryLightbox");
    const lbImg = document.getElementById("lightboxImage");
    const lbTitle = document.getElementById("lightboxTitle");
    const lbCaption = document.getElementById("lightboxCaption");
    const lbClose = document.getElementById("lightboxCloseBtn");
    const lbPrev = document.getElementById("lightboxPrevBtn");
    const lbNext = document.getElementById("lightboxNextBtn");

    if (!track) return;
    const items = cfg.gallery || [];
    let offset = 0;
    let lightboxIdx = 0;

    function getVisibleCount() {
      if (window.innerWidth <= 399) return 1;
      if (window.innerWidth <= 639) return 2;
      if (window.innerWidth <= 1120) return 3;
      return 6;
    }

    function renderTrack() {
      const visible = getVisibleCount();
      const cards = [];
      for (let i = 0; i < Math.min(visible, items.length); i++) {
        const idx = (offset + i) % items.length;
        const item = items[idx];
        cards.push(`
          <button type="button" class="gallery-thumb" data-gallery-idx="${idx}" aria-label="Preview ${item.title}">
            <img src="${item.src}" alt="${item.alt}" loading="lazy" decoding="async" width="400" height="300" />
          </button>
        `);
      }
      track.innerHTML = cards.join("");

      track.querySelectorAll("[data-gallery-idx]").forEach((btn) => {
        btn.addEventListener("click", () => openLightbox(Number(btn.dataset.galleryIdx)));
      });
    }

    function stepGallery(delta) {
      offset = (offset + delta + items.length) % items.length;
      renderTrack();
    }

    function updateLightbox() {
      const item = items[lightboxIdx];
      if (!item || !lbImg) return;
      lbImg.src = item.src;
      lbImg.alt = item.alt;
      if (lbTitle) lbTitle.textContent = `${item.title} (${lightboxIdx + 1} / ${items.length})`;
      if (lbCaption) lbCaption.textContent = `${item.category} — ${item.caption}`;
    }

    function openLightbox(idx) {
      if (!lightbox || !items.length) return;
      lightboxIdx = idx;
      updateLightbox();
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      lbClose?.focus();
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.hidden = true;
      document.body.style.overflow = "";
    }

    prevArrow?.addEventListener("click", () => stepGallery(-1));
    nextArrow?.addEventListener("click", () => stepGallery(1));

    let touchStartX = 0;
    track.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0]?.clientX || 0;
      },
      { passive: true }
    );
    track.addEventListener(
      "touchend",
      (e) => {
        const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
        if (Math.abs(dx) > 40) stepGallery(dx < 0 ? 1 : -1);
      },
      { passive: true }
    );

    lbClose?.addEventListener("click", closeLightbox);
    lbPrev?.addEventListener("click", () => {
      lightboxIdx = (lightboxIdx - 1 + items.length) % items.length;
      updateLightbox();
    });
    lbNext?.addEventListener("click", () => {
      lightboxIdx = (lightboxIdx + 1) % items.length;
      updateLightbox();
    });
    lightbox?.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (lightbox && !lightbox.hidden) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") lbPrev?.click();
        if (e.key === "ArrowRight") lbNext?.click();
      }
    });

    window.addEventListener("resize", renderTrack, { passive: true });
    renderTrack();
  }

  function initTestimonialsCarousel() {
    const section = document.getElementById("testimonials");
    const grid = document.getElementById("testimonialsGrid");
    const reviews = Array.isArray(cfg.testimonials) ? cfg.testimonials : [];

    if (!section || !grid || reviews.length === 0) {
      if (section) section.hidden = true;
      return;
    }

    section.hidden = false;
  }

  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
  }

  function initFloatingActions() {
    const fabWrap = document.querySelector(".floating-actions");
    const waFab = document.getElementById("floatingWhatsappBtn");
    const waTooltip = document.getElementById("fabWhatsappLabel");
    const quoteTooltip = document.getElementById("fabQuoteLabel");

    if (waFab && window.SatokiaQuote) {
      const defaultMsg = window.SatokiaQuote.buildWhatsAppMessage({
        name: "-",
        mobile: "-",
        customerCategory: "General Customer",
        serviceType: "Relocation Enquiry",
        pickup: "-",
        drop: "-",
        shiftingDate: "To be discussed",
        requirements: "Quick WhatsApp enquiry from floating button",
        source: document.title,
      });
      waFab.href = window.SatokiaQuote.buildWhatsAppUrl(defaultMsg);
    }

    // Periodic alternating tooltip pills (respects reduced motion)
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced && (waTooltip || quoteTooltip)) {
      let step = 0;
      setInterval(() => {
        if (document.visibilityState === "hidden") return;
        const showWa = step % 2 === 0;
        waTooltip?.classList.toggle("is-visible", showWa);
        quoteTooltip?.classList.toggle("is-visible", !showWa);
        setTimeout(() => {
          waTooltip?.classList.remove("is-visible");
          quoteTooltip?.classList.remove("is-visible");
        }, 3200);
        step += 1;
      }, 6500);
    }

    if (!fabWrap) return;
    const guardedTargets = Array.from(document.querySelectorAll(".quote-card"));

    function rectsOverlap(a, b) {
      return !(
        a.right < b.left ||
        a.left > b.right ||
        a.bottom < b.top ||
        a.top > b.bottom
      );
    }

    function updateFabVisibility() {
      const overlayOpen = Boolean(
        document.querySelector(".modal.is-open, .mobile-drawer.is-open, .lightbox:not([hidden])")
      );
      const activeInForm = Boolean(
        document.activeElement &&
          document.activeElement.closest &&
          document.activeElement.closest("[data-quote-form]")
      );

      if (overlayOpen || activeInForm) {
        fabWrap.classList.add("is-tucked");
        return;
      }

      if (window.innerWidth >= 1380) {
        fabWrap.classList.remove("is-tucked");
        return;
      }

      const fabRect = fabWrap.getBoundingClientRect();
      const overlapsCard = guardedTargets.some((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return false;
        return rectsOverlap(fabRect, rect);
      });

      fabWrap.classList.toggle("is-tucked", overlapsCard);
    }

    let rafId = null;
    function scheduleCheck() {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        updateFabVisibility();
      });
    }

    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });
    document.addEventListener("focusin", scheduleCheck);
    document.addEventListener("focusout", () => setTimeout(scheduleCheck, 60));
    document.addEventListener("click", () => setTimeout(scheduleCheck, 60));
    updateFabVisibility();
  }

  function initFaqAccordion() {
    document.querySelectorAll(".faq-list").forEach((list) => {
      const items = Array.from(list.querySelectorAll(".faq-item"));
      items.forEach((item) => {
        const btn = item.querySelector(".faq-question");
        btn?.addEventListener("click", () => {
          const willOpen = !item.classList.contains("is-open");
          items.forEach((other) => {
            other.classList.remove("is-open");
            other.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
          });
          if (willOpen) {
            item.classList.add("is-open");
            btn.setAttribute("aria-expanded", "true");
          }
        });
      });
    });
  }

  function initExpandables() {
    document.querySelectorAll("[data-expand-btn]").forEach((btn) => {
      const targetId = btn.getAttribute("data-expand-btn");
      const target = targetId ? document.getElementById(targetId) : null;
      if (!target) return;
      btn.addEventListener("click", () => {
        const isHidden = target.hidden;
        target.hidden = !isHidden;
        btn.setAttribute("aria-expanded", String(isHidden));
        btn.textContent = isHidden
          ? btn.dataset.closeLabel || "Show Less"
          : btn.dataset.openLabel || "Read More";
      });
    });
  }

  function initFullGalleryPage() {
    const grid = document.getElementById("fullGalleryPageGrid");
    const filterBtns = Array.from(document.querySelectorAll(".gallery-filter-btn"));
    const lightbox = document.getElementById("galleryLightbox");
    const lbImg = document.getElementById("lightboxImage");
    const lbTitle = document.getElementById("lightboxTitle");
    const lbCaption = document.getElementById("lightboxCaption");
    const lbClose = document.getElementById("lightboxCloseBtn");
    const lbPrev = document.getElementById("lightboxPrevBtn");
    const lbNext = document.getElementById("lightboxNextBtn");
    if (!grid) return;

    const allItems = cfg.gallery || [];
    let filtered = [...allItems];
    let currentIdx = 0;

    function render(category) {
      filtered =
        category === "All"
          ? [...allItems]
          : allItems.filter((item) => item.category === category);

      grid.innerHTML = filtered
        .map(
          (item, idx) => `
          <article class="service-detail-card">
            <div class="service-detail-card__media">
              <img src="${item.src}" alt="${item.alt}" loading="lazy" width="800" height="500" />
            </div>
            <div class="service-detail-card__body" style="padding-top:1.1rem;">
              <span style="font-size:0.74rem; font-weight:700; color:var(--color-orange); text-transform:uppercase; letter-spacing:0.05em;">${item.category}</span>
              <h3>${item.title}</h3>
              <p>${item.caption}</p>
              <button type="button" class="btn btn--green" data-full-gallery-idx="${idx}" style="align-self:flex-start; padding:0.5rem 1rem; font-size:0.82rem;">View Photo</button>
            </div>
          </article>
        `
        )
        .join("");

      grid.querySelectorAll("[data-full-gallery-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!lightbox || !filtered.length) return;
          currentIdx = Number(btn.dataset.fullGalleryIdx);
          updateLb();
          lightbox.hidden = false;
          document.body.style.overflow = "hidden";
          lbClose?.focus();
        });
      });
    }

    function updateLb() {
      const item = filtered[currentIdx];
      if (!item || !lbImg) return;
      lbImg.src = item.src;
      lbImg.alt = item.alt;
      if (lbTitle) lbTitle.textContent = `${item.title} (${currentIdx + 1} / ${filtered.length})`;
      if (lbCaption) lbCaption.textContent = `${item.category} — ${item.caption}`;
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        render(btn.dataset.filter || "All");
      });
    });

    lbClose?.addEventListener("click", () => {
      if (lightbox) lightbox.hidden = true;
      document.body.style.overflow = "";
    });
    lbPrev?.addEventListener("click", () => {
      if (!filtered.length) return;
      currentIdx = (currentIdx - 1 + filtered.length) % filtered.length;
      updateLb();
    });
    lbNext?.addEventListener("click", () => {
      if (!filtered.length) return;
      currentIdx = (currentIdx + 1) % filtered.length;
      updateLb();
    });
    lightbox?.addEventListener("click", (e) => {
      if (e.target === lightbox) lbClose?.click();
    });

    render("All");
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.hydrateSatokiaIcons?.();
    initHeaderAndDrawer();
    initOptionalBrandLinks();
    initRecurringQuotePopup();
    initGalleryCarouselAndLightbox();
    initFullGalleryPage();
    initTestimonialsCarousel();
    initFaqAccordion();
    initExpandables();
    initScrollReveal();
    window.SatokiaQuote?.initAll();
    initFloatingActions();
  });
})();
