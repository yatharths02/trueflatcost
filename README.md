# TrueFlatCost India

A Next.js 15 starter for Indian flat-cost, stamp-duty, GST, MODT, and home-loan EMI calculators. It includes technical SEO, city and locality pages, statutory guides, and hooks for Google AdSense and affiliate offers.

The project can be deployed on Vercel or Cloudflare Pages with no application server cost.

## Features

- Pan-India flat-cost and home-loan EMI calculator
- City, locality, and local-body jurisdiction calculator pages
- Locality search that selects an indicative jurisdiction and displays a rate caveat
- Stamp-duty and GST guides for FY 2026-27
- FAQ and breadcrumb structured data
- Sitemap, robots, AdSense, and LLM metadata files
- Vercel Web Analytics, Speed Insights, and OpenTelemetry tracing
- About, feedback, privacy, and disclaimer pages
- AdSense and affiliate integration hooks

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Interactive pan-India flat-cost and EMI calculator |
| `/[city]/[locality]` | City and locality calculator pages |
| `/guides` | India-wide guide index |
| `/guides/[city]` | City-specific stamp-duty and GST guide |
| `/about` | Calculation methodology and source information |
| `/feedback` | Feedback and rate-update form |
| `/privacy-policy` | Privacy policy |
| `/disclaimer` | Legal and calculation disclaimer |

The supported city routes cover Pune, Mumbai/MMR, Bengaluru, Hyderabad, Delhi, Gurgaon, Noida, and Chennai, with separate indicative zones for selected municipal and rural jurisdictions. Locality mappings and estimated rates must be verified with the relevant government registration portal before purchase.

SEO endpoints are available at `/sitemap.xml`, `/robots.txt`, `/ads.txt`, and `/llms.txt`. Google site verification is configured through the root metadata.

## Local Development

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm start
```

## Quality Checks

```bash
npm test
npm run test:coverage
npm run lint
npm run build
```

The coverage command enforces 100% statement, branch, function, and line coverage for the jurisdiction data/calculation modules and locality lookup component.

## Environment Variables

Create a local `.env.local` file and add the values required for your deployment:

```dotenv
NEXT_PUBLIC_SITE_URL=https://yourdomain.in
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-1234567890123456
NEXT_PUBLIC_ADSENSE_SLOT_HOME_BELOW_CALC=
NEXT_PUBLIC_ADSENSE_SLOT_GUIDES_INDEX_BOTTOM=
NEXT_PUBLIC_ADSENSE_SLOT_GUIDE_PUNE_MID=
NEXT_PUBLIC_ADSENSE_SLOT_GUIDE_MUMBAI_MID=
NEXT_PUBLIC_ADSENSE_SLOT_GUIDE_BENGALURU_MID=
NEXT_PUBLIC_ADSENSE_SLOT_GUIDE_HYDERABAD_MID=
NEXT_PUBLIC_ADSENSE_SLOT_GUIDE_DELHI_MID=
NEXT_PUBLIC_ADSENSE_SLOT_GUIDE_GURGAON_MID=
NEXT_PUBLIC_ADSENSE_SLOT_GUIDE_NOIDA_MID=
NEXT_PUBLIC_ADSENSE_SLOT_GUIDE_CHENNAI_MID=
NEXT_PUBLIC_AFFILIATE_LOAN_URL=https://example.com/loan-offers
NEXT_PUBLIC_AFFILIATE_INTERIORS_URL=https://example.com/interior-offers
NEXT_PUBLIC_FEEDBACK_ENDPOINT=
NEXT_PUBLIC_PRO_REPORT_PRICE_INR=99
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
```

Use [`.env.example`](./.env.example) as the complete configuration template. Never commit `.env.local` or Razorpay secret credentials.

After AdSense approval, set the publisher ID and the numeric ad unit IDs above in the hosting environment. `/ads.txt` is generated from the configured publisher ID, so no placeholder seller record is published.

## Deployment Checklist

1. Install dependencies and verify the production build.
2. Push the project to GitHub.
3. Connect the repository to Vercel or Cloudflare Pages.
4. Add the environment variables under the hosting provider's environment settings.
5. Connect the `.in` domain and set `NEXT_PUBLIC_SITE_URL` to its public HTTPS URL.
6. Submit `/sitemap.xml` to Google Search Console.
7. Request indexing for `/`, `/guides`, and `/guides/pune`.
8. Apply for Google AdSense, configure the publisher and ad unit IDs, then verify `/ads.txt` returns the matching seller record.
9. Replace placeholder affiliate URLs with approved offer links from Cuelinks, Admitad, Paisabazaar, Livspace, or another provider.
10. Enable Web Analytics and Speed Insights in the Vercel project dashboard to collect production data.
11. If serving ads to users in the EEA, UK, or Switzerland, configure a Google-certified consent management platform in AdSense before serving personalized ads.
