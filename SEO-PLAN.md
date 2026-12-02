# SEO plan: www.iatsolutions.co (Phase 2)

**Status: waiting for approval, one batch at a time. Nothing in this plan has been implemented.** Written 2 December 2026, against the live site re-checked the same day (Next.js 16.4.6; see [SEO-BASELINE.md](SEO-BASELINE.md)).

**How each batch is delivered:** work on `main`, one commit per batch or sub-batch (specific file names), never pushed by me. Every batch must pass the **standard pre-push checks (S)** before I report it ready:

> **(S)** `npm run build`, `npm run lint`, `npx tsc --noEmit -p jsconfig.json`; local production build checked page by page against the 2 December snapshot (status, title, description, canonical, robots meta, `X-Robots-Tag`, H1, JSON-LD; only approved differences); no `noindex` anywhere and `robots.txt` allows the site in production mode; internal links and images resolve; no console or hydration errors; layout at 320, 375, 768, 1024 and 1440px (Chrome); a list of anything not verified.

**Risk levels:** low = no effect on titles, URLs, indexing or main content; medium = visible change or site-wide plumbing; high = protected-page wording, URLs or redirects.

**Protected pages** (title, H1 and main content changes are high risk): `/`, `/services`, all six `/services/*` pages, `/about`, `/web-ecommerce`, `/solutions`, `/privacy`.

---

## Batch 1: fixes with no ranking risk

Seven sub-batches, one commit each, in this order. Items marked **(visible)** change what visitors see; I need a yes for each one, even though the ranking risk is low.

### 1A. Business details on the contact page (low; visible)

| What changes | URLs | Why | Verified by |
|---|---|---|---|
| Replace the address with exactly: **RV Towers, 10, Grand Southern Trunk Road, Opp. HTC Global, SIDCO Industrial Estate, Guindy, Chennai, Tamil Nadu 600032, India** (removes "12-10, NH 45, Ramapuram") | `/contact` (`src/app/contact/page.js:109`); it appears nowhere else in the code | Wrong address; must match the Business Profile | `grep` for "Ramapuram" and "NH 45" returns nothing; text check in HTML |
| Phone shown as **+91 89256 71055**, wrapped in `<a href="tel:+918925671055">` | `/contact` (`page.js:95`) | Consistent format; tap to call | HTML contains the `tel:` link once; tap target ≥ 24 px |
| Hours: **Mon–Sat 09:30–18:30, Sunday closed** (replaces "Mon–Fri, 9:30am–6:30pm IST") | `/contact` | Matches the confirmed hours and the profile | Text check |
| Email shown as a `mailto:` link (it is plain text today) | `/contact` | Consistency with the other contact details | Link check |
| **Optional (visible, needs a separate yes):** add the address, phone and email to the footer (as CLAUDE.md asks for the footer) | All pages with a footer (11 of 15) | Consistent business details site-wide | Visual check at all widths |

### 1B. Contact form email subject (low)

| What changes | URLs | Why | Verified by |
|---|---|---|---|
| `_subject` in `src/components/ContactForm.js:103` from "New enquiry from iattechnologies.com" to "New enquiry from iatsolutions.co" | Form on `/contact` | Names the parent company's domain | HTML check. **Not submitted by me.** Before you push: check that no inbox filter or rule relies on the old subject; after pushing, send one test enquiry yourself |

### 1C. Horizontal scroll on the home page at 320/375px (low)

| What changes | URLs | Why | Verified by |
|---|---|---|---|
| Keep the technology grid (`TechGrid`, `.tcell` cells and absolutely-positioned `.tname` labels) inside the viewport on narrow screens: constrain the grid columns and let long names wrap or stay inside their cell | `/` | The page is 383 px wide at 320 and 375px (found 2 Dec 2026: the widest label ends at 383 px) | `scrollWidth == clientWidth` at 320, 375, 768, 1024 and 1440px; screenshots compared with today's |

### 1D. Accessibility, links, alt text, headings and error pages (low; some visible)

