/**
 * Satokia Cargo Packers & Movers — Centralized Quotation Validation,
 * Location Autocomplete, Geolocation & Universal WhatsApp Integration
 */
(function () {
  "use strict";

  const cfg = window.SATOKIA_CONFIG;

  function normalizeIndianMobile(raw) {
    let digits = String(raw || "").replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) {
      digits = digits.slice(2);
    } else if (digits.length === 11 && digits.startsWith("0")) {
      digits = digits.slice(1);
    }
    return digits;
  }

  function isValidIndianMobile(raw) {
    return /^[6-9]\d{9}$/.test(normalizeIndianMobile(raw));
  }

  const HOUSEHOLD_RELEVANT_SERVICES = new Set([
    "Household Shifting",
    "Home Shifting",
    "Office Relocation",
    "Packing and Moving",
    "Packing & Moving",
    "Loading and Unloading",
    "Loading & Unloading",
    "Local Shifting",
    "Domestic Relocation",
    "All India Transportation",
    "Defence & Government Relocation",
    "Coast Guard Relocation",
    "Other Requirements",
  ]);

  function isPetServiceName(svc) {
    return /pet/i.test(String(svc || ""));
  }

  function buildMapPinLink(coords) {
    if (!coords || !/^-?\d+\.\d+,\s*-?\d+\.\d+$/.test(String(coords).trim())) return "";
    return `https://www.google.com/maps?q=${encodeURIComponent(String(coords).replace(/\s+/g, ""))}`;
  }

  function buildWhatsAppMessage(data) {
    const selectedList = String(data.serviceType || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const isPetMove = selectedList.some(isPetServiceName);
    const pickupMap = buildMapPinLink(data.pickupCoords);
    const dropMap = buildMapPinLink(data.dropCoords);

    if (isPetMove) {
      const lines = [
        "Hello Satokia Cargo Packers & Movers,",
        "I would like to request a free relocation quotation.",
        "",
        `Customer Name: ${data.name || "-"}`,
        `Mobile Number: ${data.mobile || "-"}`,
        `Customer Category: ${data.customerCategory || "General Customer"}`,
        `Selected Services: ${data.serviceType || "Pet Relocation"}`,
        `Pickup Location: ${data.pickup || "-"}`,
      ];
      if (pickupMap) lines.push(`Pickup Map Pin: ${pickupMap}`);
      lines.push(`Drop Location: ${data.drop || "-"}`);
      if (dropMap) lines.push(`Drop Map Pin: ${dropMap}`);
      lines.push(`Expected Moving Date: ${data.shiftingDate || "Flexible / To be discussed"}`);
      if (data.propertySize) {
        lines.push(`Property Size: ${data.propertySize}`);
      }
      if (data.selectedItems) {
        lines.push(`Household Items & Qty: ${data.selectedItems}`);
      }
      lines.push(
        "",
        "Pet Details:",
        `Pet Type: ${data.petType || "Not specified"}`,
        `Breed: ${data.petBreed || "Not specified"}`,
        `Number of Pets: ${data.petCount || "1"}`,
        `Age: ${data.petAge || "Not specified"}`,
        `Approximate Weight: ${data.petWeight || "Not specified"}`,
        `Travel Crate Available: ${data.petCrate || "Not Sure"}`,
        `Special Requirements: ${data.petCareNotes || "None"}`
      );
      if (data.extraPetsDetails) {
        lines.push(`Additional Pets Details: ${data.extraPetsDetails}`);
      }
      lines.push(
        "",
        `Additional Requirements: ${data.requirements || "None"}`,
        `Enquiry Source: ${data.source || document.title || "Website Enquiry"}`,
        "",
        "Please share the available transportation arrangements and quotation."
      );
      return lines.join("\n");
    }

    const lines = [
      "*NEW WEBSITE ENQUIRY*",
      "",
      "*SATOKIA CARGO PACKERS & MOVERS*",
      "",
      `Name: ${data.name || "-"}`,
      `Mobile: ${data.mobile || "-"}`,
      `Customer Type: ${data.customerCategory || "General Customer"}`,
      `Shifting Services: ${data.serviceType || "-"}`,
      `Pickup Location: ${data.pickup || "-"}`,
    ];
    if (pickupMap) lines.push(`Pickup Map Pin: ${pickupMap}`);
    lines.push(`Drop Location: ${data.drop || "-"}`);
    if (dropMap) lines.push(`Drop Map Pin: ${dropMap}`);
    lines.push(`Shifting Date: ${data.shiftingDate || "Flexible / To be discussed"}`);
    if (data.propertySize) {
      lines.push(`Property Size: ${data.propertySize}`);
    }
    if (data.selectedItems) {
      lines.push(`Household Items & Qty: ${data.selectedItems}`);
    }
    lines.push(
      `Additional Requirements: ${data.requirements || "None"}`,
      `Enquiry Source: ${data.source || document.title || "Website Enquiry"}`,
      "",
      "Please contact me with a moving quotation."
    );
    return lines.join("\n");
  }

  function buildWhatsAppUrl(message) {
    const phone = cfg.business.whatsappNumber || "919573799672";
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  async function fetchLocationSuggestions(query) {
    if (window.SatokiaMaps?.searchIndiaNominatim) {
      return window.SatokiaMaps.searchIndiaNominatim(query);
    }
    const clean = String(query || "").trim();
    if (clean.length < 2) return [];
    const localMatches = (cfg.locationProvider?.localSuggestions || [])
      .filter((item) => item.toLowerCase().includes(clean.toLowerCase()))
      .map((item) => ({ displayName: item }));

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3200);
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
      if (!res.ok) return localMatches.slice(0, 6);
      const results = await res.json();
      const apiItems = Array.isArray(results)
        ? results
            .filter((r) => r.display_name)
            .map((r) => ({
              displayName: r.display_name,
              lat: Number(r.lat),
              lng: Number(r.lon),
            }))
        : [];
      const seen = new Set();
      return [...localMatches, ...apiItems]
        .filter((it) => {
          const k = it.displayName.toLowerCase();
          if (seen.has(k)) return false;
          seen.add(k);
          return true;
        })
        .slice(0, 6);
    } catch {
      return localMatches.slice(0, 6);
    }
  }

  const registeredAutocompleteFields = [];
  let docAutocompleteBound = false;

  function ensureDocAutocompleteDismiss() {
    if (docAutocompleteBound || typeof document.addEventListener !== "function") return;
    docAutocompleteBound = true;
    document.addEventListener("click", (e) => {
      registeredAutocompleteFields.forEach(({ inputEl, listEl, closeList }) => {
        if (!inputEl.contains(e.target) && !listEl.contains(e.target)) {
          closeList();
        }
      });
    });
  }

  function attachLocationAutocomplete(inputEl, listEl) {
    if (!inputEl || !listEl) return;
    let debounceTimer = null;

    function closeList() {
      listEl.innerHTML = "";
      listEl.hidden = true;
      inputEl.setAttribute("aria-expanded", "false");
    }

    function renderList(items) {
      if (!items.length) {
        closeList();
        return;
      }
      listEl.innerHTML = "";
      items.forEach((rawItem) => {
        const isObj = typeof rawItem === "object" && rawItem !== null;
        const label = isObj ? rawItem.displayName : String(rawItem || "");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "autocomplete-item";
        btn.setAttribute("role", "option");
        btn.textContent = label;
        btn.addEventListener("click", () => {
          inputEl.value = label;
          if (isObj && Number.isFinite(rawItem.lat) && Number.isFinite(rawItem.lng)) {
            inputEl.dataset.lat = String(Number(rawItem.lat).toFixed(5));
            inputEl.dataset.lng = String(Number(rawItem.lng).toFixed(5));
            inputEl.dataset.pinnedAddress = label;
          } else {
            delete inputEl.dataset.lat;
            delete inputEl.dataset.lng;
            delete inputEl.dataset.pinnedAddress;
          }
          inputEl.closest(".icon-input-wrap")?.classList.remove("has-error");
          closeList();
          inputEl.dispatchEvent(new Event("input", { bubbles: true }));
        });
        listEl.appendChild(btn);
      });
      listEl.hidden = false;
      inputEl.setAttribute("aria-expanded", "true");
    }

    inputEl.addEventListener("input", () => {
      if (inputEl.dataset.pinnedAddress && inputEl.value.trim() !== inputEl.dataset.pinnedAddress) {
        delete inputEl.dataset.lat;
        delete inputEl.dataset.lng;
        delete inputEl.dataset.pinnedAddress;
      }
      clearTimeout(debounceTimer);
      const q = inputEl.value.trim();
      if (q.length < 2) {
        closeList();
        return;
      }
      debounceTimer = setTimeout(async () => {
        const suggestions = await fetchLocationSuggestions(q);
        if (document.activeElement === inputEl) renderList(suggestions);
      }, 240);
    });

    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeList();
    });

    registeredAutocompleteFields.push({ inputEl, listEl, closeList });
    ensureDocAutocompleteDismiss();
  }

  function attachCurrentLocationButton(btnEl, inputEl, statusEl) {
    if (!btnEl || !inputEl) return;

    btnEl.addEventListener("click", () => {
      if (!navigator.geolocation) {
        if (statusEl) {
          statusEl.textContent = "Location unavailable. Please enter pickup location manually.";
        }
        return;
      }

      btnEl.classList.add("is-loading");
      btnEl.disabled = true;
      if (statusEl) statusEl.textContent = "Detecting current location...";

      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
          try {
            const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=16&addressdetails=1`;
            const res = await fetch(url, { headers: { Accept: "application/json" } });
            if (res.ok) {
              const json = await res.json();
              const addr = json.address || {};
              const parts = [
                addr.suburb || addr.neighbourhood || addr.road,
                addr.city || addr.town || addr.village || addr.state_district,
                addr.state,
                addr.postcode,
              ].filter(Boolean);
              const resolved = parts.length ? parts.join(", ") : json.display_name || "";
              inputEl.value = resolved;
              inputEl.dataset.lat = latitude.toFixed(5);
              inputEl.dataset.lng = longitude.toFixed(5);
              inputEl.dataset.pinnedAddress = resolved;
              inputEl.closest(".icon-input-wrap")?.classList.remove("has-error");
              if (statusEl) statusEl.textContent = `Current location pinned (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`;
            } else {
              throw new Error("Reverse geocode error");
            }
          } catch {
            const fallbackLabel = `Location (${latitude.toFixed(4)}, ${longitude.toFixed(4)})`;
            inputEl.value = fallbackLabel;
            inputEl.dataset.lat = latitude.toFixed(5);
            inputEl.dataset.lng = longitude.toFixed(5);
            inputEl.dataset.pinnedAddress = fallbackLabel;
            if (statusEl) statusEl.textContent = "Coordinates filled — refine city or locality if needed.";
          } finally {
            btnEl.classList.remove("is-loading");
            btnEl.disabled = false;
          }
        },
        () => {
          btnEl.classList.remove("is-loading");
          btnEl.disabled = false;
          if (statusEl) {
            statusEl.textContent = "Location access denied. Please type pickup location manually.";
          }
        },
        { enableHighAccuracy: true, timeout: 9000, maximumAge: 60000 }
      );
    });
  }

  function setMinDateToday(dateInput) {
    if (!dateInput) return;
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  function initQuoteForm(form) {
    if (!form) return;

    let isSubmitting = false;
    let formStartTracked = false;
    let manualServiceToggled = false;
    const defaultService = form.dataset.defaultService || "";
    const defaultCategory = form.dataset.defaultCategory || "";
    const requireDate = form.dataset.requireDate === "true";
    const formSource = form.dataset.formSource || document.title || "Website Form";

    const serviceSelect = form.querySelector('select[name="serviceType"]');
    const categorySelect = form.querySelector('select[name="customerCategory"]');
    const dateInput = form.querySelector('input[name="shiftingDate"]');

    form.addEventListener(
      "focusin",
      () => {
        if (!formStartTracked) {
          formStartTracked = true;
          window.SatokiaTrack?.("quote_form_start", { form_source: formSource });
        }
      },
      { passive: true }
    );

    // Multi-Service Selector Controller (Hero Main Enquiry Form)
    const multiSvcWrap = form.querySelector("[data-multi-service]");
    const multiSvcToggle = multiSvcWrap?.querySelector("[data-multi-service-toggle]");
    const multiSvcLabel = multiSvcWrap?.querySelector("[data-multi-service-label]");
    const multiSvcPanel = multiSvcWrap?.querySelector("[data-multi-service-panel]");
    const multiSvcHidden = multiSvcWrap?.querySelector('input[name="serviceType"]');
    const multiSvcChips = multiSvcWrap?.querySelector("[data-multi-service-chips]");
    const multiSvcCheckboxes = multiSvcWrap ? Array.from(multiSvcWrap.querySelectorAll('input[type="checkbox"]')) : [];

    function syncMultiServiceUI() {
      if (!multiSvcWrap) return;
      const chosen = multiSvcCheckboxes.filter((cb) => cb.checked).map((cb) => cb.value);
      if (multiSvcHidden) multiSvcHidden.value = chosen.join(", ");
      if (multiSvcLabel) {
        if (!chosen.length) {
          multiSvcLabel.textContent = "Select Shifting Services (1 or more)";
          multiSvcLabel.classList.add("is-placeholder");
        } else if (chosen.length === 1) {
          multiSvcLabel.textContent = chosen[0];
          multiSvcLabel.classList.remove("is-placeholder");
        } else {
          multiSvcLabel.textContent = `${chosen.length} Services Selected`;
          multiSvcLabel.classList.remove("is-placeholder");
        }
      }
      if (multiSvcChips) {
        multiSvcChips.hidden = chosen.length === 0;
        multiSvcChips.innerHTML = chosen
          .map(
            (val) =>
              `<span class="form-chip">${val}<button type="button" class="form-chip__remove" data-remove-svc="${val}" aria-label="Remove ${val}">&times;</button></span>`
          )
          .join("");
        multiSvcChips.querySelectorAll("[data-remove-svc]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const targetVal = btn.getAttribute("data-remove-svc");
            const cb = multiSvcCheckboxes.find((box) => box.value === targetVal);
            if (cb) cb.checked = false;
            syncMultiServiceUI();
          });
        });
      }
      if (chosen.length) {
        multiSvcWrap.querySelector(".icon-input-wrap")?.classList.remove("has-error");
        const err = form.querySelector('[data-error-for="serviceType"]');
        if (err) err.textContent = "";
      }
    }

    if (multiSvcWrap && multiSvcToggle && multiSvcPanel) {
      multiSvcToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = multiSvcPanel.hidden;
        multiSvcPanel.hidden = !willOpen;
        multiSvcToggle.setAttribute("aria-expanded", String(willOpen));
      });
      multiSvcCheckboxes.forEach((cb) => cb.addEventListener("change", syncMultiServiceUI));
      document.addEventListener("click", (e) => {
        if (!multiSvcWrap.contains(e.target) && !multiSvcPanel.hidden) {
          multiSvcPanel.hidden = true;
          multiSvcToggle.setAttribute("aria-expanded", "false");
        }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !multiSvcPanel.hidden) {
          multiSvcPanel.hidden = true;
          multiSvcToggle.setAttribute("aria-expanded", "false");
        }
      });
      syncMultiServiceUI();
    }

    // Sunrise-style Selectable Multi-Service Chip Cards + Conditional Sections (Pet & Household)
    const svcCardsWrap = form.querySelector("[data-service-cards]");
    const svcCards = svcCardsWrap ? Array.from(svcCardsWrap.querySelectorAll("[data-service-card]")) : [];
    const svcCardsHidden = svcCardsWrap?.querySelector('input[name="serviceType"]');

    const petSection = form.querySelector("[data-pet-section]");
    const popupPetQuick = form.querySelector("[data-popup-pet-quick]");
    const householdOnlyNodes = Array.from(form.querySelectorAll("[data-household-only]"));
    const petCountEl = form.querySelector('select[name="petCount"]');
    const extraPetsWrap = form.querySelector("[data-extra-pets-wrap]");
    let wasPetActive = false;

    function getSelectedServicesArray() {
      if (svcCardsWrap && svcCards.length) {
        return svcCards
          .filter((btn) => btn.classList.contains("is-selected"))
          .map((btn) => btn.getAttribute("data-service-card") || "")
          .filter(Boolean);
      }
      if (multiSvcWrap) {
        return multiSvcCheckboxes.filter((cb) => cb.checked).map((cb) => cb.value);
      }
      if (serviceSelect && serviceSelect.value) {
        return [serviceSelect.value];
      }
      return [];
    }

    function syncExtraPetsRow() {
      if (!extraPetsWrap || !petCountEl) return;
      const val = String(petCountEl.value || "1");
      const multi = val === "4+" || (parseInt(val, 10) || 1) > 1;
      extraPetsWrap.hidden = !multi;
    }

    function syncConditionalSections(emitAnalytics) {
      const selected = getSelectedServicesArray();
      const hasPet = selected.some(isPetServiceName);
      const hasHouseholdService =
        selected.length === 0 || selected.some((s) => HOUSEHOLD_RELEVANT_SERVICES.has(s));

      if (petSection) {
        petSection.hidden = !hasPet;
      }
      if (popupPetQuick) {
        popupPetQuick.hidden = !hasPet;
      }
      householdOnlyNodes.forEach((node) => {
        node.hidden = !hasHouseholdService;
      });
      syncExtraPetsRow();

      if (emitAnalytics && hasPet && !wasPetActive) {
        window.SatokiaTrack?.("pet_relocation_select", { source: formSource });
      }
      wasPetActive = hasPet;
    }

    petCountEl?.addEventListener("change", syncExtraPetsRow);

    function syncServiceCardsUI(emitAnalytics) {
      if (!svcCardsWrap) return;
      const active = svcCards
        .filter((btn) => btn.classList.contains("is-selected"))
        .map((btn) => btn.getAttribute("data-service-card") || "");
      if (svcCardsHidden) svcCardsHidden.value = active.join(", ");
      svcCards.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.classList.contains("is-selected")));
      });
      if (active.length) {
        const err = form.querySelector('[data-error-for="serviceType"]');
        if (err) err.textContent = "";
      }
      syncConditionalSections(Boolean(emitAnalytics));
    }

    if (svcCardsWrap && svcCards.length) {
      svcCards.forEach((btn) => {
        btn.addEventListener("click", () => {
          const isOn = btn.classList.contains("is-selected");
          const activeCount = svcCards.filter((b) => b.classList.contains("is-selected")).length;
          if (isOn && activeCount <= 1) return;
          manualServiceToggled = true;
          btn.classList.toggle("is-selected");
          syncServiceCardsUI(true);
          window.SatokiaTrack?.("service_select", {
            service_name: btn.getAttribute("data-service-card") || "Service",
            selected: String(btn.classList.contains("is-selected")),
          });
        });
      });
      syncServiceCardsUI(false);
    }

    if (serviceSelect) {
      serviceSelect.addEventListener("change", () => {
        syncConditionalSections(true);
        if (serviceSelect.value) {
          window.SatokiaTrack?.("service_select", {
            service_name: serviceSelect.value,
            selected: "true",
          });
        }
      });
    }

    // Collapsible Additional Moving Details section
    const extraWrap = form.querySelector("[data-extra-details]");
    const extraToggle = extraWrap?.querySelector("[data-extra-details-toggle]");
    const extraPanel = extraWrap?.querySelector("[data-extra-details-panel]");
    const extraClose = extraWrap?.querySelector("[data-extra-details-close]");

    function setExtraDetailsOpen(open) {
      if (!extraWrap || !extraToggle || !extraPanel) return;
      extraPanel.hidden = !open;
      extraToggle.setAttribute("aria-expanded", String(open));
      extraWrap.classList.toggle("is-expanded", open);
    }

    if (extraWrap && extraToggle && extraPanel) {
      extraToggle.addEventListener("click", () => setExtraDetailsOpen(extraPanel.hidden));
      extraClose?.addEventListener("click", () => {
        setExtraDetailsOpen(false);
        extraToggle.focus();
      });
    }

    // Expose helper for smooth-scroll CTA preselection & popup draft transfer
    const serviceAliases = {
      "Household Shifting": "Home Shifting",
      "Packing & Moving": "Packing and Moving",
      "Loading & Unloading": "Loading and Unloading",
      "Local & All India Relocation": "Household Shifting",
      "All India Transportation": "Household Shifting",
    };

    form._setSelectedService = function (svcName, opts) {
      if (!svcName) return;
      const options = opts || {};
      const normalized = serviceAliases[svcName] || svcName;
      if (svcCardsWrap && svcCards.length) {
        const matchBtn = svcCards.find((b) => {
          const v = b.getAttribute("data-service-card") || "";
          return (
            v.toLowerCase() === svcName.toLowerCase() ||
            v.toLowerCase() === normalized.toLowerCase() ||
            (svcName === "Home Shifting" && v === "Household Shifting")
          );
        });
        if (matchBtn) {
          if (options.exclusive || !manualServiceToggled) {
            svcCards.forEach((b) => b.classList.remove("is-selected"));
          }
          matchBtn.classList.add("is-selected");
          syncServiceCardsUI(true);
        }
      } else if (multiSvcWrap) {
        const match = multiSvcCheckboxes.find(
          (cb) => cb.value === svcName || cb.value === normalized
        );
        if (match) {
          match.checked = true;
          syncMultiServiceUI();
        }
      } else if (serviceSelect) {
        const matchOpt = Array.from(serviceSelect.options).find(
          (o) =>
            o.value.toLowerCase() === svcName.toLowerCase() ||
            o.value.toLowerCase() === normalized.toLowerCase()
        );
        if (matchOpt) serviceSelect.value = matchOpt.value;
      }
      syncConditionalSections(false);
    };

    form._applyDraftData = function (draft) {
      if (!draft || typeof draft !== "object") return;
      [
        "name",
        "mobile",
        "customerCategory",
        "pickup",
        "drop",
        "shiftingDate",
        "propertySize",
        "requirements",
        "petType",
        "petCrate",
      ].forEach((field) => {
        if (draft[field] && form.elements[field] && !form.elements[field].value) {
          form.elements[field].value = draft[field];
        } else if (draft[field] && field === "customerCategory" && form.elements[field]) {
          form.elements[field].value = draft[field];
        }
      });
      if (draft.pickupLat && draft.pickupLng && form.elements.pickup) {
        form.elements.pickup.dataset.lat = draft.pickupLat;
        form.elements.pickup.dataset.lng = draft.pickupLng;
        form.elements.pickup.dataset.pinnedAddress = draft.pickup || "";
      }
      if (draft.dropLat && draft.dropLng && form.elements.drop) {
        form.elements.drop.dataset.lat = draft.dropLat;
        form.elements.drop.dataset.lng = draft.dropLng;
        form.elements.drop.dataset.pinnedAddress = draft.drop || "";
      }
      if (draft.serviceType) {
        form._setSelectedService(draft.serviceType, { exclusive: true });
      }
      syncConditionalSections(false);
    };

    // Expandable Household Item & Quantity Builder (Collapsed by default)
    const itemBuilder = form.querySelector("[data-item-builder]");
    const itemsToggle = itemBuilder?.querySelector("[data-items-toggle]");
    const itemsPanel = itemBuilder?.querySelector("[data-items-panel]");
    const itemsCountBadge = itemBuilder?.querySelector("[data-items-count]");
    const itemSelect = itemBuilder?.querySelector("[data-item-select]");
    const itemSearch = itemBuilder?.querySelector("[data-item-search]");
    const customItemWrap = itemBuilder?.querySelector("[data-custom-item-wrap]");
    const customItemInput = itemBuilder?.querySelector("[data-custom-item-input]");
    const itemQtySelect = itemBuilder?.querySelector("[data-item-qty]");
    const addItemBtn = itemBuilder?.querySelector("[data-add-item-btn]");
    const itemChipsWrap = itemBuilder?.querySelector("[data-item-chips]");
    const selectedItemsList = [];

    if (itemSearch && itemSelect) {
      const baseOptions = Array.from(itemSelect.options).map((o) => ({
        value: o.value,
        text: o.textContent || o.value,
      }));
      itemSearch.addEventListener("input", () => {
        const q = itemSearch.value.trim().toLowerCase();
        const prev = itemSelect.value;
        itemSelect.innerHTML = "";
        baseOptions
          .filter(
            (opt) =>
              !q ||
              opt.value === "" ||
              opt.value === "Other / Custom Item" ||
              opt.text.toLowerCase().includes(q)
          )
          .forEach((opt) => {
            const optionEl = document.createElement("option");
            optionEl.value = opt.value;
            optionEl.textContent = opt.text;
            itemSelect.appendChild(optionEl);
          });
        if (prev && Array.from(itemSelect.options).some((o) => o.value === prev)) {
          itemSelect.value = prev;
        }
      });
    }

    function escapeHtml(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function toggleCustomItemVisibility() {
      if (!customItemWrap || !itemSelect) return;
      const isCustom = itemSelect.value === "Other / Custom Item" || itemSelect.value === "Custom Item";
      customItemWrap.hidden = !isCustom;
      if (isCustom) customItemInput?.focus();
    }

    function syncItemsBadge() {
      if (!itemsCountBadge) return;
      const total = selectedItemsList.reduce((acc, entry) => acc + (parseInt(entry.qty, 10) || 1), 0);
      itemsCountBadge.textContent = String(total);
      itemsCountBadge.hidden = total === 0;
    }

    function renderSelectedItems() {
      syncItemsBadge();
      if (!itemChipsWrap) return;
      itemChipsWrap.hidden = selectedItemsList.length === 0;
      itemChipsWrap.innerHTML = selectedItemsList
        .map((entry, idx) => {
          const numericQty = parseInt(entry.qty, 10);
          const displayQty = Number.isFinite(numericQty) ? numericQty : entry.qty;
          return `
            <div class="item-chip-row">
              <span class="item-chip-row__name">${escapeHtml(entry.item)}</span>
              <div class="item-chip-row__controls">
                <button type="button" class="item-qty-step" data-item-dec="${idx}" aria-label="Decrease quantity of ${escapeHtml(entry.item)}">&minus;</button>
                <span class="item-chip-row__qty" aria-label="Quantity">${escapeHtml(displayQty)}</span>
                <button type="button" class="item-qty-step" data-item-inc="${idx}" aria-label="Increase quantity of ${escapeHtml(entry.item)}">+</button>
                <button type="button" class="form-chip__remove" data-remove-item-idx="${idx}" aria-label="Remove ${escapeHtml(entry.item)}">&times;</button>
              </div>
            </div>
          `;
        })
        .join("");

      itemChipsWrap.querySelectorAll("[data-item-dec]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.getAttribute("data-item-dec"));
          const target = selectedItemsList[i];
          if (!target) return;
          const n = parseInt(target.qty, 10) || 1;
          if (n > 1) target.qty = String(n - 1);
          else selectedItemsList.splice(i, 1);
          renderSelectedItems();
        });
      });

      itemChipsWrap.querySelectorAll("[data-item-inc]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.getAttribute("data-item-inc"));
          const target = selectedItemsList[i];
          if (!target) return;
          const n = parseInt(target.qty, 10) || 1;
          target.qty = String(Math.min(99, n + 1));
          renderSelectedItems();
        });
      });

      itemChipsWrap.querySelectorAll("[data-remove-item-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.getAttribute("data-remove-item-idx"));
          if (!Number.isNaN(i)) selectedItemsList.splice(i, 1);
          renderSelectedItems();
        });
      });
    }

    if (itemsToggle && itemsPanel) {
      itemsToggle.addEventListener("click", () => {
        const willOpen = itemsPanel.hidden;
        itemsPanel.hidden = !willOpen;
        itemsToggle.setAttribute("aria-expanded", String(willOpen));
        itemBuilder?.classList.toggle("is-expanded", willOpen);
      });
    }

    if (itemBuilder && itemSelect && itemQtySelect && addItemBtn) {
      const qtyMinusBtn = itemBuilder.querySelector("[data-qty-minus]");
      const qtyPlusBtn = itemBuilder.querySelector("[data-qty-plus]");

      function adjustPendingQty(delta) {
        if (!itemQtySelect) return;
        const curr = parseInt(itemQtySelect.value, 10) || 1;
        const next = Math.max(1, Math.min(99, curr + delta));
        if (itemQtySelect.tagName === "SELECT") {
          const matchOpt = Array.from(itemQtySelect.options).find((o) => parseInt(o.value, 10) === next);
          if (matchOpt) itemQtySelect.value = matchOpt.value;
          else if (delta > 0) itemQtySelect.value = itemQtySelect.options[itemQtySelect.options.length - 1].value;
          else itemQtySelect.value = "1";
        } else {
          itemQtySelect.value = String(next);
        }
      }

      qtyMinusBtn?.addEventListener("click", () => adjustPendingQty(-1));
      qtyPlusBtn?.addEventListener("click", () => adjustPendingQty(1));

      itemSelect.addEventListener("change", toggleCustomItemVisibility);

      addItemBtn.addEventListener("click", () => {
        const rawSelect = (itemSelect.value || "").trim();
        const isCustom = rawSelect === "Other / Custom Item" || rawSelect === "Custom Item";
        const item = isCustom ? (customItemInput?.value || "").trim() : rawSelect;
        const qty = (itemQtySelect.value || "1").trim();
        if (!item) {
          if (isCustom && customItemInput) customItemInput.focus();
          else itemSelect.focus();
          return;
        }
        const existing = selectedItemsList.find((x) => x.item.toLowerCase() === item.toLowerCase());
        if (existing) {
          const sum = (parseInt(existing.qty, 10) || 1) + (parseInt(qty, 10) || 1);
          existing.qty = String(Math.min(99, sum));
        } else {
          selectedItemsList.push({ item, qty });
        }
        itemSelect.value = "";
        if (itemSearch) {
          itemSearch.value = "";
          itemSearch.dispatchEvent(new Event("input"));
        }
        if (customItemInput) customItemInput.value = "";
        if (customItemWrap) customItemWrap.hidden = true;
        itemQtySelect.value = "1";
        renderSelectedItems();
      });
    }

    if (defaultService && serviceSelect && !serviceSelect.value) {
      serviceSelect.value = defaultService;
    }
    if (defaultCategory && categorySelect && !categorySelect.value) {
      categorySelect.value = defaultCategory;
    }
    setMinDateToday(dateInput);
    syncConditionalSections(false);

    // Restore pending draft if transferred from popup to detailed main form
    if (form.id === "mainQuoteForm") {
      try {
        const rawPendingDraft = sessionStorage.getItem("satokia_pending_detailed_quote");
        if (rawPendingDraft) {
          sessionStorage.removeItem("satokia_pending_detailed_quote");
          form._applyDraftData(JSON.parse(rawPendingDraft));
        }
      } catch {
        // Ignore storage restrictions
      }
    }

    form.querySelectorAll("[data-autocomplete-field]").forEach((wrapper) => {
      attachLocationAutocomplete(
        wrapper.querySelector("input"),
        wrapper.querySelector(".autocomplete-list")
      );
    });

    const pickupInput = form.querySelector('input[name="pickup"]');
    const dropInput = form.querySelector('input[name="drop"]');
    if (pickupInput && (!pickupInput.placeholder || pickupInput.placeholder === "Pickup Location" || pickupInput.placeholder === "Pickup Area / City")) {
      pickupInput.placeholder = "Pickup City, State, Locality or PIN (All India)";
    }
    if (dropInput && (!dropInput.placeholder || dropInput.placeholder === "Drop Location" || dropInput.placeholder === "Destination Area / City")) {
      dropInput.placeholder = "Drop City, State, Locality or PIN (All India)";
    }

    function ensureFieldMapControls(inputEl, mode) {
      if (!inputEl) return;
      const fieldWrap = inputEl.closest(".form-field");
      if (!fieldWrap) return;
      let existingBtn = fieldWrap.querySelector(`[data-map-pick="${mode}"]`);
      if (!existingBtn) {
        const bar = document.createElement("div");
        bar.className = "loc-inline-tools";
        bar.innerHTML = `<button type="button" class="loc-mini-btn" data-map-pick="${mode}" title="Select ${mode} location on interactive India map"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21 3 6"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg><span>Select on Map</span></button>`;
        if (mode === "drop" && !fieldWrap.querySelector("[data-gps-hint]")) {
          const hintSpan = document.createElement("span");
          hintSpan.className = "field-hint";
          hintSpan.setAttribute("data-gps-hint", "");
          bar.appendChild(hintSpan);
        }
        const errNode = fieldWrap.querySelector(".field-error");
        if (errNode) fieldWrap.insertBefore(bar, errNode);
        else fieldWrap.appendChild(bar);
        existingBtn = bar.querySelector(`[data-map-pick="${mode}"]`);
      }
      if (existingBtn && !existingBtn.dataset.boundMap) {
        existingBtn.dataset.boundMap = "1";
        existingBtn.addEventListener("click", () => {
          window.SatokiaMaps?.openLocationPicker(inputEl, mode, existingBtn);
        });
      }
    }

    ensureFieldMapControls(pickupInput, "pickup");
    ensureFieldMapControls(dropInput, "drop");

    const dropField = dropInput?.closest(".form-field");
    if (pickupInput && dropInput && dropField && !form.querySelector("[data-swap-locations]")) {
      const swapWrap = document.createElement("div");
      swapWrap.className = "swap-row-tool";
      swapWrap.innerHTML = `<button type="button" class="swap-locations-btn" data-swap-locations title="Swap Pickup and Drop Locations"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 16V4M7 4L3 8M7 4L11 8"/><path d="M17 8V20M17 20L13 16M17 20L21 16"/></svg><span>Swap Pickup &amp; Drop</span></button>`;
      const targetBar = dropField.querySelector(".loc-inline-tools");
      if (targetBar) targetBar.prepend(swapWrap.firstElementChild);
    }

    form.querySelectorAll("[data-swap-locations]").forEach((swapBtn) => {
      if (swapBtn.dataset.boundSwap) return;
      swapBtn.dataset.boundSwap = "1";
      swapBtn.addEventListener("click", () => {
        if (!pickupInput || !dropInput) return;
        const pVal = pickupInput.value;
        const pLat = pickupInput.dataset.lat || "";
        const pLng = pickupInput.dataset.lng || "";
        const pPin = pickupInput.dataset.pinnedAddress || "";

        pickupInput.value = dropInput.value;
        if (dropInput.dataset.lat && dropInput.dataset.lng) {
          pickupInput.dataset.lat = dropInput.dataset.lat;
          pickupInput.dataset.lng = dropInput.dataset.lng;
          pickupInput.dataset.pinnedAddress = dropInput.dataset.pinnedAddress || pickupInput.value;
        } else {
          delete pickupInput.dataset.lat;
          delete pickupInput.dataset.lng;
          delete pickupInput.dataset.pinnedAddress;
        }

        dropInput.value = pVal;
        if (pLat && pLng) {
          dropInput.dataset.lat = pLat;
          dropInput.dataset.lng = pLng;
          dropInput.dataset.pinnedAddress = pPin || dropInput.value;
        } else {
          delete dropInput.dataset.lat;
          delete dropInput.dataset.lng;
          delete dropInput.dataset.pinnedAddress;
        }

        const pHint = pickupInput.closest(".form-field")?.querySelector("[data-gps-hint]");
        const dHint = dropInput.closest(".form-field")?.querySelector("[data-gps-hint]");
        if (pHint || dHint) {
          const t = pHint ? pHint.textContent : "";
          if (pHint) pHint.textContent = dHint ? dHint.textContent : "";
          if (dHint) dHint.textContent = t;
        }
        window.SatokiaTrack?.("locations_swap", { form_source: formSource });
      });
    });

    attachCurrentLocationButton(
      form.querySelector("[data-gps-btn]"),
      pickupInput,
      form.querySelector("[data-gps-hint]")
    );

    function clearErrors() {
      form.querySelectorAll(".has-error").forEach((el) => el.classList.remove("has-error"));
      form.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
      const fb = form.querySelector("[data-form-feedback]");
      if (fb) {
        fb.hidden = true;
        fb.innerHTML = "";
      }
    }

    function showFieldError(fieldName, message) {
      const input = form.querySelector(`[name="${fieldName}"]`);
      const errEl = form.querySelector(`[data-error-for="${fieldName}"]`);
      if (input) {
        const wrap = input.closest(".icon-input-wrap");
        if (wrap) wrap.classList.add("has-error");
        else input.classList.add("has-error");
      }
      if (errEl) errEl.textContent = message;
    }

    form.addEventListener("input", (e) => {
      const target = e.target;
      if (!target || !target.name) return;
      target.closest(".icon-input-wrap")?.classList.remove("has-error");
      target.classList.remove("has-error");
      const errEl = form.querySelector(`[data-error-for="${target.name}"]`);
      if (errEl) errEl.textContent = "";
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (isSubmitting) return;
      clearErrors();

      const selectedArr = getSelectedServicesArray();
      const petActive = selectedArr.some(isPetServiceName) && (!petSection || !petSection.hidden);
      const householdActive =
        selectedArr.length === 0 || selectedArr.some((s) => HOUSEHOLD_RELEVANT_SERVICES.has(s));

      const rawPending = (itemSelect?.value || "").trim();
      const pendingIsCustom = rawPending === "Other / Custom Item" || rawPending === "Custom Item";
      const pendingItem = pendingIsCustom ? (customItemInput?.value || "").trim() : rawPending;
      const pendingQty = (itemQtySelect?.value || "1").trim();
      const combinedItems = [...selectedItemsList];
      if (pendingItem && !combinedItems.some((x) => x.item.toLowerCase() === pendingItem.toLowerCase())) {
        combinedItems.push({ item: pendingItem, qty: pendingQty });
      }
      const formattedItems = householdActive
        ? combinedItems.map((x) => `${x.item} (Qty: ${x.qty})`).join(", ")
        : "";

      const pLat = form.elements.pickup?.dataset?.lat || "";
      const pLng = form.elements.pickup?.dataset?.lng || "";
      const dLat = form.elements.drop?.dataset?.lat || "";
      const dLng = form.elements.drop?.dataset?.lng || "";

      const data = {
        name: (form.elements.name?.value || "").trim(),
        mobile: (form.elements.mobile?.value || "").trim(),
        customerCategory: (form.elements.customerCategory?.value || "General Customer").trim(),
        serviceType: (form.elements.serviceType?.value || "").trim(),
        pickup: (form.elements.pickup?.value || "").trim(),
        pickupCoords: pLat && pLng ? `${pLat}, ${pLng}` : "",
        drop: (form.elements.drop?.value || "").trim(),
        dropCoords: dLat && dLng ? `${dLat}, ${dLng}` : "",
        shiftingDate: (form.elements.shiftingDate?.value || "").trim(),
        propertySize: householdActive ? (form.elements.propertySize?.value || "").trim() : "",
        selectedItems: formattedItems,
        requirements: (form.elements.requirements?.value || "").trim(),
        source: form.dataset.formSource || document.title,
      };

      if (petActive) {
        data.petType = (form.elements.petType?.value || "").trim();
        data.petBreed = (form.elements.petBreed?.value || "").trim();
        data.petCount = (form.elements.petCount?.value || "1").trim();
        data.petAge = (form.elements.petAge?.value || "").trim();
        data.petWeight = (form.elements.petWeight?.value || "").trim();
        data.petCrate = (form.elements.petCrate?.value || "Not Sure").trim();
        data.petCareNotes = (form.elements.petCareNotes?.value || "").trim();
        data.extraPetsDetails =
          extraPetsWrap && !extraPetsWrap.hidden
            ? (form.elements.extraPetsDetails?.value || "").trim()
            : "";
      }

      let hasErrors = false;
      if (data.name.length < 2) {
        showFieldError("name", "Please enter your full name.");
        hasErrors = true;
      }
      if (!isValidIndianMobile(data.mobile)) {
        showFieldError("mobile", "Enter a valid 10-digit Indian mobile number.");
        hasErrors = true;
      }
      if (form.elements.customerCategory && !data.customerCategory) {
        showFieldError("customerCategory", "Please select a customer category.");
        hasErrors = true;
      }
      if (!data.serviceType) {
        if (multiSvcWrap && multiSvcToggle) {
          multiSvcWrap.querySelector(".icon-input-wrap")?.classList.add("has-error");
          const errEl = form.querySelector('[data-error-for="serviceType"]');
          if (errEl) errEl.textContent = "Please select at least one shifting service.";
        } else {
          showFieldError("serviceType", "Please select a shifting service.");
        }
        hasErrors = true;
      }
      if (data.pickup.length < 2) {
        showFieldError("pickup", "Please enter your pickup location.");
        hasErrors = true;
      }
      if (data.drop.length < 2) {
        showFieldError("drop", "Please enter your drop location.");
        hasErrors = true;
      }
      if (requireDate && form.elements.shiftingDate && !data.shiftingDate) {
        showFieldError("shiftingDate", "Please select your expected shifting date.");
        hasErrors = true;
      }
      if (petActive && form.elements.petType && !data.petType) {
        showFieldError("petType", "Please select pet type (Dog, Cat, or Other).");
        hasErrors = true;
      }

      if (hasErrors) {
        const firstErr = form.querySelector(".has-error input, .has-error select, .has-error textarea");
        if (firstErr) firstErr.focus();
        return;
      }

      isSubmitting = true;
      const submitBtn = form.querySelector('button[type="submit"]');
      const btnLabel = submitBtn?.querySelector("[data-btn-label]");
      const btnSpinner = submitBtn?.querySelector(".btn__spinner");
      const origLabel = btnLabel ? btnLabel.textContent : "Get Free Quote on WhatsApp";

      if (submitBtn) submitBtn.disabled = true;
      if (btnLabel) btnLabel.textContent = "Opening WhatsApp...";
      if (btnSpinner) btnSpinner.hidden = false;

      const normalizedPhone = `+91 ${normalizeIndianMobile(data.mobile)}`;
      const msg = buildWhatsAppMessage({ ...data, mobile: normalizedPhone });
      const waUrl = buildWhatsAppUrl(msg);

      try {
        sessionStorage.setItem(cfg.popup.completedSessionKey, "1");
        sessionStorage.removeItem(cfg.popup.draftStorageKey);
      } catch {
        // Ignore storage restrictions
      }

      window.SatokiaTrack?.("quote_form_submit", {
        form_source: data.source || "Website Form",
        customer_category: data.customerCategory || "General Customer",
        service_selection: data.serviceType || "Relocation Enquiry",
      });

      setTimeout(() => {
        isSubmitting = false;
        if (submitBtn) submitBtn.disabled = false;
        if (btnLabel) btnLabel.textContent = origLabel;
        if (btnSpinner) btnSpinner.hidden = true;

        const opened = window.open(waUrl, "_blank", "noopener,noreferrer");
        const feedback = form.querySelector("[data-form-feedback]");
        if (feedback) {
          feedback.hidden = false;
          feedback.innerHTML = `
            <strong>Continue on WhatsApp to send your enquiry.</strong> Please send the prefilled WhatsApp message directly so our team receives your details.
            ${opened ? "" : "<br/>If WhatsApp did not open automatically, click below:"}
            <div class="form-feedback__actions">
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--orange">Open WhatsApp</a>
            </div>
          `;
        }
      }, 320);
    });
  }

  window.SatokiaQuote = {
    initAll() {
      document.querySelectorAll("[data-quote-form]").forEach(initQuoteForm);
    },
    buildWhatsAppMessage,
    buildWhatsAppUrl,
  };
})();
