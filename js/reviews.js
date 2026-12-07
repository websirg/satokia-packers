/**
 * Satokia Cargo Packers & Movers — Customer Trust Counters, Local SVG Star Rating
 * & Verified Reviews Carousel / Page Controller (Supports up to 25 genuine reviews)
 */
(function () {
  "use strict";

  const cfg = window.SATOKIA_CONFIG || {};
  const MAX_HOME_REVIEWS = 25;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getInitials(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "SC";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function renderRatingBadgeHtml(summary) {
    const starFn = window.renderSatokiaStars;
    if (summary && summary.verified && summary.averageRating !== null && Number(summary.averageRating) > 0) {
      const avg = Number(summary.averageRating);
      const scale = summary.ratingScale || 5;
      const countTxt = summary.totalVerifiedReviews
        ? `Based on ${summary.totalVerifiedReviews} verified customer review${summary.totalVerifiedReviews === 1 ? "" : "s"}`
        : "Verified Customer Rating";
      const sourceLink = summary.reviewPlatformUrl
        ? ` <a href="${escapeHtml(summary.reviewPlatformUrl)}" target="_blank" rel="noopener noreferrer" class="rating-source-link">${escapeHtml(summary.verifiedSourceName || "View Source")}</a>`
        : "";
      return {
        verified: true,
        compactText: `${avg}/${scale} Rating`,
        subText: countTxt,
        fullHtml: `
          <div class="rating-pill-box">
            <div class="rating-pill-box__stars">${starFn ? starFn(avg, scale) : ""}</div>
            <div class="rating-pill-box__score">${avg}/${scale} Customer Rating</div>
            <p class="rating-pill-box__meta">${escapeHtml(countTxt)}${sourceLink}</p>
          </div>
        `,
      };
    }

    return {
      verified: false,
      compactText: "Customer Reviews",
      subText: "Verified before publishing",
      fullHtml: `
        <div class="rating-pill-box rating-pill-box--pending">
          <div class="rating-pill-box__stars">${starFn ? starFn(0, 5) : ""}</div>
          <div class="rating-pill-box__score">Verified Reviews Pending</div>
          <p class="rating-pill-box__meta">We publish only genuine, verified relocation reviews linked to real completed moves.</p>
        </div>
      `,
    };
  }

  function animateCounter(el, targetVal, suffix) {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      el.textContent = `${targetVal.toLocaleString("en-IN")}${suffix}`;
      return;
    }
    const startVal = targetVal >= 2000 ? targetVal - 18 : 0;
    const duration = 700;
    const startTime = performance.now();
    function step(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + (targetVal - startVal) * eased);
      el.textContent = `${current.toLocaleString("en-IN")}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function initTrustCountersAndSummary(summary) {
    const stats = cfg.stats || {};
    const estYear = stats.establishedYear || cfg.business?.establishedYear || 2018;
    const nowYear = new Date().getFullYear();
    const expYears = Math.max(1, nowYear - estYear);

    const expEl = document.getElementById("trustExperienceStat");
    if (expEl) {
      expEl.dataset.counterTarget = String(estYear);
      expEl.dataset.counterPrefix = "Since ";
      const expSub = document.getElementById("trustExperienceSub");
      if (expSub) expSub.textContent = `${expYears}+ Years Experience`;
    }

    const custStat = document.getElementById("trustCustomerStat");
    const custSub = document.getElementById("trustCustomerSub");
    if (custStat) {
      if (typeof stats.happyCustomers === "number" && stats.happyCustomers > 0) {
        custStat.dataset.counterTarget = String(stats.happyCustomers);
        custStat.dataset.counterSuffix = "+";
        if (custSub) custSub.textContent = "Happy Customers Served";
      } else {
        custStat.textContent = "Customer First";
        if (custSub) custSub.textContent = "Home, Defence & Corporate";
      }
    }

    const ratingStat = document.getElementById("trustRatingStat");
    const ratingSub = document.getElementById("trustRatingSub");
    const ratingStars = document.getElementById("trustRatingStars");
    if (ratingStat) {
      const badge = renderRatingBadgeHtml(summary);
      if (badge.verified) {
        ratingStat.textContent = badge.compactText;
        if (ratingSub) ratingSub.textContent = badge.subText;
        if (ratingStars && window.renderSatokiaStars) {
          ratingStars.innerHTML = window.renderSatokiaStars(summary.averageRating, summary.ratingScale || 5);
        }
      } else {
        ratingStat.textContent = "Trusted Service";
        if (ratingSub) ratingSub.textContent = "Feedback Verified Before Listing";
      }
    }

    const animatedNodes = Array.from(document.querySelectorAll("[data-counter-target]"));
    if (!animatedNodes.length) return;

    const triggerAll = () => {
      animatedNodes.forEach((node) => {
        if (node.dataset.counterDone) return;
        node.dataset.counterDone = "1";
        const val = Number(node.dataset.counterTarget);
        const prefix = node.dataset.counterPrefix || "";
        const suffix = node.dataset.counterSuffix || "";
        if (!Number.isFinite(val)) return;
        if (prefix) {
          node.textContent = `${prefix}${val}${suffix}`;
        } else {
          animateCounter(node, val, suffix);
        }
      });
    };

    if ("IntersectionObserver" in window) {
      const banner = document.getElementById("trustBanner");
      if (banner) {
        const obs = new IntersectionObserver(
          (entries) => {
            if (entries[0]?.isIntersecting) {
              triggerAll();
              obs.disconnect();
            }
          },
          { threshold: 0.25 }
        );
        obs.observe(banner);
        return;
      }
    }
    triggerAll();
  }

  function buildReviewCardHtml(r) {
    const initials = getInitials(r.customerName);
    const avatar = r.authorizedImage
      ? `<img class="review-card__avatar-img" src="${escapeHtml(r.authorizedImage)}" alt="${escapeHtml(r.customerName)}" width="44" height="44" loading="lazy" />`
      : `<span class="review-card__avatar" aria-hidden="true">${escapeHtml(initials)}</span>`;
    const starsHtml = window.renderSatokiaStars ? window.renderSatokiaStars(r.rating || 5, 5) : "";
    const quoteIcon = window.SATOKIA_ICONS?.["quote-mark"] || "";
    const dateHtml = r.reviewDate ? `<span class="review-card__date">${escapeHtml(r.reviewDate)}</span>` : "";
    const sourceHtml = r.source ? `<span class="review-card__source">${escapeHtml(r.source)}</span>` : "";

    return `
      <article class="testimonial-card">
        <div class="review-card__top">
          <div class="review-card__author">
            ${avatar}
            <div>
              <h3 class="review-card__name">${escapeHtml(r.customerName)}</h3>
              <p class="review-card__location">${escapeHtml(r.location)}</p>
            </div>
          </div>
          <span class="review-card__quote-icon" aria-hidden="true">${quoteIcon}</span>
        </div>

        <div class="review-card__rating-row">
          ${starsHtml}
          ${dateHtml}
        </div>

        <p class="review-card__text">&ldquo;${escapeHtml(r.reviewText)}&rdquo;</p>

        <div class="review-card__footer">
          <span class="review-card__service-pill">${escapeHtml(r.service)}</span>
          ${sourceHtml}
        </div>
      </article>
    `;
  }

  function initHomeCarousel(reviews, summary) {
    const section = document.getElementById("testimonials");
    if (!section) return;
    section.hidden = false;

    const ratingSummaryEl = document.getElementById("testimonialsRatingSummary");
    if (ratingSummaryEl) {
      ratingSummaryEl.innerHTML = renderRatingBadgeHtml(summary).fullHtml;
    }

    const carouselShell = document.getElementById("testimonialsCarouselShell");
    const emptyState = document.getElementById("testimonialsEmptyState");
    const track = document.getElementById("testimonialsGrid");
    const prevBtn = document.getElementById("testimonialsPrevBtn");
    const nextBtn = document.getElementById("testimonialsNextBtn");
    const dotsEl = document.getElementById("testimonialsDots");

    if (!reviews.length) {
      if (carouselShell) carouselShell.hidden = true;
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (carouselShell) carouselShell.hidden = false;
    if (emptyState) emptyState.hidden = true;
    if (!track) return;

    let currentIdx = 0;
    let lastVisible = -1;
    let isHovered = false;
    let isInteracting = false;
    let isInViewport = true;
    let autoTimer = null;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function getVisibleCount() {
      const w = window.innerWidth;
      if (w >= 1340) return Math.min(4, reviews.length);
      if (w >= 1024) return Math.min(3, reviews.length);
      if (w >= 640) return Math.min(2, reviews.length);
      return 1;
    }

    function renderSlides(force) {
      const visible = getVisibleCount();
      if (!force && visible === lastVisible) return;
      lastVisible = visible;
      track.style.setProperty("--review-cols", String(visible));

      const slice = [];
      for (let i = 0; i < visible; i += 1) {
        slice.push(reviews[(currentIdx + i) % reviews.length]);
      }
      track.innerHTML = slice.map(buildReviewCardHtml).join("");

      if (dotsEl) {
        const totalPages = reviews.length;
        dotsEl.innerHTML = Array.from({ length: totalPages })
          .map(
            (_, idx) =>
              `<button type="button" class="carousel-dot${idx === currentIdx ? " is-active" : ""}" aria-label="Show review ${idx + 1}" aria-current="${idx === currentIdx ? "true" : "false"}" data-review-dot="${idx}"></button>`
          )
          .join("");
        dotsEl.querySelectorAll("[data-review-dot]").forEach((dot) => {
          dot.addEventListener("click", () => {
            currentIdx = Number(dot.getAttribute("data-review-dot")) || 0;
            renderSlides(true);
            restartAutoplay();
          });
        });
      }
    }

    function stepSlide(delta) {
      currentIdx = (currentIdx + delta + reviews.length) % reviews.length;
      renderSlides(true);
    }

    function stopAutoplay() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    function restartAutoplay() {
      stopAutoplay();
      if (prefersReduced || reviews.length <= getVisibleCount()) return;
      autoTimer = setInterval(() => {
        if (document.visibilityState === "hidden" || isHovered || isInteracting || !isInViewport) return;
        stepSlide(1);
      }, 5000);
    }

    prevBtn?.addEventListener("click", () => {
      stepSlide(-1);
      restartAutoplay();
    });
    nextBtn?.addEventListener("click", () => {
      stepSlide(1);
      restartAutoplay();
    });

    carouselShell?.addEventListener("mouseenter", () => { isHovered = true; });
    carouselShell?.addEventListener("mouseleave", () => { isHovered = false; });
    carouselShell?.addEventListener("focusin", () => { isInteracting = true; });
    carouselShell?.addEventListener("focusout", () => { isInteracting = false; });
    carouselShell?.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        stepSlide(-1);
        restartAutoplay();
      } else if (e.key === "ArrowRight") {
        stepSlide(1);
        restartAutoplay();
      }
    });

    let touchX = 0;
    track.addEventListener("touchstart", (e) => {
      isInteracting = true;
      touchX = e.changedTouches[0]?.clientX || 0;
    }, { passive: true });
    track.addEventListener("touchend", (e) => {
      const dx = (e.changedTouches[0]?.clientX || 0) - touchX;
      if (Math.abs(dx) > 40) stepSlide(dx < 0 ? 1 : -1);
      isInteracting = false;
      restartAutoplay();
    }, { passive: true });

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") restartAutoplay();
      else stopAutoplay();
    });

    if ("IntersectionObserver" in window) {
      const visObs = new IntersectionObserver(
        (entries) => { isInViewport = Boolean(entries[0]?.isIntersecting); },
        { threshold: 0.15 }
      );
      visObs.observe(section);
    }

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => renderSlides(false), 120);
    }, { passive: true });

    renderSlides(true);
    restartAutoplay();
  }

  function initReviewsPage(data, reviews) {
    const root = document.getElementById("reviewsPageRoot");
    if (!root) return;

    const summaryHost = document.getElementById("reviewsPageSummaryBox");
    const catSelect = document.getElementById("reviewFilterCategory");
    const locSelect = document.getElementById("reviewFilterLocation");
    const countLabel = document.getElementById("reviewsMatchCount");
    const gridEl = document.getElementById("reviewsPageGrid");
    const emptyEl = document.getElementById("reviewsPageEmpty");
    const writeReviewBtn = document.getElementById("writeReviewBtn");

    if (summaryHost) {
      summaryHost.innerHTML = renderRatingBadgeHtml(data.summary).fullHtml;
    }

    if (writeReviewBtn) {
      const platformUrl = (cfg.seo?.googleBusinessProfileUrl || data.summary?.reviewPlatformUrl || "").trim();
      if (platformUrl) {
        writeReviewBtn.href = platformUrl;
        writeReviewBtn.target = "_blank";
        writeReviewBtn.rel = "noopener noreferrer";
      } else {
        writeReviewBtn.removeAttribute("target");
        writeReviewBtn.href = window.SatokiaQuote?.buildWhatsAppUrl(
          "Hello Satokia Cargo Team, I completed a move with you and would like to share my verified customer feedback."
        ) || "https://wa.me/919573799672";
        writeReviewBtn.target = "_blank";
        writeReviewBtn.rel = "noopener noreferrer";
        writeReviewBtn.title = "Send feedback directly on WhatsApp to our Customer Support Team";
      }
    }

    if (catSelect && Array.isArray(data.categories)) {
      data.categories.forEach((cat) => {
        const opt = document.createElement("option");
        opt.value = cat;
        opt.textContent = cat;
        catSelect.appendChild(opt);
      });
    }

    if (locSelect && Array.isArray(data.locations)) {
      data.locations.forEach((loc) => {
        const opt = document.createElement("option");
        opt.value = loc;
        opt.textContent = loc;
        locSelect.appendChild(opt);
      });
    }

    function applyFilters() {
      const catVal = (catSelect?.value || "All").trim();
      const locVal = (locSelect?.value || "All").trim();
      const matched = reviews.filter((r) => {
        const okCat = catVal === "All" || r.service === catVal;
        const okLoc = locVal === "All" || (r.location || "").toLowerCase().includes(locVal.toLowerCase());
        return okCat && okLoc;
      });

      if (countLabel) {
        countLabel.textContent = matched.length
          ? `Showing ${matched.length} verified customer review${matched.length === 1 ? "" : "s"}`
          : "0 verified reviews published yet for this filter";
      }

      if (!matched.length) {
        if (gridEl) gridEl.innerHTML = "";
        if (emptyEl) emptyEl.hidden = false;
      } else {
        if (emptyEl) emptyEl.hidden = true;
        if (gridEl) gridEl.innerHTML = matched.map(buildReviewCardHtml).join("");
      }
    }

    catSelect?.addEventListener("change", applyFilters);
    locSelect?.addEventListener("change", applyFilters);
    applyFilters();
  }

  async function initAll() {
    let data = { summary: { verified: false, averageRating: null }, categories: [], locations: [], reviews: [] };
    try {
      const res = await fetch("./reviews.json", { cache: "no-cache" });
      if (res.ok) {
        data = await res.json();
      }
    } catch {
      // Fallback to inline config if opened via file:// protocol
      if (Array.isArray(cfg.testimonials)) {
        data.reviews = cfg.testimonials;
      }
    }

    const verifiedReviews = (Array.isArray(data.reviews) ? data.reviews : [])
      .filter((r) => r && r.verificationStatus === "verified" && r.customerName && r.reviewText)
      .slice(0, MAX_HOME_REVIEWS);

    initTrustCountersAndSummary(data.summary);
    initHomeCarousel(verifiedReviews, data.summary);
    initReviewsPage(data, verifiedReviews);
  }

  window.SatokiaReviews = { initAll };
})();
