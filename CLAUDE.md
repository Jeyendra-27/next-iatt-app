# CLAUDE.md

## Project overview

This is our **live company website**, already built in Next.js, with some basic SEO in place. The goal is to bring it up to a complete, production-grade technical SEO, performance and accessibility standard **without losing any existing rankings, indexed URLs, backlinks or traffic**.

Act as a senior Next.js developer, technical SEO specialist and web performance engineer. This is an **audit-and-improve project on a live site**, not a rebuild or redesign.

**The first rule is: do no harm.** Every change must be safe for a site that Google has already indexed. When in doubt, ask me before changing anything that affects URLs, titles, canonicals, robots/indexing, redirects or visible content.

---

## Project facts

Use these values everywhere (metadata, schema, sitemap, robots). **If a value is still `TODO`, ask me before using it. Never guess or invent it.** Where a value can be read from the existing code or live site, find it and confirm it with me.

| Item | Value |
|---|---|
| Business / site name | **IAT Solutions**: software development company; this website is for IAT Solutions only (site name, title suffix, `og:site_name`, `Organization` name). It is a child company of **IAT Technologies**, which runs the training division at `https://iattechnologies.com`. Registered name (`legalName`): **IAT Solutions**; **never use "IAT Technologies"** as `legalName`. Schema: `Organization` with `legalName` "IAT Solutions" and `parentOrganization` IAT Technologies with url `https://iattechnologies.com`. Training content belongs on that site; flag anything here that targets training keywords (all confirmed by site owner) |
| Production domain (with https) | `https://www.iatsolutions.co` (from `metadataBase` in `src/app/layout.js`, `src/app/sitemap.js` and live site) |
| Preferred host (as currently live) | `www` (from live site). All redirects are 308: `https://` non-www → www is 1 hop; `http://www` → `https://www` is 1 hop; `http://` non-www → `https://` non-www → `https://www` is **2 hops** |
| Current trailing-slash behaviour | No trailing slash (from live site). `/about/`, `/services/` and `/contact/` each 308 in 1 hop to the version without the slash, which returns 200 (checked directly on `/about`, `/services`, `/contact`). `trailingSlash` is not set in `next.config.mjs` |
| Hosting platform | Vercel (deployed from GitHub) |
| Domain registrar / DNS | GreenGeeks (DNS points to Vercel) |
| Node.js version | 24.x (as set in Vercel, confirmed by site owner; pinned in `package.json` `engines` and `.nvmrc`) |
| Package manager | npm (from `package-lock.json`, lockfile v3; the only lock file in the repo) |
| Next.js version & router | Next.js 14.2.35 (locked in `package-lock.json`; `package.json` range is `^14.2.5`). App Router only (from `src/app/`; no `pages/` folder). JavaScript, not TypeScript |
| Existing SEO packages | None (from `package.json`). Uses the native Next.js Metadata API, `src/app/sitemap.js` and a static `src/app/robots.txt` |
| Primary language & locale | Use `<html lang="en">` (no region) and `og:locale` `en_IN`. No hreflang (one language) (confirmed by site owner). The site currently outputs `en_US` (from `src/app/layout.js`); not changed yet |
| Target audience & location | Businesses of any type in Chennai and Tamil Nadu (local SEO), **plus** international clients looking for custom software development. Content and metadata must work for both. Don't make every page "Chennai only" (confirmed by site owner) |
| Is this a local business with a physical address? | Yes, customers can visit the office (confirmed by site owner). Address, use exactly this everywhere (site, schema, footer): **RV Towers, 10, Grand Southern Trunk Road, Opp. HTC Global, SIDCO Industrial Estate, Guindy, Chennai, Tamil Nadu 600032, India** (owner, 2 Dec 2026; must match the Google Business Profile). Remove "Ramapuram" from the address wherever it appears (it is wrong). Google Business Profile: "IAT Solutions", category "Software company" (from owner's screenshots, 30 Nov 2026). The public listing still shows the old Nungambakkam office. The owner is updating the existing profile to the Guindy address; the profile also asks for re-verification before edits go live. **Hold `LocalBusiness` schema until the owner confirms the profile is updated.** Profile link (`hasMap`/`sameAs`): TODO, the owner will send the Google Maps link. Don't use `https://share.google/CrXEj3lxLlEpomJZ6`: it opens the website, not the profile. Phone: **+91 89256 71055**, shown in this format everywhere on the site with a `tel:+918925671055` link (owner, 2 Dec 2026; same number as the profile's 089256 71055). Opening hours: **Mon–Sat 09:30–18:30, Sunday closed** (confirmed by site owner, 2 Dec 2026; the profile already shows this). The website says Mon–Fri, so update it in Phase 2 (proposal). Use in schema only once `LocalBusiness` is released. Profile website field is `https://iatsolutions.co/` (redirects); the preferred URL is `https://www.iatsolutions.co/`. Full comparison in `SEO-BASELINE.md`. Address, phone and hours must match the Google Business Profile exactly. Planned schema: `LocalBusiness` (most specific subtype that fits a software development company), linked to `Organization` by `@id`, confirmed details only, `areaServed` Chennai/Tamil Nadu; keep `Organization` general enough for international clients. In the audit, flag any mismatch between the website and the profile's name or primary category |
| Logo file | `public/images/iatt-logo.png`, 179×198 px (used in `src/components/Navbar.js` and `src/components/Footer.js`; returns 200 on live site). Confirmed for `Organization` schema `logo` (the image says "IATT"; this is the correct IAT Solutions logo, confirmed by site owner) |
| Social profile URLs (for `sameAs`) | Only `https://www.instagram.com/iat_solutions/` (confirmed by site owner). No LinkedIn or Facebook yet; don't add any other profiles |
| Most important pages (by traffic / leads) | Protected (title, H1 and content changes are high risk): the home page and the services pages, especially `/services/crm-hrm-erp` and `/services/custom-web-applications` (confirmed by site owner). See `SEO-BASELINE.md` for pages also protected because of Search Console data. If a key service has no page of its own, flag it in Phase 2; don't create it yet |
| Primary keywords / topics per page | TODO: to be proposed per page in Phase 2 (old vs new title/description/H1) for approval. Cover local intent (e.g. "... in Chennai") and international intent (e.g. "custom ERP development company") without stuffing |
| Contact form destination | Formspree, posted directly from the browser (from `src/components/ContactForm.js`), delivering to `contact@iatsolutions.co` (confirmed by site owner). Never send test submissions; the owner tests the live form |
| Analytics / tag manager currently installed | None found: no GA4, GTM, Meta Pixel or Vercel Analytics (from the codebase, plus the HTML of all 15 sitemap pages and the JavaScript files it references on the live site) |
| Search Console access & verification method | Verified as a Domain property (`sc-domain:iatsolutions.co`, from owner's screenshot), and the owner has access (confirmed by site owner). A `google-site-verification` DNS TXT record exists on `iatsolutions.co` (from DNS lookup); no verification meta tag (from live site). Keep the existing verification working |
| Search Console data provided? | Yes, in `seo-data/` (gitignored, never commit). Read in Phase 1: performance, all indexing issues, top linked pages, sitemaps and Core Web Vitals (not enough data). The owner reports no Security issues or Manual actions. Still needed: URL Inspection (see `DEPLOY-CHECKLIST.md`) |
| Privacy policy | Exists: `https://www.iatsolutions.co/privacy` (from `src/app/privacy/page.js`; returns 200 on live site). Linked in the footer (from `src/components/Footer.js`). Shows "Last updated: January 2026" |

---

## Working rules (always apply)

- **Inspect before changing.** Read the codebase and check the live site before writing code.
- **Snapshot before changing.** Record the current state of every indexable URL (Phase 1) so every later change can be compared and reversed.
- Work in the phases below and **stop for my approval** at each checkpoint.
- **Work directly on `main`.** Don't create a branch unless it's absolutely necessary (e.g. a risky change that's hard to undo); ask me first and explain why.
- **One commit per batch** (or approved sub-batch), staged with specific file names (never `git add .` or `git commit -a`), so any batch can be reverted on its own. Run `git status` before each commit and confirm `seo-data/` isn't included.
- **Never push.** I push myself. Every push to `main` goes live on Vercel immediately, and I don't check previews.
- **Before telling me a batch is ready to push**, all of these must pass, and the results must be reported:
  - `npm run build`, `npm run lint` and `npx tsc --noEmit` (with `jsconfig.json`)
  - start the production build locally and check every page against `SEO-BASELINE.md`: status codes, titles, descriptions, canonicals, robots meta, H1 and JSON-LD (only approved differences allowed)
  - confirm there is **no** `noindex` anywhere (HTML or headers) and `robots.txt` doesn't block the site in production mode
  - internal links, images, console/hydration errors, and layout at 320, 375, 768, 1024 and 1440px
  - list anything that couldn't be verified
- **Only stop servers you started yourself** (track their process IDs; never kill by name or pattern).
- **Never change a live URL** (path, slug, casing, trailing slash, host) without my explicit approval **and** a 301 redirect straight to the new URL in the same change.
- **Never change the title, H1, meta description or main content of a page that already ranks** without showing me the old vs new version and getting approval. Rewrites are proposals, not automatic.
- Do not remove, redesign or rewrite any section, feature or business content without telling me why.
- Do not migrate between Pages Router and App Router, upgrade Next.js major versions or restructure folders as part of SEO work unless I approve it as a separate task.
- Never invent content: no fake reviews, ratings, prices, testimonials, addresses, authors, blog posts or schema data.
- Never apply the same title or description to more than one page.
- Server Components by default (App Router). Use `"use client"` only for real interactivity, keep client components small and low in the tree.
- Next.js APIs change between major versions. Before using any Next.js API (metadata, images, fonts, config, proxy/middleware), check the official docs **for the installed version**. Don't rely on memory.
- Avoid unnecessary dependencies. Justify every package you add. If an existing SEO package (`next-seo`, `next-sitemap`) is replaced by native Next.js APIs, remove it fully so tags are never output twice.
- Never commit secrets. Use `.env.local` (gitignored) and keep `.env.example` up to date.
- Don't claim a Lighthouse or performance score unless you ran the tool and are reporting its output.
- After each change batch, run the build, lint and type-check and fix all errors and warnings before moving on.

---

## Repository, local setup and Git hygiene

### Local setup
`node_modules` is never in the repo. To run the site locally:

```bash
npm install          # or yarn / pnpm install, matching the lock file
npm run dev          # http://localhost:3000
```

- Use the same Node.js version as Vercel. Pin it in `package.json` (`"engines": { "node": ">=20" }`) and/or an `.nvmrc` file so local and Vercel builds match.
- Get environment variables from Vercel, not from Git: `npx vercel env pull .env.local` (or copy them from Vercel → Settings → Environment Variables).
- To test production behaviour locally: `npm run build && npm run start`.

### `.gitignore` (must exist in the repo root)
Check that `.gitignore` contains at least the entries below. Add any that are missing. Don't remove existing entries without asking.

```gitignore
# dependencies
node_modules
.pnp
.pnp.*
.yarn/*
!.yarn/patches
!.yarn/plugins
!.yarn/releases
!.yarn/versions

# Next.js build output
.next/
out/
build/

# env files (keep .env.example committed)
.env*
!.env.example

# Vercel
.vercel

# TypeScript
*.tsbuildinfo
next-env.d.ts

# logs and debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*

# OS / editor
.DS_Store
Thumbs.db
.idea/
.vscode/*
!.vscode/extensions.json

# testing / audits
coverage/
lighthouse-reports/

# Search Console exports (private business data)
seo-data/
```

### Git rules
- **Commit** `package.json` and the lock file (`package-lock.json`, `yarn.lock` or `pnpm-lock.yaml`). Keep only one lock file, matching the package manager.
- **Never commit** `node_modules`, `.next`, `.vercel`, or any `.env*` file except `.env.example`.
- If any of these are already tracked, untrack them without deleting the local copies (`git rm -r --cached <path>`), commit, and tell me. If a secret was ever committed, flag it so I can rotate that key, since removing it from the latest commit doesn't remove it from Git history.
- Work on `main` (see Working rules). Every push to `main` deploys to production immediately, so everything is tested locally on a production build before I push. Branches only with my approval.

---

## Workflow and checkpoints

### Phase 1: Baseline audit → write `SEO-BASELINE.md`, then STOP
Change nothing yet. Document the site as it is today:

- **Stack:** Next.js version, router(s), rendering mode per route (static/dynamic/ISR), hosting, SEO packages, analytics/third-party scripts.
- **URL inventory:** every indexable URL from the routes in code, the live `/sitemap.xml`, internal links, and Search Console data if provided. For each URL record: status code, title, meta description, canonical, robots meta / `X-Robots-Tag`, H1, OG/Twitter tags, JSON-LD types, in sitemap (yes/no), and how it's linked internally.
- **Dynamic routes:** list every `[slug]` route, where its data comes from, and whether all its URLs are in the sitemap.
- **Redirects:** everything in `next.config`, middleware/proxy and host config. Flag chains, loops, 302s that should be 301s, and redirects to the homepage.
- **Host-level behaviour:** check with `curl -I` that http→https and www/non-www each resolve in a single 301 hop, and what the trailing-slash behaviour is.
- `robots.txt`, sitemap(s), `not-found` behaviour (does an unknown URL return a real 404?), error pages.
- Existing metadata implementation (Metadata API, `next/head`, `next-seo`, or a mix), and any duplicate or conflicting tags.
- Heading structure, alt text, structured data, internal linking and orphan pages.
- SEO, accessibility and performance problems found, including duplicate/missing titles and descriptions, wrong or missing canonicals, stray `noindex`, broken links, soft 404s, client-only rendered content.
- If Search Console data is provided: top pages and queries (these are **protected pages**), crawl errors, 404s with backlinks or traffic that need redirects.
- Which existing sections could become separate pages later (one search topic per page).
- Any `TODO` project facts still missing.

Save the raw snapshot (e.g. `seo-baseline/urls.csv` or `.json`) so it can be diffed later.

### Phase 2: Plan → write `SEO-PLAN.md`, then STOP
A prioritised list of changes. For each item give: what changes, which URLs it affects, why, **risk level (low / medium / high)**, and how it will be verified. Group into batches:

1. **Fixes with no ranking risk:** broken links, missing alt text, 404 status, sitemap/robots corrections, schema additions, security headers, performance and accessibility fixes.
2. **Metadata infrastructure:** central `site.ts`, `buildMetadata()`, canonicals, OG/Twitter. Existing titles and descriptions are carried over **unchanged** unless a later approved proposal changes them.
3. **Content and wording proposals:** old vs new title/description/H1 per page, with the reason. Protected (ranking) pages flagged clearly.
4. **High-risk changes** (URL changes, merging pages, redirects, router changes): only with a full redirect map.

Wait for my approval of each batch before implementing it.

### Phase 3: Implement in batches
Implement approved batches in order on `main`, one commit per batch. After each batch: build, lint, type-check, and run the local pre-push checks in Working rules to confirm nothing unintended changed (status codes, canonicals, robots, titles). Don't push.

### Phase 4: Audit → write `SEO-AUDIT.md` and `DEPLOY-CHECKLIST.md`, then STOP
Report results honestly against the baseline, including anything not verified.

---

## Architecture (adapt to the existing codebase)

Fit into the existing structure. Don't move files just to match this layout. Where these pieces don't exist yet, add them in the natural place for the current project:

```
lib/
  site.ts       # central site config (name, domain, locale, social, logo)
  seo.ts        # buildMetadata() helper for per-page metadata
  schema.ts     # JSON-LD builder functions
  routes.ts     # single source of truth for all static indexable routes
components/
  seo/          # JsonLd component, Breadcrumbs
app/ (or pages/)
  sitemap.ts, robots.ts, manifest.ts, not-found.tsx, error.tsx, global-error.tsx
```

- `lib/routes.ts` lists every static indexable page (path, lastModified, priority). Dynamic routes (blog, services, case studies) provide their own URL lists from their data source. The sitemap and internal-link checks read from these, so a new page can't be forgotten.
- **Pages Router:** if the site (or part of it) uses Pages Router, use the equivalent tools (`next/head` via a shared `<Seo>` component, `getStaticProps`, `pages/404.tsx`, `next-sitemap` or a route handler for the sitemap). Don't mix approaches for the same page.
- Use semantic elements: `header`, `nav`, `main`, `section`, `article`, `footer`.

---

## Metadata (every page)

Use the Next.js Metadata API (App Router) and remove any duplicate `<head>` tags or overlapping `next-seo` output. Confirm with `curl` that each tag appears **exactly once**.

- Set `metadataBase` from the production domain in `lib/site.ts`.
- Root layout: `title.template` (e.g. `%s | Brand`), default description, `openGraph` defaults (siteName, locale, type), `twitter` defaults, icons, and `verification` if using the meta-tag method. **Keep any existing Search Console / Bing verification tags working.**
- Each page uses `buildMetadata()` and includes:
  - Unique, descriptive title (~50–60 characters). Keep current titles of ranking pages unless a change is approved.
  - Unique meta description (~140–160 characters, written for humans).
  - `alternates.canonical`: an absolute URL on the preferred host, matching the live trailing-slash policy, no query string. **A canonical must point to the URL that actually returns 200, never to a redirect.**
  - `robots`: index/follow for public pages.
  - Open Graph: title, description, url, type (`website`; `article` for posts), image 1200×630 with alt text.
  - Twitter: `summary_large_image`, title, description, image.
- Export `viewport` separately (width=device-width, initial-scale=1, `themeColor` if used). Never disable zoom.
- `<html lang>` set from project facts.
- Add hreflang only if a second language exists.

## Headings and content

- Exactly one `<h1>` per page, `<h2>` for major sections, `<h3>` for subsections, no skipped levels. Changing heading **tags** for structure is fine. Changing heading **wording** on ranking pages is a proposal.
- Never use heading tags just for styling.
- All important content must be in the server-rendered HTML (check with `curl`). Content in tabs or accordions must still be in the HTML. Flag any content currently rendered only on the client.
- Descriptive link text, no bare "click here" / "read more" (add visually-hidden context if needed).
- Alt text: descriptive for meaningful images, `alt=""` for decorative ones. No keyword stuffing.
- **Content proposals:** in `SEO-PLAN.md`, list suggested title/description/heading improvements with old vs new text and a reason. Use Search Console queries where available. Apply only approved ones.

---

## Technical SEO

### URLs (protect what's live)
- **Keep existing URLs exactly as they are.** Don't "clean up" a URL that is indexed or linked to unless I approve it.
- **Keep the live trailing-slash policy.** Don't flip `trailingSlash` on a live site. If it's inconsistent today, propose a fix with a redirect plan.
- New pages: lowercase, hyphenated paths, consistent with the existing policy.
- One URL per piece of content. Canonicals strip query parameters. Check for duplicates (e.g. `/page` and `/page/`, uppercase variants, `?ref=` params, `/index`) and make sure they redirect or canonicalise to one URL.

### Redirects
- Any URL change adds a **301 (permanent)** in `next.config` `redirects()` (or host config) pointing **straight to the final URL**: no chains, no loops.
- Never redirect a removed or unrelated page to the homepage. Redirect to the closest relevant page, or let it 404/410 if nothing matches.
- Fix existing chains so each old URL goes to its final destination in one hop.
- Use Search Console 404s (if provided) to find old URLs with traffic or backlinks that need redirects.
- Keep a redirect map in `REDIRECTS.md` (old URL → new URL, date, reason).
- Domain-level redirects (http→https, non-preferred host→preferred host) belong in host config. Verify they are single 301 hops and document the result.

### sitemap
- Generated from `lib/routes.ts` plus dynamic route data. Include **every** indexable URL, including all dynamic pages.
- Absolute URLs on the preferred host, real `lastModified` dates (not `new Date()` on every build for unchanged pages).
- Exclude 404, error, thank-you, private, preview, redirected and noindex pages.
- Keep the sitemap at the same URL Search Console already knows (usually `/sitemap.xml`). If replacing `next-sitemap`, make sure the old sitemap/index URLs still resolve or redirect.

### robots
- Production: allow all public content, disallow private/API routes, include the sitemap URL.
- Compare with the current live `robots.txt` and explain every difference before changing it.
- Never block CSS, JS or `/_next/` assets that pages need to render.

### Preview and staging protection (critical, and dangerous on a live site)
- Preview/staging deployments must be noindexed (`robots.txt` → `Disallow: /`, and `robots: { index: false, follow: false }`).
- **The logic must fail safe for production.** Adding a check like "noindex unless `SITE_ENV=production`" to a live site will **deindex the whole site** if the variable is missing in production. So:
  - Prefer the host's built-in environment variable where one exists (e.g. `VERCEL_ENV === 'production'` on Vercel), **or**
  - Set the new env var in the production environment **before** the code that reads it is deployed, and confirm it on the live site straight after deploy.
- Add an audit check, and a post-deploy check in `DEPLOY-CHECKLIST.md`, confirming the live production site has **no** stray noindex in HTML, headers or `robots.txt`.

### Status codes and errors
- `not-found` returns a real **404** (not a soft 404 with status 200), with helpful links to main pages.
- Unknown routes 404. They never redirect to the homepage.
- Dynamic routes return 404 for slugs that don't exist (`notFound()`), not an empty 200 page.
- Error boundaries handle runtime errors gracefully.

### Internal linking
- Every indexable page is reachable through normal links (nav, footer, or relevant in-content links). No orphan pages.
- No broken internal links or anchors. Internal links point directly to final URLs, not through redirects.
- Use `next/link` for internal links. Links to home-page sections from other pages use `/#section-id`.

---

## Structured data (JSON-LD)

- Builders live in `lib/schema.ts`. Render with one `JsonLd` server component that escapes `<` as `<` in the `JSON.stringify` output.
- First check for existing JSON-LD (in code, plugins or tag manager) and remove duplicates or conflicts.
- Site-wide: `Organization` (name, url, logo, `sameAs`) and `WebSite`, linked with stable `@id` values.
- Per page: `WebPage` (or a more specific type) linked to the WebSite.
- `BreadcrumbList` on pages below the home page, matching visible breadcrumbs if there are any.
- `LocalBusiness` (most specific subtype) **only** if project facts confirm a physical location, with confirmed address, phone and hours, matching the Google Business Profile.
- `Service` only for services the site actually describes. `FAQPage` only for a visible FAQ, matching the visible text exactly. `BlogPosting`/`Article` for existing posts with real author and dates.
- Never add reviews, ratings, prices or any data not on the page or in project facts.
- Validate every schema (Rich Results Test / Schema.org validator) and record the results.

---

## Images

- Use `next/image` with explicit `width`/`height` (or `fill` with a sized parent) and an accurate `sizes` prop.
- The LCP image (usually the hero) is loaded eagerly with high priority (check the installed version for the correct prop) and is never lazy-loaded. Everything below the fold lazy-loads.
- Serve AVIF/WebP via `images.formats`. Don't visibly reduce quality.
- **Don't rename or move existing image files** that may be indexed in Google Images or linked externally, unless approved. New images get descriptive, lowercase, hyphenated filenames.
- If images come from a CMS or external domain, configure `images.remotePatterns` rather than disabling optimisation.
- SVG icons: inline or as components. Decorative ones get `aria-hidden="true"`.

---

## Performance and Core Web Vitals

Targets (field data, 75th percentile): **LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1**.

- Because the site is live, **check the real field data first** (Search Console Core Web Vitals report / PageSpeed Insights CrUX data) if I provide it or it's available, and prioritise the pages and metrics that fail. Report lab data (Lighthouse) separately and label it as lab data.
- Run Lighthouse on key pages **before** changes too, so results can be compared with the baseline.
- Static rendering for every page that can be static. Flag pages that are dynamic without a reason.
- Minimal client JavaScript: small client islands only; `next/dynamic` for heavy, below-the-fold pieces. Report bundle sizes before and after.
- No layout shift: reserve space for images, embeds, fonts, banners and consent bars.
- Fonts via `next/font` (self-hosted, `display: swap`, subset).
- Third-party scripts via `next/script` (`afterInteractive` or `lazyOnload`) or `@next/third-parties`. Nothing render-blocking. Audit every third-party script and flag ones that look unused.
- Respect `prefers-reduced-motion`.
- Don't sacrifice the design or features for a score.

---

## Mobile and accessibility (WCAG 2.2 AA where practical)

- Fully responsive; no horizontal scroll at 320px.
- Body text ≥16px on mobile, touch targets ≥24×24px (ideally 44×44px).
- Mobile nav: keyboard-operable, `aria-expanded` on the toggle, sensible focus handling, closes on Escape.
- "Skip to main content" link.
- Visible focus styles on all interactive elements.
- Colour contrast ≥4.5:1 for text (3:1 for large text and UI). Report failing brand colours and propose fixes rather than changing them silently.
- Forms: visible `<label>` for every input, errors announced and described in text, required fields marked.
- ARIA only where native HTML can't do the job.

---

## Forms

- **Don't break the existing form.** Document how it works now (Phase 1) before changing anything, and test it after every batch.
- Validate on the server with a schema (e.g. zod); client-side validation is a UX extra.
- Spam protection: honeypot plus rate limiting; CAPTCHA (e.g. Turnstile) only if I approve it.
- Clear success and error states. A thank-you page, if used, is `noindex` and excluded from the sitemap.
- API keys in env vars only.

## Analytics, consent and privacy

- **Keep existing analytics working** and don't install the same tag twice (e.g. GA4 both directly and via GTM). Check for duplicates.
- Track key conversions (form submit, phone/email/WhatsApp clicks) as events if not already tracked. Don't rename existing events without asking, since that breaks reports.
- If analytics or tracking cookies are used, implement (or check) a lightweight consent banner that blocks tracking until consent (India's DPDP Act, and GDPR if EU visitors are expected). It must not cause layout shift. Flag that adding consent blocking may reduce reported traffic numbers.
- A Privacy Policy page is required if the site collects form data or uses analytics. **Do not write legal text yourself.** If it's missing, flag it as a blocker.
- Link Privacy Policy (and Terms, if any) in the footer.

## Security and production readiness

- Security headers via `next.config` `headers()` (or host config): `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (disable unused features), `X-Frame-Options: SAMEORIGIN` / CSP `frame-ancestors`. HSTS at the host.
- Content-Security-Policy: start in **`Content-Security-Policy-Report-Only`** mode on the live site, check for violations, then enforce. Allow only third parties actually used.
- No secrets in client code; only non-sensitive `NEXT_PUBLIC_` vars.
- Remove console logs, debug code and unused dependencies.
- Run `npm audit` and report high/critical issues. Don't run `npm audit fix --force` without asking.

---

## Adding a new page (follow every time)

1. Choose one clear search topic, and check it doesn't compete with an existing page for the same keyword (avoid cannibalisation).
2. Clean, hyphenated URL that follows the site's trailing-slash policy.
3. `buildMetadata()`: unique title, description and canonical.
4. Add to `lib/routes.ts` (or the dynamic data source) so it appears in the sitemap.
5. Link from nav/footer and from at least one relevant existing page with descriptive anchor text.
6. `WebPage` and `BreadcrumbList` JSON-LD (plus `Service` etc. if relevant).
7. One H1, logical H2/H3s, alt text, `next/image`.
8. Build, lint, type-check; update `SEO-AUDIT.md`.

## Removing or merging a page (follow every time)

1. Check traffic and backlinks (Search Console) first.
2. 301 to the most relevant remaining page, never the homepage by default. Add it to `REDIRECTS.md`.
3. Remove it from the sitemap, nav and every internal link.
4. Confirm the old URL returns a single 301 hop to a 200 page.

## Blog

- **If a blog exists:** audit it like every other route (unique metadata, `BlogPosting` schema with real author and dates, all posts in the sitemap, category/tag pages that are thin or duplicate → `noindex` or remove from sitemap, pagination works and is crawlable).
- **If no blog exists:** prepare types (`Post`, `Author`, `Category`), loading helpers and `BlogPosting` schema builders only. Don't create blog routes or dummy posts until real content exists. Document how to enable it in the README.

---

## Verification (Phase 4)

Run and report actual output, compared with the baseline:
- `npm run build` (zero errors), lint, and `npx tsc --noEmit`.
- Start the production build locally and use `curl` to check every URL from the baseline: same status code as before (or the planned 301), single H1, title, description, canonical, OG/Twitter tags (each present once) and JSON-LD.
- **Diff against `SEO-BASELINE.md`:** list every URL whose status code, canonical, robots, title or description changed, and confirm each change was approved.
- `/sitemap.xml` and `/robots.txt` are correct and every baseline URL that should be indexable is in the sitemap.
- An unknown URL and an unknown dynamic slug both return 404.
- In a non-production environment, robots blocks everything and pages are noindexed. In production mode, **no** page is noindexed by accident.
- Validate JSON-LD.
- All internal links and anchors resolve, with no links via redirects.
- No meaningful image without alt text.
- No console errors or hydration warnings.
- Responsiveness at 320, 375, 768, 1024 and 1440px, and keyboard-only navigation.
- Lighthouse (mobile and desktop) on key pages, before vs after, reported as lab data, or state clearly that it couldn't be run.
- Contact form fields and messages checked locally without submitting; the owner tests delivery on the live site after pushing.

## Deliverables

1. Updated codebase on `main`, with one revertable commit per batch (pushed by the owner).
2. `SEO-BASELINE.md` + raw snapshot (Phase 1).
3. `SEO-PLAN.md` with risk levels and old vs new proposals (Phase 2).
4. `SEO-AUDIT.md`: page-by-page checklist (status, title, description, canonical, robots, OG, Twitter, H1/hierarchy, alt text, schema, internal links, in sitemap) with pass/fail, how each was verified, and what changed vs the baseline; plus remaining issues and build/test/Lighthouse results.
5. `REDIRECTS.md`: redirect map (if any URLs changed).
6. `DEPLOY-CHECKLIST.md`: manual steps for me (see below), with host-specific instructions.
7. Updated `README.md` (env vars, scripts, how to add/remove a page, blog) and `.env.example`.

## Deploy and monitoring checklist (for `DEPLOY-CHECKLIST.md`)

**Before deploying**
- [ ] `.gitignore` is correct; no `node_modules`, `.next`, `.vercel` or `.env*` files (except `.env.example`) are tracked in Git.
- [ ] Lock file is committed, and a fresh clone runs with `npm install && npm run build`.
- [ ] Env vars that control indexing are set on production **before** the deploy.
- [ ] Changes tested on a local production build with the pre-push checks in Working rules (the owner doesn't use previews; previews must still be noindexed).
- [ ] Rollback plan ready (previous deployment can be restored in one step).

**Domain (GreenGeeks DNS → Vercel)**
- [ ] Both `example.com` and `www.example.com` are added in Vercel → Domains, and the non-preferred one redirects (308/301) to the preferred host.
- [ ] DNS records at GreenGeeks match what Vercel asks for (A record for the root domain, CNAME for `www`). Don't change the MX/email records.
- [ ] Vercel shows valid SSL certificates for both domains.

**Right after deploying**
- [ ] Live `/robots.txt` allows crawling; live pages have no noindex (HTML and `X-Robots-Tag` header).
- [ ] Spot-check top pages with `curl`: 200 status, correct canonical, title, description.
- [ ] Every new redirect is a single 301 hop to a 200 page.
- [ ] http→https and www/non-www are single 301 hops.
- [ ] Contact form works end to end; analytics and conversion events still firing; consent banner works.
- [ ] Rich Results Test passes on live URLs; social share preview looks correct.

**Search Console and Bing**
- [ ] Resubmit the sitemap in Search Console and Bing Webmaster Tools.
- [ ] URL-inspect the most important changed pages and request indexing.
- [ ] If URLs changed: keep redirects in place permanently (at least a year).

**Monitoring (next 2–6 weeks)**
- [ ] Week 1: Search Console Pages report for new errors, 404s, "Excluded by noindex", "Duplicate without canonical".
- [ ] Weeks 2–4: compare clicks, impressions and average position for protected pages against the baseline. Investigate any page with a significant drop.
- [ ] Core Web Vitals report: check field data improves (takes ~28 days to update).
- [ ] Google Business Profile details match the site and schema (if a local business).