| What changes | URLs | Why | Verified by |
|---|---|---|---|
| **Real 404 page:** add `src/app/not-found.js` with its own title ("Page not found"), `noindex`, and links to Home, Services, Our Work and Contact | Any unknown URL | Default 404 has no helpful links and includes the home title in its HTML | Unknown URL and unknown `/services/…` slug return **404** with the new page; no 200s |
| **Error pages:** add `src/app/error.js` and `src/app/global-error.js` (client components with a retry button and a link home) | Runtime errors only | Graceful failure instead of a blank screen | Build passes; trigger a test error in a scratch copy only |
| **Placeholder social links (visible):** remove the LinkedIn and Facebook icons that link to `#` (contact page and footer) until real profiles exist | `/contact`, all footers | 48 broken `#` anchors; only Instagram exists | Crawl finds no `href="#"` links |
| **Skip link and landmarks:** add a "Skip to main content" link; wrap each page's content in one `<main id="main">` (only `/contact` has one today) | All pages | Keyboard and screen-reader access | One `<main>` per page; skip link visible on focus |
| **Mobile menu:** add an accessible name to the drawer dialog, close it on Escape, return focus to the menu button, and stop focus reaching it while closed | All pages | Lighthouse flags the unnamed dialog; keyboard users can reach the hidden drawer | Keyboard test at 375px; Lighthouse accessibility audit |
| **Focus styles:** visible `:focus-visible` outline on links, buttons and form fields | All pages | No focus styles found | Keyboard tab-through on every page |
| **Form accessibility:** mark required fields visibly, announce success/error messages (`aria-live`), show field-level error text | `/contact` | Errors aren't announced; required fields aren't marked | Keyboard and screen-reader-style checks (no submission) |
| **Alt text (visible to screen readers only):** replace generic alts ("Client logo" ×15, "Website screenshot" ×12, "Project screenshot" ×10) with specific ones, e.g. "Kingmakers IAS Academy logo", "Serenity Wellness website screenshot". **I'll take client names from the file names and ask you to confirm the list before committing.** Decorative SVG icons get `aria-hidden="true"` | `/`, `/web-ecommerce`, `/solutions`, `/ai-solutions`, service pages | Generic alt text helps nobody | Crawl: no generic or missing alts on meaningful images |
| **Logo proportions:** the 179×198 logo is shown squashed at 26×26; set matching width/height | All pages | Lighthouse best-practices failure | Lighthouse "image aspect ratio" passes |
| **Headings:** no skipped levels exist today. `/web-ecommerce` has an H1 and no H2s; fixing that needs content (Batch 4). Decorative headings only if found while editing | — | — | Heading outline per page |
| **Colour contrast (visible, proposal only):** footer Terms/Privacy links fail contrast. I'll show you the current and proposed colour before changing it | Pages with a footer | WCAG AA | Lighthouse contrast audit |

**Not changed here:** the footer is missing on `/services`, `/solutions`, `/ai-solutions` and `/web-ecommerce` (full-screen slide decks). Adding it is a design change; I recommend leaving it, since every page is linked from the navigation.

### 1E. Security headers (low)

Added through `headers()` in `next.config.mjs` for all paths:

| Header | Value |
|---|---|
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=()` |
| `X-Frame-Options` | `SAMEORIGIN` |
| `Content-Security-Policy-Report-Only` | `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://cdn.jsdelivr.net; connect-src 'self' https://formspree.io; form-action 'self' https://formspree.io; frame-ancestors 'self'; base-uri 'self'; object-src 'none'` |

- **Why:** none of these headers exist today (only HSTS, set by Vercel).
- **Report-Only first:** it never blocks anything. There's no report-collection service, so I'll check for violations in Chrome's console on all 15 pages locally, and you can spot-check the live site after pushing. After about two weeks without problems, a separate small commit switches it to enforcing `Content-Security-Policy`. Batch 3A removes the Google Fonts entries.
- **`'unsafe-inline'` for scripts** is needed because the pages are static: Next.js nonces would force every page to render on each request, which costs speed. It still blocks scripts from other domains.
- **Not changed:** HSTS stays as Vercel sets it. I don't recommend `includeSubDomains` or `preload`, because `ogd`/`mis-demo` subdomains may still use plain HTTP.
- **Verified by:** `curl -I` on every page shows each header once; Chrome console shows no CSP violations; contact form still loads (not submitted).

### 1F. Lint errors (low) — own sub-batch

