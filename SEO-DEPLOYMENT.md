# External SEO & Search Console Deployment Checklist

Production domain canonicalization (`https://www.satokiacargopackersandmovers.in/`), active `sitemap.xml`, active `robots.txt`, `CNAME`, self-hosted WOFF2 fonts, and JSON-LD structured data are configured across all 20 indexable pages.

## Remaining Owner Actions After Deployment

1. **Google Search Console (GSC) Verification & Sitemap Submission**:
   - Add domain property `satokiacargopackersandmovers.in` (or URL-prefix `https://www.satokiacargopackersandmovers.in/`) in Google Search Console.
   - Verify ownership via your DNS TXT record (recommended) or insert the GSC verification token into `SATOKIA_CONFIG.seo.googleSiteVerification` inside `js/config.js`.
   - Submit `https://www.satokiacargopackersandmovers.in/sitemap.xml` in the GSC Sitemaps report and run **Request Indexing** via URL Inspection on `/`, `/services.html`, `/defence-govt.html`, `/services/household-shifting.html`, `/services/car-transportation.html`, and `/contact.html`.
2. **Google Business Profile (GBP) Optimization**:
   - Confirm primary category (**Packers and Movers** / **Moving Company**), exact Malkapuram Visakhapatnam address (`MIG 2A, 65-5-267/A, Sriharipuram Gullalapalem, Malkapuram, Visakhapatnam – 530011`), GSTIN-registered business name, both phone numbers (`+91 9573799672`, `+91 7907936994`), and website URL (`https://www.satokiacargopackersandmovers.in/`).
   - Upload real operational photos/videos and request genuine customer reviews; once published, set `googleBusinessProfileUrl` in `js/config.js` and add verified reviews to `reviews.json`.
3. **Google Analytics 4 (Optional)**:
   - Populate `SATOKIA_CONFIG.seo.googleAnalyticsId` (`G-...`) inside `js/config.js` and rebuild `js/site.min.js`.
4. **Post-Launch Live Checks**:
   - Run PageSpeed Insights / Chrome DevTools Lighthouse against `https://www.satokiacargopackersandmovers.in/` on mobile & desktop to record actual LCP, INP, and CLS scores, and test WhatsApp deep links directly on a physical Android/iOS device.
