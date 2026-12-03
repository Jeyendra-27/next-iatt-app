# SEO audit: www.iatsolutions.co (Phase 4)

Audited on the **live site** on 3 December 2026, after Batches 1–5 were pushed (latest live commit `11dd9cd`). Compared with the baseline in [SEO-BASELINE.md](SEO-BASELINE.md) (snapshot of 2 December 2026). Raw result: [seo-baseline/urls-2026-12-03-final.json](seo-baseline/urls-2026-12-03-final.json).

## Summary

- **All 15 pages pass** every page-level check: status 200, unique title and description, self-canonical, `index, follow`, Open Graph and Twitter tags (each once), one H1, no skipped heading levels, alt text on every image, one structured-data block, in the sitemap, linked internally.
- **Nothing was deindexed or broken:** no URL changed; no `noindex` anywhere in production (HTML, headers or `robots.txt`); `robots.txt` is byte-for-byte what it was.
- **Every change from the baseline was approved:** the per-batch approvals are listed under [What changed](#what-changed-vs-the-baseline).
- **Speed (lab data):** mobile LCP on the four key pages went from **2.8–3.8 s to 0.93 s**, and the Lighthouse performance score from **82–95 to 100**. There is still not enough real-visitor (field) data to judge Core Web Vitals.
- **Open items** are mostly owner tasks: the Google Business Profile (which blocks `LocalBusiness` schema), Search Console follow-up, the `ogd` subdomain check, and switching the CSP from report-only to enforcing. See [Remaining issues](#remaining-issues-and-next-steps).

## How it was checked

| Check | Method |
|---|---|
| Page tags, headings, images, schema, sitemap, links | `curl` of the live server HTML for each page, parsed by a script (no JavaScript run) |
| Browser behaviour | Headless Chrome (Playwright) on the live site: 15 pages at 320, 375, 768, 1024 and 1440 px, scrolled to the end: console errors, hydration warnings, failed requests, broken images, missing alt, sideways scroll, broken `#` anchors |
| Internal links | Every unique internal link from those pages requested directly: must be 200 with no redirect |
| Redirects and hosts | `curl` following each hop on the live site |
| Structured data | Every type and property checked against the official Schema.org vocabulary file (live JSON-LD) |
| Performance, accessibility, best practices, SEO | Lighthouse 12.8.2 on the live site, mobile and desktop, 3 runs per page, median (lab data) |
| Keyboard, menu, form, 404, preview noindex | Local production build of the same commit (no form is ever sent: requests to Formspree are blocked in tests) |
| Build quality | `npm run build`, `npm run lint`, `npx tsc --noEmit -p jsconfig.json`, `npm audit` |

## Page-by-page checklist (live)

Every column passed on every page. ✓ = pass.

| Page | Status | Title (chars) | Description (chars) | Canonical | Robots | OG | Twitter | H1 / headings | Alt text | Schema | Sitemap `lastmod` | Linked internally |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` 🔒 | 200 | ✓ 67 | ✓ 137 | ✓ | ✓ | ✓ | ✓ | ✓ 1 / 14 | ✓ 42/42 | Organization, WebSite, WebPage | 2026-12-03 | ✓ |
| `/about` 🔒 | 200 | ✓ 61 | ✓ 150 | ✓ | ✓ | ✓ | ✓ | ✓ 1 / 10 | ✓ 3/3 | + BreadcrumbList | 2026-12-03 | ✓ |
| `/services` 🔒 | 200 | ✓ 56 | ✓ 158 | ✓ | ✓ | ✓ | ✓ | ✓ 1 / 7 | ✓ 2/2 | + BreadcrumbList | 2026-12-03 | ✓ |
| `/contact` | 200 | ✓ 59 | ✓ 153 | ✓ | ✓ | ✓ | ✓ | ✓ 1 / 3 | ✓ 3/3 | + BreadcrumbList | 2026-12-02 | ✓ |
| `/solutions` 🔒 | 200 | ✓ 57 | ✓ 156 | ✓ | ✓ | ✓ | ✓ | ✓ 1 / 9 | ✓ 10/10 | + BreadcrumbList | 2026-12-03 | ✓ |
| `/ai-solutions` | 200 | ✓ 60 | ✓ 147 | ✓ | ✓ | ✓ | ✓ | ✓ 1 / 4 | ✓ 2/2 | + BreadcrumbList | 2026-12-03 | ✓ |
| `/web-ecommerce` 🔒 | 200 | ✓ 45 | ✓ 140 | ✓ | ✓ | ✓ | ✓ | ✓ 1 / 1 | ✓ 14/14 | + BreadcrumbList | 2026-12-03 | ✓ |
| `/services/crm-hrm-erp` 🔒 | 200 | ✓ 61 | ✓ 159 | ✓ | ✓ | ✓ | ✓ | ✓ 1 / 11 | ✓ 3/3 | + BreadcrumbList, Service | 2026-12-03 | ✓ |
| `/services/mobile-app-development` 🔒 | 200 | ✓ 57 | ✓ 160 | ✓ | ✓ | ✓ | ✓ | ✓ 1 / 11 | ✓ 5/5 | + BreadcrumbList, Service | 2026-12-03 | ✓ |
| `/services/custom-web-applications` 🔒 | 200 | ✓ 61 | ✓ 160 | ✓ | ✓ | ✓ | ✓ | ✓ 1 / 11 | ✓ 3/3 | + BreadcrumbList, Service | 2026-12-03 | ✓ |
| `/services/cms-website-development` 🔒 | 200 | ✓ 60 | ✓ 146 | ✓ | ✓ | ✓ | ✓ | ✓ 1 / 11 | ✓ 3/3 | + BreadcrumbList, Service | 2026-12-03 | ✓ |
| `/services/ai-ml-solutions` 🔒 | 200 | ✓ 60 | ✓ 154 | ✓ | ✓ | ✓ | ✓ | ✓ 1 / 11 | ✓ 3/3 | + BreadcrumbList, Service | 2026-12-03 | ✓ |
| `/services/software-testing-qa` 🔒 | 200 | ✓ 57 | ✓ 155 | ✓ | ✓ | ✓ | ✓ | ✓ 1 / 11 | ✓ 3/3 | + BreadcrumbList, Service | 2026-12-03 | ✓ |
| `/terms` | 200 | ✓ 34 | ✓ 153 | ✓ | ✓ | ✓ | ✓ | ✓ 1 / 10 | ✓ 3/3 | + BreadcrumbList | 2026-08-06 | ✓ (footer) |
| `/privacy` 🔒 | 200 | ✓ 30 | ✓ 153 | ✓ | ✓ | ✓ | ✓ | ✓ 1 / 10 | ✓ 3/3 | + BreadcrumbList | 2026-08-06 | ✓ (footer) |

🔒 = protected page. Canonical = the page's own `https://www.iatsolutions.co` URL with no trailing slash (home: `https://www.iatsolutions.co`). Robots = `<meta name="robots" content="index, follow">` and no `X-Robots-Tag` header. All titles and all descriptions are unique. Every page also has `<html lang="en">`, one viewport tag (zoom allowed) and `og:locale` `en_IN`. Browser checks: **0 issues in 75 page loads.**

## What changed vs the baseline

### Per URL (status, canonical, robots, title, description, H1)

| Field | Change | Pages | Approved in |
|---|---|---|---|
| Status code | **None** | all 15 still 200 | — |
| URL | **None** | — | — |
| Canonical | Added (self-referencing) | 13 pages that had none; `/terms` and `/privacy` unchanged | Batch 2 |
| Robots meta | `index, follow` added (was absent, i.e. indexable by default) | all 15 | Batch 2 |
| Title | Changed | `/about`, `/services`, `/contact`, `/solutions`, `/ai-solutions`, `/web-ecommerce` | Batch 4 table |
| Description | Changed | all except `/privacy` | Batch 4 table |
| H1 | Changed (screen-reader-only headings on the slide decks; no visual change) | `/services`, `/solutions`, `/ai-solutions` | Batch 4 table (+ owner's wording for `/solutions`) |
| Open Graph / Twitter | Now page-specific (was the home page's on 12–14 pages); `og:locale` `en_US` → `en_IN` | all | Batch 2 |
| JSON-LD | Added (none before) | all | Batch 2 |

### By batch (one commit each, all on `main`)

| Batch | Commit | What |
|---|---|---|
| 1A | `9875814` | Contact page: correct Guindy address, phone (+91 89256 71055, `tel:` link), Mon–Sat hours |
| 1B | `22f71a8` | Contact form email subject uses iatsolutions.co |
| 1C | `7959e6d` | Home page no longer scrolls sideways at 320/375 px |
| 1D | `e617fc1` | Skip link, one `<main>` per page, keyboard-accessible mobile menu, focus outline, accessible form errors, real 404 page, error pages, `/solutions` alt text |
| 1D-2 / 1D-3 | `00cdbaf`, `fccfa94` | Footer Terms/Privacy contrast; client logo and screenshot alt text |
| — | `d98643d` | `jsconfig.json` fix so the type-check passes on TypeScript 6 |
| 1E | `0d50948` | Security headers; CSP in report-only mode |
| 1F | `db1ab07` | Lint errors fixed without behaviour changes |
| 1G | `f5ec8d2`, `9268af9` | README |
| 2A–2E | `7780d1f` | `site.js`, `routes.js`, `buildMetadata()`, JSON-LD, sitemap with real dates, `robots.js`, preview noindex |
| 2F | `0bd7b36` | In-content links to the service pages; "Related services" rows |
| 3A | `e5805e3` | Fonts self-hosted with `next/font` |
| 3C | `dd627ba` | Hero text visible from the first frame |
| 3B | `a7b23d7` | Resized AVIF/WebP images; lossless `og-image.png` |
| 3E | `3ee9620` | Technology icons self-hosted (no third-party requests) |
| 4 | `68054db` | Approved titles, descriptions and H1s; parent-company line on `/about` |
| 5 | `11dd9cd` | Redirects for old URLs |

**Not done from the plan, with reasons:** 3D (server-component conversion: measured saving of only ~3–8 KB compressed JS per page, at the risk of touching all 15 pages, with scores already 100); 3F (prefetch experiment: no measurable gain, reverted); `LocalBusiness` schema (blocked until the Business Profile is confirmed); new service pages (deferred by decision, see SEO-PLAN Batch 4).

## Redirects, hosts and status codes (live)

| Request | Result |
|---|---|
| `https://www.iatsolutions.co/` | 200 |
| `https://iatsolutions.co/`, `http://www.iatsolutions.co/` | 1 hop (308) → `https://www.iatsolutions.co/` |
| `http://iatsolutions.co/` | 2 hops (308 → 308), handled by Vercel; unchanged from the baseline |
| `/about/` (any trailing slash) | 1 hop (308) → `/about` |
| `/index` | 1 hop → `/` (was a 200 duplicate of the home page) |
| `/home/`, `/about-us/`, `/data-and-ai-services-2/`, `/mobility-services/` | 2 hops (slash, then redirect) → 200 page; 3 hops from the old non-`www` address. Accepted exception, see [REDIRECTS.md](REDIRECTS.md) |
| `?ref=` and other query strings | Page returns 200; canonical has no query string |
| `/About` (uppercase) | 404 (unchanged) |
| Unknown page, unknown service slug, old unrelated WordPress URLs, `/sitemap_index.xml` | 404 with a `noindex` "Page not found" page linking to Home, Services, Our work and Contact |

No redirect loops; no redirect points to the home page except the two old home-page URLs; no internal link goes through a redirect.

## Indexing controls

| Check | Result |
|---|---|
| Live `robots.txt` | `User-Agent: * / Allow: / / Sitemap: https://www.iatsolutions.co/sitemap.xml` (identical to the baseline) |
| Live `sitemap.xml` | The 15 pages, absolute `www` URLs, real `lastmod` dates (no longer the build time) |
| `noindex` in production | **None** on any page (HTML or headers) |
| Preview deployments (local build with `VERCEL_ENV=preview`) | `robots.txt` `Disallow: /`, `noindex, nofollow` meta and `X-Robots-Tag` on every response |
| Missing `VERCEL_ENV` or `production` | Indexable (fail-safe) |
| Search Console verification | DNS TXT record method; nothing on the site was changed that affects it |

## Structured data

- Every page: one JSON-LD `@graph` with `Organization` (legal name IAT Solutions, logo, email, phone, Instagram, parent organisation IAT Technologies), `WebSite` and `WebPage`; `BreadcrumbList` on inner pages; `Service` on the six service pages.
- **0 issues** against the Schema.org vocabulary (all types and properties valid; breadcrumbs have `name`, `item`, `position`); every `@id` reference resolves within the page.
- No reviews, ratings, prices or addresses. `LocalBusiness` is **not** published yet.
- **Not run:** Google's Rich Results Test (it needs a browser session; its automated API refused requests). Owner task in [DEPLOY-CHECKLIST.md](DEPLOY-CHECKLIST.md).

## Performance (lab data)

Lighthouse 12.8.2 on the live site. **Lab data only**; there is still not enough real-visitor data for Core Web Vitals (Search Console, Chrome UX Report).

| Page | Device | Before (30 Nov) | After (3 Dec, median of 3) |
|---|---|---|---|
| `/` | Mobile | 82, LCP 3.8 s | **100, LCP 0.93 s** |
| `/` | Desktop | 96, LCP 1.1 s | **100, LCP 0.27 s** |
| `/services` | Mobile | 83, LCP 3.7 s | **100, LCP 0.93 s** |
| `/services` | Desktop | 97, LCP 1.0 s | **100, LCP 0.27 s** |
| `/services/crm-hrm-erp` | Mobile | 85, LCP 3.6 s | **100, LCP 0.93 s** |
| `/services/crm-hrm-erp` | Desktop | 99, LCP 1.0 s | **100, LCP 0.27 s** |
| `/services/custom-web-applications` | Mobile | 94–95, LCP 2.8–2.9 s | **100, LCP 0.93 s** |
| `/services/custom-web-applications` | Desktop | 98–99, LCP 0.9–1.0 s | **100, LCP 0.27 s** |

After: CLS 0 and TBT 0–33 ms on every run. Page weight (local Lighthouse, mobile): `/web-ecommerce` 19.9 MB → 0.5 MB; `/solutions` 2.0 MB → 0.5 MB; key pages about 430 KB. The site makes **no third-party requests** (fonts and icons are self-hosted).

## Accessibility

| Check | Result |
|---|---|
| Lighthouse accessibility (live, 4 pages × 2 devices) | **100** (was 92–96) |
| Skip link | First Tab on every page; white on navy, on screen; Enter moves focus to `<main>` |
| Landmarks | One `<main id="main">` per page; footer outside it |
| Mobile menu | Named dialog; focus moves in, Tab stays inside, Escape closes and returns focus; closed menu and collapsed sub-lists can't be tabbed into |
| Focus | Visible outline on links and buttons |
| Contact form | Visible required markers (+ screen-reader text), field errors linked with `aria-describedby`, focus to first error, status announced; tested without sending |
| Contrast | No Lighthouse contrast failures (footer links fixed in 1D-2) |
| Reduced motion | Hero text now visible for visitors with reduced motion on (it never appeared on `/about` before 3C) |
| Layout | No sideways scroll at 320–1440 px on any page |

## Build and security

| Check | Result |
|---|---|
| `npm run build` | Pass; every page static (`○`) |
| `npm run lint` | **0 errors, 0 warnings** (was 9 errors, 10 warnings) |
| `npx tsc --noEmit -p jsconfig.json` | Pass |
| `npm audit` | 0 vulnerabilities |
| Security headers (live) | `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`, HSTS (Vercel), `Content-Security-Policy-Report-Only` |
| CSP violations | 0 in local tests on all pages; switch to enforcing after ~2 weeks of none on the live site |
| Git | No `node_modules`, `.next`, `.vercel`, `.env*` or `seo-data/` tracked; one lock file (`package-lock.json`) |
| Environment variables | None needed (`.env.example` not required); preview noindex uses Vercel's own `VERCEL_ENV` |

## Remaining issues and next steps

| # | Item | Owner | Notes |
|---|---|---|---|
| 1 | Google Business Profile still to be confirmed at the Guindy address; Maps link still `TODO` | Owner | Unblocks `LocalBusiness` schema (prepared in `src/lib/site.js`) |
| 2 | Search Console: resubmit sitemap, remove `sitemap_index.xml`, request indexing for changed and non-indexed pages, then monitor | Owner | [DEPLOY-CHECKLIST.md](DEPLOY-CHECKLIST.md) sections 1 and 7 |
| 3 | `ogd` / `mis-demo` subdomains may expose a Laravel app | Owner | DEPLOY-CHECKLIST section 2 (security) |
| 4 | CSP is report-only | Dev | After ~2 weeks with no "Report Only" console messages on the live site, change the header key to `Content-Security-Policy` |
| 5 | LinkedIn and Facebook icons in the footer and on `/contact` link to `#` | Owner | Kept at your request; add the real profile URLs (and to `sameAs` in `src/lib/site.js`) when they exist, or remove the icons |
| 6 | `/web-ecommerce` is thin (~160 words, no H2s) | Owner + dev | Needs facts per project; draft on request |
| 7 | Separate CRM / HRMS / ERP pages | Later | Revisit in ~3 months with Search Console data |
| 8 | Client logo alt text could use fuller names seen on the logos ("Royal Tech Systems", "Don Bosco Infotech", "Sanleva Prime Solutions", "NeoPulse Energy") | Owner | Optional; confirm and it's a one-line change each |
| 9 | Chrome logs "preloaded CSS not used" warnings on the three slide-deck pages | Dev | Pre-existing Next.js behaviour; warnings only, no errors, no effect on scores |
| 10 | Old non-`www` URLs with a trailing slash take 3 redirect hops | Accepted | Next.js and Vercel behaviour; documented in REDIRECTS.md |
| 11 | No analytics installed | Owner | If added later, add consent handling and update the privacy policy |
| 12 | Vercel image optimisation usage | Owner | Check Vercel → Usage after a week (about 30 source images) |

## Not verified

- **Real devices and other browsers:** all browser tests used Chrome (desktop and mobile emulation). Safari, Firefox and real phones weren't tested.
- **Screen readers:** structure and ARIA were checked in code and Chrome, not with VoiceOver, TalkBack or NVDA.
- **Contact form delivery:** never submitted in tests (owner tests the live form).
- **Google Rich Results Test** and social preview tools (Facebook, LinkedIn, X): not run; owner task.
- **Preview noindex on Vercel itself:** verified with local builds using `VERCEL_ENV=preview`; no Vercel preview was created.
- **Field data (Core Web Vitals):** not enough traffic yet.
- **`global-error.js`** (the last-resort error page) was not triggered; `error.js` was tested in a scratch copy.
- **How Google responds** (indexing, titles shown, rankings) can only be seen in Search Console over the coming weeks.
