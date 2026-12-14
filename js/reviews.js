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

  function getVerifiedRatingSummary(summary) {
    const stats = cfg.stats || {};
    const rawAvg = summary?.verified && summary?.averageRating ? Number(summary.averageRating) : Number(stats.customerRating);
    const scale = summary?.ratingScale || stats.ratingScale || 5;
    const count = summary?.totalVerifiedReviews || stats.verifiedReviewsCount || 0;
    const verified = Boolean((summary?.verified || (typeof stats.customerRating === "number" && stats.customerRating > 0)) && Number.isFinite(rawAvg) && rawAvg > 0);
    return {
      verified,
      averageRating: verified ? rawAvg : null,
      ratingScale: scale,
      totalReviews: Number(count) || 0,
      sourceName: summary?.verifiedSourceName || "",
      platformUrl: (cfg.seo?.googleBusinessProfileUrl || summary?.reviewPlatformUrl || "").trim(),
    };
  }

  function buildWhatsAppFeedbackHref() {
    return (
      window.SatokiaQuote?.buildWhatsAppUrl(
        "Hello Satokia Cargo Team, I would like to share my verified customer feedback for our relocation."
      ) || "https://wa.me/919573799672"
    );
  }

  function renderRatingBadgeHtml(summary) {
    const starFn = window.renderSatokiaStars;
    const resolved = getVerifiedRatingSummary(summary);
    const gbpUrl = resolved.platformUrl;

    if (resolved.verified) {
      const avg = resolved.averageRating;
      const scale = resolved.ratingScale;
      const countTxt = resolved.totalReviews
        ? `Based on ${resolved.totalReviews} verified customer review${resolved.totalReviews === 1 ? "" : "s"}`
        : "Verified Customer Rating";
      const googleBtns = gbpUrl
        ? `
          <a href="${escapeHtml(gbpUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--white-outline btn--sm">Read Google Reviews</a>
          <a href="${escapeHtml(gbpUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--orange btn--sm">Write a Google Review</a>
        `
        : "";
      return {
        verified: true,
        compactText: `${avg}/${scale} Rating`,
        subText: resolved.totalReviews ? `${resolved.totalReviews} Verified Reviews` : "Verified Customer Rating",
        fullHtml: `
          <div class="rating-pill-box">
            <div class="rating-pill-box__stars">${starFn ? starFn(avg, scale) : ""}</div>
            <div class="rating-pill-box__score">${avg}/${scale} Customer Rating</div>
            <p class="rating-pill-box__meta">${escapeHtml(countTxt)}</p>
            ${googleBtns ? `<div class="rating-pill-box__links">${googleBtns}</div>` : ""}
          </div>
        `,
      };
    }

    const gbpActions = gbpUrl
      ? `
        <a href="${escapeHtml(gbpUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--white-outline btn--sm">Read Google Reviews</a>
        <a href="${escapeHtml(gbpUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--orange btn--sm">Write a Google Review</a>
      `
      : `<a href="${escapeHtml(buildWhatsAppFeedbackHref())}" target="_blank" rel="noopener noreferrer" class="btn btn--orange btn--sm">Write a Review on WhatsApp</a>`;

    return {
      verified: false,
      compactText: "Authentic Reviews",
      subText: "Verified Move Feedback",
      fullHtml: `
        <div class="rating-pill-box rating-pill-box--authentic">
          <div class="rating-pill-box__badge-icon" aria-hidden="true">${window.SATOKIA_ICONS?.["star-rating"] || ""}</div>
          <div class="rating-pill-box__copy">
            <div class="rating-pill-box__score">Genuine Customer Feedback Policy</div>
            <p class="rating-pill-box__meta">We publish only real customer reviews tied to completed home, office, car, bike, and Defence moves.</p>
          </div>
          <div class="rating-pill-box__links">${gbpActions}</div>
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
      if (expSub) expSub.textContent = `${expYears}+ Years Serving`;
    }

    const custStat = document.getElementById("trustCustomerStat");
    const custSub = document.getElementById("trustCustomerSub");
    if (custStat) {
      if (typeof stats.happyCustomers === "number" && stats.happyCustomers > 0) {
        custStat.dataset.counterTarget = String(stats.happyCustomers);
        custStat.dataset.counterSuffix = "+";
        if (custSub) custSub.textContent = "Happy Customers";
      } else {
        custStat.textContent = "Customer First";
        if (custSub) custSub.textContent = "Families & Defence";
      }
    }

    const relocStat = document.getElementById("trustRelocationStat");
    const relocSub = document.getElementById("trustRelocationSub");
    if (relocStat) {
      if (typeof stats.completedRelocations === "number" && stats.completedRelocations > 0) {
        relocStat.dataset.counterTarget = String(stats.completedRelocations);
        relocStat.dataset.counterSuffix = "+";
        if (relocSub) relocSub.textContent = "Successful Relocations";
      } else {
        relocStat.textContent = "Door-to-Door";
        if (relocSub) relocSub.textContent = "Successful Shifting Care";
      }
    }

    const resolved = getVerifiedRatingSummary(summary);
    const badge = renderRatingBadgeHtml(summary);
    const ratingStat = document.getElementById("trustRatingStat");
    const ratingSub = document.getElementById("trustRatingSub");
    const ratingStars = document.getElementById("trustRatingStars");
    if (ratingStat) {
      if (resolved.verified) {
        ratingStat.textContent = badge.compactText;
        if (ratingSub) ratingSub.textContent = badge.subText;
        if (ratingStars && window.renderSatokiaStars) {
          ratingStars.innerHTML = window.renderSatokiaStars(resolved.averageRating, resolved.ratingScale);
        }
      } else {
        ratingStat.textContent = "Authentic Reviews";
        if (ratingSub) ratingSub.textContent = "Verified Move Feedback";
      }
    }

    const heroRatingBadge = document.getElementById("heroRatingBadge");
    if (heroRatingBadge) {
      if (resolved.verified && window.renderSatokiaStars) {
        const revLabel = resolved.totalReviews
          ? ` (${resolved.totalReviews} verified review${resolved.totalReviews === 1 ? "" : "s"})`
          : "";
        heroRatingBadge.innerHTML =
          `${window.renderSatokiaStars(resolved.averageRating, resolved.ratingScale)}` +
          `<span><strong>${resolved.averageRating}/${resolved.ratingScale}</strong> Customer Rating${revLabel}</span>`;
        heroRatingBadge.hidden = false;
      } else {
        heroRatingBadge.hidden = true;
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

  const basePrefix = typeof window.SATOKIA_BASE_PREFIX === "string" ? window.SATOKIA_BASE_PREFIX : "";

  function resolveReviewImg(path) {
    if (!path || /^(https?:|\/|\.\.\/)/.test(path)) return path;
    return `${basePrefix}${path}`;
  }

  function buildReviewCardHtml(r) {
    const initials = getInitials(r.customerName);
    const avatar = r.authorizedImage
      ? `<img class="review-card__avatar-img" src="${escapeHtml(resolveReviewImg(r.authorizedImage))}" alt="${escapeHtml(r.customerName)}" width="44" height="44" loading="lazy" />`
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
          : "Genuine customer reviews will be listed here as moves are verified";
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
    if (!document.querySelector("#testimonialsCarousel, #reviewsPageGrid, #heroRatingBadge, #trustBanner")) {
      return;
    }
    let data = { summary: { verified: false, averageRating: null }, categories: [], locations: [], reviews: [] };
    try {
      const prefix =
        typeof window.SATOKIA_BASE_PREFIX === "string"
          ? window.SATOKIA_BASE_PREFIX
          : /\/(?:services|blog)\//.test(window.location.pathname)
          ? "../"
          : "./";
      const res = await fetch(`${prefix}reviews.json`, { cache: "no-cache" });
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
