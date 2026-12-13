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

SEO endpoints are available at `/sitemap.xml`, `/robots.txt`, `/ads.txt`, and `/llms.txt`.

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
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
NEXT_PUBLIC_AFFILIATE_LOAN_URL=https://example.com/loan-offers
NEXT_PUBLIC_AFFILIATE_INTERIORS_URL=https://example.com/interior-offers
NEXT_PUBLIC_FEEDBACK_ENDPOINT=
NEXT_PUBLIC_PRO_REPORT_PRICE_INR=99
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
```

Use [`.env.example`](./.env.example) as the complete configuration template. Never commit `.env.local` or Razorpay secret credentials.

Update `public/ads.txt` with the final AdSense publisher configuration after approval.

## Deployment Checklist

1. Install dependencies and verify the production build.
2. Push the project to GitHub.
3. Connect the repository to Vercel or Cloudflare Pages.
4. Add the environment variables under the hosting provider's environment settings.
5. Connect the `.in` domain and set `NEXT_PUBLIC_SITE_URL` to its public HTTPS URL.
6. Submit `/sitemap.xml` to Google Search Console.
7. Request indexing for `/`, `/guides`, and `/guides/pune`.
8. Apply for Google AdSense, configure the publisher ID, and update `public/ads.txt`.
9. Replace placeholder affiliate URLs with approved offer links from Cuelinks, Admitad, Paisabazaar, Livspace, or another provider.
