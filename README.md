# TrueFlatCost India — SEO & AdSense-Ready Next.js 15 Starter

Zero-server-cost (₹0/mo hosting on Vercel or Cloudflare Pages) Indian Flat Cost, Stamp Duty, GST, MODT & Home Loan EMI Calculator with full technical SEO, 8 city-wise statutory guides, and AdSense/affiliate hooks.

## Included Pages & SEO Assets
- `/` — Interactive Pan-India Flat Cost & Home Loan EMI Calculator
- `/[city]/[locality]` — Programmatic city/locality calculator routes (Pune, Mumbai, Bengaluru, Hyderabad, Delhi, Gurgaon, Noida, Chennai)
- `/guides` & `/guides/[city]` — 8 verified FY 2026–27 Stamp Duty & GST guides with `FAQPage` + `BreadcrumbList` JSON-LD
- `/about` — E-E-A-T calculation methodology & IGR/RBI sources
- `/feedback` — Working Feedback & Rate-Update form (plugs into Formspree or any webhook)
- `/privacy-policy` & `/disclaimer` — Google AdSense & Indian affiliate disclosure compliant
- `/sitemap.xml`, `/robots.txt`, `/ads.txt`, `/llms.txt`

## 15-Minute Go-Live Checklist
1. `npm install && npm run build` (verify zero build errors locally).
2. Push to GitHub and connect to **Vercel** or **Cloudflare Pages** (₹0/month).
3. Attach your `.in` domain (~₹600–₹800/year) and set `NEXT_PUBLIC_SITE_URL=https://yourdomain.in`.
4. Submit `https://yourdomain.in/sitemap.xml` in **Google Search Console** and request indexing on `/`, `/guides`, and `/guides/pune`.
5. Apply for **Google AdSense** (once approved, set `NEXT_PUBLIC_ADSENSE_CLIENT` and update `public/ads.txt`).
6. Plug in Indian affiliate URLs (Cuelinks / Admitad / Paisabazaar / Livspace) via `NEXT_PUBLIC_AFFILIATE_LOAN_URL` and `NEXT_PUBLIC_AFFILIATE_INTERIORS_URL`.
