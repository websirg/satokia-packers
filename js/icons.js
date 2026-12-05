/**
 * Satokia Cargo Packers & Movers — Centralized Duotone Custom SVG Icon Library
 * Palette: Dark Forest Green (#003D32), Burnt Orange (#E65C00), White (#FFFFFF), Soft Tints (#FFF2E7, #EDF4F2)
 */
(function () {
  "use strict";

  const ICONS = {
    home: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M8 22L24 9L40 22" stroke="#E65C00" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M12 20V38C12 39.1 12.9 40 14 40H34C35.1 40 36 39.1 36 38V20" fill="#FFF2E7" stroke="#003D32" stroke-width="2.6" stroke-linejoin="round"/>
      <rect x="20" y="27" width="8" height="13" rx="1.5" fill="#E65C00"/>
      <circle cx="24" cy="18.5" r="2.2" fill="#003D32"/>
    </svg>`,

    office: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="9" y="8" width="22" height="32" rx="2.5" fill="#EDF4F2" stroke="#003D32" stroke-width="2.6"/>
      <path d="M15 15H18M22 15H25M15 21H18M22 21H25M15 27H18M22 27H25" stroke="#003D32" stroke-width="2.4" stroke-linecap="round"/>
      <rect x="24" y="24" width="16" height="14" rx="2.5" fill="#E65C00" stroke="#FFFFFF" stroke-width="1.5"/>
      <path d="M29 24V21.5C29 20.7 29.7 20 30.5 20H33.5C34.3 20 35 20.7 35 21.5V24" stroke="#003D32" stroke-width="2.2"/>
      <line x1="25.5" y1="30" x2="38.5" y2="30" stroke="#FFF2E7" stroke-width="1.8"/>
    </svg>`,

    car: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M11 25L15.5 16H32.5L37 25H11Z" fill="#FFF2E7" stroke="#003D32" stroke-width="2.6" stroke-linejoin="round"/>
      <rect x="7" y="24" width="34" height="11" rx="3.5" fill="#E65C00"/>
      <circle cx="15" cy="36" r="4.2" fill="#003D32" stroke="#FFFFFF" stroke-width="1.6"/>
      <circle cx="33" cy="36" r="4.2" fill="#003D32" stroke="#FFFFFF" stroke-width="1.6"/>
      <rect x="19" y="27.5" width="10" height="3" rx="1.5" fill="#FFF2E7"/>
      <path d="M4 21H8M3 27H6" stroke="#E65C00" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,

    bike: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="13" cy="33" r="6.5" fill="#EDF4F2" stroke="#003D32" stroke-width="2.8"/>
      <circle cx="35" cy="33" r="6.5" fill="#EDF4F2" stroke="#003D32" stroke-width="2.8"/>
      <circle cx="13" cy="33" r="2" fill="#E65C00"/>
      <circle cx="35" cy="33" r="2" fill="#E65C00"/>
      <path d="M13 33L21 22H29.5L35 33" stroke="#003D32" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M26.5 15H33L30.5 22" stroke="#E65C00" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M17.5 22H24.5" stroke="#E65C00" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

    packing: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M10 17L24 10L38 17V33L24 40L10 33V17Z" fill="#FFF2E7" stroke="#003D32" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M10 17L24 24L38 17M24 24V40" stroke="#E65C00" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M17.5 13.5L30.5 20.5" stroke="#003D32" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,

    truck: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="5" y="14" width="24" height="19" rx="2.8" fill="#003D32"/>
      <path d="M29 19H38.5L43 25V33H29V19Z" fill="#E65C00"/>
      <rect x="32" y="21.5" width="6.5" height="5" rx="1" fill="#FFFFFF"/>
      <circle cx="14" cy="35" r="4.2" fill="#102822" stroke="#FFFFFF" stroke-width="1.6"/>
      <circle cx="36" cy="35" r="4.2" fill="#102822" stroke="#FFFFFF" stroke-width="1.6"/>
      <path d="M10 21H23M10 26H19" stroke="#FFF2E7" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,

    loading: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="8" y="8" width="32" height="32" rx="6" fill="#EDF4F2" stroke="#003D32" stroke-width="2.6"/>
      <rect x="15" y="24" width="18" height="10" rx="2" fill="#E65C00"/>
      <path d="M24 13V22M19 18L24 13L29 18" stroke="#003D32" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    local: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 7C17.4 7 12 12.2 12 18.8C12 27.5 24 39 24 39C24 39 36 27.5 36 18.8C36 12.2 30.6 7 24 7Z" fill="#FFF2E7" stroke="#E65C00" stroke-width="2.8"/>
      <path d="M19 20L24 15.5L29 20V25.5H19V20Z" fill="#003D32"/>
    </svg>`,

    india: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="16" fill="#EDF4F2" stroke="#003D32" stroke-width="2.6"/>
      <ellipse cx="24" cy="24" rx="7.5" ry="16" stroke="#003D32" stroke-width="2"/>
      <line x1="8" y1="24" x2="40" y2="24" stroke="#E65C00" stroke-width="2.4"/>
      <circle cx="31" cy="18" r="4" fill="#E65C00" stroke="#FFFFFF" stroke-width="1.5"/>
    </svg>`,

    shield: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 6L39 12V23C39 32.5 32.5 39.8 24 42.5C15.5 39.8 9 32.5 9 23V12L24 6Z" fill="#FFF2E7" stroke="#003D32" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M17.5 24L22 28.5L31 19.5" stroke="#E65C00" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    materials: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="8" y="18" width="17" height="20" rx="2.5" fill="#FFF2E7" stroke="#003D32" stroke-width="2.5"/>
      <rect x="23" y="11" width="17" height="27" rx="2.5" fill="#EDF4F2" stroke="#003D32" stroke-width="2.5"/>
      <path d="M13 24H20M28 18H35M28 24H35" stroke="#E65C00" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,

    team: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="19" cy="17" r="5.5" fill="#FFF2E7" stroke="#003D32" stroke-width="2.5"/>
      <circle cx="31.5" cy="19" r="4.5" fill="#EDF4F2" stroke="#E65C00" stroke-width="2.4"/>
      <path d="M8.5 37C9.5 30 13.8 26.5 19 26.5C24.2 26.5 28.5 30 29.5 37H8.5Z" fill="#003D32"/>
      <path d="M27.5 37C28.2 31.8 31.2 29 35 29C38.5 29 41.2 31.8 41.8 37H27.5Z" fill="#E65C00"/>
    </svg>`,

    delivery: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="15.5" fill="#FFF2E7" stroke="#003D32" stroke-width="2.6"/>
      <polyline points="24 15 24 24 30.5 28" stroke="#E65C00" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M36 9L40 13" stroke="#E65C00" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,

    support: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M11 26V22C11 14.8 16.8 9 24 9C31.2 9 37 14.8 37 22V26" stroke="#003D32" stroke-width="2.8" stroke-linecap="round"/>
      <rect x="8" y="23" width="6.5" height="11" rx="3" fill="#E65C00"/>
      <rect x="33.5" y="23" width="6.5" height="11" rx="3" fill="#E65C00"/>
      <path d="M36 34C35 37.5 31 39.5 25 39.5H21" stroke="#003D32" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,

    pricing: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M13 8H29L36 15V38C36 39.1 35.1 40 34 40H13C11.9 40 11 39.1 11 38V10C11 8.9 11.9 8 13 8Z" fill="#EDF4F2" stroke="#003D32" stroke-width="2.5"/>
      <path d="M18 19H29M18 24H29M22 19C25 19 26.5 20.5 26.5 22.5C26.5 24.5 25 26 22 26H19L27 33" stroke="#E65C00" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    quote: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="10" y="7" width="28" height="34" rx="4" fill="#FFF2E7" stroke="#003D32" stroke-width="2.6"/>
      <line x1="16" y1="16" x2="32" y2="16" stroke="#E65C00" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="16" y1="23" x2="30" y2="23" stroke="#003D32" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M16 30L20 34L31 25" stroke="#E65C00" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    "process-settle": `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M9 22L24 10L39 22" stroke="#003D32" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M13 21V38H35V21" fill="#FFF2E7" stroke="#003D32" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M18.5 29L22.5 33L30.5 24.5" stroke="#E65C00" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    "defence-navy": `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 6L38 11.5V22.5C38 31.8 32 39 24 42C16 39 10 31.8 10 22.5V11.5L24 6Z" fill="#075447" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="1.5"/>
      <circle cx="24" cy="15" r="2.8" stroke="#E65C00" stroke-width="2.4"/>
      <line x1="24" y1="18" x2="24" y2="33" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M15.5 26C17.5 30.5 20.5 33 24 33C27.5 33 30.5 30.5 32.5 26" stroke="#E65C00" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="19" y1="21.5" x2="29" y2="21.5" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,

    "defence-army": `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 6L38 11.5V22.5C38 31.8 32 39 24 42C16 39 10 31.8 10 22.5V11.5L24 6Z" fill="#075447" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="1.5"/>
      <polygon points="24 13 26.8 19.2 33.5 19.9 28.4 24.4 29.9 31 24 27.4 18.1 31 19.6 24.4 14.5 19.9 21.2 19.2" fill="#E65C00" stroke="#FFFFFF" stroke-width="1.4"/>
    </svg>`,

    "defence-cisf": `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 6L38 11.5V22.5C38 31.8 32 39 24 42C16 39 10 31.8 10 22.5V11.5L24 6Z" fill="#075447" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="1.5"/>
      <rect x="17" y="16" width="14" height="16" rx="2.5" fill="none" stroke="#FFFFFF" stroke-width="2.4"/>
      <path d="M24 19.5V28.5M19.5 24H28.5" stroke="#E65C00" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,

    "defence-bsf": `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 6L38 11.5V22.5C38 31.8 32 39 24 42C16 39 10 31.8 10 22.5V11.5L24 6Z" fill="#075447" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="1.5"/>
      <circle cx="24" cy="24" r="9.5" stroke="#FFFFFF" stroke-width="2.2"/>
      <polygon points="24 16 27 24 24 32 21 24" fill="#E65C00"/>
    </svg>`,

    "defence-coast": `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 6L38 11.5V22.5C38 31.8 32 39 24 42C16 39 10 31.8 10 22.5V11.5L24 6Z" fill="#075447" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="1.5"/>
      <path d="M14 29C17 26.5 20 26.5 23 29C26 31.5 29 31.5 34 29" stroke="#E65C00" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M24 14L29 24H19L24 14Z" fill="#FFFFFF"/>
    </svg>`,

    "defence-govt": `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 6L38 11.5V22.5C38 31.8 32 39 24 42C16 39 10 31.8 10 22.5V11.5L24 6Z" fill="#075447" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="1.5"/>
      <rect x="15" y="19" width="18" height="12" rx="2" fill="#FFFFFF"/>
      <path d="M20 19V16.5C20 15.7 20.7 15 21.5 15H26.5C27.3 15 28 15.7 28 16.5V19" stroke="#E65C00" stroke-width="2.4"/>
      <line x1="15" y1="24.5" x2="33" y2="24.5" stroke="#E65C00" stroke-width="2.2"/>
    </svg>`,
  };

  window.SATOKIA_ICONS = ICONS;

  window.hydrateSatokiaIcons = function (root) {
    const scope = root || document;
    scope.querySelectorAll("[data-icon]").forEach((el) => {
      const key = el.getAttribute("data-icon");
      if (key && ICONS[key]) {
        el.innerHTML = ICONS[key];
      }
    });
  };
})();
