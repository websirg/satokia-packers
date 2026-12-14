/**
 * Compute root prefix ("", "../", "../../", or "/") reliably across any URL depth.
 */
window.SATOKIA_BASE_PREFIX = (function () {
  try {
    const el = document.querySelector(
      'link[href*="css/site.min.css"], link[href*="css/tokens.css"], script[src*="js/site.min.js"], script[src*="js/config.js"]'
    );
    const raw = el ? el.getAttribute("href") || el.getAttribute("src") || "" : "";
    if (raw.startsWith("/")) return "/";
    const m = raw.match(/^((?:\.\.\/)+)/);
    return m ? m[1] : "";
  } catch {
    return "";
  }
})();

/**
 * Centralized Business Configuration for Satokia Cargo Packers & Movers
 */
window.SATOKIA_CONFIG = {
  business: {
    name: "Satokia Cargo Packers & Movers",
    shortName: "Satokia Cargo",
    owner: "Praveen Kumar",
    establishedYear: 2018,
    primaryPhoneDisplay: "+91 9573799672",
    primaryPhoneTel: "+919573799672",
    secondaryPhoneDisplay: "+91 7907936994",
    secondaryPhoneTel: "+917907936994",
    whatsappNumber: "919573799672",
    email: "",
    gstin: "37EMJPK2478F1ZQ",
    shortAddress: "MIG 2A, 65-5-267/A, Sriharipuram Gullalapalem, Malkapuram, Visakhapatnam – 530011",
    fullAddress:
      "MIG 2A, 65-5-267/A, Sriharipuram Gullalapalem, Malkapuram, Visakhapatnam – 530011, Andhra Pradesh, India.",
    coverage: "Local and All Over India",
    copyrightYear: 2026,
    developerCredit: {
      text: "Websirg Digital Solutions",
      url: "https://www.websirg.com",
    },
    googleMapsDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=MIG+2A+65-5-267%2FA+Sriharipuram+Gullalapalem+Malkapuram+Visakhapatnam+530011+Andhra+Pradesh+India",
  },

  /**
   * Verified operational figures — leave null until owner supplies confirmed records.
   */
  stats: {
    establishedYear: 2018,
    happyCustomers: null,
    completedRelocations: null,
    customerRating: null,
    verifiedReviewsCount: null,
    ratingScale: 5,
  },

  /**
   * Populate only when verified URLs / Search Console / Analytics IDs are confirmed.
   */
  seo: {
    confirmedSiteUrl: "https://www.satokiacargopackersandmovers.in",
    googleSiteVerification: "",
    googleAnalyticsId: "",
    googleTagManagerId: "",
    googleBusinessProfileUrl: "",
  },

  propertySizeOptions: [
    "1 RK",
    "1 BHK",
    "2 BHK",
    "3 BHK",
    "4 BHK+",
    "Independent House",
    "Office / Commercial",
    "Vehicle Only",
  ],

  /**
   * Populate only when verified social media URLs are confirmed.
   */
  socialLinks: [],

  customerCategories: [
    "General Customer",
    "Indian Navy",
    "Indian Army",
    "CISF",
    "BSF",
    "Indian Coast Guard",
    "Government Employee",
    "Corporate Customer",
    "Other",
  ],

  servicesList: [
    "Home Shifting",
    "Office Relocation",
    "Car Transportation",
    "Bike Transportation",
    "Packing & Moving",
    "Loading & Unloading",
    "Pet Relocation",
    "Local Shifting",
    "Domestic Relocation",
    "All India Transportation",
    "Other Requirements",
  ],

  householdItemsList: [
    "Double Bed / Mattress",
    "Single Bed",
    "Sofa Set",
    "Refrigerator",
    "Washing Machine",
    "Dining Table & Chairs",
    "Wardrobe / Almirah",
    "Television / LED TV",
    "Air Conditioner (AC)",
    "Study / Office Desk",
    "Packed Moving Boxes",
    "1 BHK Full Load",
    "2 BHK Full Load",
    "3 BHK Full Load",
    "Car / Two-Wheeler",
    "Other / Custom Item",
  ],

  locationProvider: {
    googlePlacesApiKey: "",
    countryCode: "in",
    localSuggestions: [
      "Malkapuram, Visakhapatnam, Andhra Pradesh",
      "Sriharipuram, Malkapuram, Visakhapatnam, Andhra Pradesh",
      "Gajuwaka, Visakhapatnam, Andhra Pradesh",
      "NAD Junction, Visakhapatnam, Andhra Pradesh",
      "MVP Colony, Visakhapatnam, Andhra Pradesh",
      "Dwaraka Nagar, Visakhapatnam, Andhra Pradesh",
      "Seethammadhara, Visakhapatnam, Andhra Pradesh",
      "Madhurawada, Visakhapatnam, Andhra Pradesh",
      "Visakhapatnam, Andhra Pradesh",
      "Vijayawada, Andhra Pradesh",
      "Tirupati, Andhra Pradesh",
      "Hyderabad, Telangana",
      "Bengaluru, Karnataka",
      "Chennai, Tamil Nadu",
      "Mumbai, Maharashtra",
      "Pune, Maharashtra",
      "Delhi NCR / New Delhi",
      "Noida, Uttar Pradesh",
      "Agra, Uttar Pradesh",
    ],
  },

  gallery: [
    {
      category: "Vehicle Transportation",
      tag: "Car Transportation",
      title: "Hyundai Creta SUV Delivery Handover",
      caption: "Safe customer car delivery handover following enclosed interstate vehicle transport.",
      src: "assets/images/op-creta-delivery.webp",
      smSrc: "assets/images/op-creta-delivery-sm.webp",
      alt: "Customer receiving transported black Hyundai Creta SUV in covered parking bay",
    },
    {
      category: "Vehicle Transportation",
      tag: "Car Transportation",
      title: "Visakhapatnam Customer Ertiga Handover",
      caption: "Doorstep delivery of transported family MPV in Visakhapatnam by Satokia Cargo team.",
      src: "assets/images/op-ertiga-delivery.webp",
      smSrc: "assets/images/op-ertiga-delivery-sm.webp",
      alt: "Customer standing beside white Maruti Ertiga after safe delivery in Visakhapatnam",
    },
    {
      category: "Vehicle Transportation",
      tag: "Car Transportation",
      title: "Double-Deck Car Carrier Loading",
      caption: "Hydraulic enclosed carrier container transporting SUVs and passenger EVs safely.",
      src: "assets/images/op-car-carrier.webp",
      smSrc: "assets/images/op-car-carrier-sm.webp",
      alt: "Double-deck hydraulic car carrier loading vehicles with wheel straps",
    },
    {
      category: "Household Shifting",
      tag: "Household Shifting",
      title: "Container Packed Home & Two-Wheeler",
      caption: "Corrugated furniture wrapping, steel trunk, luggage, and cushioned two-wheeler inside closed container.",
      src: "assets/images/op-household-load.webp",
      smSrc: "assets/images/op-household-load-sm.webp",
      alt: "Packed household boxes, wrapped sofa, and scooter secured inside container truck",
    },
    {
      category: "Vehicle Transportation",
      tag: "Car Transportation",
      title: "Hydraulic Ramp Pickup Carrier",
      caption: "Wide hydraulic ramp loading for heavy pickup trucks and family SUVs on highway routes.",
      src: "assets/images/op-hilux-carrier.webp",
      smSrc: "assets/images/op-hilux-carrier-sm.webp",
      alt: "Pickup truck loaded carefully onto yellow hydraulic car carrier ramp",
    },
    {
      category: "Household Shifting",
      tag: "Loading & Unloading",
      title: "Visakhapatnam Container Household Load",
      caption: "Systematic container stacking for wrapped mattresses, labelled cartons, bicycles, and home plants.",
      src: "assets/images/op-vizag-loading.webp",
      smSrc: "assets/images/op-vizag-loading-sm.webp",
      alt: "Relocation crew loading household cartons, plants, and bicycle in Visakhapatnam",
    },
    {
      category: "Vehicle Transportation",
      tag: "Car Transportation",
      title: "Luxury SUV Two-Level Carrier",
      caption: "Multi-tier carrier loading for SUVs with careful wheel strapping and enclosed transit.",
      src: "assets/images/op-suv-carrier.webp",
      smSrc: "assets/images/op-suv-carrier-sm.webp",
      alt: "Luxury SUVs secured inside two-level enclosed car carrier truck",
    },
    {
      category: "Packing & Moving",
      tag: "Household Shifting",
      title: "Sofa & Furniture Stretch Wrapping",
      caption: "Multi-layer wrapping and protective cushioning for residential furniture and appliances.",
      src: "assets/images/about.webp",
      smSrc: "assets/images/about-sm.webp",
      alt: "Household furniture packing and sofa stretch wrapping",
    },
    {
      category: "Packing & Moving",
      tag: "Office Shifting",
      title: "Office Relocation Packing",
      caption: "Anti-static foam cushioning and labelled crates for monitors and office furniture.",
      src: "assets/images/office.webp",
      smSrc: "assets/images/office-sm.webp",
      alt: "Relocation crew packing computer monitors and office chairs",
    },
    {
      category: "Packing & Moving",
      tag: "Packing Materials",
      title: "Packing Materials Preparation",
      caption: "Sturdy sealed corrugated boxes, bubble rolls, and edge protectors ready for dispatch.",
      src: "assets/images/packing.webp",
      smSrc: "assets/images/packing-sm.webp",
      alt: "Stacked corrugated moving cartons and bubble wrap rolls",
    },
  ],

  videos: [
    {
      id: "naval-household-loading",
      category: "Household Shifting",
      title: "Residential & Quarters Container Loading",
      label: "Watch Operations Videos (7 Clips)",
      sub: "Crew carrying wrapped cartons, steel trunks & mattresses into enclosed truck.",
      src: "assets/videos/naval-household-loading.mp4",
      poster: "assets/images/poster-naval-loading.webp",
      watchPath: "videos/residential-container-loading/",
      durationSec: 15,
      durationIso: "PT15S",
    },
    {
      id: "naval-quarters-packing",
      category: "Packing & Moving",
      title: "Full Flat Packing & Lobby Staging",
      label: "Wrapped Furniture & Cartons",
      sub: "Corrugated furniture, wrapped mattresses, chairs, and defence trunks prepared for loading.",
      src: "assets/videos/naval-quarters-packing.mp4",
      poster: "assets/images/poster-naval-packing.webp",
      watchPath: "videos/full-flat-packing/",
      durationSec: 42,
      durationIso: "PT42S",
    },
    {
      id: "innova-carrier",
      category: "Vehicle Transportation",
      title: "Enclosed Car Carrier Loading",
      label: "SUV Carrier Ramp Loading",
      sub: "Hydraulic ramp loading for family SUVs with careful marshalling.",
      src: "assets/videos/innova-carrier.mp4",
      poster: "assets/images/poster-innova-carrier.webp",
      watchPath: "videos/enclosed-car-carrier/",
      durationSec: 28,
      durationIso: "PT28S",
    },
    {
      id: "household-packing",
      category: "Packing & Moving",
      title: "Multi-Layer Household Packing Walkthrough",
      label: "Home & Appliance Packing",
      sub: "Corrugated carton cushioning, refrigerator stretch wrap & defence move labelling.",
      src: "assets/videos/household-packing.mp4",
      poster: "assets/images/poster-household-packing.webp",
      watchPath: "videos/household-packing-walkthrough/",
      durationSec: 30,
      durationIso: "PT30S",
    },
    {
      id: "sedan-carrier",
      category: "Vehicle Transportation",
      title: "Double-Deck Car Carrier Transit",
      label: "Sedan Carrier Loading",
      sub: "Multi-vehicle carrier bay alignment and safe ramp clearance.",
      src: "assets/videos/sedan-carrier.mp4",
      poster: "assets/images/poster-sedan-carrier.webp",
      watchPath: "videos/double-deck-car-carrier/",
      durationSec: 24,
      durationIso: "PT24S",
    },
    {
      id: "pickup-ramp",
      category: "Vehicle Transportation",
      title: "Heavy SUV & Pickup Carrier Loading",
      label: "Pickup Ramp Loading",
      sub: "Guided hydraulic ramp climb into weather-shielded container bay.",
      src: "assets/videos/pickup-ramp.mp4",
      poster: "assets/images/poster-pickup-ramp.webp",
      watchPath: "videos/pickup-ramp-loading/",
      durationSec: 13,
      durationIso: "PT13S",
    },
    {
      id: "ev-carrier",
      category: "Vehicle Transportation",
      title: "EV & Highway Carrier Operations",
      label: "EV Carrier Loading",
      sub: "Safe low-clearance hydraulic ramp loading along national highway corridors.",
      src: "assets/videos/ev-carrier.mp4",
      poster: "assets/images/poster-ev-carrier.webp",
      watchPath: "videos/ev-carrier-operations/",
      durationSec: 20,
      durationIso: "PT20S",
    },
  ],

  testimonials: [],

  popup: {
    delayMs: 30000,
    completedSessionKey: "satokia_quote_handoff_done",
    draftStorageKey: "satokia_popup_draft",
  },
};
