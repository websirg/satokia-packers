# External SEO & Search Console Deployment Checklist

Production domain canonicalization (`https://www.satokiacargopackersandmovers.in/`), active image & video `sitemap.xml` (34 indexable pages including `services/pet-relocation.html`), active `robots.txt`, `CNAME`, self-hosted WOFF2 fonts, and JSON-LD structured data (`MovingCompany`, `LocalBusiness`, `Organization`, `Service`, `WebSite`, `WebPage`, `BreadcrumbList`, `ImageObject`, `VideoObject`, `BlogPosting`, `FAQPage`) are configured.

## Remaining Owner Actions After Deployment

1. **Remove Stray Apex DNS A Record (`2.57.91.91`)**:
   - Keep only GitHub Pages' four A records (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and `www` CNAME -> `websirg.github.io.` so GitHub Pages can issue an SSL certificate for `https://satokiacargopackersandmovers.in/`.
2. **Google Search Console (GSC) Verification & Sitemap Submission**:
   - The Hostinger DNS TXT verification record (`google-site-verification=NV68LMPcCvLK68FsDto4XY-LZRCRT3Pt4Ef_9n4vcXQ`) is already live in public DNS. Complete ownership verification in Google Search Console for `satokiacargopackersandmovers.in` / `https://www.satokiacargopackersandmovers.in/`.
   - Submit `https://www.satokiacargopackersandmovers.in/sitemap.xml` in the GSC Sitemaps report and run **Request Indexing** via URL Inspection on `/`, `/services.html`, `/services/pet-relocation.html`, `/defence-govt.html`, `/services/household-shifting.html`, `/services/car-transportation.html`, and `/contact.html`.
3. **Google Business Profile (GBP) Optimization**:
   - Confirm primary category (**Packers and Movers** / **Moving Company**), exact Malkapuram Visakhapatnam address (`MIG 2A, 65-5-267/A, Sriharipuram Gullalapalem, Malkapuram, Visakhapatnam – 530011`), GSTIN-registered business name, both phone numbers (`+91 9573799672`, `+91 7907936994`), and website URL (`https://www.satokiacargopackersandmovers.in/`).
   - Upload real operational photos/videos and request genuine customer reviews; once published, set `googleBusinessProfileUrl` in `js/config.js` and add verified reviews to `reviews.json`.
4. **Google Analytics 4 & Google Tag Manager (Optional)**:
   - Populate `SATOKIA_CONFIG.seo.googleAnalyticsId` (`G-...`) or `googleTagManagerId` (`GTM-...`) inside `js/config.js` and rebuild `js/site.min.js`. Built-in non-PII hooks track `call_click`, `whatsapp_click`, `quote_form_submit`, `video_play`, `service_select`, `pet_relocation_select`, `quote_cta_click`, `quote_form_start`, and `promotional_video_play`.
5. **Post-Launch Live Checks**:
   - Run PageSpeed Insights / Chrome DevTools Lighthouse against `https://www.satokiacargopackersandmovers.in/` on mobile & desktop to record actual LCP, INP, and CLS scores, and test WhatsApp deep links directly on a physical Android/iOS device.
