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
          d.region.toLowerCase().includes(qLower) ||
          (d.pin && d.pin.includes(clean))
      )
      .map((d) => ({
        displayName: `${d.name}, ${d.state} (${d.pin})`,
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
          const full = `${found.name}, ${found.state} (${found.pin})`;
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

  // Pan-India Service Coverage Map Controller
  function fetchIndiaPaths() {
    if (indiaPathsPromise) return indiaPathsPromise;
    indiaPathsPromise = fetch(withBase("assets/images/india-coverage.svg"))
      .then((res) => (res.ok ? res.text() : ""))
      .then((svgText) => {
        if (!svgText || typeof DOMParser === "undefined") return [];
        const doc = new DOMParser().parseFromString(svgText, "image/svg+xml");
        return Array.from(doc.querySelectorAll('path[id^="IN"]')).map((p) => ({
          id: p.getAttribute("id") || "",
          d: p.getAttribute("d") || "",
        }));
      })
      .catch(() => []);
    return indiaPathsPromise;
  }

  function prefillDestinationQuote(dest) {
    if (!dest) return;
    const dropLabel = dest.isHeadOffice ? "Visakhapatnam, Andhra Pradesh (530011)" : `${dest.name}, ${dest.state} (${dest.pin})`;
    const targetForm =
      document.getElementById("mainQuoteForm") ||
      document.getElementById("areasPageQuoteForm") ||
      document.getElementById("servicePageQuoteForm") ||
      document.getElementById("contactPageQuoteForm") ||
      document.getElementById("defencePageQuoteForm");

    if (targetForm && targetForm.elements.drop) {
      const dropInput = targetForm.elements.drop;
      dropInput.value = dropLabel;
      dropInput.dataset.lat = String(dest.lat);
      dropInput.dataset.lng = String(dest.lng);
      dropInput.dataset.pinnedAddress = dropLabel;
      const hint = dropInput.closest(".form-field")?.querySelector("[data-gps-hint]");
      if (hint) hint.textContent = `Destination set: ${dest.name}, ${dest.state}`;

      const scrollSection = targetForm.closest("section") || document.getElementById("quote-section") || targetForm;
      const headerH = document.getElementById("siteHeader")?.offsetHeight || 76;
      const topY = scrollSection.getBoundingClientRect().top + window.scrollY - headerH - 12;
      window.scrollTo({
        top: Math.max(0, topY),
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
      setTimeout(() => dropInput.focus({ preventScroll: true }), 350);
      window.SatokiaTrack?.("coverage_quote_prefill", { destination: dest.name, state: dest.state });
      return;
    }

    const openBtn = document.querySelector("[data-open-quote]");
    if (openBtn) openBtn.click();
    const popupForm = document.getElementById("popupQuoteForm");
    if (popupForm?.elements?.drop) {
      popupForm.elements.drop.value = dropLabel;
      popupForm.elements.drop.dataset.lat = String(dest.lat);
      popupForm.elements.drop.dataset.lng = String(dest.lng);
    }
  }

  function initCoverageMapInstance(container) {
    if (!container || container.dataset.hydrated === "1") return;
    container.dataset.hydrated = "1";

    const regions = ["All India", "South India", "West India", "East India", "Northeast India", "North India", "Central India"];
    const states = Array.from(new Set(destinations.map((d) => d.state))).sort();
    let activeRegion = "All India";
    let activeState = "All";
    let searchQuery = "";
    let selectedId = "visakhapatnam";
    let osmMode = false;
    let osmMap = null;
    let osmLayerGroup = null;

    container.innerHTML = `
      <div class="pan-map-card">
        <div class="pan-map-controls">
          <div class="pan-map-regions" role="tablist" aria-label="Filter destinations by Indian region">
            ${regions
              .map(
                (r) =>
                  `<button type="button" class="pan-region-btn${r === activeRegion ? " is-active" : ""}" data-map-region="${r}" role="tab" aria-selected="${
                    r === activeRegion ? "true" : "false"
                  }">${r}</button>`
              )
              .join("")}
          </div>
          <div class="pan-map-filters-row">
            <input type="search" class="sunrise-input pan-map-search" data-map-search placeholder="Search Kochi, Gujarat, Goa, Kolkata, Guwahati, Dehradun, PIN..." aria-label="Search Pan India service destinations" />
            <select class="sunrise-input pan-map-state" data-map-state aria-label="Filter service destinations by State">
              <option value="All">All Indian States (${states.length})</option>
              ${states.map((s) => `<option value="${s}">${s}</option>`).join("")}
            </select>
            <button type="button" class="btn btn--outline-green btn--sm" data-toggle-osm>Live Street Map</button>
          </div>
        </div>

        <div class="pan-map-layout">
          <div class="pan-map-stage">
            <div class="pan-map-svg-wrap" data-svg-stage>
              <img src="${withBase("assets/images/india-coverage.svg")}" alt="Interactive India Pan-India Relocation Map" width="920" height="1045" loading="lazy" />
            </div>
            <div class="pan-map-osm-wrap" data-osm-stage hidden aria-label="Interactive OpenStreetMap Service Coverage"></div>
          </div>

          <div class="pan-map-sidebar">
            <div class="pan-dest-detail" data-dest-detail></div>
            <div class="pan-dest-chips-head">
              <strong>Filtered Locations (<span data-dest-count>${destinations.length}</span>)</strong>
              <span>Click any city to highlight &amp; quote</span>
            </div>
            <div class="pan-dest-chips" data-dest-chips></div>
          </div>
        </div>
      </div>
    `;

    const svgStage = container.querySelector("[data-svg-stage]");
    const osmStage = container.querySelector("[data-osm-stage]");
    const detailEl = container.querySelector("[data-dest-detail]");
    const chipsEl = container.querySelector("[data-dest-chips]");
    const countEl = container.querySelector("[data-dest-count]");
    const osmBtn = container.querySelector("[data-toggle-osm]");
    const searchEl = container.querySelector("[data-map-search]");
    const stateEl = container.querySelector("[data-map-state]");

    let cachedPaths = [];

    function getFiltered() {
      const q = searchQuery.trim().toLowerCase();
      return destinations.filter((d) => {
        const regOk = activeRegion === "All India" || d.region === activeRegion;
        const stOk = activeState === "All" || d.state === activeState;
        const qOk =
          !q ||
          d.name.toLowerCase().includes(q) ||
          d.state.toLowerCase().includes(q) ||
          d.region.toLowerCase().includes(q) ||
          d.pin.includes(q);
        return regOk && stOk && qOk;
      });
    }

    function renderDetail(dest) {
      if (!dest) {
        detailEl.innerHTML = `<p>No matching destination in list. Select any location on the map or use custom Pan-India enquiry in the quote form.</p>`;
        return;
      }
      const badgeCls = dest.isHeadOffice ? "pan-badge--office" : "pan-badge--dest";
      const badgeTxt = dest.isHeadOffice
        ? "Verified Head Office"
        : "Pan-India Service Destination (Not a Branch Office)";
      detailEl.innerHTML = `
        <span class="pan-badge ${badgeCls}">${badgeTxt}</span>
        <h3>${dest.label}</h3>
        <p class="pan-dest-meta">${dest.state} &bull; ${dest.region} &bull; Sample PIN: ${dest.pin} &bull; Coords: ${dest.lat.toFixed(
        4
      )}, ${dest.lng.toFixed(4)}</p>
        <p>${dest.summary}</p>
        <button type="button" class="btn btn--orange btn--full" data-dest-quote-btn="${dest.id}">Get Free Quote for ${dest.name} &rarr;</button>
      `;
      detailEl.querySelector("[data-dest-quote-btn]")?.addEventListener("click", () => prefillDestinationQuote(dest));
    }

    function renderInteractiveSvg(filtered) {
      if (!cachedPaths.length) return;
      const head = destinations.find((d) => d.isHeadOffice) || destinations[0];
      const highlightIds = new Set(filtered.map((d) => d.id));
      highlightIds.add("visakhapatnam");

      const statesMarkup = cachedPaths
        .map((p) => {
          const isAP = p.id === "INAP";
          const fill = isAP ? "#FFE7D4" : "#F3FAF8";
          const stroke = isAP ? "#E65C00" : "#003D32";
          const sw = isAP ? "1.6" : "1.05";
          return `<path id="m-${p.id}" d="${p.d}" fill="${fill}" stroke="${stroke}" stroke-opacity="0.58" stroke-width="${sw}"/>`;
        })
        .join("");

      const routesMarkup = filtered
        .filter((d) => !d.isHeadOffice)
        .map((d) => {
          const mx = (head.svgX + d.svgX) / 2 + (d.svgX < head.svgX ? -22 : 22);
          const my = (head.svgY + d.svgY) / 2 - 24;
          const isSel = d.id === selectedId;
          return `<path d="M${head.svgX} ${head.svgY} Q${mx.toFixed(1)} ${my.toFixed(1)} ${d.svgX} ${d.svgY}" fill="none" stroke="${
            isSel ? "#E65C00" : "#075447"
          }" stroke-width="${isSel ? "2.6" : "1.5"}" stroke-dasharray="${isSel ? "6 3" : "5 5"}" stroke-opacity="${
            isSel ? "0.95" : "0.42"
          }"/>`;
        })
        .join("");

      const markersMarkup = destinations
        .filter((d) => highlightIds.has(d.id))
        .map((d) => {
          const isSel = d.id === selectedId;
          const isHO = d.isHeadOffice;
          const r = isHO ? 9.5 : isSel ? 8.2 : 5.8;
          const fill = isHO || isSel ? "#E65C00" : "#003D32";
          return `<g class="pan-svg-pin${isSel ? " is-selected" : ""}" data-pin-id="${d.id}" role="button" tabindex="0" aria-label="${d.label} (${d.state})">
            ${isHO || isSel ? `<circle cx="${d.svgX}" cy="${d.svgY}" r="15" fill="#E65C00" fill-opacity="0.24"/>` : ""}
            <circle cx="${d.svgX}" cy="${d.svgY}" r="${r}" fill="${fill}" stroke="#FFFFFF" stroke-width="2.2"/>
            ${isSel || isHO || filtered.length <= 12 ? `<text x="${d.svgX}" y="${d.svgY - 12}" text-anchor="middle" font-family="Plus Jakarta Sans, Inter, sans-serif" font-size="11.5" font-weight="800" fill="#002C25" stroke="#FFFFFF" stroke-width="3" paint-order="stroke">${d.name}</text>` : ""}
          </g>`;
        })
        .join("");

      svgStage.innerHTML = `
        <svg viewBox="45 80 860 895" class="pan-india-svg" role="img" aria-label="Interactive Pan India Relocation Coverage Map">
          <rect x="45" y="80" width="860" height="895" rx="18" fill="#F7FAF9"/>
          ${statesMarkup}
          ${routesMarkup}
          ${markersMarkup}
        </svg>
        <div class="pan-map-svg-caption">Visakhapatnam = Verified Head Office &bull; Green/Orange Dots = Pan India Delivery Destinations &bull; Boundary: Simplemaps</div>
      `;

      svgStage.querySelectorAll("[data-pin-id]").forEach((g) => {
        const selectPin = () => {
          selectedId = g.getAttribute("data-pin-id") || "visakhapatnam";
          renderAll();
        };
        g.addEventListener("click", selectPin);
        g.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            selectPin();
          }
        });
      });
    }

    async function renderOsmLayer(filtered) {
      if (!osmMode) return;
      osmStage.innerHTML = `<div class="map-picker__loading">Loading interactive OpenStreetMap coverage...</div>`;
      try {
        const L = await ensureLeaflet();
        osmStage.innerHTML = `<div class="pan-osm-canvas" style="width:100%;height:100%;min-height:400px;"></div>`;
        const el = osmStage.querySelector(".pan-osm-canvas");
        osmMap = L.map(el, { center: [22.2, 79.2], zoom: 4.5, zoomControl: true });
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 18,
          attribution: "&copy; OpenStreetMap contributors",
        }).addTo(osmMap);
        osmLayerGroup = L.layerGroup().addTo(osmMap);

        const list = filtered.length ? filtered : destinations;
        const pts = [];
        list.forEach((d) => {
          pts.push([d.lat, d.lng]);
          const marker = L.circleMarker([d.lat, d.lng], {
            radius: d.isHeadOffice ? 9 : d.id === selectedId ? 8 : 6,
            color: "#FFFFFF",
            weight: 2,
            fillColor: d.isHeadOffice || d.id === selectedId ? "#E65C00" : "#003D32",
            fillOpacity: 0.95,
          }).addTo(osmLayerGroup);
          marker.bindTooltip(`${d.label}${d.isHeadOffice ? " (Head Office)" : ""}`);
          marker.on("click", () => {
            selectedId = d.id;
            renderAll();
          });
        });
        if (pts.length > 1) {
          osmMap.fitBounds(pts, { padding: [26, 26], maxZoom: 7 });
        }
      } catch {
        osmMode = false;
        osmStage.hidden = true;
        svgStage.hidden = false;
        osmBtn.textContent = "Live Street Map";
      }
    }

    function renderAll() {
      const filtered = getFiltered();
      if (!filtered.some((d) => d.id === selectedId) && filtered.length) {
        selectedId = filtered[0].id;
      }
      const chosen = destinations.find((d) => d.id === selectedId) || filtered[0];

      if (countEl) countEl.textContent = String(filtered.length);
      renderDetail(chosen);

      chipsEl.innerHTML = filtered
        .map(
          (d) =>
            `<button type="button" class="pan-chip${d.id === selectedId ? " is-active" : ""}${
              d.isHeadOffice ? " is-head-office" : ""
            }" data-chip-id="${d.id}">${d.name}${d.isHeadOffice ? " ★" : ""}</button>`
        )
        .join("");
      chipsEl.querySelectorAll("[data-chip-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedId = btn.getAttribute("data-chip-id") || "visakhapatnam";
          renderAll();
        });
      });

      renderInteractiveSvg(filtered);
      if (osmMode && osmMap && osmLayerGroup) {
        osmLayerGroup.clearLayers();
        const L = window.L;
        if (L) {
          filtered.forEach((d) => {
            const marker = L.circleMarker([d.lat, d.lng], {
              radius: d.isHeadOffice ? 9 : d.id === selectedId ? 8 : 6,
              color: "#FFFFFF",
              weight: 2,
              fillColor: d.isHeadOffice || d.id === selectedId ? "#E65C00" : "#003D32",
              fillOpacity: 0.95,
            }).addTo(osmLayerGroup);
            marker.bindTooltip(`${d.label}${d.isHeadOffice ? " (Head Office)" : ""}`);
            marker.on("click", () => {
              selectedId = d.id;
              renderAll();
            });
          });
        }
      }
    }

    container.querySelectorAll("[data-map-region]").forEach((btn) => {
      btn.addEventListener("click", () => {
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
      activeState = stateEl.value || "All";
      renderAll();
    });

    searchEl.addEventListener("input", () => {
      searchQuery = searchEl.value || "";
      renderAll();
    });

    osmBtn.addEventListener("click", () => {
      osmMode = !osmMode;
      svgStage.hidden = osmMode;
      osmStage.hidden = !osmMode;
      osmBtn.textContent = osmMode ? "Geographic Map" : "Live Street Map";
      if (osmMode) renderOsmLayer(getFiltered());
    });

    const loadPathsOnce = () => {
      fetchIndiaPaths().then((paths) => {
        if (paths.length) {
          cachedPaths = paths;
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
        { rootMargin: "200px" }
      );
      io.observe(container);
    } else {
      loadPathsOnce();
    }

    renderAll();
  }

  window.SatokiaMaps = {
    openLocationPicker,
    searchIndiaNominatim,
    reverseGeocodeIndia,
    prefillDestinationQuote,
    initAll() {
      document.querySelectorAll("[data-india-coverage-map]").forEach(initCoverageMapInstance);
    },
  };
})();