| What changes | Files | Why | Verified by |
|---|---|---|---|
| Fix the 9 lint errors without changing behaviour: refs read during render (`SlideDeck.js` ×6 reports on one line, `GridCanvas.js`), `setState` called directly in effects (`Navbar.js`, `TechGrid.js`) | 4 components | `npm run lint` must pass before every push | Lint passes; slide decks, menus, tech grid and canvas behave as before (same browser tests as the upgrade) |
| Remove the unused `eslint-disable` comment (`useSlideDeck.js:97`) | 1 hook | Warning | Lint |
| **`<img>` warnings (8):** these are fixed by moving to `next/image` in **Batch 3B**, where image optimisation is set up and measured. Doing it here would turn on image optimisation without the performance checks. Until then they stay as warnings (they don't fail lint). The Google Fonts warning is fixed by Batch 3A | — | Keeps Batch 1 free of performance risk | Lint output lists only those warnings |

If you'd rather have zero warnings in 1F, I can switch the simplest `<img>` tags (logos) to `next/image` there with `unoptimized`, and finish the job in 3B.

### 1G. README (low)

Update `README.md` with: IAT Solutions naming (the fix that only exists on `seo/baseline-audit` today), Node 24, scripts (`dev`, `build`, `start`, `lint`), how to add or remove a page (once Batch 2 adds `routes.js`), and that no environment variables are needed. Add `.env.example` only if a later batch introduces a variable (none planned).

---

## Batch 2: metadata, schema and indexing infrastructure

One commit for 2A–2E, then 2F as its own commit. **Titles and descriptions are carried over exactly as they are today**; only Batch 4 changes wording.

### 2A. Central config and helpers (low)

This is a JavaScript project, so the files are `.js`, not `.ts`.

| File | Contents |
|---|---|
| `src/lib/site.js` | Name "IAT Solutions", legal name "IAT Solutions", URL `https://www.iatsolutions.co`, locale `en_IN`, language `en`, logo `/images/iatt-logo.png` (179×198), default OG image `/og-image.png`, `sameAs` Instagram only, email, phone, parent organisation, and the confirmed address/hours (used only once `LocalBusiness` is unblocked) |
| `src/lib/routes.js` | The 15 indexable paths with a **real `lastModified` date per page** (from the last real change to that page's files), and the group each belongs to (main, works, services, legal) |
| `src/lib/seo.js` | `buildMetadata({ path, title, description, ogImage? })` returning title, description, `alternates.canonical`, `robots`, Open Graph (`url`, `title`, `description`, `type: website`, `siteName`, `locale: en_IN`, 1200×630 image with alt) and Twitter (`summary_large_image`, title, description, image) |
| `src/lib/schema.js` + `src/components/seo/JsonLd.js` | JSON-LD builders and one server component that escapes `<` |

### 2B. Per-page metadata (medium: site-wide plumbing, wording unchanged)

| What changes | URLs | Why | Verified by |
|---|---|---|---|
| Every route `layout.js` uses `buildMetadata()` with its **current** title and description | All 15 | One source of truth | Title and description identical to the snapshot on every page |
| **Canonical on every page:** absolute `https://www.iatsolutions.co` + path, no trailing slash, no query string (home: `https://www.iatsolutions.co/`) | 13 pages that have none; `/terms` and `/privacy` keep theirs | Consolidates `/index`, `?ref=` and host variants; each canonical is a 200 URL | Each page has exactly one canonical, matching its own URL, returning 200 |
| **Fix Open Graph and Twitter per page:** `og:url`, `og:title`, `og:description`, `twitter:title`, `twitter:description` become the page's own (today 12 pages share the home `og:url`/`og:title`, and 14 share the home Twitter title); `/terms` and `/privacy` get the OG image | All 14 inner pages | Wrong social previews | Each tag present once, page-specific |
| `og:locale` from `en_US` to `en_IN` (already decided in project facts) | All | Matches audience | Tag check |
| `robots` meta: `index, follow` explicit in production | All | Clarity | No `noindex` in production build |
| Title template stays `%s — IAT Solutions`; pages with absolute titles keep them | All | No wording change in this batch | Titles identical |
| Export `viewport` separately (`width=device-width, initial-scale=1`; zoom never disabled) | All | CLAUDE.md requirement | Single viewport tag |

### 2C. Structured data (low)

| Schema | Where | Details |
|---|---|---|
| `Organization` (`@id` `https://www.iatsolutions.co/#organization`) | Every page | `name` and `legalName` "IAT Solutions"; `url`; `logo` (`iatt-logo.png`, 179×198); `sameAs` `https://www.instagram.com/iat_solutions/` only; `email`; `telephone` "+91 89256 71055"; `parentOrganization` `{ Organization, name: "IAT Technologies", url: "https://iattechnologies.com" }`. No address, ratings or reviews |
| `WebSite` (`/#website`) | Every page | `name`, `url`, `inLanguage: en`, `publisher` → Organization. No search action (the site has no search) |
| `WebPage` (`<url>#webpage`) | Every page | `url`, `name` (= title), `description`, `isPartOf` → WebSite, `about`/`publisher` → Organization, `inLanguage` |
| `BreadcrumbList` | All pages except home | Home › Services › *Service*; Home › Our Work › *page*; Home › *page*. There are no visible breadcrumbs, so these follow the navigation structure |
| `Service` (optional; your call) | The six `/services/*` pages | `name`, `description` (from the page), `provider` → Organization, `areaServed` Chennai / Tamil Nadu / India plus worldwide. No prices, offers or ratings |
| **`LocalBusiness` — BLOCKED** | `/contact` and home | Planned as `ProfessionalService` (the closest schema.org subtype for a software company with an office customers can visit), linked to `Organization` by `@id`, with the confirmed address, phone, hours (Mon–Sat 09:30–18:30), `areaServed` Chennai/Tamil Nadu, and `hasMap` = the Google Maps link. **Blocked until you confirm the Business Profile is verified and public with the Guindy address and these hours, and send the Maps link** |

**Verified by:** Schema.org validator and Google Rich Results Test on the local HTML (pasted as code), results recorded in the audit; every `@id` resolves within the page; `curl` shows one JSON-LD block per type.

### 2D. Sitemap and robots (medium: indexing-critical)

| What changes | Why | Verified by |
|---|---|---|
| `src/app/sitemap.js` reads `routes.js`: same 15 URLs, same URL, **real `lastmod` per page** instead of the build time; drop `changeFrequency`/`priority` (Google ignores them) | Accurate dates help crawling of the 7 non-indexed pages | `/sitemap.xml` lists the same 15 URLs with fixed dates across two builds |
| Replace the static `src/app/robots.txt` with `src/app/robots.js` that outputs **exactly today's text** in production (`Allow: /`, sitemap URL) | Needed for 2E | Byte-compare with the live `robots.txt` |
| `sitemap_index.xml` | There is **no reference to it in the code**; it exists only in Search Console. Removing it is a manual task (below) | `grep` |

### 2E. Preview noindex that can never noindex production (medium: indexing-critical)

**Rule:** noindex **only** when `process.env.VERCEL_ENV` is exactly `"preview"` or `"development"`. Any other value, **including a missing variable**, is treated as production and stays indexable. No new environment variable.

| Environment | `robots.txt` | Extra header |
|---|---|---|
| Production (`VERCEL_ENV=production`) or variable missing (e.g. local `next start`) | Today's text (allow all) | None |
| Vercel preview / development | `Disallow: /` | `X-Robots-Tag: noindex, nofollow` on every response (via `headers()` in `next.config.mjs`, evaluated at build time per deployment) |

- **Why:** previews must not be indexed, and a missing variable must never deindex the live site. `VERCEL_ENV` is set by Vercel itself on every deployment.
- **Verified by:** three local builds: `VERCEL_ENV` unset → allow, no header; `VERCEL_ENV=production` → allow, no header; `VERCEL_ENV=preview` → disallow + header. After you push: `curl` the live `robots.txt` and headers (in `DEPLOY-CHECKLIST.md`).
- **Also check (manual):** Vercel → Settings → Deployment Protection. If "Vercel Authentication" is on for previews (the default), previews already need a login.

### 2F. Helping the 7 "Discovered, currently not indexed" pages (medium: visible links)

Common to all 7: canonical (2B), real `lastmod` (2D), unique titles/descriptions (Batch 4), and you request indexing in Search Console. Today the home page, `/services`, `/solutions`, `/ai-solutions` and `/web-ecommerce` have **no in-content links** to the service pages; they're reachable only through the nav, dropdown and footer.

| Page | What I'd change | Visible? |
|---|---|---|
| `/services/crm-hrm-erp` (priority) | Link from the home "Custom business software" card ("CRM, HRMS & ERP development"); from the `/services` "Custom CRMs, HRMs & ERPs" slide ("See CRM, HRMS & ERP development"); from the `/solutions` CRM and HRM slides ("How we build custom CRMs") | Yes: short text links |
| `/services/mobile-app-development` | Link from the `/services` "Mobile applications" slide and from mobile projects on `/solutions` (e.g. POS Application) | Yes |
| `/services/ai-ml-solutions` | Link from the home AI card, the `/services` "AI / ML solutions" slide, and each project on `/ai-solutions` | Yes |
| `/services/cms-website-development` | Link from the `/services` "CMS & website development" slide and from `/web-ecommerce` ("Need a site like these?") | Yes |
| `/ai-solutions` | Link from `/services/ai-ml-solutions` ("See AI products we've built") and the home AI section | Yes |
| `/contact` | Already linked from every page. Gains the corrected address, phone and hours (1A) and its own title (Batch 4) | — |
| `/terms` | Footer link and canonical only. Low value for search; it's fine if Google leaves it out | No |
| All six service pages | A short "Related services" row at the end of each service page linking to the other five | Yes |

**Content depth:** the service pages are about 400–465 words including navigation. More unique content helps, but **I won't write claims about your work.** If you approve, I'll propose section outlines (e.g. how a project runs, typical integrations, industries served) for you to fill in or confirm, in Batch 4.

**Verified by:** link check (every new link goes straight to a 200 page with descriptive text), crawl shows in-content links to all 7 pages, layout check at all widths. Indexing itself can only be confirmed later in Search Console.

---

## Batch 3: performance

**Before numbers (lab data, Lighthouse 12.8.2, local production build of Next.js 16, 3 runs, median, 2 Dec 2026):**

| Page | Mobile perf | Mobile LCP | Desktop LCP | TBT (mobile) | CLS |
|---|---|---|---|---|---|
| `/` | 88–89 | 3.88 s | 0.24 s | ~16 ms | 0 |
| `/services` | 94–95 | 2.99 s | 0.87 s | ~18 ms | 0.012 |
| `/services/crm-hrm-erp` | 84–90 | 3.88 s | 1.76 s | ~18 ms | 0 / 0.075 desktop |
| `/services/custom-web-applications` | 88–92 | 3.92 s | 0.92 s | ~17 ms | 0 |

Home page JavaScript executed: about 148 KB gzip. Field data (CrUX): not enough traffic.

**Lab targets** (same tool, pages, settings and number of runs; reported as lab data; I won't claim scores I haven't run):

| Metric | Target |
|---|---|
| Mobile LCP | ≤ 2.5 s on all 4 pages |
| Mobile performance score | ≥ 90 on all 4 pages |
| CLS | ≤ 0.1 everywhere (aim to stay ≤ 0.01 where it is now) |
| TBT (mobile) | ≤ 50 ms |
| Home page JS (gzip, executed) | No increase over 148 KB; report the actual change |
| Image bytes on `/web-ecommerce` and `/solutions` | Report before/after; aim for a large reduction without visible quality loss |

After you push each sub-batch, I'll also run Lighthouse against the live site and compare with the Phase 1 live lab numbers.

| Sub-batch | What changes | URLs | Why | Risk | Verified by |
|---|---|---|---|---|---|
| **3A Fonts** | Self-host Space Grotesk, Inter and IBM Plex Mono with `next/font/google` (`display: swap`, `latin` subset, same weights). Replace the font-family names in the CSS with the generated CSS variables; remove the Google Fonts `<link>` and preconnects; drop the Google Fonts entries from the CSP | All | Google Fonts CSS is render-blocking and was the top LCP cost in Phase 1 | Low–medium (fallback metrics could shift text slightly) | Fonts load from `/_next/static/media`; no requests to Google; screenshots compared; CLS unchanged; Lighthouse |
| **3B Images** | `next/image` for the JSX images (logo, footer logo, client conveyor, tech grid, mobile-app and web-ecommerce screenshots) with width/height, accurate `sizes`, lazy loading below the fold and `fetchPriority="high"` for any above-the-fold LCP image (Next.js 16 deprecates `priority`). `images.formats: ['image/avif', 'image/webp']`. The slide-deck screenshots are HTML strings, so instead of a refactor I'd **re-compress those files in place** (same file names and formats, visually lossless), including `og-image.png` (1.1 MB) | All with images | Many multi-MB PNGs (e.g. `serenity wellness.png` 5.6 MB, `kingmakers.png` 4.0 MB) | Medium | Same image URLs still return 200; visual comparison; byte totals before/after; Lighthouse. **Note:** Vercel's image optimisation has plan limits; check your plan's usage page after a week |
| **3C Hero text animation (visible)** | The home H1 lines start hidden and slide in after 0.5–0.74 s (plus 0.85 s); service-page heroes fade in from invisible (0.1 s + 0.8 s). Keep the motion but make the heading visible from the first frame (e.g. a short slide without starting invisible, and no delay) | `/`, six service pages, any page with the same pattern | Text that starts invisible delays LCP: Lighthouse showed first paint at ~0.9 s but LCP at 3.6–3.9 s | Medium (visible; design) | Before/after screen recording; Lighthouse LCP |
| **3D Less client JavaScript** | All 15 `page.js` files are client components. Convert pages to server components and keep the interactive parts (slide decks, canvas, counters, reveal-on-scroll, form) as small client components | All | Less JavaScript to download and hydrate | Medium (touches every page; animations must behave the same) | Same browser tests as the upgrade (animations, menus, navigation, layout); bundle sizes before/after. **Honest expectation:** most of the 148 KB is the React/Next.js runtime, so savings may be modest |
| **3E Third parties** | Self-host the technology icons currently loaded from `cdn.jsdelivr.net` (Devicon SVGs); then remove jsDelivr from the CSP | Pages with tech chips/grid | One fewer third-party connection | Low | No requests to jsDelivr; icons identical |
| **3F Prefetch experiment** | Next.js 16 prefetches CSS/JS for every visible link, which competes with the page's own resources on slow mobile connections. Test `prefetch={false}` on footer links only | All | Possible mobile LCP gain | Low | Keep only if Lighthouse improves |

---

## Batch 4: content and keyword proposals (approval needed per page)

**Evidence (Search Console, 26 Jul–28 Nov 2026):** 95% of clicks are brand searches ("iat solutions", "iat technologies"). Non-brand searches are few, mostly local and on page 3–8 of results: "it companies in guindy" (42 impressions, position 54), "ai development company in chennai" (29, pos. 50), "it solutions chennai" (18, pos. 32), "mobile application development company in chennai" (12, pos. 83), "web application development company in chennai" (8, pos. 81), "custom software solutions" (7, pos. 21), "expert qa & test automation services in chennai" (5, pos. 67). **No query mentions CRM, HRMS or ERP.** India is 95% of clicks; the US has 293 impressions. Mobile has 68% of impressions.

**Approach:** keep "Chennai" in service-page titles (local queries exist and the pages already rank for brand + location), and cover international intent in descriptions and body copy ("working with businesses worldwide"), not by adding more locations to titles. One topic per page; no keyword lists.

**Recommendation on the title suffix:** today short titles end in "— IAT Solutions" and longer ones in "| IAT Solutions". Proposals below use "| IAT Solutions" everywhere for consistency.

Character counts are in brackets. 🔒 = protected page (high risk).

| Page | Keywords (local / international) | Title: old → new | Description: old → new | H1: old → new |
|---|---|---|---|---|
| 🔒 `/` | custom software development company Chennai / custom software & AI development company | **Keep** "Custom Software & AI Development Company in Chennai \| IAT Solutions" (67) | "IAT Solutions is a custom software development company in Chennai building web apps, mobile apps, and AI solutions for businesses that have outgrown off-the-shelf tools." (169) → "IAT Solutions builds custom software, web and mobile apps, CRM and ERP systems, and AI solutions for businesses in Chennai and worldwide." (137) | **Keep** "Software built to your exact blueprint." |
| 🔒 `/about` | software company Guindy Chennai / custom software development team | "About — IAT Solutions" (21) → "About IAT Solutions \| Software Development Company in Chennai" (61) | (154) → "Meet IAT Solutions, a software company in Guindy, Chennai, building custom web, mobile, CRM/ERP and AI software for businesses in India and worldwide." (150) | Keep |
| 🔒 `/services` | software development services Chennai / custom software development services | "Services — IAT Solutions" (24) → "Software Development Services in Chennai \| IAT Solutions" (56) | (150, mentions e-commerce but not CRM or QA) → "Custom software development services: CRM, HRMS and ERP, web and mobile apps, AI/ML, CMS websites and software testing, for businesses in India and worldwide." (158) | "Our Services" → "Software Development Services" |
| `/contact` | software company in Guindy / contact custom software developers | "Contact — IAT Solutions" (23) → "Contact IAT Solutions \| Software Company in Guindy, Chennai" (59) | (142) → "Talk to IAT Solutions about custom software, mobile apps, CRM/ERP or AI. Visit our Guindy, Chennai office (Mon–Sat, 9:30–18:30) or work with us remotely." (153) | Keep "Let's build something together." |
| 🔒 `/solutions` | — / custom software projects, CRM/HRMS examples | "Custom Solutions — IAT Solutions" (32) → "Custom Software Projects: CRM, HRMS & POS \| IAT Solutions" (57) | (165) → "Custom software IAT Solutions has built: CRM, HRMS, POS, inventory, bulk email, safety tracking and tutor management systems for logistics, retail and more." (156) | "Our Work" → keep, or "Custom Software We've Built" |
| `/ai-solutions` | AI development company Chennai / AI projects (OCR, medical coding) | "AI Solutions — IAT Solutions" (28) → "AI Projects: Medical Coding, Radiology & OCR \| IAT Solutions" (60) | "Explore IAT Solutions' AI: OCR, NLP, computer vision, and more AI solutions built for logistics, healthcare, retail, and beyond." (128) → "AI software IAT Solutions has built: LabFlow AI for lab reports, medical coding automation and a radiology app, using OCR, NLP and computer vision." (147) | "AI Solutions" → "AI Solutions We've Built" (24). Separates it from `/services/ai-ml-solutions` (the service page) |
| 🔒 `/web-ecommerce` | website design company Chennai / e-commerce website development | "Web & E-commerce — IAT Solutions" (32) → "Website & E-commerce Projects \| IAT Solutions" (45) | (136) → "Business websites and online stores built by IAT Solutions: fast, mobile-friendly sites and checkout flows that help businesses sell online." (140) | Keep. **Thin page** (157 words, no H2s): propose a short intro and an H2 per project, with your facts |
| 🔒 `/services/crm-hrm-erp` | CRM/ERP development Chennai / custom CRM, HRMS, ERP software development | **Keep** (61) | (177) → "Custom CRM, HRMS and ERP software built around your workflows: sales pipelines, payroll, inventory and finance in one system. Chennai-based, working worldwide." (159) | Keep |
| 🔒 `/services/mobile-app-development` | mobile app development company Chennai / iOS, Android, Flutter app development | **Keep** (57) | (173) → "Mobile app development in Chennai: iOS, Android and cross-platform apps (Flutter, React Native), designed, built and launched end to end, for clients worldwide." (160) | Keep |
| 🔒 `/services/custom-web-applications` | web application development company Chennai / custom web application development | **Keep** (61) | (174; 113 impressions, 0 clicks at position 6.5) → "Custom web application development in Chennai: dashboards, portals and internal tools built around your workflows with React and Node.js, for clients worldwide." (160) | Keep |
| 🔒 `/services/cms-website-development` | website development company Chennai / CMS website development | **Keep** (60) | (167) → "Website and CMS development in Chennai: fast, SEO-ready business websites and content-managed platforms your team can update without writing code." (146) | Keep |
| 🔒 `/services/ai-ml-solutions` | AI development company Chennai / machine learning development services | **Keep** (60) | (171) → "AI and machine learning development in Chennai: document automation, computer vision, NLP and predictive models built with Python, PyTorch and TensorFlow." (154) | Keep |
| 🔒 `/services/software-testing-qa` | QA and test automation services Chennai / software testing services | **Keep** (57) | (172) → "Software testing and QA services in Chennai: manual testing, test automation with Selenium, Cypress and Playwright, and QA processes for reliable releases." (155) | Keep |
| `/terms` | — | Keep | (175) → "The Terms & Conditions for using the IAT Solutions website and services: acceptable use, intellectual property, engagements, liability and governing law." (153) | Keep |
| 🔒 `/privacy` | — | Keep | Keep | Keep |


**Brand confusion ("IAT Technologies" searches, 1,301 impressions, 0.9% CTR):** optional line in the home or About copy: "IAT Solutions is the software company of the IAT Technologies group; for training, visit iattechnologies.com" (with a link). It helps people who want the parent company find it, without targeting training searches here. Your call.

**Separate pages for CRM, HRMS, ERP and custom web applications:**

| Topic | Recommendation | Suggested URL (don't create yet) |
|---|---|---|
| Custom web applications | **Already has its own page**; keep `/services/custom-web-applications` | — |
| Custom CRM, HRMS, ERP | **Not yet.** No search query mentions these terms, the combined page isn't indexed yet, and splitting it now would spread thin content across four URLs. First get `/services/crm-hrm-erp` indexed and strengthened (2F). Revisit in about 3 months with Search Console data. If demand appears, keep `/services/crm-hrm-erp` as the hub and add one page per system, each with its own content (features, examples from `/solutions`, process) | `/services/custom-crm-development`, `/services/hrms-software-development`, `/services/erp-software-development` |
| E-commerce development | `/web-ecommerce` is a portfolio; there's no e-commerce service page. Only worth a page if you actively sell it | `/services/ecommerce-development` |

**Overlaps to keep apart:** `/ai-solutions` (portfolio) vs `/services/ai-ml-solutions` (service); `/web-ecommerce` (portfolio) vs `/services/cms-website-development` (service). The proposals above make each title say which one it is.

---

## Batch 5: redirects (high risk)

Full map in [REDIRECTS.md](REDIRECTS.md). Permanent redirects in `redirects()` in `next.config.mjs` (Next.js sends 308, the permanent equivalent of 301).

| Old URL | Target | Status |
|---|---|---|
| `/home/` | `/` | **Planned** (your exception: the old home page) |
| `/about-us/` | `/about` | To confirm (strong match) |
| `/data-and-ai-services-2/` | `/services/ai-ml-solutions` | To confirm (strong match) |
| `/mobility-services/` | `/services/mobile-app-development` | To confirm (possible match) |
| `/devops-solutions-and-services-2/` | `/services` | To confirm (weak; I'd keep the 404) |
| `/iot-platform-for-industries/` | `/services` | To confirm (weak; I'd keep the 404) |
| `/home-decor-catalog/` | `/web-ecommerce` | To confirm (only if it was a portfolio demo; otherwise 404) |
| `/index` | `/` | To confirm (Vercel serves it as a 200 copy of the home page; the 2B canonical already handles it, so the redirect is optional) |
| `/sample-page-2/`, `/unveiling-the-allure-astonishing-tales-of/`, `/wordpress-resources-at-greengeeks/`, `/shigotoba` | None | Keep 404 |

**Hop count (tested locally on 2 December):** Next.js removes the trailing slash **before** applying redirects, so `/home/` → `/home` → `/` is **two permanent hops**. Writing the source as `/home/` doesn't change that. The only single-hop alternative is turning off Next.js's automatic slash handling and rebuilding it in a proxy that runs on every request, which risks the trailing-slash behaviour of every live URL. **I recommend accepting two hops for these old URLs** (they had no reported traffic or backlinks); the non-`www` versions Google knows already add a host hop. This is an exception to CLAUDE.md's single-hop rule, so it needs your OK.

**Never to the homepage by default:** only `/home/` (and optionally `/index`) go to `/`, because they were home pages.

**Verified by:** `curl` each old URL with and without the slash: every hop is 308, the final page is 200, no loops; every live URL unchanged.

---

## Manual tasks for you

| Task | Where |
|---|---|
| **Business Profile:** finish verification so the Guindy address goes public; use the exact address above (without the repeated ending); hours Mon–Sat 09:30–18:30; website `https://www.iatsolutions.co/`; consider a broader service area (Chennai, Tamil Nadu). Then send me the Google Maps link to unblock `LocalBusiness` | Google Business Profile |
| **Old Nungambakkam listings:** update or close them (Justdial, Sulekha, IndiaMART, maps and others); check which company each one is for | `DEPLOY-CHECKLIST.md` |
| **URL Inspection:** the three home-page addresses and the 7 non-indexed pages; request indexing for the 7 | Search Console |
| **Sitemaps:** remove `https://iatsolutions.co/sitemap_index.xml` (and optionally the non-`www` duplicate); keep `https://www.iatsolutions.co/sitemap.xml`; resubmit after Batch 2 is live | Search Console |
| **`ogd` and `mis-demo`:** check whether the files are public; lock down or shut down, then remove DNS if unused | `DEPLOY-CHECKLIST.md` |
| **Vercel:** confirm Deployment Protection for previews; note the current deployment before each push so it can be restored | Vercel dashboard |
| **After each push:** test the contact form once (after 1A/1B/1D), and let me know so I can check the live site and run Lighthouse | Live site |
| **Bing Webmaster Tools (optional):** add the site and submit the sitemap | Bing |

## What I'm skipping or adapting from CLAUDE.md, and why

| CLAUDE.md item | Decision | Reason |
|---|---|---|
| `lib/site.ts`, `seo.ts`, `schema.ts`, `routes.ts`, `sitemap.ts`, `robots.ts`, `not-found.tsx` | `.js` versions | The project is JavaScript; adding TypeScript would be a separate task |
| `npx tsc --noEmit` | Run with `-p jsconfig.json` | There's no `tsconfig.json`; without `checkJs` it checks very little. Report it honestly each time |
| Preview testing / branch per batch | Replaced | Your new rule: local production checks, work on `main`, you push |
| Hreflang | Skip | One language |
| Server-side form validation with a schema (zod), rate limiting | Skip | The form posts straight to Formspree from the browser; there's no server route. Formspree validates and rate-limits; the honeypot (`_gotcha`) already exists. Adding a server route would change how the form works |
| CAPTCHA | Skip | Only with your approval |
| Thank-you page | Not needed | Success is shown on the page |
| Analytics, conversion events, consent banner | Skip | No analytics is installed. Adding analytics (and the consent banner it needs) is your decision; tell me if you want it as a separate batch |
| Blog types and `BlogPosting` builders | Defer | No blog exists or is planned; I'd only add them when you plan a blog |
| `manifest.ts` | Optional | Not needed for SEO; can add later |
| Real-device, Safari and Firefox testing, screen readers | Not available to me | I test with Chrome only; listed as "not verified" in each batch |
| Contact form end-to-end | Not by me | You test the live form after pushing |
| Single-hop redirects for trailing-slash URLs | Exception requested | See Batch 5 |
| `trailingSlash` | Unchanged | Live policy (no trailing slash) stays |
| `next/image` for slide-deck images | Partly | They're HTML strings; re-compressing in place gives most of the benefit without a refactor |
