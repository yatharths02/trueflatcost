# Repository Instructions

## Stack and Commands

- Next.js 15 App Router, React 19, TypeScript 5 strict mode, Tailwind CSS 3, and Vitest.
- Use Node.js 20+ and npm 10+ (`package.json` declares these engine requirements).
- Install: `npm install`
- Development server: `npm run dev` (http://localhost:3000)
- Production build: `npm run build`
- Production server: `npm start`
- TypeScript check: `npm run lint` (`tsc --noEmit`; there is no ESLint configuration/script)
- Full tests: `npm test`
- Single test file: `npm test -- src/lib/flat-cost.test.ts` (replace the path for another file)
- Test name/filter: `npm test -- src/lib/flat-cost.test.ts -t "calculates a standard monthly EMI"`
- Watch mode: `npm run test:watch`
- Coverage: `npm run test:coverage`

The coverage run enforces 100% statement, branch, function, and line coverage for the files listed in `vitest.config.mts`. Component tests that need a browser DOM use `// @vitest-environment jsdom`.

Copy `.env.example` to `.env.local` for local configuration. Public values use `NEXT_PUBLIC_*`; keep Razorpay secrets server-only. `NEXT_PUBLIC_SITE_URL` drives metadata, canonical URLs, and sitemap URLs.

## Architecture

- `src/app/` contains App Router pages, generated metadata, static params, and route handlers. Shared shell, navigation, footer, AdSense loading, and default SEO metadata live in `src/app/layout.tsx`.
- `src/data/zones.ts` is the jurisdiction registry. Each `ZoneConfig` supplies the route slugs, state, stamp-duty rules, registration rules/cap, MODT label, portal, caveat, and default price. `ZONES` is also the source for locality-route generation and `generateStaticParams`.
- `src/data/localities.ts` maps searchable locality names to zone IDs. `src/components/LocalityLookup.tsx` updates the active calculator zone; route pages do not read the locality search state.
- `src/lib/flat-cost.ts` is the pure calculation engine. It receives a zone and purchase inputs and returns agreement value, stamp/registration/GST, extras, loan cost, EMI, upfront cash, lifetime cost, TDS, and RBI down-payment guardrails.
- `src/components/FlatCostCalculator.tsx` is the client-side state and UI layer. It calls `calculateFlatCost` through `useMemo`, keeps raw numeric input strings editable until blur validation, and switches parking/possession versus resale brokerage behavior.
- `src/data/guides.ts` owns city guide content. `src/app/guides/page.tsx` renders the index and `src/app/guides/[city]/page.tsx` renders guide pages from `CITY_GUIDES`.
- `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/ads.txt/route.ts`, and `public/llms.txt` are SEO/advertising surfaces. Add new indexed city/locality content to the relevant data array so static params and sitemap entries stay derived.
- `src/app/api/create-order/route.ts` creates Razorpay orders and deliberately returns a demo order when Razorpay credentials are absent or placeholders. `src/app/api/verify-payment/route.ts` verifies Razorpay HMAC signatures server-side.

## Repository Conventions

- Use the `@/` alias for imports from `src` (configured in both `tsconfig.json` and `vitest.config.mts`).
- Keep jurisdiction/rate data declarative in `ZONES`, `LOCALITIES`, or `CITY_GUIDES`; do not duplicate route names or statutory summaries into page components.
- Both locality dynamic pages and city guide pages use `generateStaticParams` plus `Promise`-based `params`, following Next.js 15 App Router conventions in this repository.
- Preserve caveats and verification language when changing rates or jurisdiction mappings. The UI and guides model indicative values, not legally binding advice.
- `calculateFlatCost` must receive amounts in lakhs only for the public input fields; it converts lakh values to rupees internally. Deal type controls taxable/additional-cost behavior: under-construction has parking, possession, and 5% GST; ready/resale behavior differs in the existing calculation functions.
- Numeric calculator inputs are clamped in `calculateFlatCost` and also normalized on blur in `FlatCostCalculator`; preserve both behaviors for shared defensive calculation and accessible editing.
- Reuse `getSiteUrl()` instead of constructing production URLs directly. It normalizes bare hostnames and invalid/unsupported environment values to `https://trueflatcost.in`.
- Ad and affiliate components return `null` unless their corresponding public environment variables are configured. Ad slots require a valid publisher ID and numeric slot ID. Use sponsored/noopener attributes for affiliate links.
- Tests should be colocated with their source module where practical. Vitest aliases and jsdom behavior come from `vitest.config.mts`; component tests can import React components directly under the jsdom environment annotation.
- Keep each route's canonical URL specific to that page; the root canonical is inherited unless a child route overrides it.
- AdSense slots use logical keys in components but require numeric account ad-unit IDs from the matching `NEXT_PUBLIC_ADSENSE_SLOT_*` environment variables. `/ads.txt` is generated from the configured publisher ID.

## Copilot Implementation Workflow

- Treat clear change requests as authorization to implement, not just provide a plan. Use repository conventions and reasonable low-risk assumptions instead of asking the user to repeat routine decisions; ask only when a material requirement is ambiguous or blocked.
- Inspect existing worktree changes first, preserve unrelated edits, and make the smallest complete change. Afterward, review the final diff and verify affected behavior, including relevant neighboring routes or flows.
- Add focused regression tests for changed behavior. After code changes, run `npm test` and `npm run lint`; also run `npm run build` for routing, metadata, configuration, or runtime changes. If a check fails, fix the regression or state the blocker rather than claiming success.
- Report completed changes, checks actually run, and any remaining account-side setup explicitly.
- Do not invent or silently change statutory rates. For tax, registration, or lending-rule changes, preserve caveats and require authoritative source verification.
- For SEO or monetization changes, keep route-specific canonical metadata, matching `ads.txt` publisher/ad-unit configuration, accurate privacy disclosures, and no placeholder account identifiers in production output.
