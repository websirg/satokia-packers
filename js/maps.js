/**
 * Satokia Cargo Packers & Movers — Pan India Location Picker & Service Coverage Map Controller
 * Lazy-loads Leaflet + OpenStreetMap tiles strictly on demand so initial page speed stays fast.
 */
(function () {
  "use strict";

  const cfg = window.SATOKIA_CONFIG || {};
  const basePrefix = typeof window.SATOKIA_BASE_PREFIX === "string" ? window.SATOKIA_BASE_PREFIX : "";
  const destinations = Array.isArray(cfg.panIndiaDestinations) ? cfg.panIndiaDestinations : [];

  let leafletLoadPromise = null;
  let indiaPathsPromise = null;

  function withBase(path) {
    if (!path || /^(https?:|mailto:|tel:|data:|#|\/|\.\.\/)/.test(path)) return path;
    return `${basePrefix}${path}`;
  }

  function ensureLeaflet() {
    if (window.L && typeof window.L.map === "function") {
      return Promise.resolve(window.L);
    }
    if (leafletLoadPromise) return leafletLoadPromise;

    leafletLoadPromise = new Promise((resolve, reject) => {
      const timeoutId = setTimeout(() => {
        leafletLoadPromise = null;
        reject(new Error("Map library load timeout"));
      }, 6500);

      if (!document.querySelector('link[data-satokia-leaflet="css"]')) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        link.crossOrigin = "anonymous";
        link.setAttribute("data-satokia-leaflet", "css");
        document.head.appendChild(link);
      }

      const script = document.createElement("script");
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.async = true;
      script.crossOrigin = "anonymous";
      script.setAttribute("data-satokia-leaflet", "js");
      script.onload = () => {
        clearTimeout(timeoutId);
        if (window.L) resolve(window.L);
        else {
          leafletLoadPromise = null;
          reject(new Error("Leaflet global unavailable"));
        }
      };
      script.onerror = () => {
        clearTimeout(timeoutId);
        leafletLoadPromise = null;
        reject(new Error("Unable to load Leaflet"));
      };
      document.head.appendChild(script);
    });

    return leafletLoadPromise;
  }

  async function searchIndiaNominatim(query) {
    const clean = String(query || "").trim();
    if (clean.length < 2) return [];

    const qLower = clean.toLowerCase();
    const localHits = destinations
      .filter(
        (d) =>
          d.name.toLowerCase().includes(qLower) ||
          d.state.toLowerCase().includes(qLower) ||
          d.region.toLowerCase().includes(qLower)
      )
      .map((d) => ({
        displayName: `${d.name}, ${d.state}`,
        lat: d.lat,
        lng: d.lng,
        state: d.state,
        city: d.name,
        source: "pan-india-curated",
      }));

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      const isPin = /^\d{6}$/.test(clean);
      const url = isPin
        ? `https://nominatim.openstreetmap.org/search?format=json&countrycodes=in&postalcode=${encodeURIComponent(
            clean
          )}&limit=6&addressdetails=1`
        : `https://nominatim.openstreetmap.org/search?format=json&countrycodes=in&limit=6&addressdetails=1&q=${encodeURIComponent(
            clean
          )}`;
      const res = await fetch(url, {
        signal: controller.signal,
        headers: { Accept: "application/json" },
      });
      clearTimeout(timer);
      if (!res.ok) return localHits.slice(0, 6);
      const rows = await res.json();
      const apiHits = Array.isArray(rows)
        ? rows
            .filter((r) => r.display_name && r.lat && r.lon)
            .map((r) => ({
              displayName: r.display_name,
              lat: Number(r.lat),
              lng: Number(r.lon),
              state: r.address?.state || "",
              city: r.address?.city || r.address?.town || r.address?.state_district || "",
              source: "nominatim",
            }))
        : [];
      const merged = [...localHits, ...apiHits];
      const seen = new Set();
      return merged
        .filter((item) => {
          const key = item.displayName.toLowerCase();
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        })
        .slice(0, 6);
    } catch {
      return localHits.slice(0, 6);
    }
  }

  async function reverseGeocodeIndia(lat, lng) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${encodeURIComponent(
        lat
      )}&lon=${encodeURIComponent(lng)}&zoom=15&addressdetails=1`;
      const res = await fetch(url, {
        signal: controller.signal,
        headers: { Accept: "application/json" },
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error("Reverse geocode error");
      const data = await res.json();
      const addr = data.address || {};
      const parts = [
        addr.suburb || addr.neighbourhood || addr.road,
        addr.city || addr.town || addr.village || addr.state_district,
        addr.state,
        addr.postcode,
      ].filter(Boolean);
      return parts.length ? parts.join(", ") : data.display_name || `India (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
    } catch {
      return `Pinned India Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
    }
  }

  // Interactive Location Picker Modal (Lazy-loaded Map + Manual Fallback)
  let pickerEls = null;
  let pickerMap = null;
  let pickerMarker = null;
  let pickerState = {
    lat: 20.5937,
    lng: 78.9629,
    address: "",
    targetInput: null,
    invoker: null,
    mode: "pickup",
  };

  function syncPickerBodyOverlay() {
    const anyOverlay = Boolean(
      document.querySelector(".modal.is-open, .mobile-drawer.is-open, .lightbox:not([hidden])")
    );
    document.body.classList.toggle("has-modal-open", anyOverlay);
    document.body.style.overflow = anyOverlay ? "hidden" : "";
  }

  function ensurePickerModalDom() {
    if (pickerEls) return pickerEls;

    const modal = document.createElement("div");
    modal.className = "modal modal--picker";
    modal.id = "locationPickerModal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "locationPickerTitle");
    modal.setAttribute("aria-hidden", "true");
    modal.hidden = true;

    modal.innerHTML = `
      <div class="modal__backdrop" data-picker-cancel></div>
      <div class="modal__dialog modal__dialog--map-picker">
        <div class="popup-header">
          <div class="popup-header__brand">
            <span class="map-picker-badge" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21 3 6"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>
            </span>
            <div>
              <h2 class="popup-header__title" id="locationPickerTitle">Select Location on Map</h2>
              <p class="popup-header__sub" id="locationPickerSub">Search anywhere in India, drag the pin, click any point, or refine manually.</p>
            </div>
          </div>
          <button type="button" class="modal__close" id="locationPickerCloseBtn" aria-label="Close Location Map Picker">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <div class="map-picker__body">
          <div class="map-picker__search-row">
            <div class="map-picker__search-wrap">
              <input type="search" id="pickerSearchInput" class="sunrise-input" placeholder="Search Indian city, state, locality or 6-digit PIN..." aria-label="Search location across India" autocomplete="off" />
              <div class="autocomplete-list" id="pickerSearchResults" role="listbox" hidden></div>
            </div>
            <button type="button" class="btn btn--green btn--sm" id="pickerSearchBtn">Search</button>
            <button type="button" class="btn btn--outline-green btn--sm" id="pickerUseGpsBtn" title="Detect my current location">Use Current Location</button>
          </div>

          <div class="map-picker__quick-cities" aria-label="Quick Jump Cities Across India">
            ${["Visakhapatnam", "Kochi", "Ahmedabad", "Goa", "Kolkata", "Guwahati", "Dehradun", "Hyderabad", "Mumbai", "Delhi NCR", "Bengaluru", "Chennai"]
              .map(
                (city) =>
                  `<button type="button" class="map-city-pill" data-picker-city="${city}">${city}</button>`
              )
              .join("")}
          </div>

          <div class="map-picker__stage" id="pickerMapStage">
            <div class="map-picker__loading" id="pickerMapStatus">Loading interactive India map...</div>
            <div id="pickerLeafletCanvas" class="map-picker__canvas" aria-label="Interactive OpenStreetMap India Map"></div>
          </div>

          <div class="map-picker__preview">
            <div class="map-picker__coords">
              <strong>Coordinates:</strong> <span id="pickerCoordsText">20.5937, 78.9629</span>
              <span class="map-picker__attrib">&bull; Map data &copy; OpenStreetMap contributors</span>
            </div>
            <label for="pickerManualInput" class="sunrise-field__label">Selected / Manual Address (Editable for flat, street or PIN)</label>
            <input id="pickerManualInput" type="text" class="sunrise-input" placeholder="Selected location preview or type full Indian address manually..." />
          </div>

          <div class="map-picker__actions">
            <button type="button" class="btn btn--outline-green" data-picker-cancel>Cancel</button>
            <button type="button" class="btn btn--orange" id="pickerConfirmBtn">Confirm Selected Location</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const searchInput = modal.querySelector("#pickerSearchInput");
    const searchBtn = modal.querySelector("#pickerSearchBtn");
    const resultsList = modal.querySelector("#pickerSearchResults");
    const gpsBtn = modal.querySelector("#pickerUseGpsBtn");
    const manualInput = modal.querySelector("#pickerManualInput");
    const coordsText = modal.querySelector("#pickerCoordsText");
    const statusEl = modal.querySelector("#pickerMapStatus");
    const confirmBtn = modal.querySelector("#pickerConfirmBtn");

    function updatePreview(lat, lng, addressText) {
      pickerState.lat = Number(lat);
      pickerState.lng = Number(lng);
      coordsText.textContent = `${pickerState.lat.toFixed(5)}, ${pickerState.lng.toFixed(5)}`;
      if (typeof addressText === "string" && addressText.trim()) {
        pickerState.address = addressText.trim();
        manualInput.value = pickerState.address;
      }
      if (pickerMarker && pickerMap) {
        pickerMarker.setLatLng([pickerState.lat, pickerState.lng]);
      }
    }

    async function focusPointOnMap(lat, lng, addressText, zoomLevel) {
      updatePreview(lat, lng, addressText);
      if (pickerMap) {
        pickerMap.setView([pickerState.lat, pickerState.lng], zoomLevel || 13, { animate: true });
      }
      if (!addressText) {
        manualInput.value = "Fetching address for pinned coordinates...";
        const rev = await reverseGeocodeIndia(pickerState.lat, pickerState.lng);
        updatePreview(pickerState.lat, pickerState.lng, rev);
      }
    }

    async function runSearch() {
      const q = (searchInput.value || "").trim();
      if (q.length < 2) {
        resultsList.hidden = true;
        return;
      }
      resultsList.innerHTML = `<div class="autocomplete-item">Searching Pan India...</div>`;
      resultsList.hidden = false;
      const items = await searchIndiaNominatim(q);
      resultsList.innerHTML = "";
      if (!items.length) {
        resultsList.innerHTML = `<div class="autocomplete-item">No exact map match. You can type the address manually below.</div>`;
        return;
      }
      items.forEach((it) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "autocomplete-item";
        b.textContent = it.displayName;
        b.addEventListener("click", () => {
          resultsList.hidden = true;
          searchInput.value = it.displayName;
          focusPointOnMap(it.lat, it.lng, it.displayName, 13);
        });
        resultsList.appendChild(b);
      });
    }

    searchBtn.addEventListener("click", runSearch);
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        runSearch();
      }
    });

    modal.querySelectorAll("[data-picker-city]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const city = (btn.getAttribute("data-picker-city") || "").toLowerCase();
        const found = destinations.find(
          (d) => d.name.toLowerCase().includes(city) || d.label.toLowerCase().includes(city)
        );
        if (found) {
          const full = `${found.name}, ${found.state}`;
          searchInput.value = full;
          focusPointOnMap(found.lat, found.lng, full, 12);
        }
      });
    });

    gpsBtn.addEventListener("click", () => {
      if (!navigator.geolocation) {
        statusEl.hidden = false;
        statusEl.textContent = "Browser geolocation unavailable. Use search or manual address below.";
        return;
      }
      gpsBtn.disabled = true;
      statusEl.hidden = false;
      statusEl.textContent = "Requesting your current location...";
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          gpsBtn.disabled = false;
          statusEl.hidden = true;
          const rev = await reverseGeocodeIndia(pos.coords.latitude, pos.coords.longitude);
          focusPointOnMap(pos.coords.latitude, pos.coords.longitude, rev, 15);
        },
        () => {
          gpsBtn.disabled = false;
          statusEl.hidden = false;
          statusEl.textContent = "Location permission declined. Search or enter address manually below.";
        },
        { enableHighAccuracy: true, timeout: 9000, maximumAge: 60000 }
      );
    });

    function closePicker() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      modal.hidden = true;
      resultsList.hidden = true;
      syncPickerBodyOverlay();
      if (pickerState.invoker && typeof pickerState.invoker.focus === "function") {
        pickerState.invoker.focus();
      }
    }

    modal.querySelector("#locationPickerCloseBtn").addEventListener("click", closePicker);
    modal.querySelectorAll("[data-picker-cancel]").forEach((el) => el.addEventListener("click", closePicker));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        e.stopPropagation();
        closePicker();
      }
    });

    confirmBtn.addEventListener("click", () => {
      const chosen = (manualInput.value || "").trim() || pickerState.address;
      if (!chosen) {
        manualInput.focus();
        return;
      }
      const target = pickerState.targetInput;
      if (target) {
        target.value = chosen;
        target.dataset.lat = String(pickerState.lat.toFixed(5));
        target.dataset.lng = String(pickerState.lng.toFixed(5));
        target.dataset.pinnedAddress = chosen;
        target.closest(".icon-input-wrap")?.classList.remove("has-error");
        const field = target.closest(".form-field");
        const hint = field?.querySelector("[data-gps-hint]");
        if (hint) {
          hint.textContent = `Pinned (${pickerState.lat.toFixed(4)}, ${pickerState.lng.toFixed(4)})`;
        }
        const err = field?.querySelector(".field-error");
        if (err) err.textContent = "";
        target.dispatchEvent(new Event("input", { bubbles: true }));
      }
      closePicker();
    });

    pickerEls = { modal, searchInput, manualInput, statusEl, updatePreview, focusPointOnMap, closePicker };
    return pickerEls;
  }

  async function openLocationPicker(targetInput, mode, invoker) {
    const els = ensurePickerModalDom();
    pickerState.targetInput = targetInput;
    pickerState.mode = mode === "drop" ? "drop" : "pickup";
    pickerState.invoker = invoker || document.activeElement;

    const titleEl = els.modal.querySelector("#locationPickerTitle");
    if (titleEl) {
      titleEl.textContent =
        pickerState.mode === "drop" ? "Select Drop Location on Map" : "Select Pickup Location on Map";
    }

    const existingVal = (targetInput?.value || "").trim();
    const existingLat = Number(targetInput?.dataset?.lat);
    const existingLng = Number(targetInput?.dataset?.lng);
    const hasCoords = Number.isFinite(existingLat) && Number.isFinite(existingLng) && existingLat !== 0;

    pickerState.lat = hasCoords ? existingLat : 20.5937;
    pickerState.lng = hasCoords ? existingLng : 78.9629;
    pickerState.address = existingVal;
    els.searchInput.value = existingVal;
    els.manualInput.value = existingVal;
    els.modal.querySelector("#pickerCoordsText").textContent = `${pickerState.lat.toFixed(5)}, ${pickerState.lng.toFixed(5)}`;

    els.modal.hidden = false;
    els.modal.classList.add("is-open");
    els.modal.setAttribute("aria-hidden", "false");
    syncPickerBodyOverlay();
    els.searchInput.focus();

    try {
      const L = await ensureLeaflet();
      els.statusEl.hidden = true;
      const canvas = document.getElementById("pickerLeafletCanvas");
      if (!pickerMap && canvas) {
        pickerMap = L.map(canvas, {
          center: [pickerState.lat, pickerState.lng],
          zoom: hasCoords ? 13 : 5,
          zoomControl: true,
        });
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 19,
          attribution: "&copy; OpenStreetMap contributors",
        }).addTo(pickerMap);

        pickerMarker = L.marker([pickerState.lat, pickerState.lng], { draggable: true }).addTo(pickerMap);
        pickerMarker.on("dragend", async () => {
          const ll = pickerMarker.getLatLng();
          els.updatePreview(ll.lat, ll.lng, "Resolving dragged pin address...");
          const rev = await reverseGeocodeIndia(ll.lat, ll.lng);
          els.updatePreview(ll.lat, ll.lng, rev);
        });
        pickerMap.on("click", async (ev) => {
          els.updatePreview(ev.latlng.lat, ev.latlng.lng, "Resolving selected pin address...");
          const rev = await reverseGeocodeIndia(ev.latlng.lat, ev.latlng.lng);
          els.updatePreview(ev.latlng.lat, ev.latlng.lng, rev);
        });
      } else if (pickerMap) {
        setTimeout(() => pickerMap.invalidateSize(), 60);
        pickerMap.setView([pickerState.lat, pickerState.lng], hasCoords ? 13 : 5);
        pickerMarker?.setLatLng([pickerState.lat, pickerState.lng]);
      }

      if (existingVal && !hasCoords) {
        const hits = await searchIndiaNominatim(existingVal);
        if (hits.length) {
          els.focusPointOnMap(hits[0].lat, hits[0].lng, existingVal, 12);
        }
      }
    } catch {
      els.statusEl.hidden = false;
      els.statusEl.textContent =
        "Interactive street tiles unavailable right now. Use search suggestions, quick cities above, or enter your complete address below.";
    }
  }

  // Pan-India Service Coverage Map Controller (All 28 States + 8 UTs, 102+ Cities, Zoom/Pan, Pickup & Drop Selection)
  const SVG_W = 960;
  const SVG_H = 1060;
  const ISLAND_BOXES = [
    { x: 109.7, y: 817.4, w: 136, h: 146 },
    { x: 707.1, y: 749.2, w: 132, h: 214 },
  ];

  function fetchIndiaGeoData() {
    if (indiaPathsPromise) return indiaPathsPromise;
    indiaPathsPromise = fetch(withBase("assets/images/india-coverage.svg"))
      .then((res) => (res.ok ? res.text() : ""))
      .then((svgText) => {
        if (!svgText || typeof DOMParser === "undefined") return { states: [], leaders: [] };
        const doc = new DOMParser().parseFromString(svgText, "image/svg+xml");
        const states = Array.from(doc.querySelectorAll('#indiaStatesLayer path[id], path[id^="IN"]')).map((p) => ({
          id: p.getAttribute("id") || "",
          d: p.getAttribute("d") || "",
          name: p.getAttribute("data-state-name") || "",
          type: p.getAttribute("data-state-type") || "State",
          region: p.getAttribute("data-region") || "",
          label: p.getAttribute("data-label") || p.getAttribute("data-state-name") || "",
          lx: Number(p.getAttribute("data-lx")) || 0,
          ly: Number(p.getAttribute("data-ly")) || 0,
        }));
        const leaders = Array.from(doc.querySelectorAll("#indiaLeaderLines line")).map((ln) => ({
          x1: Number(ln.getAttribute("x1")) || 0,
          y1: Number(ln.getAttribute("y1")) || 0,
          x2: Number(ln.getAttribute("x2")) || 0,
          y2: Number(ln.getAttribute("y2")) || 0,
        }));
        return { states, leaders };
      })
      .catch(() => ({ states: [], leaders: [] }));
    return indiaPathsPromise;
  }

  function applyInputLocationValue(inputEl, destObj, hintLabel) {
    if (!inputEl || !destObj) return;
    const textVal = destObj.customAddress || `${destObj.name}, ${destObj.state}`;
    inputEl.value = textVal;
    if (Number.isFinite(destObj.lat) && Number.isFinite(destObj.lng)) {
      inputEl.dataset.lat = String(destObj.lat);
      inputEl.dataset.lng = String(destObj.lng);
    } else {
      delete inputEl.dataset.lat;
      delete inputEl.dataset.lng;
    }
    inputEl.dataset.pinnedAddress = textVal;
    inputEl.closest(".icon-input-wrap")?.classList.remove("has-error");
    const field = inputEl.closest(".form-field");
    const err = field?.querySelector(".field-error");
    if (err) err.textContent = "";
    const hint = field?.querySelector("[data-gps-hint]");
    if (hint) hint.textContent = hintLabel ? `${hintLabel}: ${textVal}` : "";
    inputEl.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function findPrimaryQuoteForm() {
    return (
      document.getElementById("mainQuoteForm") ||
      document.getElementById("areasPageQuoteForm") ||
      document.getElementById("servicePageQuoteForm") ||
      document.getElementById("contactPageQuoteForm") ||
      document.getElementById("defencePageQuoteForm")
    );
  }

  function prefillRouteQuote(pickupDest, dropDest, fallbackDest) {
    const chosenPickup = pickupDest || null;
    const chosenDrop = dropDest || (!chosenPickup ? fallbackDest || null : null);
    if (!chosenPickup && !chosenDrop) return;

    const targetForm = findPrimaryQuoteForm();
    if (targetForm) {
      if (chosenPickup && targetForm.elements.pickup) {
        applyInputLocationValue(targetForm.elements.pickup, chosenPickup, "Pickup selected");
      }
      if (chosenDrop && targetForm.elements.drop) {
        applyInputLocationValue(targetForm.elements.drop, chosenDrop, "Drop selected");
      }

      const scrollSection =
        targetForm.closest("section") || document.getElementById("quote-section") || targetForm;
      const headerH = document.getElementById("siteHeader")?.offsetHeight || 76;
      const topY = scrollSection.getBoundingClientRect().top + window.scrollY - headerH - 12;
      window.scrollTo({
        top: Math.max(0, topY),
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
      const focusTarget =
        (chosenDrop && !chosenPickup && targetForm.elements.pickup) ||
        targetForm.elements.name ||
        targetForm.elements.drop ||
        targetForm.elements.pickup;
      setTimeout(() => focusTarget?.focus({ preventScroll: true }), 340);

      window.SatokiaTrack?.("coverage_quote_prefill", {
        pickup: chosenPickup ? chosenPickup.name : "not_set",
        drop: chosenDrop ? chosenDrop.name : "not_set",
      });
      return;
    }

    const openBtn = document.querySelector("[data-open-quote]");
    if (openBtn) openBtn.click();
    const popupForm = document.getElementById("popupQuoteForm");
    if (popupForm) {
      if (chosenPickup && popupForm.elements.pickup) {
        applyInputLocationValue(popupForm.elements.pickup, chosenPickup, "Pickup selected");
      }
      if (chosenDrop && popupForm.elements.drop) {
        applyInputLocationValue(popupForm.elements.drop, chosenDrop, "Drop selected");
      }
    }
  }

  function prefillDestinationQuote(dest) {
    prefillRouteQuote(null, dest, dest);
  }

  function initCoverageMapInstance(container) {
    if (!container || container.dataset.hydrated === "1") return;
    container.dataset.hydrated = "1";

    const cfgStates = Array.isArray(cfg.allStatesAndUTs) ? cfg.allStatesAndUTs : [];
    const regions = [
      "All India",
      "South India",
      "West India",
      "East India",
      "Northeast India",
      "North India",
      "Central India",
    ];
    const stateOptions = cfgStates.length
      ? [...cfgStates].sort((a, b) => a.name.localeCompare(b.name))
      : Array.from(new Set(destinations.map((d) => d.state)))
          .sort()
          .map((nm) => ({ name: nm, type: "State" }));

    let activeRegion = "All India";
    let activeState = "All";
    let searchQuery = "";
    let pickMode = "drop"; // "pickup" or "drop"
    let inspectedId = "visakhapatnam";
    let pickupSelected = null; // Starts empty (NO forced Visakhapatnam pickup default)
    let dropSelected = null;
    let showStateLabels = true;

    // Interactive zoom & pan state (SVG coordinates 960x1060)
    let zoom = 1.0;
    let centerX = SVG_W / 2;
    let centerY = SVG_H / 2;
    let osmMode = false;
    let osmMap = null;
    let osmLayerGroup = null;
    let cachedGeo = { states: [], leaders: [] };
    let pointerDragging = false;
    let didDrag = false;
    let dragStartClient = { x: 0, y: 0 };
    let dragStartCenter = { x: SVG_W / 2, y: SVG_H / 2 };

    const ALIAS_MAP = {
      cochin: "kochi",
      trivandrum: "thiruvananthapuram",
      vizag: "visakhapatnam",
      baroda: "vadodara",
      calcutta: "kolkata",
      pondicherry: "puducherry",
      poona: "pune",
      gurgaon: "gurugram",
      allahabad: "prayagraj",
      andaman: "port blair",
      lakshadweep: "kavaratti",
    };

    const escapeH = (s) =>
      String(s || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    function notifyMapActivity() {
      window.SatokiaPauseAutoPopup?.();
    }

    container.innerHTML = `
      <div class="pan-map-card">
        <div class="pan-map-topbar">
          <div class="pan-mode-switch" role="group" aria-label="Interactive map click mode">
            <span class="pan-mode-switch__label">Tap map / list to set:</span>
            <button type="button" class="pan-mode-btn pan-mode-btn--pickup" data-pick-mode="pickup" aria-pressed="false">
              <span class="pan-dot pan-dot--pickup" aria-hidden="true"></span>
              <span>Select Pickup Location</span>
            </button>
            <button type="button" class="pan-mode-btn pan-mode-btn--drop is-active" data-pick-mode="drop" aria-pressed="true">
              <span class="pan-dot pan-dot--drop" aria-hidden="true"></span>
              <span>Select Drop Location</span>
            </button>
          </div>

          <div class="pan-route-bar" data-route-bar>
            <div class="pan-route-slot pan-route-slot--pickup">
              <span class="pan-route-tag">Pickup</span>
              <strong data-route-pickup-label>Any Indian Location (Click map or select)</strong>
              <button type="button" class="pan-clear-btn" data-clear-pickup hidden aria-label="Clear selected pickup location">&times;</button>
            </div>
            <button type="button" class="swap-locations-btn" data-route-swap title="Swap Pickup and Drop Locations">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 16V4M7 4L3 8M7 4L11 8"/><path d="M17 8V20M17 20L13 16M17 20L21 16"/></svg>
              <span>Swap Locations</span>
            </button>
            <div class="pan-route-slot pan-route-slot--drop">
              <span class="pan-route-tag">Drop</span>
              <strong data-route-drop-label>Any Indian Location (Click map or select)</strong>
              <button type="button" class="pan-clear-btn" data-clear-drop hidden aria-label="Clear selected drop location">&times;</button>
            </div>
            <button type="button" class="btn btn--orange btn--sm" data-route-quote>Get Free Quote</button>
          </div>
        </div>

        <div class="pan-map-controls">
          <div class="pan-map-regions" role="tablist" aria-label="Filter destinations by Indian region">
            ${regions
              .map(
                (r) =>
                  `<button type="button" class="pan-region-btn${r === activeRegion ? " is-active" : ""}" data-map-region="${escapeH(r)}" role="tab" aria-selected="${
                    r === activeRegion ? "true" : "false"
                  }">${escapeH(r)}</button>`
              )
              .join("")}
          </div>
          <div class="pan-map-filters-row">
            <input type="search" class="sunrise-input pan-map-search" data-map-search placeholder="Search state, UT, city, district, or PIN code (All India)..." aria-label="Search Pan India states, cities, or PIN codes" />
            <select class="sunrise-input pan-map-state" data-map-state aria-label="Filter by Indian State or Union Territory">
              <option value="All">All 28 States &amp; 8 Union Territories (36)</option>
              ${stateOptions
                .map(
                  (s) =>
                    `<option value="${escapeH(s.name)}">${escapeH(s.name)}${s.type === "UT" ? " (UT)" : ""}</option>`
                )
                .join("")}
            </select>
            <div class="pan-map-action-btns">
              <button type="button" class="btn btn--outline-green btn--sm" data-toggle-state-labels aria-pressed="true">State Names: On</button>
              <button type="button" class="btn btn--outline-green btn--sm" data-toggle-osm>Live Street Map</button>
            </div>
          </div>
        </div>

        <div class="pan-map-layout">
          <div class="pan-map-stage">
            <div class="pan-map-zoom-toolbar" data-zoom-toolbar role="group" aria-label="India map zoom controls">
              <button type="button" class="pan-zoom-btn" data-zoom-in title="Zoom In" aria-label="Zoom In India Map">+</button>
              <span class="pan-zoom-level" data-zoom-readout>1.0x</span>
              <button type="button" class="pan-zoom-btn" data-zoom-out title="Zoom Out" aria-label="Zoom Out India Map">&minus;</button>
              <button type="button" class="pan-zoom-btn pan-zoom-btn--reset" data-zoom-reset title="Reset Zoom &amp; Filters">Reset Map</button>
            </div>
            <div class="pan-map-svg-wrap" data-svg-stage>
              <img src="${withBase("assets/images/india-coverage.svg")}" alt="Complete 36-State and Union Territory Pan India Relocation Map" width="960" height="1060" loading="lazy" />
            </div>
            <div class="pan-map-osm-wrap" data-osm-stage hidden aria-label="Interactive OpenStreetMap India Service Map"></div>
            <div class="pan-map-svg-caption" data-map-caption>
              All 28 States &amp; 8 Union Territories &bull; Pickup = Deep Emerald Green &bull; Drop = Burnt Orange &bull; Boundaries: India Maps GeoJSON
            </div>
          </div>

          <div class="pan-map-sidebar">
            <div class="pan-dest-detail" data-dest-detail></div>
            <div class="pan-dest-chips-head">
              <strong>Matching Cities (<span data-dest-count>${destinations.length}</span> of ${destinations.length})</strong>
              <span data-zoom-hint-text>Zoom in on map for more cities</span>
            </div>
            <div class="pan-dest-chips" data-dest-chips></div>
            <div class="pan-custom-fallback" data-custom-fallback hidden></div>
          </div>
        </div>
      </div>
    `;

    const svgStage = container.querySelector("[data-svg-stage]");
    const osmStage = container.querySelector("[data-osm-stage]");
    const detailEl = container.querySelector("[data-dest-detail]");
    const chipsEl = container.querySelector("[data-dest-chips]");
    const countEl = container.querySelector("[data-dest-count]");
    const zoomHintEl = container.querySelector("[data-zoom-hint-text]");
    const customFallbackEl = container.querySelector("[data-custom-fallback]");
    const osmBtn = container.querySelector("[data-toggle-osm]");
    const stateLabelsBtn = container.querySelector("[data-toggle-state-labels]");
    const zoomToolbar = container.querySelector("[data-zoom-toolbar]");
    const zoomReadout = container.querySelector("[data-zoom-readout]");
    const searchEl = container.querySelector("[data-map-search]");
    const stateEl = container.querySelector("[data-map-state]");
    const routePickupLbl = container.querySelector("[data-route-pickup-label]");
    const routeDropLbl = container.querySelector("[data-route-drop-label]");
    const clearPickupBtn = container.querySelector("[data-clear-pickup]");
    const clearDropBtn = container.querySelector("[data-clear-drop]");
    const captionEl = container.querySelector("[data-map-caption]");

    function clampViewBox() {
      zoom = Math.max(1.0, Math.min(4.2, zoom));
      const vw = SVG_W / zoom;
      const vh = SVG_H / zoom;
      if (zoom <= 1.01) {
        centerX = SVG_W / 2;
        centerY = SVG_H / 2;
        return { x: 0, y: 0, w: SVG_W, h: SVG_H };
      }
      const halfW = vw / 2;
      const halfH = vh / 2;
      centerX = Math.max(halfW, Math.min(SVG_W - halfW, centerX));
      centerY = Math.max(halfH, Math.min(SVG_H - halfH, centerY));
      return {
        x: Number((centerX - halfW).toFixed(1)),
        y: Number((centerY - halfH).toFixed(1)),
        w: Number(vw.toFixed(1)),
        h: Number(vh.toFixed(1)),
      };
    }

    function updateRouteBarUI() {
      if (routePickupLbl) {
        routePickupLbl.textContent = pickupSelected
          ? pickupSelected.customAddress || `${pickupSelected.name}, ${pickupSelected.state}`
          : "Any Indian Location (Click map or Set as Pickup)";
      }
      if (routeDropLbl) {
        routeDropLbl.textContent = dropSelected
          ? dropSelected.customAddress || `${dropSelected.name}, ${dropSelected.state}`
          : "Any Indian Location (Click map or Set as Drop)";
      }
      if (clearPickupBtn) clearPickupBtn.hidden = !pickupSelected;
      if (clearDropBtn) clearDropBtn.hidden = !dropSelected;

      container.querySelectorAll("[data-pick-mode]").forEach((btn) => {
        const active = btn.getAttribute("data-pick-mode") === pickMode;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    }

    function selectLocationAs(cityObj, targetMode) {
      if (!cityObj) return;
      inspectedId = cityObj.id;
      if (targetMode === "pickup") {
        pickupSelected = cityObj;
      } else {
        dropSelected = cityObj;
      }
      updateRouteBarUI();
      renderAll();
    }

    function getFiltered() {
      const rawQ = searchQuery.trim().toLowerCase();
      const mappedQ = ALIAS_MAP[rawQ] || rawQ;
      return destinations.filter((d) => {
        const regOk = activeRegion === "All India" || d.region === activeRegion;
        const stOk = activeState === "All" || d.state === activeState;
        const qOk =
          !mappedQ ||
          d.name.toLowerCase().includes(mappedQ) ||
          d.state.toLowerCase().includes(mappedQ) ||
          d.region.toLowerCase().includes(mappedQ);
        return regOk && stOk && qOk;
      });
    }

    function renderDetail(dest) {
      if (!dest) {
        const stateLabel = activeState !== "All" ? activeState : "All India";
        detailEl.innerHTML = `
          <span class="pan-badge pan-badge--dest">Custom Pan India Location Enquiry</span>
          <h3>${escapeH(searchQuery.trim() || stateLabel)}</h3>
          <p>Enquire relocation from or to any town, district, locality, or 6-digit PIN across India (subject to route confirmation). Visakhapatnam is our verified Head Office.</p>
          <div class="pan-detail-actions">
            <button type="button" class="btn btn--outline-green btn--sm" data-open-custom-picker="pickup">Find Pickup on Map</button>
            <button type="button" class="btn btn--orange btn--sm" data-open-custom-picker="drop">Find Drop on Map</button>
          </div>
        `;
        detailEl.querySelectorAll("[data-open-custom-picker]").forEach((btn) => {
          btn.addEventListener("click", () => {
            notifyMapActivity();
            const m = btn.getAttribute("data-open-custom-picker") || "drop";
            const form = findPrimaryQuoteForm();
            const targetInp = form?.elements?.[m];
            if (targetInp) {
              openLocationPicker(targetInp, m, btn);
            } else {
              prefillRouteQuote(
                m === "pickup" ? { name: searchQuery.trim() || stateLabel, state: stateLabel, customAddress: searchQuery.trim() } : pickupSelected,
                m === "drop" ? { name: searchQuery.trim() || stateLabel, state: stateLabel, customAddress: searchQuery.trim() } : dropSelected
              );
            }
          });
        });
        return;
      }

      const isHO = Boolean(dest.isHeadOffice);
      const isUT = dest.stateType === "UT";
      const badgeCls = isHO ? "pan-badge--office" : "pan-badge--dest";
      const badgeTxt = isHO
        ? "Verified Head Office • Malkapuram, Visakhapatnam – 530011"
        : "Pan India Pickup & Delivery Enquiry (Not a Branch Office)";
      const isPickup = pickupSelected && pickupSelected.id === dest.id;
      const isDrop = dropSelected && dropSelected.id === dest.id;

      detailEl.innerHTML = `
        <span class="pan-badge ${badgeCls}">${badgeTxt}</span>
        <h3>${escapeH(dest.name)}, ${escapeH(dest.state)}${isUT ? " (UT)" : ""}</h3>
        <p class="pan-dest-meta">${escapeH(dest.region)} &bull; ${
        isHO ? "Registered Head Office" : "Route confirmed prior to booking"
      }</p>
        <p>${escapeH(dest.summary)}</p>
        <div class="pan-cat-pills" aria-label="Available relocation enquiry categories">
          <span>Household</span>
          <span>Office</span>
          <span>Car &amp; Bike</span>
          <span>Pet Relocation</span>
          <span>Coast Guard &amp; Defence</span>
        </div>
        <div class="pan-detail-actions">
          <button type="button" class="btn ${isPickup ? "btn--green" : "btn--outline-green"} btn--sm" data-card-set-pickup>
            ${isPickup ? "Selected as Pickup" : "Set as Pickup"}
          </button>
          <button type="button" class="btn ${isDrop ? "btn--orange" : "btn--outline-orange"} btn--sm" data-card-set-drop>
            ${isDrop ? "Selected as Drop" : "Set as Drop"}
          </button>
          <button type="button" class="btn btn--orange btn--sm" data-card-quote>Get Free Quote &rarr;</button>
        </div>
      `;

      detailEl.querySelector("[data-card-set-pickup]")?.addEventListener("click", () => {
        notifyMapActivity();
        pickMode = "pickup";
        selectLocationAs(dest, "pickup");
      });
      detailEl.querySelector("[data-card-set-drop]")?.addEventListener("click", () => {
        notifyMapActivity();
        pickMode = "drop";
        selectLocationAs(dest, "drop");
      });
      detailEl.querySelector("[data-card-quote]")?.addEventListener("click", () => {
        notifyMapActivity();
        if (pickupSelected || dropSelected) {
          prefillRouteQuote(pickupSelected, dropSelected, dest);
        } else {
          prefillRouteQuote(null, dest, dest);
        }
      });
    }

    function boxesOverlap(a, b) {
      return !(a.x2 < b.x1 || a.x1 > b.x2 || a.y2 < b.y1 || a.y1 > b.y2);
    }

    function renderInteractiveSvg(filtered) {
      if (!cachedGeo.states.length) return;
      const vb = clampViewBox();
      if (zoomReadout) zoomReadout.textContent = `${zoom.toFixed(1)}x`;
      if (zoomHintEl) {
        if (zoom >= 2.2) zoomHintEl.textContent = "Zoom level shows all major & local cities";
        else if (zoom >= 1.45) zoomHintEl.textContent = "Zoom in further for denser city labels";
        else zoomHintEl.textContent = "Use + / - Zoom or click any state / city";
      }

      const islandMarkup = ISLAND_BOXES.map(
        (b) =>
          `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="12" fill="#FFFFFF" fill-opacity="0.45" stroke="#003D32" stroke-opacity="0.32" stroke-dasharray="4 3" stroke-width="${(
            1.1 / Math.sqrt(zoom)
          ).toFixed(2)}" />`
      ).join("");

      const statesMarkup = cachedGeo.states
        .map((st) => {
          const isSelectedSt = activeState !== "All" && st.name === activeState;
          const isAP = st.id === "INAP";
          const fill = isSelectedSt ? "#DCEEE7" : isAP ? "#FFEBD9" : "#F1F8F5";
          const stroke = isSelectedSt || isAP ? "#E65C00" : "#003D32";
          const sw = ((isSelectedSt || isAP ? 1.55 : 0.95) / Math.sqrt(zoom)).toFixed(2);
          return `<path id="m-${st.id}" data-state-click="${escapeH(st.name)}" class="pan-state-poly" d="${st.d}" fill="${fill}" stroke="${stroke}" stroke-opacity="${
            isSelectedSt || isAP ? "0.88" : "0.52"
          }" stroke-width="${sw}"/>`;
        })
        .join("");

      const leaderMarkup = showStateLabels
        ? cachedGeo.leaders
            .map(
              (ln) =>
                `<line x1="${ln.x1}" y1="${ln.y1}" x2="${ln.x2}" y2="${ln.y2}" stroke="#075447" stroke-opacity="0.45" stroke-width="${(
                  0.9 / Math.sqrt(zoom)
                ).toFixed(2)}" stroke-dasharray="2.5 2.5" />`
            )
            .join("")
        : "";

      const stFontSize = Math.max(3.6, 8.2 / Math.pow(zoom, 0.72));
      const stateLabelsMarkup = showStateLabels
        ? cachedGeo.states
            .map((st) => {
              const isSel = activeState !== "All" && st.name === activeState;
              return `<text x="${st.lx}" y="${st.ly}" text-anchor="middle" pointer-events="none" font-family="Plus Jakarta Sans, Inter, sans-serif" font-size="${stFontSize.toFixed(
                2
              )}" font-weight="${isSel ? "800" : "700"}" fill="${isSel ? "#C64A00" : "#1F4A41"}" fill-opacity="${
                isSel ? "0.96" : "0.78"
              }" stroke="#FFFFFF" stroke-width="${(2.2 / Math.pow(zoom, 0.72)).toFixed(
                2
              )}" paint-order="stroke">${escapeH(st.label)}</text>`;
            })
            .join("")
        : "";

      // NO radiating Visakhapatnam lines! Draw ONLY selected Pickup <-> Drop illustrative curve when BOTH selected
      let routeMarkup = "";
      if (pickupSelected && dropSelected && pickupSelected.id !== dropSelected.id) {
        const mx = (pickupSelected.svgX + dropSelected.svgX) / 2;
        const my = (pickupSelected.svgY + dropSelected.svgY) / 2 - 42 / Math.sqrt(zoom);
        routeMarkup = `<path d="M${pickupSelected.svgX} ${pickupSelected.svgY} Q${mx.toFixed(1)} ${my.toFixed(
          1
        )} ${dropSelected.svgX} ${dropSelected.svgY}" fill="none" stroke="#E65C00" stroke-width="${(
          2.8 / Math.sqrt(zoom)
        ).toFixed(2)}" stroke-dasharray="${(6 / Math.sqrt(zoom)).toFixed(1)} ${(4 / Math.sqrt(zoom)).toFixed(
          1
        )}" stroke-linecap="round" />`;
      }

      // Zoom-dependent label tier threshold + overlap prevention
      const showTierMax = zoom >= 2.2 || (activeState !== "All" && filtered.length <= 12) ? 3 : zoom >= 1.45 || filtered.length <= 18 ? 2 : 1;
      const visibleCities = destinations.filter((d) => {
        const isSel =
          d.id === inspectedId ||
          (pickupSelected && d.id === pickupSelected.id) ||
          (dropSelected && d.id === dropSelected.id) ||
          d.isHeadOffice;
        if (isSel) return true;
        return filtered.some((f) => f.id === d.id);
      });

      // Sort priority for label placement: Pickup/Drop/HO/Inspected first, then Tier 1, Tier 2, Tier 3
      const sortedForPins = [...visibleCities].sort((a, b) => {
        const score = (c) =>
          (pickupSelected?.id === c.id ? 100 : 0) +
          (dropSelected?.id === c.id ? 95 : 0) +
          (c.isHeadOffice ? 90 : 0) +
          (c.id === inspectedId ? 85 : 0) +
          (4 - (c.tier || 3)) * 10;
        return score(b) - score(a);
      });

      const occupied = [];
      const invZoomScale = 1 / Math.pow(zoom, 0.72);
      const pinFontSize = Math.max(4.4, 9.6 * invZoomScale);

      const pinsSvg = [];
      const labelsSvg = [];

      sortedForPins.forEach((d) => {
        const isPickup = pickupSelected && pickupSelected.id === d.id;
        const isDrop = dropSelected && dropSelected.id === d.id;
        const isHO = Boolean(d.isHeadOffice);
        const isInsp = d.id === inspectedId;

        const baseR = isPickup || isDrop ? 6.8 : isHO ? 6.2 : d.tier === 1 ? 4.5 : d.tier === 2 ? 3.7 : 3.2;
        const r = Math.max(1.8, baseR * invZoomScale);
        const sw = Math.max(0.7, 1.8 * invZoomScale);
        const fill = isDrop ? "#E65C00" : isPickup ? "#003D32" : isHO ? "#C64A00" : isInsp ? "#0E7C55" : "#075447";

        let halo = "";
        if (isPickup || isDrop || isHO || isInsp) {
          const haloCol = isDrop || isHO ? "#E65C00" : "#003D32";
          halo = `<circle cx="${d.svgX}" cy="${d.svgY}" r="${(r * 1.9).toFixed(2)}" fill="${haloCol}" fill-opacity="0.22"/>`;
        }

        pinsSvg.push(
          `<g class="pan-svg-pin${isInsp ? " is-selected" : ""}" data-pin-id="${d.id}" role="button" tabindex="0" aria-label="${escapeH(
            d.label
          )}">
            ${halo}
            <circle cx="${d.svgX}" cy="${d.svgY}" r="${r.toFixed(2)}" fill="${fill}" stroke="#FFFFFF" stroke-width="${sw.toFixed(
            2
          )}"/>
          </g>`
        );

        const eligibleByTier = (d.tier || 3) <= showTierMax;
        if (isPickup || isDrop || isHO || isInsp || eligibleByTier) {
          let labelTxt = d.name.replace(" (Cochin)", "").replace(" (Goa)", "");
          if (isPickup && isDrop) labelTxt = `P/D: ${labelTxt}`;
          else if (isPickup) labelTxt = `Pickup: ${labelTxt}`;
          else if (isDrop) labelTxt = `Drop: ${labelTxt}`;
          else if (isHO) labelTxt = `${labelTxt} (HO)`;

          const approxW = labelTxt.length * pinFontSize * 0.56 + 6 * invZoomScale;
          const approxH = pinFontSize * 1.25;
          const ly = d.svgY - r - 4 * invZoomScale;
          const box = {
            x1: d.svgX - approxW / 2,
            y1: ly - approxH,
            x2: d.svgX + approxW / 2,
            y2: ly + 2 * invZoomScale,
          };

          const mustRender = isPickup || isDrop || isHO || isInsp;
          const clashes = occupied.some((b) => boxesOverlap(box, b));
          if (mustRender || !clashes) {
            occupied.push(box);
            const txtColor = isDrop ? "#C64A00" : isPickup ? "#002C25" : isHO ? "#C64A00" : "#0B322A";
            labelsSvg.push(
              `<text x="${d.svgX}" y="${ly.toFixed(2)}" text-anchor="middle" pointer-events="none" font-family="Plus Jakarta Sans, Inter, sans-serif" font-size="${(
                mustRender ? pinFontSize * 1.08 : pinFontSize
              ).toFixed(2)}" font-weight="${mustRender ? "800" : "700"}" fill="${txtColor}" stroke="#FFFFFF" stroke-width="${(
                2.6 * invZoomScale
              ).toFixed(2)}" paint-order="stroke">${escapeH(labelTxt)}</text>`
            );
          }
        }
      });

      svgStage.innerHTML = `
        <svg viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" class="pan-india-svg${zoom > 1.02 ? " is-zoomed" : ""}" role="img" aria-label="Interactive 36-State and Union Territory Pan India Map">
          <rect x="0" y="0" width="${SVG_W}" height="${SVG_H}" rx="18" fill="#F7FAF9"/>
          ${islandMarkup}
          ${statesMarkup}
          ${leaderMarkup}
          ${stateLabelsMarkup}
          ${routeMarkup}
          ${pinsSvg.join("")}
          ${labelsSvg.join("")}
        </svg>
      `;

      const svgEl = svgStage.querySelector("svg.pan-india-svg");
      if (svgEl) {
        svgEl.addEventListener("pointerdown", (e) => {
          notifyMapActivity();
          if (e.target.closest?.("[data-pin-id]")) return;
          if (zoom <= 1.02) return;
          pointerDragging = true;
          didDrag = false;
          dragStartClient = { x: e.clientX, y: e.clientY };
          dragStartCenter = { x: centerX, y: centerY };
          svgEl.setPointerCapture?.(e.pointerId);
        });
        svgEl.addEventListener("pointermove", (e) => {
          if (!pointerDragging) return;
          const dxPx = e.clientX - dragStartClient.x;
          const dyPx = e.clientY - dragStartClient.y;
          if (Math.hypot(dxPx, dyPx) > 4) didDrag = true;
          const rect = svgEl.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const vbCurr = clampViewBox();
          centerX = dragStartCenter.x - (dxPx / rect.width) * vbCurr.w;
          centerY = dragStartCenter.y - (dyPx / rect.height) * vbCurr.h;
          const nextVb = clampViewBox();
          svgEl.setAttribute("viewBox", `${nextVb.x} ${nextVb.y} ${nextVb.w} ${nextVb.h}`);
        });
        const stopDrag = () => {
          pointerDragging = false;
        };
        svgEl.addEventListener("pointerup", stopDrag);
        svgEl.addEventListener("pointercancel", stopDrag);

        svgEl.querySelectorAll("[data-state-click]").forEach((poly) => {
          poly.addEventListener("click", () => {
            if (didDrag) {
              didDrag = false;
              return;
            }
            const clickedState = poly.getAttribute("data-state-click");
            if (!clickedState) return;
            notifyMapActivity();
            activeState = activeState === clickedState ? "All" : clickedState;
            if (stateEl) stateEl.value = activeState;
            const firstMatch = destinations.find((d) => d.state === clickedState);
            if (firstMatch) inspectedId = firstMatch.id;
            renderAll();
          });
        });
      }

      svgStage.querySelectorAll("[data-pin-id]").forEach((g) => {
        const selectPin = () => {
          if (didDrag) {
            didDrag = false;
            return;
          }
          notifyMapActivity();
          const id = g.getAttribute("data-pin-id") || "";
          const found = destinations.find((d) => d.id === id);
          if (found) selectLocationAs(found, pickMode);
        };
        g.addEventListener("click", selectPin);
        g.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            selectPin();
          }
        });
      });

      if (captionEl) {
        captionEl.textContent =
          pickupSelected && dropSelected
            ? "Illustrative connection between selected Pickup (Green) and Drop (Orange) — route feasibility confirmed before booking."
            : "All 28 States & 8 Union Territories • Pickup = Deep Emerald Green • Drop = Burnt Orange • Boundaries: India Maps GeoJSON";
      }
    }

    async function renderOsmLayer(filtered) {
      if (!osmMode) return;
      osmStage.innerHTML = `<div class="map-picker__loading">Loading interactive OpenStreetMap Pan India coverage...</div>`;
      try {
        const L = await ensureLeaflet();
        osmStage.innerHTML = `<div class="pan-osm-canvas" style="width:100%;height:100%;min-height:430px;"></div>`;
        const el = osmStage.querySelector(".pan-osm-canvas");
        osmMap = L.map(el, { center: [22.2, 79.2], zoom: 4.5, zoomControl: true });
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 18,
          attribution: "&copy; OpenStreetMap contributors",
        }).addTo(osmMap);
        osmLayerGroup = L.layerGroup().addTo(osmMap);

        const updateOsmMarkers = () => {
          osmLayerGroup.clearLayers();
          const list = filtered.length ? filtered : destinations;
          const pts = [];
          list.forEach((d) => {
            const isPickup = pickupSelected?.id === d.id;
            const isDrop = dropSelected?.id === d.id;
            pts.push([d.lat, d.lng]);
            const marker = L.circleMarker([d.lat, d.lng], {
              radius: isPickup || isDrop ? 9 : d.isHeadOffice ? 8 : 5.5,
              color: "#FFFFFF",
              weight: 2,
              fillColor: isDrop ? "#E65C00" : isPickup ? "#003D32" : d.isHeadOffice ? "#C64A00" : "#075447",
              fillOpacity: 0.94,
            }).addTo(osmLayerGroup);
            marker.bindTooltip(`${d.name}, ${d.state}${d.isHeadOffice ? " (Head Office)" : ""}`);
            marker.on("click", () => {
              notifyMapActivity();
              selectLocationAs(d, pickMode);
            });
          });
          if (pickupSelected && dropSelected) {
            L.polyline(
              [
                [pickupSelected.lat, pickupSelected.lng],
                [dropSelected.lat, dropSelected.lng],
              ],
              { color: "#E65C00", weight: 2.5, dashArray: "6 5", opacity: 0.85 }
            ).addTo(osmLayerGroup);
          }
          if (pts.length > 1) {
            osmMap.fitBounds(pts, { padding: [24, 24], maxZoom: 6 });
          }
        };
        updateOsmMarkers();
      } catch {
        osmMode = false;
        osmStage.hidden = true;
        svgStage.hidden = false;
        if (zoomToolbar) zoomToolbar.hidden = false;
        osmBtn.textContent = "Live Street Map";
      }
    }

    function renderAll() {
      const filtered = getFiltered();
      if (!filtered.some((d) => d.id === inspectedId) && filtered.length) {
        inspectedId = filtered[0].id;
      }
      const chosen = filtered.length
        ? destinations.find((d) => d.id === inspectedId) || filtered[0]
        : null;

      if (countEl) countEl.textContent = String(filtered.length);
      renderDetail(chosen);

      chipsEl.innerHTML = filtered
        .map((d) => {
          const isP = pickupSelected?.id === d.id;
          const isD = dropSelected?.id === d.id;
          const isA = d.id === inspectedId;
          return `<button type="button" class="pan-chip${isA ? " is-active" : ""}${isP ? " is-pickup" : ""}${
            isD ? " is-drop" : ""
          }${d.isHeadOffice ? " is-head-office" : ""}" data-chip-id="${d.id}">${escapeH(d.name)}${
            d.isHeadOffice ? " ★" : ""
          }</button>`;
        })
        .join("");

      chipsEl.querySelectorAll("[data-chip-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          notifyMapActivity();
          const id = btn.getAttribute("data-chip-id") || "visakhapatnam";
          const found = destinations.find((d) => d.id === id);
          if (found) selectLocationAs(found, pickMode);
        });
      });

      if (customFallbackEl) {
        const qClean = searchQuery.trim();
        if (qClean.length >= 2 && filtered.length <= 3) {
          customFallbackEl.hidden = false;
          customFallbackEl.innerHTML = `
            <p style="margin:0 0 0.45rem; font-size:0.79rem; color:var(--color-text-muted);">
              Searching for a specific locality, small town, or PIN like <strong>${escapeH(qClean)}</strong>? Pick any Indian address on the live street map or request directly:
            </p>
            <div style="display:flex; flex-wrap:wrap; gap:0.4rem;">
              <button type="button" class="btn btn--outline-green btn--sm" data-custom-use="pickup">Use as Pickup</button>
              <button type="button" class="btn btn--orange btn--sm" data-custom-use="drop">Use as Drop</button>
            </div>
          `;
          customFallbackEl.querySelectorAll("[data-custom-use]").forEach((btn) => {
            btn.addEventListener("click", () => {
              notifyMapActivity();
              const mode = btn.getAttribute("data-custom-use") || "drop";
              const customObj = {
                id: `custom-${mode}`,
                name: qClean,
                state: activeState !== "All" ? activeState : "India",
                customAddress: qClean,
              };
              if (mode === "pickup") pickupSelected = customObj;
              else dropSelected = customObj;
              updateRouteBarUI();
              const form = findPrimaryQuoteForm();
              if (form?.elements?.[mode]) {
                openLocationPicker(form.elements[mode], mode, btn);
              }
            });
          });
        } else {
          customFallbackEl.hidden = true;
        }
      }

      renderInteractiveSvg(filtered);
      if (osmMode && osmMap && osmLayerGroup) {
        osmLayerGroup.clearLayers();
        const L = window.L;
        if (L) {
          const list = filtered.length ? filtered : destinations;
          list.forEach((d) => {
            const isPickup = pickupSelected?.id === d.id;
            const isDrop = dropSelected?.id === d.id;
            const marker = L.circleMarker([d.lat, d.lng], {
              radius: isPickup || isDrop ? 9 : d.isHeadOffice ? 8 : 5.5,
              color: "#FFFFFF",
              weight: 2,
              fillColor: isDrop ? "#E65C00" : isPickup ? "#003D32" : d.isHeadOffice ? "#C64A00" : "#075447",
              fillOpacity: 0.94,
            }).addTo(osmLayerGroup);
            marker.bindTooltip(`${d.name}, ${d.state}${d.isHeadOffice ? " (Head Office)" : ""}`);
            marker.on("click", () => {
              notifyMapActivity();
              selectLocationAs(d, pickMode);
            });
          });
          if (pickupSelected && dropSelected) {
            L.polyline(
              [
                [pickupSelected.lat, pickupSelected.lng],
                [dropSelected.lat, dropSelected.lng],
              ],
              { color: "#E65C00", weight: 2.5, dashArray: "6 5", opacity: 0.85 }
            ).addTo(osmLayerGroup);
          }
        }
      }
    }

    container.querySelectorAll("[data-pick-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        notifyMapActivity();
        pickMode = btn.getAttribute("data-pick-mode") === "pickup" ? "pickup" : "drop";
        updateRouteBarUI();
      });
    });

    container.querySelector("[data-route-swap]")?.addEventListener("click", () => {
      notifyMapActivity();
      const tmp = pickupSelected;
      pickupSelected = dropSelected;
      dropSelected = tmp;
      updateRouteBarUI();
      renderAll();
      window.SatokiaTrack?.("locations_swap", { form_source: "Coverage Map" });
    });

    clearPickupBtn?.addEventListener("click", () => {
      notifyMapActivity();
      pickupSelected = null;
      updateRouteBarUI();
      renderAll();
    });

    clearDropBtn?.addEventListener("click", () => {
      notifyMapActivity();
      dropSelected = null;
      updateRouteBarUI();
      renderAll();
    });

    container.querySelector("[data-route-quote]")?.addEventListener("click", () => {
      notifyMapActivity();
      const fallback = destinations.find((d) => d.id === inspectedId) || null;
      prefillRouteQuote(pickupSelected, dropSelected, fallback);
    });

    container.querySelector("[data-zoom-in]")?.addEventListener("click", () => {
      notifyMapActivity();
      zoom = Math.min(4.2, zoom * 1.45);
      renderInteractiveSvg(getFiltered());
    });

    container.querySelector("[data-zoom-out]")?.addEventListener("click", () => {
      notifyMapActivity();
      zoom = Math.max(1.0, zoom / 1.45);
      renderInteractiveSvg(getFiltered());
    });

    container.querySelector("[data-zoom-reset]")?.addEventListener("click", () => {
      notifyMapActivity();
      zoom = 1.0;
      centerX = SVG_W / 2;
      centerY = SVG_H / 2;
      activeRegion = "All India";
      activeState = "All";
      searchQuery = "";
      if (stateEl) stateEl.value = "All";
      if (searchEl) searchEl.value = "";
      container.querySelectorAll("[data-map-region]").forEach((b) => {
        const isAll = b.getAttribute("data-map-region") === "All India";
        b.classList.toggle("is-active", isAll);
        b.setAttribute("aria-selected", String(isAll));
      });
      renderAll();
    });

    stateLabelsBtn?.addEventListener("click", () => {
      notifyMapActivity();
      showStateLabels = !showStateLabels;
      stateLabelsBtn.textContent = showStateLabels ? "State Names: On" : "State Names: Off";
      stateLabelsBtn.setAttribute("aria-pressed", String(showStateLabels));
      renderInteractiveSvg(getFiltered());
    });

    container.querySelectorAll("[data-map-region]").forEach((btn) => {
      btn.addEventListener("click", () => {
        notifyMapActivity();
        activeRegion = btn.getAttribute("data-map-region") || "All India";
        container.querySelectorAll("[data-map-region]").forEach((b) => {
          const on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-selected", String(on));
        });
        renderAll();
      });
    });

    stateEl.addEventListener("change", () => {
      notifyMapActivity();
      activeState = stateEl.value || "All";
      if (activeState === "All") {
        zoom = 1.0;
        centerX = SVG_W / 2;
        centerY = SVG_H / 2;
      } else {
        const stObj = cachedGeo.states.find((s) => s.name === activeState);
        const firstCity = destinations.find((d) => d.state === activeState);
        if (firstCity || stObj) {
          centerX = firstCity ? firstCity.svgX : stObj.lx;
          centerY = firstCity ? firstCity.svgY : stObj.ly;
          zoom = 2.1;
        }
      }
      renderAll();
    });

    searchEl.addEventListener("input", () => {
      notifyMapActivity();
      searchQuery = searchEl.value || "";
      renderAll();
    });

    osmBtn.addEventListener("click", () => {
      notifyMapActivity();
      osmMode = !osmMode;
      svgStage.hidden = osmMode;
      osmStage.hidden = !osmMode;
      if (zoomToolbar) zoomToolbar.hidden = osmMode;
      osmBtn.textContent = osmMode ? "Geographic Map" : "Live Street Map";
      if (osmMode) renderOsmLayer(getFiltered());
    });

    container.addEventListener("pointerdown", notifyMapActivity, { passive: true });

    const loadPathsOnce = () => {
      fetchIndiaGeoData().then((geo) => {
        if (geo.states.length) {
          cachedGeo = geo;
          renderAll();
        }
      });
    };

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            loadPathsOnce();
            io.disconnect();
          }
        },
        { rootMargin: "240px" }
      );
      io.observe(container);
    } else {
      loadPathsOnce();
    }

    updateRouteBarUI();
    renderAll();
  }

  window.SatokiaMaps = {
    openLocationPicker,
    searchIndiaNominatim,
    reverseGeocodeIndia,
    prefillDestinationQuote,
    prefillRouteQuote,
    initAll() {
      document.querySelectorAll("[data-india-coverage-map]").forEach(initCoverageMapInstance);
    },
  };
})();
