/**
 * Satokia Cargo Packers & Movers — Performance-Optimized Site Controller
 * Handles navigation, centralized 30s recurring quote modal, staggered floating action labels,
 * responsive gallery/lightbox, lazy video containers, FAQ accordion, and configurable SEO/GA hooks.
 */
(function () {
  "use strict";

  const cfg = window.SATOKIA_CONFIG || {};

  function syncOverlayBodyState() {
    const anyOverlay = Boolean(
      document.querySelector(".modal.is-open, .mobile-drawer.is-open, .lightbox:not([hidden])")
    );
    document.body.classList.toggle("has-modal-open", anyOverlay);
    document.body.style.overflow = anyOverlay ? "hidden" : "";
  }

  function initHeaderAndDrawer() {
    const header = document.getElementById("siteHeader");
    const hamburger = document.getElementById("hamburgerBtn");
    const drawer = document.getElementById("mobileDrawer");
    const drawerClose = document.getElementById("drawerCloseBtn");
    const drawerBackdrop = document.getElementById("drawerBackdrop");
    const backToTop = document.getElementById("backToTopBtn");

    let scrollTicking = false;
    function applyScrollState() {
      scrollTicking = false;
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 20);
      if (backToTop) backToTop.classList.toggle("is-visible", y > 260);
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!scrollTicking) {
          scrollTicking = true;
          requestAnimationFrame(applyScrollState);
        }
      },
      { passive: true }
    );
    applyScrollState();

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
        if (dropdown.classList.contains("is-open") && !dropdown.contains(e.target)) {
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
      syncOverlayBodyState();
      drawerClose?.focus();
    }

    function closeDrawer() {
      if (!drawer || !drawer.classList.contains("is-open")) return;
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      hamburger?.setAttribute("aria-expanded", "false");
      syncOverlayBodyState();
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
      if (e.key === "Escape" && drawer?.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  function initOptionalBrandAndSeoHooks() {
    const email = (cfg.business?.email || "").trim();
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

    // Optional Google Analytics 4 injection only if valid ID is configured
    const gaId = (cfg.seo?.googleAnalyticsId || "").trim();
    if (/^G-[A-Z0-9]{6,}$/i.test(gaId) && !document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", gaId);
    }
  }

  function initRecurringQuotePopup() {
    const allModals = document.querySelectorAll("#quotePopupModal");
    if (!allModals.length) return;
    // Remove accidental duplicates if ever injected
    for (let i = 1; i < allModals.length; i += 1) {
      allModals[i].remove();
    }

    const popupModal = allModals[0];
    if (popupModal.parentElement !== document.body) {
      document.body.appendChild(popupModal);
    }

    const popupForm = document.getElementById("popupQuoteForm");
    const popupClose = document.getElementById("quotePopupClose");
    const popupBackdrop = popupModal.querySelector("[data-modal-close]");
    if (!popupForm) return;

    const delayMs = cfg.popup?.delayMs || 30000;
    const completedKey = cfg.popup?.completedSessionKey || "satokia_quote_handoff_done";
    const draftKey = cfg.popup?.draftStorageKey || "satokia_popup_draft";
    const popupDraft = {};

    let remainingMs = delayMs;
    let lastTickStart = null;
    let timerId = null;
    let triggerElBeforeOpen = null;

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
        // Ignore storage restrictions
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

    function openQuotePopup(preselectService, preselectCategory, invoker) {
      if (popupModal.classList.contains("is-open")) return;
      clearCountdown();
      restoreDraft();
      triggerElBeforeOpen = invoker || document.activeElement;

      const svcSelect = popupForm.elements.serviceType;
      const catSelect = popupForm.elements.customerCategory;
      if (preselectService && svcSelect) svcSelect.value = preselectService;
      if (preselectCategory && catSelect) catSelect.value = preselectCategory;

      popupModal.classList.add("is-open");
      popupModal.setAttribute("aria-hidden", "false");
      syncOverlayBodyState();
      popupForm.elements.name?.focus();
    }

    function closeQuotePopup() {
      if (!popupModal.classList.contains("is-open")) return;
      saveDraft();
      popupModal.classList.remove("is-open");
      popupModal.setAttribute("aria-hidden", "true");
      syncOverlayBodyState();
      if (triggerElBeforeOpen && typeof triggerElBeforeOpen.focus === "function") {
        triggerElBeforeOpen.focus();
      }
      triggerElBeforeOpen = null;
      if (!isHandoffCompleted()) {
        schedulePopup(true);
      }
    }

    document.querySelectorAll("[data-open-quote]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openQuotePopup(btn.dataset.service || "", btn.dataset.category || "", btn);
      });
    });

    popupClose?.addEventListener("click", closeQuotePopup);
    popupBackdrop?.addEventListener("click", closeQuotePopup);

    // Basic Tab focus trapping inside dialog when open
    popupModal.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeQuotePopup();
        return;
      }
      if (e.key !== "Tab") return;
      const focusable = Array.from(
        popupModal.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]'
        )
      ).filter((el) => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    document.addEventListener("visibilitychange", () => {
      const hidden = document.visibilityState === "hidden";
      document.body.classList.toggle("is-tab-hidden", hidden);
      if (hidden) {
        clearCountdown();
      } else if (!popupModal.classList.contains("is-open") && !isHandoffCompleted()) {
        schedulePopup(false);
      }
    });

    document.addEventListener("focusin", (e) => {
      const form = e.target?.closest?.("[data-quote-form]");
      if (form && form !== popupForm && !isHandoffCompleted()) {
        schedulePopup(true);
      }
    });

    const heroQuoteForm = document.getElementById("heroQuoteForm");
    document.querySelectorAll("[data-select-service]").forEach((el) => {
      el.addEventListener("click", () => {
        const svc = el.dataset.selectService;
        if (!svc) return;
        document.querySelectorAll(".quick-service-item").forEach((item) => {
          item.classList.toggle("is-selected", item.dataset.selectService === svc);
        });
        if (heroQuoteForm && typeof heroQuoteForm._setSelectedService === "function") {
          heroQuoteForm._setSelectedService(svc);
        } else {
          const heroSvcSelect = document.querySelector('#heroQuoteForm select[name="serviceType"]');
          if (heroSvcSelect) heroSvcSelect.value = svc;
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
    let lastVisibleCount = -1;

    function getVisibleCount() {
      if (window.innerWidth <= 399) return 1;
      if (window.innerWidth <= 639) return 2;
      if (window.innerWidth <= 1120) return 3;
      return 6;
    }

    function renderTrack(force) {
      const visible = getVisibleCount();
      if (!force && visible === lastVisibleCount) return;
      lastVisibleCount = visible;

      const cards = [];
      for (let i = 0; i < Math.min(visible, items.length); i++) {
        const idx = (offset + i) % items.length;
        const item = items[idx];
        const sm = item.smSrc || item.src;
        cards.push(`
          <button type="button" class="gallery-thumb" data-gallery-idx="${idx}" aria-label="Preview ${item.title}">
            <img src="${item.src}" srcset="${sm} 460w, ${item.src} 860w" sizes="(max-width: 639px) 46vw, 210px" alt="${item.alt}" loading="lazy" decoding="async" width="400" height="300" />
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
      renderTrack(true);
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
      syncOverlayBodyState();
      lbClose?.focus();
    }

    function closeLightbox() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      if (lbImg) {
        lbImg.removeAttribute("src");
        lbImg.alt = "";
      }
      syncOverlayBodyState();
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

    let resizeTimer = null;
    window.addEventListener(
      "resize",
      () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => renderTrack(false), 120);
      },
      { passive: true }
    );
    renderTrack(true);
  }

  function initTestimonialsCarousel() {
    window.SatokiaReviews?.initAll();
  }

  function initScrollReveal() {
    const els = Array.from(document.querySelectorAll(".reveal"));
    if (!els.length) return;

    function revealVisibleAndAbove() {
      const limit = window.innerHeight + 160;
      els.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= limit) {
          el.classList.add("is-visible");
        }
      });
    }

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
      { threshold: 0.01, rootMargin: "140px 0px" }
    );
    els.forEach((el) => obs.observe(el));

    let revealScrollTimer = null;
    window.addEventListener(
      "scroll",
      () => {
        if (revealScrollTimer) return;
        revealScrollTimer = setTimeout(() => {
          revealScrollTimer = null;
          revealVisibleAndAbove();
        }, 90);
      },
      { passive: true }
    );
    revealVisibleAndAbove();
  }

  function initFloatingActions() {
    const fabWrap = document.querySelector(".floating-actions");
    const waFab = document.getElementById("floatingWhatsappBtn");
    const waTooltip = document.getElementById("fabWhatsappLabel");
    const callTooltip = document.getElementById("fabCallLabel");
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

    // Staggered periodic floating label rotation (one label at a time, paused when hidden or modal open)
    const tooltips = [waTooltip, callTooltip, quoteTooltip].filter(Boolean);
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced && tooltips.length) {
      let step = 0;
      let hideTimer = null;
      setInterval(() => {
        if (document.visibilityState === "hidden" || document.body.classList.contains("has-modal-open")) {
          tooltips.forEach((el) => el.classList.remove("is-visible"));
          return;
        }
        const activeIdx = step % tooltips.length;
        tooltips.forEach((el, idx) => el.classList.toggle("is-visible", idx === activeIdx));
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => {
          tooltips.forEach((el) => el.classList.remove("is-visible"));
        }, 3200);
        step += 1;
      }, 9000);
    }

    if (!fabWrap) return;

    // Avoid synchronous getBoundingClientRect() during scroll/clicks using IntersectionObserver on .quote-card
    const heroQuoteCard = document.querySelector(".hero .quote-card");
    let heroCardInView = false;

    function updateNarrowViewportTuck() {
      const shouldTuck = window.innerWidth >= 1280 && window.innerWidth < 1340 && heroCardInView;
      fabWrap.classList.toggle("is-tucked", shouldTuck);
    }

    if (heroQuoteCard && "IntersectionObserver" in window) {
      const quoteObs = new IntersectionObserver(
        (entries) => {
          heroCardInView = Boolean(entries[0]?.isIntersecting);
          updateNarrowViewportTuck();
        },
        { threshold: 0.3 }
      );
      quoteObs.observe(heroQuoteCard);
    }

    window.addEventListener("resize", updateNarrowViewportTuck, { passive: true });
  }

  function initLazyVideos() {
    const videos = document.querySelectorAll("video[data-lazy-video]");
    if ("IntersectionObserver" in window && videos.length) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const vid = entry.target;
            if (!entry.isIntersecting && !vid.paused) {
              vid.pause();
            }
          });
        },
        { threshold: 0.1 }
      );
      videos.forEach((v) => obs.observe(v));
    }

    const modal = document.getElementById("videoModal");
    const player = document.getElementById("videoModalPlayer");
    const titleEl = document.getElementById("videoModalTitle");
    const subEl = document.getElementById("videoModalSubtitle");
    const playlistEl = document.getElementById("videoModalPlaylist");
    const closeBtn = document.getElementById("videoModalClose");
    const triggers = document.querySelectorAll("[data-video-trigger]");
    const videoList = Array.isArray(window.SATOKIA_CONFIG?.videos)
      ? window.SATOKIA_CONFIG.videos.filter((v) => v && (typeof v === "string" || v.src))
      : [];

    if (!triggers.length) return;

    function loadVideoItem(item) {
      if (!player || !item) return;
      const src = typeof item === "string" ? item : item.src;
      const poster = typeof item === "object" && item.poster ? item.poster : "assets/images/op-car-carrier.webp";
      if (!src) return;
      player.muted = true;
      player.poster = poster;
      player.src = src;
      if (titleEl) titleEl.textContent = (typeof item === "object" && item.title) || "Satokia Cargo Operations Video";
      if (subEl) subEl.textContent = (typeof item === "object" && item.sub) || "Safe packing, loading, and transit standards.";
      if (playlistEl) {
        playlistEl.querySelectorAll("[data-video-src]").forEach((btn) => {
          btn.classList.toggle("is-active", btn.getAttribute("data-video-src") === src);
        });
      }
      player.play().catch(() => {});
    }

    function renderPlaylist() {
      if (!playlistEl || videoList.length <= 1) {
        if (playlistEl) playlistEl.hidden = true;
        return;
      }
      playlistEl.hidden = false;
      playlistEl.innerHTML = videoList
        .map((item, idx) => {
          const src = typeof item === "string" ? item : item.src;
          const label = (typeof item === "object" && (item.label || item.title)) || `Operations Clip ${idx + 1}`;
          return `<button type="button" class="video-playlist-btn" data-video-src="${src}">${label}</button>`;
        })
        .join("");
      playlistEl.querySelectorAll("[data-video-src]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const match = videoList.find((v) => (typeof v === "string" ? v : v.src) === btn.getAttribute("data-video-src"));
          if (match) loadVideoItem(match);
        });
      });
    }

    function closeVideoModal() {
      if (player) {
        player.pause();
        player.removeAttribute("src");
        player.load();
      }
      if (modal) {
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        modal.hidden = true;
      }
      syncOverlayBodyState();
    }

    function openVideoModal(item) {
      if (!modal || !player) return;
      renderPlaylist();
      loadVideoItem(item);
      modal.hidden = false;
      modal.setAttribute("aria-hidden", "false");
      requestAnimationFrame(() => modal.classList.add("is-open"));
      syncOverlayBodyState();
    }

    if (videoList.length) {
      const primary = videoList[0];
      triggers.forEach((el) => {
        el.classList.add("is-ready");
        el.removeAttribute("aria-disabled");
        const labelSub = el.querySelector(".video-card__sub");
        if (labelSub && typeof primary === "object" && primary.label) {
          labelSub.textContent = primary.label;
        }
        el.addEventListener("click", () => openVideoModal(primary));
        if (el.tagName !== "BUTTON") {
          el.setAttribute("role", "button");
          el.setAttribute("tabindex", "0");
          el.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openVideoModal(primary);
            }
          });
        }
      });
    }

    closeBtn?.addEventListener("click", closeVideoModal);
    modal?.addEventListener("click", (e) => {
      if (e.target.hasAttribute("data-video-close")) closeVideoModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal?.classList.contains("is-open")) closeVideoModal();
    });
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
        .map((item, idx) => {
          const sm = item.smSrc || item.src;
          return `
          <article class="service-detail-card">
            <div class="service-detail-card__media">
              <img src="${item.src}" srcset="${sm} 460w, ${item.src} 860w" sizes="(max-width: 767px) 92vw, 390px" alt="${item.alt}" loading="lazy" decoding="async" width="800" height="500" />
            </div>
            <div class="service-detail-card__body" style="padding-top:1.1rem;">
              <span style="font-size:0.74rem; font-weight:700; color:var(--color-orange); text-transform:uppercase; letter-spacing:0.05em;">${item.category}</span>
              <h3>${item.title}</h3>
              <p>${item.caption}</p>
              <button type="button" class="btn btn--green" data-full-gallery-idx="${idx}" style="align-self:flex-start; padding:0.5rem 1rem; font-size:0.82rem;">View Photo</button>
            </div>
          </article>`;
        })
        .join("");

      grid.querySelectorAll("[data-full-gallery-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!lightbox || !filtered.length) return;
          currentIdx = Number(btn.dataset.fullGalleryIdx);
          updateLb();
          lightbox.hidden = false;
          syncOverlayBodyState();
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
        filterBtns.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        render(btn.dataset.filter || "All");
      });
    });

    lbClose?.addEventListener("click", () => {
      if (lightbox) lightbox.hidden = true;
      syncOverlayBodyState();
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
    initOptionalBrandAndSeoHooks();
    initRecurringQuotePopup();
    initGalleryCarouselAndLightbox();
    initFullGalleryPage();
    initTestimonialsCarousel();
    initFaqAccordion();
    initExpandables();
    initScrollReveal();
    initLazyVideos();
    window.SatokiaQuote?.initAll();
    initFloatingActions();
  });
})();
