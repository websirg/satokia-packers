/**
 * Satokia Cargo Packers & Movers — Premium Dimensional Logistics SVG Illustrations
 * Palette: Forest Green (#003D32 / #075447), Burnt Orange (#E65C00 / #FF8429), Kraft/Ivory (#F6D5B0 / #FFF2E7)
 */
(function () {
  "use strict";

  const ICONS = {
    /* Household Shifting — realistic house with packed moving boxes */
    home: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="hmW-__UID__" x1="12" y1="22" x2="46" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#E3EEEB"/>
        </linearGradient>
        <linearGradient id="hmR-__UID__" x1="6" y1="10" x2="50" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FF8736"/><stop offset="100%" stop-color="#C64A00"/>
        </linearGradient>
        <linearGradient id="hmB-__UID__" x1="36" y1="36" x2="58" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#F7C792"/><stop offset="100%" stop-color="#DE8A3C"/>
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="56" rx="25" ry="3.2" fill="#003D32" fill-opacity="0.14"/>
      <path d="M36 14H41V22" stroke="#003D32" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M12 27V52C12 53.5 13.2 54.5 14.8 54.5H41.5V27L28 15L12 27Z" fill="url(#hmW-__UID__)" stroke="#003D32" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M6.5 28L28 10L49.5 28" stroke="url(#hmR-__UID__)" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="17" y="34" width="10" height="20.5" rx="1.6" fill="#075447"/>
      <circle cx="24.5" cy="45" r="1.2" fill="#FFB26B"/>
      <rect x="24" y="21.5" width="8" height="6.5" rx="1.2" fill="#FFF2E7" stroke="#003D32" stroke-width="1.8"/>
      <path d="M35 39L45.5 34L56 39V54.5L45.5 57.5L35 54.5V39Z" fill="url(#hmB-__UID__)" stroke="#003D32" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M35 39L45.5 43.5L56 39M45.5 43.5V57.5" stroke="#003D32" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M40.5 36.4L51 41" stroke="#E65C00" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

    /* Office Relocation — modern office building with moving boxes */
    office: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ofB-__UID__" x1="10" y1="8" x2="38" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0A6656"/><stop offset="100%" stop-color="#002C25"/>
        </linearGradient>
        <linearGradient id="ofK-__UID__" x1="34" y1="36" x2="57" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FF9D4D"/><stop offset="100%" stop-color="#D95300"/>
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="56" rx="25" ry="3.2" fill="#003D32" fill-opacity="0.14"/>
      <rect x="17" y="7" width="16" height="4" rx="1.5" fill="#E65C00"/>
      <rect x="11" y="11" width="28" height="43.5" rx="3" fill="url(#ofB-__UID__)" stroke="#002C25" stroke-width="2"/>
      <rect x="15.5" y="16" width="5.2" height="5.2" rx="1" fill="#DDF3EE"/>
      <rect x="22.8" y="16" width="5.2" height="5.2" rx="1" fill="#DDF3EE"/>
      <rect x="30" y="16" width="5.2" height="5.2" rx="1" fill="#FFB26B"/>
      <rect x="15.5" y="24.5" width="5.2" height="5.2" rx="1" fill="#DDF3EE"/>
      <rect x="22.8" y="24.5" width="5.2" height="5.2" rx="1" fill="#FFB26B"/>
      <rect x="30" y="24.5" width="5.2" height="5.2" rx="1" fill="#DDF3EE"/>
      <rect x="15.5" y="33" width="5.2" height="5.2" rx="1" fill="#DDF3EE"/>
      <rect x="22.8" y="33" width="5.2" height="5.2" rx="1" fill="#DDF3EE"/>
      <rect x="19" y="43" width="11" height="11.5" rx="1.2" fill="#FFF2E7"/>
      <rect x="33" y="37" width="22" height="17.5" rx="2.5" fill="url(#ofK-__UID__)" stroke="#003D32" stroke-width="2"/>
      <path d="M33 43.5H55M44 37V54.5" stroke="#FFF2E7" stroke-width="1.8"/>
      <rect x="38" y="29" width="13" height="8" rx="1.6" fill="#FFF2E7" stroke="#003D32" stroke-width="1.9"/>
      <line x1="42" y1="33" x2="47" y2="33" stroke="#E65C00" stroke-width="2" stroke-linecap="round"/>
    </svg>`,

    /* Car Transportation — sleek vehicle on hydraulic carrier ramp */
    car: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="crG-__UID__" x1="12" y1="14" x2="52" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FF8633"/><stop offset="100%" stop-color="#C64A00"/>
        </linearGradient>
      </defs>
      <path d="M7 49H52L58 43" stroke="#003D32" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="9" y="49.5" width="43" height="4" rx="2" fill="#075447"/>
      <path d="M14 31L20 19.5C21 17.8 22.8 17 24.8 17H39C41 17 42.9 18 44 19.8L49.5 31H14Z" fill="#EDF6F4" stroke="#003D32" stroke-width="2.3" stroke-linejoin="round"/>
      <line x1="31" y1="17.5" x2="31" y2="30.5" stroke="#003D32" stroke-width="1.8"/>
      <path d="M9.5 31.5C9.5 29.8 10.9 28.5 12.6 28.5H51.4C53.3 28.5 54.8 30 54.8 31.9V39.5C54.8 41.2 53.4 42.5 51.7 42.5H12.3C10.7 42.5 9.5 41.3 9.5 39.7V31.5Z" fill="url(#crG-__UID__)" stroke="#003D32" stroke-width="2.2"/>
      <rect x="12" y="32" width="5.5" height="3.5" rx="1.2" fill="#FFF7EB"/>
      <rect x="46.5" y="32" width="5.5" height="3.5" rx="1.2" fill="#FFF7EB"/>
      <rect x="25" y="34" width="14" height="3.6" rx="1.5" fill="#003D32"/>
      <circle cx="19" cy="43" r="5.8" fill="#002C25" stroke="#FFFFFF" stroke-width="2"/>
      <circle cx="19" cy="43" r="2.2" fill="#E65C00"/>
      <circle cx="45" cy="43" r="5.8" fill="#002C25" stroke="#FFFFFF" stroke-width="2"/>
      <circle cx="45" cy="43" r="2.2" fill="#E65C00"/>
    </svg>`,

    /* Bike Transportation — detailed realistic motorcycle silhouette (never bicycle) */
    bike: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="bkT-__UID__" x1="23" y1="20" x2="42" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FF8736"/><stop offset="100%" stop-color="#C64A00"/>
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="54.5" rx="24" ry="2.8" fill="#003D32" fill-opacity="0.14"/>
      <circle cx="15" cy="43" r="9.2" fill="#EDF4F2" stroke="#002C25" stroke-width="3.6"/>
      <circle cx="15" cy="43" r="4.5" stroke="#075447" stroke-width="1.6"/>
      <circle cx="15" cy="43" r="2.2" fill="#E65C00"/>
      <circle cx="49" cy="43" r="9.2" fill="#EDF4F2" stroke="#002C25" stroke-width="3.6"/>
      <circle cx="49" cy="43" r="4.5" stroke="#075447" stroke-width="1.6"/>
      <circle cx="49" cy="43" r="2.2" fill="#E65C00"/>
      <path d="M11 32.5L23 30.5L26 26.5H36L41 31.5L36.5 40.5H25L15 43" fill="#075447" stroke="#002C25" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M27 25C29.5 21 35.5 20.5 39.5 23.5L38 28.5H27V25Z" fill="url(#bkT-__UID__)" stroke="#002C25" stroke-width="1.8"/>
      <path d="M14.5 26C18.5 25 23.5 25.5 27 26.5" stroke="#002C25" stroke-width="4" stroke-linecap="round"/>
      <path d="M36 16.5H42.5L49 43" stroke="#002C25" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="45.5" cy="24" r="3" fill="#FFF2E7" stroke="#E65C00" stroke-width="2"/>
      <path d="M12 41.5L24.5 39" stroke="#E65C00" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`,

    /* Packing & Moving — stacked 3D sealed corrugated boxes */
    packing: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="pkF-__UID__" x1="12" y1="26" x2="36" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FCE0BF"/><stop offset="100%" stop-color="#E49F5A"/>
        </linearGradient>
        <linearGradient id="pkS-__UID__" x1="36" y1="26" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#EDF4F2"/><stop offset="100%" stop-color="#B9D2CA"/>
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="56" rx="23" ry="3" fill="#003D32" fill-opacity="0.14"/>
      <path d="M22 14L34 8L46 14V25L34 30L22 25V14Z" fill="#FFF2E7" stroke="#003D32" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M22 14L34 19.5L46 14" stroke="#E65C00" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M11 26L30 17.5L53 26L34 34.5L11 26Z" fill="#FFF7EC" stroke="#003D32" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M11 26V47.5L34 55.5V34.5L11 26Z" fill="url(#pkF-__UID__)" stroke="#003D32" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M53 26V47.5L34 55.5V34.5L53 26Z" fill="url(#pkS-__UID__)" stroke="#003D32" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M20.5 21.8L43.5 30.3V37L38.5 35V31.5L16.5 23.5L20.5 21.8Z" fill="#E65C00"/>
      <path d="M18 43V37M16.3 39L18 36.8L19.7 39" stroke="#003D32" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    /* Local & All India Moving — realistic cargo transportation truck */
    truck: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="tkC-__UID__" x1="6" y1="16" x2="39" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#096B59"/><stop offset="100%" stop-color="#002C25"/>
        </linearGradient>
        <linearGradient id="tkK-__UID__" x1="39" y1="22" x2="58" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FF8938"/><stop offset="100%" stop-color="#C64A00"/>
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="52" rx="26" ry="2.8" fill="#003D32" fill-opacity="0.16"/>
      <rect x="6" y="16" width="33.5" height="27.5" rx="3.2" fill="url(#tkC-__UID__)" stroke="#002C25" stroke-width="2"/>
      <rect x="6" y="34" width="33.5" height="4.5" fill="#E65C00"/>
      <path d="M11 23H33M11 28H26" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M39.5 22.5H50.5L57.5 31.5V43.5H39.5V22.5Z" fill="url(#tkK-__UID__)" stroke="#002C25" stroke-width="2" stroke-linejoin="round"/>
      <path d="M43 25.5H49.2L53.8 31.5H43V25.5Z" fill="#EDF6F4"/>
      <rect x="53.5" y="36" width="3.5" height="3.2" rx="1" fill="#FFF7EB"/>
      <circle cx="17" cy="45.5" r="5.6" fill="#0E241E" stroke="#FFFFFF" stroke-width="2"/>
      <circle cx="17" cy="45.5" r="2" fill="#E65C00"/>
      <circle cx="48.5" cy="45.5" r="5.6" fill="#0E241E" stroke="#FFFFFF" stroke-width="2"/>
      <circle cx="48.5" cy="45.5" r="2" fill="#E65C00"/>
    </svg>`,

    /* Loading & Unloading — worker with moving hand-trolley & boxes */
    loading: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ldB-__UID__" x1="33" y1="22" x2="54" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FF9747"/><stop offset="100%" stop-color="#C64A00"/>
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="55.5" rx="23" ry="2.8" fill="#003D32" fill-opacity="0.14"/>
      <circle cx="20" cy="14.5" r="5.2" fill="#FFF2E7" stroke="#003D32" stroke-width="2.2"/>
      <path d="M15 12.5C16.2 9.5 23.5 9.5 25.5 12.5H15Z" fill="#E65C00"/>
      <path d="M12.5 33C12.5 26 15.8 22 20.5 22C24.5 22 27.5 25 28.5 31L33 34" stroke="#075447" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M16 33V51M23 35L26 51" stroke="#003D32" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M31 20L36.5 47.5L53 45" stroke="#002C25" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="37" y="29" width="16" height="14" rx="2.2" transform="rotate(-11 37 29)" fill="url(#ldB-__UID__)" stroke="#002C25" stroke-width="2"/>
      <rect x="35" y="17" width="12.5" height="10.5" rx="1.8" transform="rotate(-11 35 17)" fill="#FFF2E7" stroke="#003D32" stroke-width="1.9"/>
      <circle cx="37.5" cy="49.5" r="4.8" fill="#002C25" stroke="#FFFFFF" stroke-width="1.8"/>
      <circle cx="37.5" cy="49.5" r="1.7" fill="#E65C00"/>
    </svg>`,

    /* Domestic Relocation — moving truck with highway route illustration */
    domestic: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M10 47C19 47 21 37 32 37C43 37 45 47 54 47" stroke="#075447" stroke-width="3" stroke-dasharray="4 3" stroke-linecap="round"/>
      <path d="M13 18C13 13 21 13 21 18C21 22.5 17 27 17 27C17 27 13 22.5 13 18Z" fill="#075447"/>
      <path d="M46 14C46 9 54 9 54 14C54 18.5 50 23 50 23C50 23 46 18.5 46 14Z" fill="#E65C00"/>
      <circle cx="17" cy="17.5" r="2" fill="#FFFFFF"/>
      <circle cx="50" cy="13.5" r="2" fill="#FFFFFF"/>
      <path d="M19 26C27 19 38 17 45 20" stroke="#E65C00" stroke-width="2.2" stroke-dasharray="3 3" stroke-linecap="round"/>
      <rect x="17" y="30" width="19" height="14" rx="2.2" fill="#003D32"/>
      <path d="M36 33.5H43L47 38.5V44H36V33.5Z" fill="#E65C00"/>
      <rect x="38.5" y="35.5" width="4.5" height="3" rx="0.8" fill="#FFFFFF"/>
      <circle cx="23.5" cy="45.5" r="3.6" fill="#0E241E" stroke="#FFFFFF" stroke-width="1.5"/>
      <circle cx="42" cy="45.5" r="3.6" fill="#0E241E" stroke="#FFFFFF" stroke-width="1.5"/>
    </svg>`,

    /* Local Shifting — crisp high-contrast pin badge readable on dark & light backgrounds */
    local: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="lcP-__UID__" x1="18" y1="12" x2="46" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FF8836"/><stop offset="100%" stop-color="#C64A00"/>
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="25.5" fill="#FFFFFF" fill-opacity="0.96" stroke="#FFB26B" stroke-width="2"/>
      <path d="M32 13C24 13 17.5 19.3 17.5 27.1C17.5 36.8 32 49.5 32 49.5C32 49.5 46.5 36.8 46.5 27.1C46.5 19.3 40 13 32 13Z" fill="url(#lcP-__UID__)" stroke="#002C25" stroke-width="2"/>
      <circle cx="32" cy="26.5" r="8.8" fill="#FFFFFF"/>
      <path d="M27 27.5L32 23L37 27.5V32H27V27.5Z" fill="#003D32"/>
      <rect x="30.4" y="28.5" width="3.2" height="3.5" rx="0.6" fill="#E65C00"/>
    </svg>`,

    /* All India Service — high-contrast network globe & route arc for dark & light surfaces */
    india: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="25" fill="#FFFFFF" fill-opacity="0.96" stroke="#FFB26B" stroke-width="2"/>
      <circle cx="32" cy="32" r="19" fill="#EDF4F2" stroke="#003D32" stroke-width="2.2"/>
      <ellipse cx="32" cy="32" rx="9" ry="19" stroke="#075447" stroke-width="1.8"/>
      <path d="M14.5 25.5H49.5M14.5 38.5H49.5" stroke="#075447" stroke-opacity="0.45" stroke-width="1.6"/>
      <path d="M22 40.5C25.5 29.5 33 23.5 42 21.5" stroke="#E65C00" stroke-width="3" stroke-linecap="round"/>
      <circle cx="22" cy="40.5" r="3.4" fill="#003D32" stroke="#FFFFFF" stroke-width="1.4"/>
      <circle cx="42" cy="21.5" r="4.8" fill="#E65C00" stroke="#FFFFFF" stroke-width="1.6"/>
    </svg>`,

    /* Safe Handling (Hero Trust) — bevelled shield with cradle hands & check */
    shield: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="shdO-__UID__" x1="12" y1="7" x2="52" y2="57" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0A6656"/><stop offset="100%" stop-color="#002C25"/>
        </linearGradient>
      </defs>
      <path d="M32 7L52 14.5V29.5C52 42.5 43.2 52.5 32 56.5C20.8 52.5 12 42.5 12 29.5V14.5L32 7Z" fill="url(#shdO-__UID__)" stroke="#002C25" stroke-width="2"/>
      <path d="M32 12L46.5 17.5V29.5C46.5 39.2 40 46.8 32 50C24 46.8 17.5 39.2 17.5 29.5V17.5L32 12Z" fill="#FFF2E7"/>
      <path d="M23 31.5L29.5 38L41.5 25" stroke="#E65C00" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    /* Damage Protection (Hero Trust) — cushioned carton protected by emerald shield rim */
    protection: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M32 8L50 15V29C50 41 42 50 32 54.5C22 50 14 41 14 29V15L32 8Z" fill="#FFF2E7" stroke="#003D32" stroke-width="2.5"/>
      <path d="M22 25.5L32 20.5L42 25.5V37.5L32 42.5L22 37.5V25.5Z" fill="#F2BA7D" stroke="#003D32" stroke-width="2" stroke-linejoin="round"/>
      <path d="M22 25.5L32 30.5L42 25.5M32 30.5V42.5" stroke="#E65C00" stroke-width="2.2"/>
    </svg>`,

    /* On-Time Delivery (Hero Trust) — express chronometer dial */
    delivery: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="27.5" y="7" width="9" height="4.5" rx="1.4" fill="#003D32"/>
      <circle cx="32" cy="34" r="20.5" fill="#FFF2E7" stroke="#003D32" stroke-width="2.8"/>
      <circle cx="32" cy="34" r="16" stroke="#075447" stroke-opacity="0.22" stroke-width="1.8"/>
      <polyline points="32 22 32 34.5 41.5 40" stroke="#E65C00" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="32" cy="34" r="2.8" fill="#003D32"/>
      <path d="M47 13L53 19" stroke="#E65C00" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M8 27H13M6 34H11" stroke="#E65C00" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,

    /* Professional Team (Hero Trust) — supervisor + uniformed mover */
    team: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="25" cy="21" r="7.2" fill="#FFF2E7" stroke="#003D32" stroke-width="2.5"/>
      <path d="M18 18.5C19.5 14.5 23 13 26.5 13C29.8 13 31.8 15 32.8 18.5H18Z" fill="#E65C00"/>
      <circle cx="43.5" cy="24.5" r="5.6" fill="#EDF4F2" stroke="#003D32" stroke-width="2.3"/>
      <path d="M10.5 51C12 40.5 18 35.5 25 35.5C32 35.5 38 40.5 39.5 51H10.5Z" fill="#003D32"/>
      <path d="M37.5 51C38.5 43 42 39 47.5 39C52 39 55 43 56 51H37.5Z" fill="#E65C00"/>
    </svg>`,

    /* Business Trust Strip: Happy Customers Badge (high-contrast white & orange on dark green) */
    "trust-customers": `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="26" fill="#FFFFFF" fill-opacity="0.14" stroke="#FFB26B" stroke-width="1.8"/>
      <circle cx="25" cy="24" r="5.5" fill="#FFFFFF" stroke="#002C25" stroke-width="1.6"/>
      <circle cx="40.5" cy="26.5" r="4.5" fill="#FF9B4A" stroke="#002C25" stroke-width="1.5"/>
      <path d="M15 44C16.2 35.5 20.5 32 25 32C29.5 32 33.8 35.5 35 44H15Z" fill="#FFFFFF" stroke="#002C25" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M34 44C35 37.5 38 34.5 41.5 34.5C45 34.5 47.8 37.5 49 44H34Z" fill="#FF8736" stroke="#002C25" stroke-width="1.6" stroke-linejoin="round"/>
    </svg>`,

    /* Business Trust Strip: Successful Relocations Sealed Truck Badge */
    "trust-relocations": `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="26" fill="#FFFFFF" fill-opacity="0.14" stroke="#FFB26B" stroke-width="1.8"/>
      <rect x="13" y="21" width="23" height="17" rx="2.5" fill="#FFFFFF" stroke="#002C25" stroke-width="1.8"/>
      <path d="M36 25H44.5L50 31.5V38H36V25Z" fill="#FF8736" stroke="#002C25" stroke-width="1.8" stroke-linejoin="round"/>
      <rect x="39" y="27.5" width="5" height="3.5" rx="0.8" fill="#FFFFFF"/>
      <circle cx="21" cy="40" r="4" fill="#002C25" stroke="#FFFFFF" stroke-width="1.8"/>
      <circle cx="43" cy="40" r="4" fill="#002C25" stroke="#FFFFFF" stroke-width="1.8"/>
      <path d="M19.5 29.5L23.5 33L31 25.5" stroke="#E65C00" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    /* Business Trust Strip: GST Registered Document Seal */
    "gst-badge": `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="26" fill="#FFFFFF" fill-opacity="0.14" stroke="#FFB26B" stroke-width="1.8"/>
      <rect x="15" y="12" width="28" height="39" rx="4" fill="#FFFFFF" stroke="#002C25" stroke-width="2"/>
      <line x1="21" y1="21" x2="36" y2="21" stroke="#003D32" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="21" y1="28" x2="33" y2="28" stroke="#075447" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="21" y1="35" x2="29" y2="35" stroke="#075447" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="43" cy="42" r="10.5" fill="#E65C00" stroke="#FFFFFF" stroke-width="2.2"/>
      <path d="M38.5 42L41.5 45L47.5 38.8" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    /* Business Trust Strip: Professional Moving Services Badge */
    "trust-services": `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="26" fill="#FFFFFF" fill-opacity="0.16" stroke="#FFB26B" stroke-width="2"/>
      <path d="M19 31L32 20L45 31V44H19V31Z" fill="#FFFFFF" stroke="#002C25" stroke-width="2" stroke-linejoin="round"/>
      <rect x="27" y="34" width="10" height="10" rx="1.5" fill="#E65C00"/>
      <path d="M16 31.5L32 18L48 31.5" stroke="#FF8736" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    /* Pet Relocation — ventilated travel carrier crate with paw badge */
    pet: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ptT-__UID__" x1="10" y1="14" x2="54" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#096B59"/><stop offset="100%" stop-color="#002C25"/>
        </linearGradient>
        <linearGradient id="ptP-__UID__" x1="34" y1="30" x2="58" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FF8938"/><stop offset="100%" stop-color="#C64A00"/>
        </linearGradient>
      </defs>
      <ellipse cx="30" cy="56" rx="24" ry="3" fill="#003D32" fill-opacity="0.14"/>
      <path d="M23 15.5V12.5C23 10.8 24.4 9.5 26.2 9.5H35.8C37.6 9.5 39 10.8 39 12.5V15.5" stroke="#002C25" stroke-width="3" stroke-linecap="round"/>
      <path d="M9.5 32.5L13.5 18.5C14.2 16.5 16 15.5 18.2 15.5H43.8C46 15.5 47.8 16.5 48.5 18.5L52.5 32.5H9.5Z" fill="url(#ptT-__UID__)" stroke="#002C25" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M9.5 32.5H52.5L49 49.5C48.5 51.5 46.8 52.8 44.6 52.8H17.4C15.2 52.8 13.5 51.5 13 49.5L9.5 32.5Z" fill="#EDF4F2" stroke="#002C25" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="8" y="30" width="46" height="4.5" rx="2.2" fill="#E65C00" stroke="#002C25" stroke-width="1.6"/>
      <rect x="17" y="21.5" width="4" height="5.5" rx="1.2" fill="#FFFFFF" fill-opacity="0.88"/>
      <rect x="23.5" y="21.5" width="4" height="5.5" rx="1.2" fill="#FFFFFF" fill-opacity="0.88"/>
      <rect x="18.5" y="37" width="16" height="12.5" rx="2.2" fill="#FFF2E7" stroke="#003D32" stroke-width="1.9"/>
      <path d="M23.8 37V49.5M29.2 37V49.5M18.5 43.2H34.5" stroke="#075447" stroke-width="1.6"/>
      <circle cx="46" cy="43.5" r="12" fill="url(#ptP-__UID__)" stroke="#FFFFFF" stroke-width="2.2"/>
      <circle cx="41.4" cy="39.5" r="1.8" fill="#FFFFFF"/>
      <circle cx="46" cy="37.4" r="1.9" fill="#FFFFFF"/>
      <circle cx="50.6" cy="39.5" r="1.8" fill="#FFFFFF"/>
      <path d="M41.5 46.2C41.5 43.8 43.6 42.3 46 42.3C48.4 42.3 50.5 43.8 50.5 46.2C50.5 47.9 49.2 49 47.6 48.7C46.5 48.5 45.5 48.5 44.4 48.7C42.8 49 41.5 47.9 41.5 46.2Z" fill="#FFFFFF"/>
    </svg>`,

    /* Pet Dog & Cat Companion Badge — household dog + cat silhouettes for Pet Relocation sections */
    "pet-companion": `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="26" fill="#F0F6F3" stroke="#003D32" stroke-width="2"/>
      <path d="M16 47V34C16 28 19 23 23 22L21 15L27 20C29 19.5 31.5 19.5 33.5 20L38.5 15L36.8 22.2C40.5 23.6 43 28 43 34V47H16Z" fill="#075447" stroke="#002C25" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="25" cy="30" r="1.7" fill="#FFFFFF"/>
      <circle cx="33.5" cy="30" r="1.7" fill="#FFFFFF"/>
      <path d="M27.5 34.5L29.2 36L31 34.5" stroke="#FF8C3B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M37 47V38.5C37 33.8 40 31 44 31C48 31 51 33.8 51 38.5V47H37Z" fill="#E65C00" stroke="#002C25" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M38 33L37 28L41.5 31.2M50 33L51 28L46.5 31.2" stroke="#002C25" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="#E65C00"/>
      <circle cx="42" cy="37.5" r="1.2" fill="#FFFFFF"/>
      <circle cx="46" cy="37.5" r="1.2" fill="#FFFFFF"/>
    </svg>`,

    materials: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="10" y="25" width="22" height="27" rx="3" fill="#FFF2E7" stroke="#003D32" stroke-width="2.4"/>
      <rect x="30" y="13" width="23" height="39" rx="3" fill="#EDF4F2" stroke="#003D32" stroke-width="2.4"/>
      <path d="M16 33H26M16 40H24" stroke="#E65C00" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="38" cy="23" r="2.6" fill="#E65C00"/>
      <circle cx="45.5" cy="23" r="2.6" fill="#E65C00"/>
      <circle cx="38" cy="31" r="2.6" fill="#075447"/>
      <circle cx="45.5" cy="31" r="2.6" fill="#E65C00"/>
      <path d="M37 41H47" stroke="#003D32" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,

    support: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M15 33V28.5C15 19.2 22.6 11.5 32 11.5C41.4 11.5 49 19.2 49 28.5V33" stroke="#003D32" stroke-width="3.2" stroke-linecap="round"/>
      <rect x="10" y="30" width="9" height="15" rx="4" fill="#E65C00" stroke="#003D32" stroke-width="2"/>
      <rect x="45" y="30" width="9" height="15" rx="4" fill="#E65C00" stroke="#003D32" stroke-width="2"/>
      <path d="M48 45C46.5 49.5 42 52.5 34.5 52.5H31" stroke="#003D32" stroke-width="2.8" stroke-linecap="round"/>
      <rect x="26" y="49.5" width="7" height="4.5" rx="2.2" fill="#075447"/>
    </svg>`,

    pricing: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M16 10H38L48 20V51C48 52.8 46.6 54 44.8 54H16C14.2 54 13 52.8 13 51V13C13 11.2 14.2 10 16 10Z" fill="#EDF4F2" stroke="#003D32" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M38 10V20H48" stroke="#003D32" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="30" cy="36" r="12.5" fill="#FFF2E7" stroke="#E65C00" stroke-width="2.2"/>
      <path d="M24.5 29.5H35.5M24.5 34H35.5M29 29.5C32 29.5 33.5 31 33.5 33.2C33.5 35.4 32 37 29 37H25.2L34 44.2" stroke="#E65C00" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    quote: `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="13" y="12" width="38" height="44" rx="5" fill="#FFF2E7" stroke="#003D32" stroke-width="2.6"/>
      <rect x="24" y="7" width="16" height="8" rx="3" fill="#E65C00" stroke="#003D32" stroke-width="2"/>
      <line x1="21" y1="25" x2="43" y2="25" stroke="#003D32" stroke-width="2.8" stroke-linecap="round"/>
      <line x1="21" y1="33" x2="39" y2="33" stroke="#075447" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M22 43L27.5 48.5L42.5 37" stroke="#E65C00" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    "process-settle": `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M11 29L32 12L53 29" stroke="#E65C00" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M16.5 27.5V51.5H47.5V27.5" fill="#FFF2E7" stroke="#003D32" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="32" cy="39" r="10" fill="#075447"/>
      <path d="M27 39L30.5 42.5L38 35" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    "defence-navy": `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dNv-__UID__" x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#086051"/><stop offset="100%" stop-color="#002C25"/>
        </linearGradient>
      </defs>
      <path d="M24 5.5L39 11.2V22.5C39 32 32.5 39.5 24 42.5C15.5 39.5 9 32 9 22.5V11.2L24 5.5Z" fill="url(#dNv-__UID__)" stroke="#FF9B4A" stroke-width="1.6"/>
      <circle cx="24" cy="14" r="2.7" stroke="#FF8429" stroke-width="2.3"/>
      <line x1="24" y1="16.8" x2="24" y2="33" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="18.5" y1="20.5" x2="29.5" y2="20.5" stroke="#FFFFFF" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M14.5 25.5C16.8 30.8 20.1 33.5 24 33.5C27.9 33.5 31.2 30.8 33.5 25.5" stroke="#FF8429" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,

    "defence-army": `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dAr-__UID__" x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#086051"/><stop offset="100%" stop-color="#002C25"/>
        </linearGradient>
      </defs>
      <path d="M24 5.5L39 11.2V22.5C39 32 32.5 39.5 24 42.5C15.5 39.5 9 32 9 22.5V11.2L24 5.5Z" fill="url(#dAr-__UID__)" stroke="#FF9B4A" stroke-width="1.6"/>
      <polygon points="24 12.5 27.1 19 34.2 19.8 28.9 24.6 30.3 31.6 24 28.1 17.7 31.6 19.1 24.6 13.8 19.8 20.9 19" fill="#FF7E26" stroke="#FFFFFF" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M16 34.5L24 31.2L32 34.5" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    "defence-cisf": `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dCs-__UID__" x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#086051"/><stop offset="100%" stop-color="#002C25"/>
        </linearGradient>
      </defs>
      <path d="M24 5.5L39 11.2V22.5C39 32 32.5 39.5 24 42.5C15.5 39.5 9 32 9 22.5V11.2L24 5.5Z" fill="url(#dCs-__UID__)" stroke="#FF9B4A" stroke-width="1.6"/>
      <path d="M16 17H20V14.5H23V17H25V14.5H28V17H32V23.5C32 28.2 28.5 32 24 33.5C19.5 32 16 28.2 16 23.5V17Z" fill="#FFFFFF" fill-opacity="0.16" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="24 19.5 27.5 24.5 24 29.5 20.5 24.5" fill="#FF7E26" stroke="#FFFFFF" stroke-width="1.2"/>
    </svg>`,

    "defence-bsf": `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dBs-__UID__" x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#086051"/><stop offset="100%" stop-color="#002C25"/>
        </linearGradient>
      </defs>
      <path d="M24 5.5L39 11.2V22.5C39 32 32.5 39.5 24 42.5C15.5 39.5 9 32 9 22.5V11.2L24 5.5Z" fill="url(#dBs-__UID__)" stroke="#FF9B4A" stroke-width="1.6"/>
      <circle cx="24" cy="23.5" r="9.5" stroke="#FFFFFF" stroke-width="2" stroke-opacity="0.9"/>
      <polygon points="24 14.5 26.8 23.5 24 32.5 21.2 23.5" fill="#FF7E26"/>
      <polygon points="15 23.5 24 20.7 33 23.5 24 26.3" fill="#FFFFFF" fill-opacity="0.88"/>
    </svg>`,

    "defence-coast": `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dCg-__UID__" x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#086051"/><stop offset="100%" stop-color="#002C25"/>
        </linearGradient>
      </defs>
      <path d="M24 5.5L39 11.2V22.5C39 32 32.5 39.5 24 42.5C15.5 39.5 9 32 9 22.5V11.2L24 5.5Z" fill="url(#dCg-__UID__)" stroke="#FF9B4A" stroke-width="1.6"/>
      <path d="M16 25.5L20 15.5H28L32 25.5H16Z" fill="#FFFFFF" stroke="#002C25" stroke-width="1.2" stroke-linejoin="round"/>
      <rect x="22" y="11.8" width="4" height="3.7" rx="0.9" fill="#FF7E26"/>
      <circle cx="24" cy="20.5" r="2.2" fill="#075447"/>
      <path d="M13 29.2C16.2 27 19.4 27 22.4 29.2C25.6 31.4 28.8 31.4 35 29.2" stroke="#FF7E26" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M15 33.4C18.2 31.7 21 31.7 24 33.4C27 35.1 29.8 35.1 33 33.4" stroke="#FFFFFF" stroke-opacity="0.72" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,

    "defence-airforce": `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dAf-__UID__" x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#086051"/><stop offset="100%" stop-color="#002C25"/>
        </linearGradient>
      </defs>
      <path d="M24 5.5L39 11.2V22.5C39 32 32.5 39.5 24 42.5C15.5 39.5 9 32 9 22.5V11.2L24 5.5Z" fill="url(#dAf-__UID__)" stroke="#FF9B4A" stroke-width="1.6"/>
      <path d="M24 12L27 20.5L35.5 24L27 26.2L26.2 32.5L24 30.8L21.8 32.5L21 26.2L12.5 24L21 20.5L24 12Z" fill="#FFFFFF" stroke="#002C25" stroke-width="1.2" stroke-linejoin="round"/>
      <circle cx="24" cy="22.5" r="2.5" fill="#FF7E26"/>
    </svg>`,

    "defence-crpf": `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dCr-__UID__" x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#086051"/><stop offset="100%" stop-color="#002C25"/>
        </linearGradient>
      </defs>
      <path d="M24 5.5L39 11.2V22.5C39 32 32.5 39.5 24 42.5C15.5 39.5 9 32 9 22.5V11.2L24 5.5Z" fill="url(#dCr-__UID__)" stroke="#FF9B4A" stroke-width="1.6"/>
      <polygon points="24 12.8 32 17.4 32 26.6 24 31.2 16 26.6 16 17.4" fill="#FFFFFF" fill-opacity="0.18" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M19 21.8L24 17.5L29 21.8M20.5 26L24 22.8L27.5 26" stroke="#FF8736" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    "pet-carrier": `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="11" y="20" width="42" height="31" rx="8" fill="#EDF4F2" stroke="#003D32" stroke-width="2.6"/>
      <path d="M22 20V14.5C22 12.8 23.3 11.5 25 11.5H39C40.7 11.5 42 12.8 42 14.5V20" stroke="#E65C00" stroke-width="3" stroke-linecap="round"/>
      <rect x="24" y="27" width="22" height="17" rx="3" fill="#FFFFFF" stroke="#003D32" stroke-width="2"/>
      <line x1="30" y1="27" x2="30" y2="44" stroke="#075447" stroke-width="2"/>
      <line x1="36" y1="27" x2="36" y2="44" stroke="#075447" stroke-width="2"/>
      <line x1="24" y1="35.5" x2="46" y2="35.5" stroke="#075447" stroke-width="2"/>
      <circle cx="17.5" cy="31" r="2.2" fill="#E65C00"/>
      <circle cx="17.5" cy="39" r="2.2" fill="#E65C00"/>
    </svg>`,

    "defence-govt": `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dGv-__UID__" x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#086051"/><stop offset="100%" stop-color="#002C25"/>
        </linearGradient>
      </defs>
      <path d="M24 5.5L39 11.2V22.5C39 32 32.5 39.5 24 42.5C15.5 39.5 9 32 9 22.5V11.2L24 5.5Z" fill="url(#dGv-__UID__)" stroke="#FF9B4A" stroke-width="1.6"/>
      <path d="M15 20L24 14L33 20H15Z" fill="#FF7E26"/>
      <line x1="17" y1="21.5" x2="17" y2="29.5" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round"/>
      <line x1="21.7" y1="21.5" x2="21.7" y2="29.5" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round"/>
      <line x1="26.3" y1="21.5" x2="26.3" y2="29.5" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round"/>
      <line x1="31" y1="21.5" x2="31" y2="29.5" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round"/>
      <rect x="14.5" y="30.5" width="19" height="2.8" rx="1" fill="#FFFFFF"/>
    </svg>`,

    "since-2018": `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="26" fill="#FFFFFF" fill-opacity="0.14" stroke="#FFB26B" stroke-width="1.8"/>
      <rect x="14" y="17" width="36" height="33" rx="6" fill="#FFFFFF" stroke="#002C25" stroke-width="2"/>
      <path d="M14 26H50" stroke="#E65C00" stroke-width="2.5"/>
      <line x1="23" y1="12" x2="23" y2="20" stroke="#FF8736" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="41" y1="12" x2="41" y2="20" stroke="#FF8736" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M22 37.5L28.5 43.5L42 30.5" stroke="#E65C00" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

    "star-rating": `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="26" fill="#FFFFFF" fill-opacity="0.14" stroke="#FFB26B" stroke-width="1.8"/>
      <polygon points="32 13 37.4 24.1 49.6 25.8 40.8 34.4 42.9 46.5 32 40.7 21.1 46.5 23.2 34.4 14.4 25.8 26.6 24.1" fill="#FF9838" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
    </svg>`,

    "quote-mark": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>
      <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>
    </svg>`,

    /* Unified Lucide-Style Rounded Stroke UI & Form Icons */
    "ui-user": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="5"/>
      <path d="M20 21a8 8 0 0 0-16 0"/>
    </svg>`,

    "ui-phone": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M13 2a9 9 0 0 1 9 9"/>
      <path d="M13 6a5 5 0 0 1 5 5"/>
      <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>
    </svg>`,

    "ui-users": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M18 21a8 8 0 0 0-16 0"/>
      <circle cx="10" cy="8" r="5"/>
      <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/>
    </svg>`,

    "ui-house": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
    </svg>`,

    "ui-building": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect width="16" height="20" x="4" y="2" rx="2" ry="2"/>
      <path d="M9 22v-4h6v4"/>
      <path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>
    </svg>`,

    "ui-car": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
      <circle cx="7" cy="17" r="2"/>
      <path d="M9 17h6"/>
      <circle cx="17" cy="17" r="2"/>
    </svg>`,

    "ui-bike": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="5.5" cy="17" r="3.2"/>
      <circle cx="18.5" cy="17" r="3.2"/>
      <path d="M14.5 6.5h2.5l1.5 10.5"/>
      <path d="M13 6.5h2"/>
      <path d="M4.5 12h4.2l2.6-2.5h4.2l-1.5 4.5H9.5l-4 3"/>
      <path d="M10.5 14v3h3.2"/>
      <path d="M3.5 16.5h4.5"/>
    </svg>`,

    "ui-pet": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="11" cy="4" r="2"/>
      <circle cx="18" cy="8" r="2"/>
      <circle cx="20" cy="16" r="2"/>
      <circle cx="5" cy="8" r="2"/>
      <path d="M9 11a4 4 0 0 1 6.6-.4l2.2 3.1a3 3 0 0 1-2.5 4.7c-1 0-1.9-.3-2.9-.3s-1.9.3-2.9.3a3 3 0 0 1-2.4-4.8Z"/>
    </svg>`,

    "ui-package": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 22v-9"/>
      <path d="M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z"/>
      <path d="M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13"/>
      <path d="M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z"/>
    </svg>`,

    "ui-truck": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/>
      <path d="M15 18H9"/>
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/>
      <circle cx="17" cy="18" r="2"/>
      <circle cx="7" cy="18" r="2"/>
    </svg>`,

    "ui-pin": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>`,

    "ui-pin-dest": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
      <path d="M10 10.5l1.5 1.5L14.5 8.5"/>
    </svg>`,

    "ui-locate": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="2" x2="5" y1="12" y2="12"/>
      <line x1="19" x2="22" y1="12" y2="12"/>
      <line x1="12" x2="12" y1="2" y2="5"/>
      <line x1="12" x2="12" y1="19" y2="22"/>
      <circle cx="12" cy="12" r="7"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>`,

    "ui-calendar": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M8 2v4M16 2v4"/>
      <rect width="18" height="18" x="3" y="4" rx="2"/>
      <path d="M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/>
    </svg>`,

    "ui-boxes": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"/>
      <path d="m7 16.5-4.74-2.85M7 16.5l5-3M7 16.5v5.17"/>
      <path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"/>
      <path d="m17 16.5-5-3M17 16.5l4.74-2.85M17 16.5v5.17"/>
      <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"/>
      <path d="M12 8 7.26 5.15M12 8l4.74-2.85M12 13.5V8"/>
    </svg>`,

    "ui-plus": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M5 12h14"/><path d="M12 5v14"/>
    </svg>`,

    "ui-minus": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M5 12h14"/>
    </svg>`,

    "ui-message": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>`,

    "ui-mail": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2"/>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>`,

    "ui-play": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polygon points="6 3 20 12 6 21 6 3"/>
    </svg>`,

    "ui-shield-check": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
      <path d="m9 12 2 2 4-4"/>
    </svg>`,

    "ui-loading": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="8" cy="19" r="2"/>
      <path d="M5 4h2l3.4 12.6a1 1 0 0 0 1 .4H19"/>
      <rect x="11" y="6" width="7" height="6" rx="1"/>
    </svg>`,

    "ui-gallery": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
      <circle cx="9" cy="9" r="2"/>
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
    </svg>`,

    "ui-book": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>
    </svg>`,

    "ui-support": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>
    </svg>`,

    "ui-swap": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M7 16V4M7 4L3 8M7 4L11 8"/>
      <path d="M17 8V20M17 20L13 16M17 20L21 16"/>
    </svg>`,

    "ui-map": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21 3 6"/>
      <line x1="9" y1="3" x2="9" y2="18"/>
      <line x1="15" y1="6" x2="15" y2="21"/>
    </svg>`,

    "ui-pan-india": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9"/>
      <path d="M3.6 9h16.8M3.6 15h16.8"/>
      <path d="M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/>
    </svg>`,

    "ui-handover": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 10.5L12 3l9 7.5"/>
      <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/>
      <path d="m9.5 14.5 2 2 4-4"/>
    </svg>`,

    "ui-whatsapp": `<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M16.04 2.67c-7.35 0-13.33 5.98-13.33 13.33 0 2.35.61 4.64 1.78 6.67L2.6 29.5l7.02-1.84a13.3 13.3 0 0 0 6.42 1.66h.01c7.35 0 13.33-5.98 13.33-13.33S23.39 2.67 16.04 2.67zm7.76 18.88c-.33.92-1.92 1.76-2.66 1.87-.68.1-1.54.15-2.49-.16-.58-.19-1.32-.43-2.27-.84-3.99-1.72-6.59-5.73-6.79-6-.2-.26-1.62-2.16-1.62-4.12 0-1.96 1.03-2.92 1.39-3.32.37-.4.8-.5 1.07-.5h.77c.25 0 .58-.09.9.69.33.8 1.13 2.76 1.23 2.96.1.2.17.43.03.7-.13.26-.2.43-.4.66-.2.23-.42.52-.6.7-.2.2-.41.41-.17.81.23.4 1.04 1.71 2.23 2.77 1.53 1.37 2.82 1.79 3.22 1.99.4.2.63.17.87-.1.23-.26 1.01-1.18 1.28-1.58.26-.4.53-.33.9-.2.36.13 2.33 1.1 2.73 1.3.4.2.67.3.77.46.1.17.1.97-.23 1.89z"/>
    </svg>`,
  };

  window.SATOKIA_ICONS = ICONS;

  let uidSeq = 0;

  window.renderSatokiaStars = function (rating, maxStars) {
    const total = maxStars || 5;
    const clamped = Math.max(0, Math.min(total, Number(rating) || 0));
    const fullCount = Math.floor(clamped);
    const hasHalf = clamped - fullCount >= 0.25 && clamped - fullCount < 0.75;
    const roundedUpFull = clamped - fullCount >= 0.75 ? 1 : 0;
    const finalFull = fullCount + roundedUpFull;
    const starPath = "M12 2.2l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.1l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.2z";
    const stars = [];

    for (let i = 0; i < total; i += 1) {
      if (i < finalFull) {
        stars.push(`<svg class="star-svg star-svg--full" viewBox="0 0 24 24" aria-hidden="true"><path d="${starPath}" fill="#F59E0B" stroke="#D97706" stroke-width="1" stroke-linejoin="round"/></svg>`);
      } else if (i === finalFull && hasHalf) {
        uidSeq += 1;
        const clipId = `satHalfStar-${uidSeq}`;
        stars.push(
          `<svg class="star-svg star-svg--half" viewBox="0 0 24 24" aria-hidden="true">` +
            `<defs><clipPath id="${clipId}"><rect x="0" y="0" width="12" height="24"/></clipPath></defs>` +
            `<path d="${starPath}" fill="#DCE5E1" stroke="#C5D2CD" stroke-width="1" stroke-linejoin="round"/>` +
            `<path d="${starPath}" fill="#F59E0B" stroke="#D97706" stroke-width="1" stroke-linejoin="round" clip-path="url(#${clipId})"/>` +
          `</svg>`
        );
      } else {
        stars.push(`<svg class="star-svg star-svg--empty" viewBox="0 0 24 24" aria-hidden="true"><path d="${starPath}" fill="#DCE5E1" stroke="#C5D2CD" stroke-width="1" stroke-linejoin="round"/></svg>`);
      }
    }
    return `<span class="star-row" aria-label="${clamped} out of ${total} stars">${stars.join("")}</span>`;
  };

  window.hydrateSatokiaIcons = function (root) {
    const scope = root || document;
    scope.querySelectorAll("[data-icon]").forEach((el) => {
      const key = el.getAttribute("data-icon");
      if (key && ICONS[key]) {
        uidSeq += 1;
        el.innerHTML = ICONS[key].replace(/__UID__/g, "u" + uidSeq);
      }
    });
  };
})();
