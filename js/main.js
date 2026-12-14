/**
 * Satokia Cargo Packers & Movers — Performance-Optimized Site Controller
 * Handles navigation, centralized 30s recurring quote modal, staggered floating action labels,
 * responsive gallery/lightbox, lazy video containers, FAQ accordion, and configurable SEO/GA hooks.
 */
(function () {
  "use strict";

  const cfg = window.SATOKIA_CONFIG || {};
  const basePrefix = typeof window.SATOKIA_BASE_PREFIX === "string" ? window.SATOKIA_BASE_PREFIX : "";

  function withBase(path) {
    if (!path || /^(https?:|mailto:|tel:|data:|#|\/|\.\.\/)/.test(path)) return path;
    return `${basePrefix}${path}`;
  }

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

    // Optional Google Analytics 4 / GTM injection only when valid ID is configured & consent is not denied
    let consentDenied = false;
    try {
      consentDenied = localStorage.getItem("satokia_analytics_consent") === "denied";
    } catch {
      consentDenied = false;
    }

    const gaId = (cfg.seo?.googleAnalyticsId || "").trim();
    const gtmId = (cfg.seo?.googleTagManagerId || "").trim();

    window.SatokiaTrack = function (eventName, params) {
      if (consentDenied) return;
      const safeParams = params && typeof params === "object" ? { ...params } : {};
      // Never transmit personal fields
      delete safeParams.name;
      delete safeParams.mobile;
      delete safeParams.phone;
      delete safeParams.pickup;
      delete safeParams.drop;
      if (typeof window.gtag === "function") {
        window.gtag("event", eventName, safeParams);
      } else if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push({ event: eventName, ...safeParams });
      }
    };

    if (!consentDenied && /^G-[A-Z0-9]{6,}$/i.test(gaId) && !document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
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

    if (!consentDenied && /^GTM-[A-Z0-9]{5,}$/i.test(gtmId) && !document.querySelector('script[src*="googletagmanager.com/gtm.js"]')) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      const g = document.createElement("script");
      g.async = true;
      g.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
      document.head.appendChild(g);
    }

    // Track non-PII Call and WhatsApp interactions
    document.addEventListener("click", (e) => {
      const link = e.target.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        window.SatokiaTrack?.("call_click", { link_location: link.closest("section,header,footer")?.id || link.className || "page" });
      } else if (href.includes("wa.me/")) {
        window.SatokiaTrack?.("whatsapp_click", { link_location: link.closest("section,header,footer")?.id || link.className || "page" });
      }
    });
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
    const dismissedKey = "satokia_popup_dismissed";
    const draftKey = cfg.popup?.draftStorageKey || "satokia_popup_draft";
    const popupDraft = {};

    let remainingMs = delayMs;
    let lastTickStart = null;
    let timerId = null;
    let triggerElBeforeOpen = null;
    let lastOtherFormActivityAt = 0;

    function isHandoffCompleted() {
      try {
        return sessionStorage.getItem(completedKey) === "1" || sessionStorage.getItem(dismissedKey) === "1";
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
        "propertySize",
        "requirements",
        "petType",
        "petCrate",
      ];
      fields.forEach((field) => {
        if (popupForm.elements[field]) {
          popupDraft[field] = popupForm.elements[field].value;
        }
      });
      if (popupForm.elements.pickup?.dataset?.lat && popupForm.elements.pickup?.dataset?.lng) {
        popupDraft.pickupLat = popupForm.elements.pickup.dataset.lat;
        popupDraft.pickupLng = popupForm.elements.pickup.dataset.lng;
      }
      if (popupForm.elements.drop?.dataset?.lat && popupForm.elements.drop?.dataset?.lng) {
        popupDraft.dropLat = popupForm.elements.drop.dataset.lat;
        popupDraft.dropLng = popupForm.elements.drop.dataset.lng;
      }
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
      if (merged.pickupLat && merged.pickupLng && popupForm.elements.pickup) {
        popupForm.elements.pickup.dataset.lat = merged.pickupLat;
        popupForm.elements.pickup.dataset.lng = merged.pickupLng;
        popupForm.elements.pickup.dataset.pinnedAddress = merged.pickup || "";
      }
      if (merged.dropLat && merged.dropLng && popupForm.elements.drop) {
        popupForm.elements.drop.dataset.lat = merged.dropLat;
        popupForm.elements.drop.dataset.lng = merged.dropLng;
        popupForm.elements.drop.dataset.pinnedAddress = merged.drop || "";
      }
      const petQuick = popupForm.querySelector("[data-popup-pet-quick]");
      if (petQuick) {
        petQuick.hidden = !/pet/i.test(String(popupForm.elements.serviceType?.value || ""));
      }
    }

    popupForm.addEventListener("input", saveDraft);
    popupForm.addEventListener("change", saveDraft);

    function isUserEditingAnotherForm() {
      const active = document.activeElement;
      if (active && active.closest) {
        const activeForm = active.closest("[data-quote-form]");
        if (activeForm && activeForm !== popupForm) return true;
        if (active.closest("[data-pet-section], [data-india-coverage-map], #locationPickerModal")) return true;
      }
      return Date.now() - lastOtherFormActivityAt < 18000;
    }

    function isAnyOverlayVisible() {
      const playingVideo = Array.from(document.querySelectorAll("video")).some(
        (v) => !v.paused && !v.ended
      );
      return Boolean(
        playingVideo ||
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
      const petQuick = popupForm.querySelector("[data-popup-pet-quick]");
      if (petQuick && svcSelect) {
        petQuick.hidden = !/pet/i.test(String(svcSelect.value || ""));
      }

      popupModal.classList.add("is-open");
      popupModal.setAttribute("aria-hidden", "false");
      syncOverlayBodyState();
      popupForm.elements.name?.focus();
    }

    function closeQuotePopup() {
      if (!popupModal.classList.contains("is-open")) return;
      saveDraft();
      try {
        sessionStorage.setItem(dismissedKey, "1");
      } catch {
        // Ignore storage restrictions
      }
      popupModal.classList.remove("is-open");
      popupModal.setAttribute("aria-hidden", "true");
      syncOverlayBodyState();
      if (triggerElBeforeOpen && typeof triggerElBeforeOpen.focus === "function") {
        triggerElBeforeOpen.focus();
      }
      triggerElBeforeOpen = null;
    }

    function scrollToQuoteTarget(targetEl, preselectService, preselectCategory) {
      if (!targetEl) return;
      const targetForm =
        targetEl.querySelector("[data-quote-form]") ||
        document.getElementById("mainQuoteForm") ||
        document.getElementById("servicePageQuoteForm");

      if (targetForm) {
        if (preselectService && typeof targetForm._setSelectedService === "function") {
          targetForm._setSelectedService(preselectService, { exclusive: true });
        }
        if (preselectCategory && targetForm.elements.customerCategory) {
          targetForm.elements.customerCategory.value = preselectCategory;
        }
      }

      const headerH = document.getElementById("siteHeader")?.offsetHeight || 76;
      const topY = targetEl.getBoundingClientRect().top + window.scrollY - headerH - 14;
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: Math.max(0, topY),
        behavior: prefersReduced ? "auto" : "smooth",
      });

      const focusTarget =
        (targetForm && targetForm.querySelector('input[name="name"]:not([disabled])')) || targetEl;
      if (focusTarget && typeof focusTarget.focus === "function") {
        setTimeout(() => {
          try {
            focusTarget.focus({ preventScroll: true });
          } catch {
            // Focus optional on scroll
          }
        }, prefersReduced ? 20 : 420);
      }
    }

    document.querySelectorAll("[data-scroll-quote]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const targetId = btn.dataset.scrollTarget || "quote-section";
        const targetEl =
          document.getElementById(targetId) || document.getElementById("quote-section");
        if (!targetEl) {
          e.preventDefault();
          openQuotePopup(btn.dataset.service || "", btn.dataset.category || "", btn);
          return;
        }
        e.preventDefault();
        window.SatokiaTrack?.("quote_cta_click", {
          cta_location: btn.closest("section")?.id || "page",
          target_service: btn.dataset.service || "General",
        });
        scrollToQuoteTarget(targetEl, btn.dataset.service || "", btn.dataset.category || "");
      });
    });

    document.querySelectorAll("[data-continue-detailed-quote]").forEach((btn) => {
      btn.addEventListener("click", () => {
        saveDraft();
        const fullDraft = { ...popupDraft };
        if (!fullDraft.serviceType) fullDraft.serviceType = "Pet Relocation";
        const localMainTarget =
          document.getElementById("quote-section") ||
          document.querySelector('[data-pet-section]')?.closest("section, .content-card");

        if (localMainTarget) {
          const targetForm =
            localMainTarget.querySelector("[data-quote-form]") ||
            document.getElementById("mainQuoteForm");
          if (targetForm && typeof targetForm._applyDraftData === "function") {
            targetForm._applyDraftData(fullDraft);
          }
          popupModal.classList.remove("is-open");
          popupModal.setAttribute("aria-hidden", "true");
          syncOverlayBodyState();
          triggerElBeforeOpen = null;
          scrollToQuoteTarget(localMainTarget, fullDraft.serviceType, fullDraft.customerCategory);
          return;
        }

        try {
          sessionStorage.setItem("satokia_pending_detailed_quote", JSON.stringify(fullDraft));
        } catch {
          // Ignore storage restrictions
        }
        window.location.href = `${basePrefix || "./"}#quote-section`;
      });
    });

    document.querySelectorAll("[data-open-quote]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        window.SatokiaTrack?.("quote_cta_click", {
          cta_location: btn.closest("section,nav,div")?.id || "popup_trigger",
          target_service: btn.dataset.service || "General",
        });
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

    const markOtherFormBusy = (e) => {
      const inQuote = e.target?.closest?.("[data-quote-form]");
      const inMap = e.target?.closest?.("[data-india-coverage-map], #locationPickerModal");
      if (((inQuote && inQuote !== popupForm) || inMap) && !isHandoffCompleted()) {
        lastOtherFormActivityAt = Date.now();
        schedulePopup(true);
      }
    };

    window.SatokiaPauseAutoPopup = () => {
      if (!isHandoffCompleted()) {
        lastOtherFormActivityAt = Date.now();
        schedulePopup(true);
      }
    };

    document.addEventListener("focusin", markOtherFormBusy);
    document.addEventListener("input", markOtherFormBusy, { passive: true });
    document.addEventListener("change", markOtherFormBusy, { passive: true });
    document.addEventListener("pointerdown", markOtherFormBusy, { passive: true });

    const mainQuoteForm = document.getElementById("mainQuoteForm");
    document.querySelectorAll("[data-select-service]").forEach((el) => {
      el.addEventListener("click", () => {
        const svc = el.dataset.selectService;
        if (!svc) return;
        document.querySelectorAll(".quick-service-item").forEach((item) => {
          item.classList.toggle("is-selected", item.dataset.selectService === svc);
        });
        if (mainQuoteForm && typeof mainQuoteForm._setSelectedService === "function") {
          mainQuoteForm._setSelectedService(svc, { exclusive: true });
        }
      });
    });

    restoreDraft();
    if (!isHandoffCompleted()) {
      schedulePopup(true);
    }
  }

  function buildUnifiedMediaItems() {
    const photos = (cfg.gallery || []).map((item, idx) => ({
      ...item,
      src: withBase(item.src),
      smSrc: withBase(item.smSrc || item.src),
      mediaType: "photo",
      id: item.id || `photo-${idx}`,
    }));
    const videos = (cfg.videos || []).map((v, idx) => ({
      mediaType: "video",
      id: v.id || `video-${idx}`,
      category: v.category || "Operations Video",
      tag: v.category || "Video Clip",
      title: v.title || `Operations Video ${idx + 1}`,
      caption: v.sub || "Satokia Cargo real field operations footage.",
      src: withBase(v.poster || "assets/images/poster-naval-loading.webp"),
      smSrc: withBase(v.poster || "assets/images/poster-naval-loading.webp"),
      videoSrc: withBase(v.src),
      watchPath: v.watchPath ? withBase(v.watchPath) : "",
      alt: `${v.title || "Satokia Cargo operations video"} preview thumbnail`,
    }));
    return [...photos, ...videos];
  }

  function matchesMediaFilter(item, filter) {
    if (!filter || filter === "All") return true;
    if (filter === "Photos") return item.mediaType === "photo";
    if (filter === "Videos") return item.mediaType === "video";
    return (
      item.category === filter ||
      item.tag === filter ||
      (filter === "Household Shifting" && item.tag === "Loading & Unloading") ||
      (filter === "Vehicle Transportation" && item.tag === "Car Transportation") ||
      (filter === "Packing & Moving" &&
        (item.tag === "Office Shifting" || item.tag === "Packing Materials"))
    );
  }

  function attachSwipe(el, onPrev, onNext) {
    if (!el) return;
    let startX = 0;
    el.addEventListener(
      "touchstart",
      (e) => {
        startX = e.changedTouches[0]?.clientX || 0;
      },
      { passive: true }
    );
    el.addEventListener(
      "touchend",
      (e) => {
        const dx = (e.changedTouches[0]?.clientX || 0) - startX;
        if (Math.abs(dx) > 40) {
          if (dx < 0) onNext();
          else onPrev();
        }
      },
      { passive: true }
    );
  }

  function initGalleryCarouselAndLightbox() {
    const track = document.getElementById("galleryTrack");
    const filterWrap = document.getElementById("galleryFilters");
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
    const allItems = buildUnifiedMediaItems();
    let activeFilter = "All";
    let filtered = [...allItems];
    let photoItems = filtered.filter((x) => x.mediaType === "photo");
    let offset = 0;
    let lightboxIdx = 0;
    let lastVisibleCount = -1;

    function getVisibleCount() {
      if (window.innerWidth <= 399) return 1;
      if (window.innerWidth <= 639) return 2;
      if (window.innerWidth <= 1120) return 3;
      return 6;
    }

    function applyGalleryFilter(nextFilter) {
      activeFilter = nextFilter || "All";
      filtered = allItems.filter((item) => matchesMediaFilter(item, activeFilter));
      photoItems = filtered.filter((item) => item.mediaType === "photo");
      offset = 0;
      renderTrack(true);
    }

    function renderTrack(force) {
      const visible = getVisibleCount();
      if (!force && visible === lastVisibleCount) return;
      lastVisibleCount = visible;

      const sliceCount = Math.min(visible, filtered.length);
      const cards = [];
      for (let i = 0; i < sliceCount; i++) {
        const idx = (offset + i) % filtered.length;
        const item = filtered[idx];
        const sm = item.smSrc || item.src;
        const isVideo = item.mediaType === "video";
        const badgeHtml = isVideo
          ? `<span class="gallery-thumb__badge gallery-thumb__badge--video"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20"/></svg> Video</span>`
          : "";
        cards.push(`
          <button type="button" class="gallery-thumb${isVideo ? " is-video" : ""}" data-gallery-idx="${idx}" aria-label="Preview ${item.title}">
            <img src="${item.src}" srcset="${sm} 460w, ${item.src} 860w" sizes="(max-width: 639px) 46vw, 230px" alt="${item.alt}" loading="lazy" decoding="async" width="400" height="300" />
            ${badgeHtml}
          </button>
        `);
      }
      track.innerHTML = cards.join("");

      track.querySelectorAll("[data-gallery-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = filtered[Number(btn.dataset.galleryIdx)];
          if (!item) return;
          if (item.mediaType === "video" && item.videoSrc) {
            window.SatokiaOpenVideo?.(item.videoSrc);
            return;
          }
          const photoIdx = photoItems.indexOf(item);
          openLightbox(photoIdx >= 0 ? photoIdx : 0);
        });
      });
    }

    function stepGallery(delta) {
      if (!filtered.length) return;
      offset = (offset + delta + filtered.length) % filtered.length;
      renderTrack(true);
    }

    function updateLightbox() {
      const item = photoItems[lightboxIdx];
      if (!item || !lbImg) return;
      lbImg.src = item.src;
      lbImg.alt = item.alt;
      if (lbTitle) lbTitle.textContent = `${item.title} (${lightboxIdx + 1} / ${photoItems.length})`;
      if (lbCaption) lbCaption.textContent = `${item.tag || item.category} — ${item.caption}`;
    }

    function openLightbox(idx) {
      if (!lightbox || !photoItems.length) return;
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

    if (filterWrap) {
      const btns = Array.from(filterWrap.querySelectorAll(".gallery-filter-btn"));
      btns.forEach((btn) => {
        btn.addEventListener("click", () => {
          btns.forEach((b) => {
            b.classList.remove("is-active");
            b.setAttribute("aria-pressed", "false");
          });
          btn.classList.add("is-active");
          btn.setAttribute("aria-pressed", "true");
          applyGalleryFilter(btn.dataset.filter || "All");
        });
      });
    }

    prevArrow?.addEventListener("click", () => stepGallery(-1));
    nextArrow?.addEventListener("click", () => stepGallery(1));

    attachSwipe(track, () => stepGallery(-1), () => stepGallery(1));
    attachSwipe(
      lightbox,
      () => {
        if (!photoItems.length) return;
        lightboxIdx = (lightboxIdx - 1 + photoItems.length) % photoItems.length;
        updateLightbox();
      },
      () => {
        if (!photoItems.length) return;
        lightboxIdx = (lightboxIdx + 1) % photoItems.length;
        updateLightbox();
      }
    );

    lbClose?.addEventListener("click", closeLightbox);
    lbPrev?.addEventListener("click", () => {
      if (!photoItems.length) return;
      lightboxIdx = (lightboxIdx - 1 + photoItems.length) % photoItems.length;
      updateLightbox();
    });
    lbNext?.addEventListener("click", () => {
      if (!photoItems.length) return;
      lightboxIdx = (lightboxIdx + 1) % photoItems.length;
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

    // Avoid overlapping forms/footer buttons using IntersectionObserver on quote form & footer
    const mainQuoteSection = document.getElementById("quote-section") || document.getElementById("servicePageQuoteForm");
    const footerEl = document.getElementById("footer");
    let quoteInView = false;
    let footerInView = false;

    function updateNarrowViewportTuck() {
      const desktopRail = window.innerWidth >= 1280;
      const narrowCollision = desktopRail && window.innerWidth < 1380 && quoteInView;
      const footerCollision = desktopRail && footerInView;
      fabWrap.classList.toggle("is-tucked", narrowCollision || footerCollision);
    }

    if ("IntersectionObserver" in window) {
      if (mainQuoteSection) {
        new IntersectionObserver(
          (entries) => {
            quoteInView = Boolean(entries[0]?.isIntersecting);
            updateNarrowViewportTuck();
          },
          { threshold: 0.25 }
        ).observe(mainQuoteSection);
      }
      if (footerEl) {
        new IntersectionObserver(
          (entries) => {
            footerInView = Boolean(entries[0]?.isIntersecting);
            updateNarrowViewportTuck();
          },
          { threshold: 0.12 }
        ).observe(footerEl);
      }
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

    if (!modal || !player) return;

    function updateMuteButton() {
      const unmuteBtn = document.getElementById("videoUnmuteBtn");
      if (!unmuteBtn || !player) return;
      unmuteBtn.setAttribute("aria-pressed", String(!player.muted));
      unmuteBtn.textContent = player.muted ? "Unmute Audio" : "Mute Audio";
    }

    function loadVideoItem(item) {
      if (!player || !item) return;
      const rawSrc = typeof item === "string" ? item : item.src;
      const src = withBase(rawSrc);
      const rawPoster = typeof item === "object" && item.poster ? item.poster : "assets/images/poster-naval-loading.webp";
      const poster = withBase(rawPoster);
      if (!src) return;
      player.muted = true;
      updateMuteButton();
      player.poster = poster;
      player.src = src;
      if (titleEl) titleEl.textContent = (typeof item === "object" && item.title) || "Satokia Cargo Operations Video";
      if (subEl) subEl.textContent = (typeof item === "object" && item.sub) || "Safe packing, loading, and transit standards.";
      const watchLink = document.getElementById("videoWatchPageLink");
      if (watchLink && typeof item === "object" && item.watchPath) {
        watchLink.href = withBase(item.watchPath);
        watchLink.hidden = false;
      } else if (watchLink) {
        watchLink.hidden = true;
      }
      if (playlistEl) {
        playlistEl.querySelectorAll("[data-video-src]").forEach((btn) => {
          const bSrc = btn.getAttribute("data-video-src") || "";
          btn.classList.toggle("is-active", bSrc === rawSrc || withBase(bSrc) === src);
        });
      }
      window.SatokiaTrack?.("video_play", { video_id: (typeof item === "object" && item.id) || "video", video_title: (typeof item === "object" && item.title) || "Video" });
      if (typeof item === "object" && item.isPromotional) {
        window.SatokiaTrack?.("promotional_video_play", { video_id: item.id || "promo" });
      }
      player.play().catch(() => {});
    }

    const unmuteBtn = document.getElementById("videoUnmuteBtn");
    unmuteBtn?.addEventListener("click", () => {
      if (!player) return;
      player.muted = !player.muted;
      updateMuteButton();
    });

    window.SatokiaOpenVideo = function (targetSrc) {
      const match =
        videoList.find((v) => {
          const s = typeof v === "string" ? v : v.src;
          return s === targetSrc || withBase(s) === targetSrc;
        }) || videoList[0];
      if (match) openVideoModal(match);
    };

    document.querySelectorAll("[data-video-clip-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-video-clip-src");
        if (src) window.SatokiaOpenVideo?.(src);
      });
    });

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

    const allItems = buildUnifiedMediaItems();
    let filtered = [...allItems];
    let photoItems = filtered.filter((x) => x.mediaType === "photo");
    let currentIdx = 0;

    function render(category) {
      filtered = allItems.filter((item) => matchesMediaFilter(item, category));
      photoItems = filtered.filter((item) => item.mediaType === "photo");

      grid.innerHTML = filtered
        .map((item, idx) => {
          const sm = item.smSrc || item.src;
          const isVideo = item.mediaType === "video";
          const actionBtn = isVideo
            ? `<div style="display:flex; flex-wrap:wrap; gap:0.45rem; align-items:center;"><button type="button" class="btn btn--orange" data-full-video-src="${item.videoSrc}" style="padding:0.5rem 0.92rem; font-size:0.82rem;">Play Clip</button>${item.watchPath ? `<a href="${item.watchPath}" class="btn btn--green" style="padding:0.5rem 0.92rem; font-size:0.82rem;">Watch Page &rarr;</a>` : ""}</div>`
            : `<button type="button" class="btn btn--green" data-full-gallery-idx="${idx}" style="align-self:flex-start; padding:0.5rem 1rem; font-size:0.82rem;">View Full Photo</button>`;
          return `
          <article class="service-detail-card">
            <div class="service-detail-card__media">
              <img src="${item.src}" srcset="${sm} 460w, ${item.src} 860w" sizes="(max-width: 767px) 92vw, 390px" alt="${item.alt}" loading="lazy" decoding="async" width="800" height="500" />
              ${isVideo ? '<span class="gallery-thumb__badge gallery-thumb__badge--video"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20"/></svg> Video Clip</span>' : ""}
            </div>
            <div class="service-detail-card__body" style="padding-top:1.1rem;">
              <span style="font-size:0.74rem; font-weight:700; color:var(--color-orange); text-transform:uppercase; letter-spacing:0.05em;">${item.tag || item.category}</span>
              <h3>${item.title}</h3>
              <p>${item.caption}</p>
              ${actionBtn}
            </div>
          </article>`;
        })
        .join("");

      grid.querySelectorAll("[data-full-video-src]").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.SatokiaOpenVideo?.(btn.getAttribute("data-full-video-src"));
        });
      });

      grid.querySelectorAll("[data-full-gallery-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!lightbox || !photoItems.length) return;
          const item = filtered[Number(btn.dataset.fullGalleryIdx)];
          const pIdx = photoItems.indexOf(item);
          currentIdx = pIdx >= 0 ? pIdx : 0;
          updateLb();
          lightbox.hidden = false;
          syncOverlayBodyState();
          lbClose?.focus();
        });
      });
    }

    function updateLb() {
      const item = photoItems[currentIdx];
      if (!item || !lbImg) return;
      lbImg.src = item.src;
      lbImg.alt = item.alt;
      if (lbTitle) lbTitle.textContent = `${item.title} (${currentIdx + 1} / ${photoItems.length})`;
      if (lbCaption) lbCaption.textContent = `${item.tag || item.category} — ${item.caption}`;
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
      if (!photoItems.length) return;
      currentIdx = (currentIdx - 1 + photoItems.length) % photoItems.length;
      updateLb();
    });
    lbNext?.addEventListener("click", () => {
      if (!photoItems.length) return;
      currentIdx = (currentIdx + 1) % photoItems.length;
      updateLb();
    });
    attachSwipe(
      lightbox,
      () => lbPrev?.click(),
      () => lbNext?.click()
    );
    document.addEventListener("keydown", (e) => {
      if (lightbox && !lightbox.hidden) {
        if (e.key === "Escape") lbClose?.click();
        if (e.key === "ArrowLeft") lbPrev?.click();
        if (e.key === "ArrowRight") lbNext?.click();
      }
    });
    lightbox?.addEventListener("click", (e) => {
      if (e.target === lightbox) lbClose?.click();
    });

    render("All");
  }

  function initBlogHubFilters() {
    const grid = document.getElementById("blogArticlesGrid");
    if (!grid) return;
    const btns = Array.from(document.querySelectorAll("[data-blog-filter]"));
    const searchInput = document.getElementById("blogSearchInput");
    const cards = Array.from(grid.querySelectorAll("[data-blog-card]"));
    const emptyMsg = document.getElementById("blogEmptyState");
    let activeCat = "All";

    function applyFilter() {
      const q = (searchInput?.value || "").trim().toLowerCase();
      let shown = 0;
      cards.forEach((card) => {
        const cat = card.getAttribute("data-blog-cat") || "";
        const txt = (card.textContent || "").toLowerCase();
        const catOk = activeCat === "All" || cat === activeCat;
        const qOk = !q || txt.includes(q);
        const vis = catOk && qOk;
        card.hidden = !vis;
        if (vis) shown += 1;
      });
      if (emptyMsg) emptyMsg.hidden = shown > 0;
    }

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        btns.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        activeCat = btn.getAttribute("data-blog-filter") || "All";
        applyFilter();
      });
    });

    searchInput?.addEventListener("input", applyFilter);
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.hydrateSatokiaIcons?.();
    initHeaderAndDrawer();
    initOptionalBrandAndSeoHooks();
    initRecurringQuotePopup();
    initGalleryCarouselAndLightbox();
    initFullGalleryPage();
    initBlogHubFilters();
    initTestimonialsCarousel();
    initFaqAccordion();
    initExpandables();
    initScrollReveal();
    initLazyVideos();
    window.SatokiaMaps?.initAll();
    window.SatokiaQuote?.initAll();
    initFloatingActions();
  });
})();
