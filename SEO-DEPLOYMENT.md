# External SEO & Search Console Deployment Checklist

Once the final production HTTPS domain (e.g., `https://www.yourdomain.com`) is live on hosting:

1. **Production Domain Canonicalization & Sitemap**:
   - Replace `https://YOUR-DOMAIN.com` in `sitemap.xml` and `robots.txt` with your confirmed HTTPS domain (uncomment the `Sitemap:` line in `robots.txt`).
   - Add `<link rel="canonical" href="https://www.yourdomain.com/..." />` to each HTML `<head>` using the confirmed production URL, and populate `SATOKIA_CONFIG.seo.confirmedSiteUrl` inside `js/config.js`.
2. **Google Search Console Verification & Indexing**:
   - Add the domain property in Google Search Console, verify via DNS TXT record or HTML verification meta token (`SATOKIA_CONFIG.seo.googleSiteVerification`), submit `sitemap.xml`, and inspect key landing URLs.
3. **Google Business Profile (GBP)**:
   - Link the live Visakhapatnam Malkapuram profile (`MIG 2A, 65-5-267/A, Sriharipuram Gullalapalem, Malkapuram, Visakhapatnam – 530011`) to the live website URL and add the profile URL into `SATOKIA_CONFIG.seo.googleBusinessProfileUrl`.
4. **Google Analytics 4 (Optional)**:
   - Set your confirmed GA4 ID (`G-...`) inside `SATOKIA_CONFIG.seo.googleAnalyticsId` in `js/config.js` to enable deferred analytics loading automatically.
5. **Post-Launch Field Testing**:
   - Measure live Core Web Vitals (LCP, INP, CLS) in PageSpeed Insights / Lighthouse on mobile & desktop against real network hosting, and manually verify WhatsApp app handoff on Android/iOS.
