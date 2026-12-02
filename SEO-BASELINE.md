# SEO baseline: www.iatsolutions.co

Captured 30 November 2026 from the live site; **updated 2 December 2026** with the owner's answers, exports and screenshots. **Re-checked on the live site on 2 December 2026** after the Next.js 16 upgrade and the owner's content changes went live (see [Re-check after the upgrade](#re-check-after-the-upgrade-2-december-2026)). No SEO changes have been made yet.
Raw snapshots: Phase 1 [urls.csv](seo-baseline/urls.csv) / [urls.json](seo-baseline/urls.json) (captured 2026-11-30T09:39:51Z), and the post-upgrade re-check [urls-2026-12-02.csv](seo-baseline/urls-2026-12-02.csv) / [urls-2026-12-02.json](seo-baseline/urls-2026-12-02.json) (captured 2026-12-02T09:06:59Z). Server HTML, JavaScript not run. **Compare Phase 3 changes against the 2 December snapshot.** The JSON also holds full headings, OG/Twitter tags, images and the pages that link to each URL.

> **Private:** this file contains Search Console data. The owner has confirmed that the GitHub repo is private; keep it that way.

## 1. Main findings

| # | Finding | Impact | Phase 2 batch |
|---|---|---|---|
| 1 | ~~Next.js 14.2.35 is unsupported and has published security advisories~~ **Resolved:** Next.js 16.4.6 is live (0 audit issues). See [NEXTJS-UPGRADE-PLAN.md](NEXTJS-UPGRADE-PLAN.md) | Security | Done |
| 2 | 13 of 15 pages have no canonical. `/index` returns 200 with the same HTML as `/` | Duplicate URLs | 2; an `/index` redirect would be batch 4 |
| 3 | IAT Solutions is a child company of IAT Technologies, which has its own training site. The form subject names the parent's domain. (The "IATT" logo is confirmed as IAT Solutions' logo) | Brand confusion | Schema: batch 1. Form subject: needs approval |
| 4 | Google reports the home page under three addresses. All three now lead to `https://www.iatsolutions.co/` | Data is split; keep the redirects | Monitor |
| 5 | **The IAT Solutions Business Profile's public listing still shows the old Nungambakkam address.** A Guindy edit is waiting for verification. The site has a different, incorrect Guindy address, and its hours differ from the profile's (Saturday) | Wrong location for customers; blocks `LocalBusiness` schema | Owner updates the profile first; site address needs approval |
| 6 | 12 inner pages use the home page's OG URL. All 14 inner pages use its Twitter title. `/terms` and `/privacy` have no OG image | Wrong social previews | 2 |
| 7 | No JSON-LD on any page | Missing business details | 1 |
| 8 | **7 of the 15 live pages are "Discovered, currently not indexed", including the priority CRM/HRMS/ERP page.** The other 21 non-indexed URLs are old addresses, home-page variants or subdomains | Key pages may be missing from Google | 2 and 3, then URL Inspection |
| 9 | On mobile, Google Fonts CSS blocks rendering. Lab LCP is 3.6–3.8 s on 3 of the 4 tested pages | Speed | 1 |
| 10 | Accessibility gaps in the mobile menu, page landmarks, skip link, contrast and form errors | Accessibility | 1; propose colour changes first |

**Working well:** all 15 pages return 200, are in the sitemap, are linked internally, have one H1 and have a unique title and description. No heading levels are skipped. None has a `noindex`. Unknown URLs return a real 404.

## Re-check after the upgrade (2 December 2026)

Live site re-crawled after PR #1 (Next.js 16.4.6, React 19.3.1) and the owner's content commits went live.

| Check | Result vs Phase 1 |
|---|---|
| Status, title, description, canonical, robots meta, `X-Robots-Tag`, `lang`, H1, OG, Twitter, JSON-LD, sitemap membership (15 pages) | **No change on any page** |
| `/solutions` | **Approved content change:** the "Provider Management System" and "DocSync" H2s and their screenshots (`/images/pms.png`, `/images/docsync.png`) are gone. 9 headings (was 11), 10 images (was 12), 419 words (was 495) |
| Home client conveyor | **Approved content change:** `PBIS.png` and `Solara.png.webp` replaced by `neopulse.avif` and `Lom.avif` (still 42 images). The removed image files still return 200 |
| HTML size and scripts | Every page about 1.6–1.8 KB larger; 8 scripts (was 9). Framework change only |
| Host redirects, trailing slash, `/index` (200), `?ref=` (200), `/About` (404), unknown pages and slugs (404), `/index.php` (403) | Same |
| Old WordPress URLs with a trailing slash (e.g. `/home/`, `/about-us/`) | 308 to the slashless path, which returns 404. **A redirect must be single-hop from the trailing-slash URL** (see SEO-PLAN Batch 5) |
| `robots.txt` | Same (allow all, `www` sitemap) |
| `sitemap.xml` | Same 15 URLs; `lastmod` is now the new build time (2026-12-02T08:49:31Z) for every URL |
| `sitemap_index.xml` | Non-`www` still 308 → `www`, which is 404 |
| Security headers | Same: only HSTS. No CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options` |
| Docs and `seo-data/` | Not served: `/SEO-BASELINE.md`, `/CLAUDE.md`, `/seo-baseline/urls.json`, `/DEPLOY-CHECKLIST.md`, `/NEXTJS-UPGRADE-PLAN.md`, `/seo-data/…` all 404. Nothing in `public/` |
| Crawl | Internal page links all 200. Only broken anchors are the `#` social placeholders (LinkedIn/Facebook, contact page and footer) |

## 2. Stack and rendering

| Item | Current state |
|---|---|
| Framework | **Next.js 16.4.6 (Turbopack), React 19.3.1** since 2 Dec 2026 (was 14.2.35 / 18.3.1). App Router, JavaScript |
| Rendering | All 15 pages are static (build output). There are no dynamic routes, so no slug data source |
| Client code | All 15 `page.js` files are client components. The crawl found headings, text and links in the server HTML. Animation, JavaScript-only states and visual rendering were not tested |
| JavaScript | Home page executes about 148 KB gzip on Next.js 16 (109 KB on 14) |
| Metadata | Native Metadata API in layouts. No SEO packages or duplicate title/description tags |
| Hosting | Vercel; `output: 'standalone'` is set in `next.config.mjs`. Confirm whether it is needed |
| Config | React Strict Mode is off. Lint runs with the ESLint CLI (`npm run lint`), not during builds |
| Third parties | Google Fonts, jsDelivr (Devicon icons) and Formspree. No analytics or tag manager found |
| Image and script tools | `next/image`, `next/font`, `next/script` and `next/dynamic` are not used |
| Blog | None |

## 3. URL inventory

The 15 sitemap URLs match the 15 page routes. The crawl found no other internal pages and no orphan pages. Numbers in brackets are character counts.

| Page | Status | Title | Description | H1 |
|---|---|---|---|---|
| `/` | 200 | Custom Software & AI Development Company in Chennai \| IAT Solutions (67) | IAT Solutions is a custom software development company in Chennai building web apps, mobile apps, and AI solutions for businesses that have outgrown off-the-shelf tools. (169) | Software built to your exact blueprint. |
| `/about` | 200 | About — IAT Solutions (21) | Meet IAT Solutions, a Chennai-based software team building custom web, mobile, and AI applications for companies ready to move beyond off-the-shelf tools. (154) | We turn business problems into software. |
| `/services` | 200 | Services — IAT Solutions (24) | Custom software development services from IAT Solutions: web applications, mobile apps, AI solutions, and e-commerce builds tailored to your business. (150) | Our Services |
| `/contact` | 200 | Contact — IAT Solutions (23) | Get in touch with IAT Solutions to discuss your custom software, mobile app, or AI project. Based in Chennai, working with clients everywhere. (142) | Let's build something together. |
| `/solutions` | 200 | Custom Solutions — IAT Solutions (32) | Explore IAT Solutions' custom works: CRM, HRMS, POS apps, inventory and safety systems, and more custom software built for logistics, healthcare, retail, and beyond. (165) | Our Work |
| `/ai-solutions` | 200 | AI Solutions — IAT Solutions (28) | Explore IAT Solutions' AI: OCR, NLP, computer vision, and more AI solutions built for logistics, healthcare, retail, and beyond. (128) | AI Solutions |
| `/web-ecommerce` | 200 | Web & E-commerce — IAT Solutions (32) | Web and e-commerce development from IAT Solutions: fast, scalable online stores, checkout flows, and business websites built to convert. (136) | Sites that look the part — and sell. |
| `/services/crm-hrm-erp` | 200 | Custom CRM, HRMS & ERP Development in Chennai \| IAT Solutions (61) | Custom CRM, HRMS, and ERP development in Chennai. IAT Solutions builds business systems around your workflows — sales pipelines, payroll, inventory, and finance in one platform. (177) | Custom CRM, HRMS & ERP Development |
| `/services/mobile-app-development` | 200 | Mobile App Development Company in Chennai \| IAT Solutions (57) | Mobile app development company in Chennai. IAT Solutions builds iOS, Android, and cross-platform apps (Flutter, React Native) — designed, developed, and deployed end to end. (173) | Custom Mobile App Development |
| `/services/custom-web-applications` | 200 | Custom Web Application Development in Chennai \| IAT Solutions (61) | Custom web application development in Chennai. IAT Solutions builds dashboards, portals, and internal tools tailored to your workflows with React, Node.js, and modern stacks. (174) | Custom Web Application Development |
| `/services/cms-website-development` | 200 | Website & CMS Development Company in Chennai \| IAT Solutions (60) | Website and CMS development company in Chennai. IAT Solutions builds fast, SEO-ready business websites and content-managed platforms your team can update without code. (167) | CMS & Website Development |
| `/services/ai-ml-solutions` | 200 | AI & Machine Learning Development in Chennai \| IAT Solutions (60) | AI and machine learning development in Chennai. IAT Solutions builds document automation, computer vision, NLP, and predictive models with Python, PyTorch, and TensorFlow. (171) | AI & Machine Learning Solutions |
| `/services/software-testing-qa` | 200 | Software Testing & QA Services in Chennai \| IAT Solutions (57) | Software testing and QA services in Chennai. IAT Solutions delivers manual testing, test automation (Selenium, Cypress, Playwright), and QA processes for reliable releases. (172) | Software Testing & QA |
| `/terms` | 200 | Terms & Conditions — IAT Solutions (34) | The Terms & Conditions governing the use of the IAT Solutions website and services — covering acceptable use, intellectual property, engagements, liability, and governing law. (175) | Terms & Conditions. |
| `/privacy` | 200 | Privacy Policy — IAT Solutions (30) | How IAT Solutions collects, uses, shares, and protects your personal information — covering the data we collect, cookies, your rights, and data security. (153) | Privacy Policy. |

| Page | Canonical | Robots meta / X-Robots-Tag | OG URL and image | Twitter title | JSON-LD | Sitemap | Pages linking in, by area* | Heading order |
|---|---|---|---|---|---|---|---|---|
| `/` | **missing** | none / none | own URL; image | own | none | yes | footer 10, nav 14, other 14 | h1 h2 h3 h3 h2 h3 h3 h3 h3 h2 h2 h2 h2 h2 |
| `/about` | **missing** | none / none | home URL; image | home title | none | yes | footer 10, nav 14, other 14 | h1 h2 h2 h3 h3 h2 h3 h3 h3 h2 |
| `/services` | **missing** | none / none | home URL; image | home title | none | yes | footer 11, nav 14, other 14 | h1 h2 h2 h2 h2 h2 h2 |
| `/contact` | **missing** | none / none | home URL; image | home title | none | yes | footer 10, header 6, nav 14, other 14 | h1 h2 h2 |
| `/solutions` | **missing** | none / none | home URL; image | home title | none | yes | footer 11, other 14 | h1 h2 h2 h2 h2 h2 h2 h2 h2 h2 h2 |
| `/ai-solutions` | **missing** | none / none | home URL; image | home title | none | yes | footer 11, other 14 | h1 h2 h2 h2 |
| `/web-ecommerce` | **missing** | none / none | home URL; image | home title | none | yes | footer 11, other 14 | h1 |
| `/services/crm-hrm-erp` | **missing** | none / none | home URL; image | home title | none | yes | footer 10, other 14 | h1 h2 h2 h2 h2 h3 h3 h3 h3 h2 |
| `/services/mobile-app-development` | **missing** | none / none | home URL; image | home title | none | yes | footer 10, other 14 | h1 h2 h2 h2 h2 h3 h3 h3 h3 h2 |
| `/services/custom-web-applications` | **missing** | none / none | home URL; image | home title | none | yes | footer 10, other 14 | h1 h2 h2 h2 h2 h3 h3 h3 h3 h2 |
| `/services/cms-website-development` | **missing** | none / none | home URL; image | home title | none | yes | footer 10, other 14 | h1 h2 h2 h2 h2 h3 h3 h3 h3 h2 |
| `/services/ai-ml-solutions` | **missing** | none / none | home URL; image | home title | none | yes | footer 10, other 14 | h1 h2 h2 h2 h2 h3 h3 h3 h3 h2 |
| `/services/software-testing-qa` | **missing** | none / none | home URL; image | home title | none | yes | footer 10, other 14 | h1 h2 h2 h2 h2 h3 h3 h3 h3 h2 |
| `/terms` | self | none / none | own URL; **no image** | home title | none | yes | footer 10 | h1 h2 h2 h2 h2 h2 h2 h2 h2 h2 |
| `/privacy` | self | none / none | own URL; **no image** | home title | none | yes | footer 10 | h1 h2 h2 h2 h2 h2 h2 h2 h2 h2 |

*"Other" is outside `nav`, `header`, `main` and `footer`; it includes the mobile menu. Home-page links include the logo.

- **Open Graph and Twitter:** the 12 inner pages without their own Open Graph settings use the home page's OG title, description and URL.
- **Title style:** page titles use both `— IAT Solutions` and `| IAT Solutions`. Don't change this without approval.
- **Length:** the home title has 67 characters, and several descriptions exceed 160. These are review points, not errors.
- **Approved content change on a protected page (owner, 2 December 2026):** `/solutions` goes from 10 projects to 8. Provider Management System and DocSync are removed in `32caea7`. Not live yet: the live page still shows both, and this baseline records the live version. Neither project has its own URL. The branch has no links, sitemap entries or schema pointing to them, and the six pages checked in a local build don't mention them. `pms.png` and `docsync.png` are no longer used on the page, but are kept because image URLs may be indexed. After publishing, compare `/solutions` with this baseline.
- **New client logos (checked):** `public/images/Clients/Lom.avif` (530×248) and `neopulse.avif` (464×90) match the names in `ClientsConveyor.js`. Both returned 200 as `image/avif` and loaded in Chrome from a local production build. Check the carousel by eye on the preview. These are plain image files, so they don't turn on Next.js image optimisation.

## 4. Redirects, hosts and errors

There are no redirects in `next.config.mjs` and no middleware. The redirects below come from the host or Next.js. Host variants were checked for all 15 paths, and trailing slashes for the 14 inner paths. Vercel's 308 is permanent, like a 301.

| Request | Result |
|---|---|
| `https://` without `www` | 1 hop, then 200 |
| `http://www` | 1 hop, then 200 |
| `http://` without `www` | **2 hops** (HTTPS, then `www`), then 200. Check whether Vercel allows a single hop; keep HTTPS and HSTS intact |
| Trailing slash on `www` inner pages | 1 hop to the version without a slash, then 200 |
| `//about` | 1 hop, then 200 |
| `/index` | **200, same HTML as `/`**, no canonical |
| `/about?ref=x` | 200, no canonical |
| `/About`, `/index.html`, `/about.html` | 404 |
| Unknown page or service slug | 404; the unknown page tested also has `noindex`, as expected |

- No loops, temporary redirects or redirects to the home page were found in these checks, apart from its own host variants.
- The 404 is the default Next.js page. Its HTML also includes the home title, and its main content has no helpful links. There are no custom `not-found`, `error` or `global-error` files.
- `robots.txt` allows everything and lists the correct sitemap. There is no code-based preview `noindex` rule. Preview headers and access protection were not tested.
- `sitemap.xml` has 15 correct URLs, but every `lastmod` is the build time (6 August 2026). `/sitemap_index.xml` and `/wp-sitemap.xml` return 404.
- **Submitted sitemaps (owner's screenshot):**
    - `https://www.iatsolutions.co/sitemap.xml`: success, 15 pages, last read 25 November 2026. **Keep.**
    - `https://iatsolutions.co/sitemap.xml`: success, 15 pages, last read 28 November 2026. It redirects to the `www` sitemap, so it's a harmless duplicate that can be removed.
    - `https://iatsolutions.co/sitemap_index.xml`: last read 1 June 2025 with 0 pages. It shows "Success" but now ends in 404. **Remove it from Search Console.**
- **Headers:** HSTS is on (`max-age=63072000`). `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options` and CSP are missing on the home page.

## 5. Search Console

**Data:** web search, filter "Last 6 months". Daily rows cover only 26 July–28 November 2026 (126 days). Don't compare this with a full six months.

**Totals:** 265 clicks and 8,835 impressions. The Pages report adds up to 271 and 12,100 because Google counts pages and whole-site totals differently. The Queries report lists 161 clicks and 5,269 impressions; Google leaves out some queries. Don't add or compare totals across reports.

### Pages

| URL as reported by Google | Clicks | Impressions | CTR | Avg. position |
|---|---|---|---|---|
| `https://www.iatsolutions.co/` | 160 | 3520 | 4.55% | 9.31 |
| `https://iatsolutions.co/` | 59 | 3810 | 1.55% | 3.85 |
| `http://www.iatsolutions.co/` | 51 | 4296 | 1.19% | 5.3 |
| `https://www.iatsolutions.co/about` | 1 | 139 | 0.72% | 6.35 |
| `https://www.iatsolutions.co/services/custom-web-applications` | 0 | 113 | 0% | 6.49 |
| `https://www.iatsolutions.co/services` | 0 | 69 | 0% | 8.36 |
| `https://www.iatsolutions.co/services/software-testing-qa` | 0 | 30 | 0% | 21.77 |
| `https://www.iatsolutions.co/web-ecommerce` | 0 | 29 | 0% | 13.93 |
| `https://www.iatsolutions.co/services/mobile-app-development` | 0 | 25 | 0% | 2.28 |
| `https://www.iatsolutions.co/services/crm-hrm-erp` | 0 | 24 | 0% | 2.33 |
| `https://www.iatsolutions.co/solutions` | 0 | 17 | 0% | 13.71 |
| `https://www.iatsolutions.co/privacy` | 0 | 15 | 0% | 8.33 |
| `https://www.iatsolutions.co/services/ai-ml-solutions` | 0 | 8 | 0% | 2.75 |
| `https://www.iatsolutions.co/services/cms-website-development` | 0 | 5 | 0% | 3.8 |

The three home-page addresses add up to 270 of the 271 page-level clicks and 11,626 impressions (2.32% combined CTR). This sum is only a guide, as one search can count more than one address. Average positions should not be added or averaged. The export can't show whether Google still uses the old addresses; check this with URL Inspection.

### Top queries by clicks

| Query | Clicks | Impressions | CTR | Avg. position |
|---|---|---|---|---|
| iat solutions | 96 | 475 | 20.21% | 1.98 |
| iat technologies | 12 | 1301 | 0.92% | 2.64 |
| iat solutions chennai | 9 | 37 | 24.32% | 1.03 |
| iat technologies guindy | 7 | 996 | 0.7% | 1.11 |
| it companies in guindy | 6 | 42 | 14.29% | 53.83 |
| iat solution | 3 | 108 | 2.78% | 6.04 |
| iat solutions nungambakkam | 3 | 10 | 30% | 1.1 |
| it companies in nungambakkam chennai | 3 | 10 | 30% | 4 |
| iat technology | 2 | 103 | 1.94% | 3.07 |
| software companies in guindy | 2 | 18 | 11.11% | 67.78 |

### Top queries by impressions

| Query | Clicks | Impressions | CTR | Avg. position |
|---|---|---|---|---|
| iat technologies | 12 | 1301 | 0.92% | 2.64 |
| iat technologies guindy | 7 | 996 | 0.7% | 1.11 |
| iat | 0 | 691 | 0% | 4.12 |
| iat solutions | 96 | 475 | 20.21% | 1.98 |
| iat technologies chennai | 0 | 164 | 0% | 10.07 |
| iat networks chennai | 1 | 129 | 0.78% | 1.1 |
| iat solution | 3 | 108 | 2.78% | 6.04 |
| iat technology | 2 | 103 | 1.94% | 3.07 |
| iat company | 1 | 103 | 0.97% | 2.07 |
| iat chennai | 0 | 94 | 0% | 7.56 |
| iatt technologies | 0 | 93 | 0% | 1.66 |
| iat technologies madurai | 0 | 69 | 0% | 7.3 |

### What the queries suggest

- **Brand searches lead.** The 4 queries containing "iat solution" have 111 clicks from 630 impressions. The 14 containing "iat tech" or "iatt" have 21 clicks from 2,836.
- **Possible cause (not proven):** some people searching for "IAT Technologies" may want the parent company or its training. Don't target training searches here, and be careful with the home page's low CTR.
- **No listed query contains CRM, ERP, HRM or HRMS as a word.** Google's omitted queries could still include them.
- **Old office:** 10 queries mention Nungambakkam or Chetpet. The owner confirmed a former Nungambakkam office. No Nungambakkam or Chetpet text was found in the site code or the 15 live pages. Text inside images was only checked in the logo and `og-image.png`, which don't mention it. The Business Profile appears to show the old address (section 7).
- **Cybersecurity:** 9 queries mention "cyber", but there is no cybersecurity service page. Don't target it unless you offer it.
- **Unusual queries:** `slotion.rest -slotgacor` and `slotion.locker -125jt` look like gambling spam (3 impressions in total). The owner reports **no Security issues or Manual actions**. No further action unless this grows.

### Protected pages

Title, H1 and main content changes on these pages are **high risk**.

| Page | Why |
|---|---|
| `/` | Named by owner; 270 of 271 page-level clicks across its three addresses |
| `/services`, `/services/crm-hrm-erp`, `/services/custom-web-applications` | Named by owner; all have impressions |
| The other 4 `/services/*` pages | Covered by owner's "services pages"; all have impressions |
| `/about` | 1 click, 139 impressions |
| `/web-ecommerce`, `/solutions`, `/privacy` | Have impressions (29, 17 and 15). `/privacy` also has 2 external links |

`/contact`, `/ai-solutions` and `/terms` aren't in the Pages export. They aren't protected by this data, but any wording change still needs approval.

### Low click-through candidates for Phase 2

These are proposals to consider, not approved changes. There is little data for any inner page.

| Page | Evidence | Suggested approach |
|---|---|---|
| Home | 2.32% combined across its three addresses (a guide only) | Sort out brand confusion first. Any rewrite is high risk |
| `/services/custom-web-applications` | 0 clicks, 113 impressions, position 6.49 | Best service-page candidate; high risk |
| `/about` | 1 click, 139 impressions, position 6.35 | Its title is only "About — IAT Solutions"; high risk |
| `/services` | 0 clicks, 69 impressions, position 8.36 | Its title is only "Services — IAT Solutions"; high risk |
| Other inner pages | 0 clicks, 5–30 impressions each | Too little data to judge CTR |

## 6. Old URLs, indexing and links

**No redirects have been added.** The owner doesn't know what the old pages contained. Guesses below use **only the URL path**, and every suggestion is **to confirm**. None of these old URLs appears in the Pages performance export or the top linked pages export, so no traffic or backlinks were reported for them. Google's link data may be incomplete.

### 404 URLs

The 7 main-domain URLs take two redirects (to `www`, then to remove the slash) before the 404.

| Old URL | Best guess from the path | Closest 301 target | Status |
|---|---|---|---|
| `/home/` | Old home page | `/` | **Include in Phase 2 plan** (owner approved planning this exception) |
| `/data-and-ai-services-2/` | Data and AI services | `/services/ai-ml-solutions` | To confirm; strong match |
| `/devops-solutions-and-services-2/` | DevOps services | `/services` | To confirm; weak match, so a 404 may be better |
| `/iot-platform-for-industries/` | IoT platform | `/services` | To confirm; weak match, so a 404 may be better |
| `/home-decor-catalog/` | Demo or sample catalogue site | `/web-ecommerce` | To confirm; weak, and only if it was a portfolio demo. Otherwise keep the 404 |
| `/sample-page-2/` | Placeholder page | None | To confirm; keep the 404 |
| `/unveiling-the-allure-astonishing-tales-of/` | Demo blog post or unrelated content | None | To confirm; keep the 404 |
| `http://ogd.iatsolutions.co/mis_laravel/storage/app/public/` | Laravel file storage | None | Not part of this app; follow the `ogd` steps in `DEPLOY-CHECKLIST.md` |

There's no relevant target for the last three. Sending them to an unrelated page could create soft 404s.

### Other non-indexed URLs

Together with the 8 URLs above, these make up all 28. Results are from 2 December 2026. Server errors (5xx): 0.

| Google's reason | URL | What we found | Suggested action |
|---|---|---|---|
| Blocked (403) | `https://www.iatsolutions.co/index.php` | 403 from Vercel (`x-vercel-mitigated: deny`) | Probably the old site's home page. Check the Vercel Firewall rule; don't weaken it just for this URL. To confirm; a 403 is acceptable |
| Blocked (403) | `https://iatsolutions.co/index.php` | 1 redirect, then the same 403 | Same as above |
| Blocked (403) | `https://iatsolutions.co/wp-content/themes/Divi/images` | 1 redirect, then the same 403 | Old theme folder; leave blocked |
| Blocked (403) | `https://nagarajan.iatsolutions.co/` | DNS name no longer resolves | No action |
| Redirect | `http://iatsolutions.co/`, `https://iatsolutions.co/`, `http://www.iatsolutions.co/` | All end at the `www` home page | **Expected; keep.** URL Inspection should confirm the canonical |
| `noindex` | `https://dev.iatsolutions.co/` | DNS name no longer resolves | No action |
| `noindex` | `https://mis-demo.iatsolutions.co/` | Same IP address as `ogd`; connection failed | Check with the `ogd` steps |
| Soft 404 | `https://iatsolutions.co/mobility-services/` | Now a 404 after 2 redirects | To confirm: possible 301 to `/services/mobile-app-development`, if it covered mobile apps |
| Crawled, not indexed | `https://iatsolutions.co/about-us/` | Now a 404 after 2 redirects | To confirm: 301 to `/about`; strong match |
| Crawled, not indexed | `https://iatsolutions.co/wordpress-resources-at-greengeeks/` | Now a 404 after 2 redirects | Looks like hosting sample content; keep the 404 (to confirm) |
| Crawled, not indexed | `https://iatsolutions.co/shigotoba` | Now a 404 after 1 redirect | Purpose unknown; keep the 404 (to confirm) |
| **Discovered, not indexed** | `/services/crm-hrm-erp`, `/services/mobile-app-development`, `/services/ai-ml-solutions`, `/services/cms-website-development`, `/ai-solutions`, `/contact`, `/terms` | **Live pages** (all on `www`) that return 200, are in the sitemap and have internal links | See below |

### Live pages that Google hasn't indexed

- The export shows `1970-01-01` as the last crawl date for all 7. That is a placeholder, so there is **no recorded crawl date** in this report.
- **The reports don't fully agree:** 4 of these pages have impressions in the Performance export (mobile 25, CRM 24, AI/ML 8, CMS 5). The reports may cover different dates. Use URL Inspection to check their current status; don't assume they've never been indexed.
- The total of 8 indexed URLs fits with the other 8 live pages being indexed, but no list of indexed URLs was supplied.
- **The cause isn't known.** There's no `noindex` or `robots.txt` block on these pages. Canonicals, accurate sitemap dates, useful content and stronger links may help, but won't guarantee indexing.
- **Next steps (agreed 2 Dec 2026):** the owner will request indexing for all 7 in Search Console. The Phase 2 plan will include fixes aimed at these pages: more internal links, accurate sitemap entries and dates, canonicals, and unique titles and content.

### Links

The top linked pages export lists two pages: `/` (17 links from 10 sites) and `/privacy` (2 links from 2 sites). It doesn't name the linking sites. Keep both URLs unchanged.

### `ogd` and `mis-demo` subdomains

Both point to `75.119.152.53`. On 2 December, connections to ports 80 and 443 failed for `ogd`, as did port 443 for `mis-demo`. **This doesn't prove the files are private:** a firewall, server outage or network block could cause the same result. `DEPLOY-CHECKLIST.md` explains what to check and do.

## 7. Brand, business details and forms

| Item | Finding |
|---|---|
| Company structure | **IAT Solutions** (this site, software) is a child company of **IAT Technologies** (`iattechnologies.com`, which runs the training division), confirmed by the owner. The sites are separate and shouldn't be merged or redirected to each other |
| Address | The only full address in the code is in `src/app/contact/page.js`, and it's live. It includes "Ramapuram" and "12-10, NH 45", so it doesn't match the confirmed address. **Not changed in Phase 1.** The footer has no address |
| Phone and hours | Live: +91 8925671055; Mon–Fri, 9:30am–6:30pm IST. The profile has the same phone number but **different hours** (adds Saturday). **Not approved for schema yet** |
| Google Business Profile | The screenshot shows **IAT Solutions**, category **Software company**. It is the software business, not training. Details and differences are below |
| Organization schema | Name: IAT Solutions. `legalName`: **IAT Solutions** (confirmed by owner, 2 Dec 2026), never IAT Technologies. `parentOrganization`: IAT Technologies, `https://iattechnologies.com` |
| Logo | The logo on the site and in `og-image.png` says **"IATT"**. The owner confirmed it is IAT Solutions' logo, so `public/images/iatt-logo.png` can be used for `Organization` `logo` |
| Training keywords | **No training-focused content found** in the code or live pages. The only match was the client logo filename `Kingmakers-IAS-Academy-logo.webp`, which is a client. The form subject mentions the parent's domain |
| Old office | No Nungambakkam or Chetpet references found in the code or live page text |
| Social links | Instagram is correct. LinkedIn and Facebook icons link to `#` on the contact page and in the footer |
| Form flow | The browser posts straight to Formspree: name, company, email, phone, topic and message. Success and error messages appear on the page; there's no thank-you page. It has a hidden spam-trap field (`_gotcha`). Formspree rate limits and delivery were not checked. **Nothing was submitted** |
| Form validation | Required fields are marked in code, but `noValidate` turns off browser checks and there are no custom checks. Blank submissions can be sent to Formspree, which may reject them |
| Form subject | Says "New enquiry from iattechnologies.com" (the parent's domain) on the live site. Propose `iatsolutions.co` in Phase 2; check inbox filters first |
| Privacy policy | Live and linked in the footer, but Formspree isn't named. It also mentions possible usage data and cookies, though no analytics was found. Have whoever is responsible for the policy review it |
| Consent | No analytics was found. This was not a full cookie or legal audit |

### Business Profile and website differences

**Source:** owner's screenshots of the profile's **About**, **Contact**, **Location** and **Hours** tabs (30 Nov 2026). The profile says "Google requires additional info to verify that you manage this business. Your edits will be visible after you're verified", and the Location tab says "Some of your information needs to be updated". So the Guindy address in the editor **isn't public yet**: the listing behind the dialog still shows "…erald Towers, 6th floor, …ngambakkam, Chennai".

| Detail | Profile (editor) | Website (live) | Confirmed (CLAUDE.md) | Difference |
|---|---|---|---|---|
| Name | IAT Solutions | IAT Solutions | IAT Solutions | None |
| Primary category | Software company | "Software development company" in copy | n/a | None that matters |
| Address | RV Towers, 10, Grand Southern Trunk Rd, opp. to HTC Global, Guindy Industrial Estate, SIDCO Industrial Estate, Guindy, Chennai, Tamil Nadu 600032, Guindy, CHENNAI, Tamil Nadu 600032 | RV Towers, 12-10, NH 45, Ramapuram, Guindy Industrial Estate, SIDCO Industrial Estate, Guindy, Chennai, Tamil Nadu 600032 | **RV Towers, 10, Grand Southern Trunk Road, Opp. HTC Global, SIDCO Industrial Estate, Guindy, Chennai, Tamil Nadu 600032, India** (owner, 2 Dec 2026) | **Profile:** not public yet; adds "SIDCO Industrial Estate"; repeats "Guindy, CHENNAI, Tamil Nadu 600032" at the end; "Rd" and "opp. to" spellings. **Website:** "12-10, NH 45, Ramapuram" is wrong |
| Phone | 089256 71055 | +91 8925671055 | **+91 89256 71055** with a `tel:` link (owner, 2 Dec 2026) | Same number; website format to change in Phase 3 |
| Hours | Mon–Sat 09:30–18:30; Sunday closed | Mon–Fri, 9:30am–6:30pm IST | **Mon–Sat 09:30–18:30, Sunday closed** (owner, 2 Dec 2026) | **Website** is missing Saturday; fix in Phase 2 |
| Website field | `https://iatsolutions.co/` | n/a | `https://www.iatsolutions.co/` | Works through a 308 redirect; better to use the `www` URL |
| Service area | Washermanpet, Pudupakkam (Royapettah), Marina Beach (Triplicane), Mannadi (George Town), and more below the screenshot | n/a | Chennai/Tamil Nadu, plus international | Small, scattered North/Central Chennai areas. Consider a broader area such as Chennai and Tamil Nadu |
| Description | Software development; a newer version was **not approved** by Google | n/a | n/a | Current text doesn't mention training |

- **Hold `LocalBusiness` schema** until the owner confirms the profile is updated and public, and phone and hours are confirmed. Never use the Nungambakkam address.
- **Profile link:** `https://share.google/CrXEj3lxLlEpomJZ6` opens the website, not the profile, so don't use it in schema. The owner will send the Google Maps link (TODO).
- Suggested profile edits for the owner: use the confirmed address once, without "SIDCO Industrial Estate" or the repeated ending, unless the owner prefers it; set the website to `https://www.iatsolutions.co/`; decide on Saturday hours; complete verification.

### Business Profile options (owner to decide)

IAT Solutions **already has its own profile**, so it doesn't need a new one.

| Option | Advantages | Risks |
|---|---|---|
| **A. Update the existing IAT Solutions profile (recommended)** | Keeps the correct name and category, and the existing profile history | Google may ask you to verify the new address |
| B. Create a new IAT Solutions profile | None seen | Duplicate listing; may be rejected or suspended, and could split reviews |
| C. Use one IAT Technologies profile for both companies | Only one profile to manage | Wrong name and category for software searches; mixes software with training. Don't use it for this site's schema |

**Shared address:** if IAT Technologies also has a profile, the two companies should be genuinely separate businesses. Give each its real name, the right category and its own website. Separate phone numbers and clear signs also help. Check Google's current rules on businesses sharing an address before editing, because lookalike profiles can be treated as duplicates. Don't add keywords or locations to either name.

## 8. Links, content and images

- **Internal links:** every crawled internal page link goes straight to a 200 page. The only broken anchors are the social placeholders.
- **Footer:** missing on `/services`, `/solutions`, `/ai-solutions` and `/web-ecommerce`. `/terms` and `/privacy` are therefore linked from 10 other pages.
- **Structure:** only `/contact` has a `<main>` landmark. `/web-ecommerce` has an H1 but no subheadings, and the least text (157 words, including navigation).
- **Images:** all 58 unique image URLs in the server HTML loaded. None lacks an `alt` attribute, but "Client logo" (15 times), "Website screenshot" (12) and "Project screenshot" (10) are too generic.
- **Image sizes:** many images have no width and height in the HTML. Large originals include `serenity wellness.png` (5.7 MB), `kingmakers.png` (4.1 MB), `GCW.png` (3.7 MB), `clinic.png` (2.6 MB) and `century tool.png` (2.0 MB). Optimise how they're served without renaming them. `og-image.png` is about 1.2 MB.

### Possible separate pages (don't create yet)

| Topic | Current page | Phase 2 question |
|---|---|---|
| CRM, HRMS and ERP | One combined page: `/services/crm-hrm-erp` | Candidate for three pages, if there's enough demand and distinct content. Keep the current URL |
| Custom web applications | Already has its own page | Keep it |
| E-commerce development | Mentioned on `/services`; `/web-ecommerce` mainly shows work | Is a separate service page justified? |

**Check for overlapping topics:** `/ai-solutions` and `/services/ai-ml-solutions`; `/web-ecommerce` and `/services/cms-website-development`; `/solutions` and the service pages. The export doesn't link queries to pages, so it can't show whether they compete.

## 9. Accessibility

**Found by Lighthouse on the 4 tested pages:**
- The mobile menu dialog has no accessible name (all 4).
- The Terms and Privacy footer links fail colour contrast (the 3 tested pages that have a footer).
- The logo is displayed at the wrong proportions (all 4; a best-practices check).

**Found in code:**
- The mobile menu has `aria-expanded`, but no Escape-key or focus handling. Its closed panel is moved off-screen; check whether keyboard users can still tab into it. The desktop dropdown does close on Escape.
- There is no skip link. No `:focus-visible` rules were found. Contact fields replace the default outline with a border and faint glow; check that this is visible enough.
- Form labels exist, but required fields aren't visibly marked. Status messages aren't announced to screen readers, and there are no field-level errors.
- Reduced-motion handling exists in many files, but wasn't tested in a browser.

## 10. Performance

### Field data (real visitors)

**Not enough data.** Search Console says "Not enough usage data in the last 90 days" for both mobile and desktop (Chrome UX Report, last updated 29 November 2026). This is **neither a pass nor a fail**. The PageSpeed Insights API was also unavailable on 30 November (daily quota, error 429). Use the lab data below for comparison, and check again after launch.

### Lab data: Lighthouse 12.8.2, 30 November 2026

These simulated tests ran on the live site from one computer. They don't measure real visitors or INP, and scores vary between runs.

| Page | Device | Performance | LCP | TBT | CLS | Accessibility | Best practices | SEO |
|---|---|---|---|---|---|---|---|---|
| `/` | Mobile | 82 | 3.8 s | 0 ms | 0 | 92 | 96 | 100 |
| `/` | Desktop | 96 | 1.1 s | 0 ms | 0 | 92 | 96 | 100 |
| `/services` | Mobile | 83 | 3.7 s | 0 ms | 0 | 96 | 96 | 100 |
| `/services` | Desktop | 97 | 1.0 s | 0 ms | 0 | 96 | 96 | 100 |
| `/services/crm-hrm-erp` | Mobile | 85 | 3.6 s | 0 ms | 0 | 92 | 96 | 100 |
| `/services/crm-hrm-erp` | Desktop | 99, 99* | 1.0 s | 0 ms | 0.005† | 92† | 96† | 100† |
| `/services/custom-web-applications` | Mobile | 94, 95* | 2.9, 2.8 s | 0 ms | 0† | 92† | 96† | 100† |
| `/services/custom-web-applications` | Desktop | 99, 98* | 0.9, 1.0 s | 0 ms | 0† | 92† | 96† | 100† |

\* The first run had no valid performance score (`NO_LCP`), so these are the two reruns. Other rows are single runs.
† From the first run, which returned these values despite the LCP error.

- **Mobile LCP** was above 2.5 s in every valid lab run. That is a lab result, not a Core Web Vitals failure.
- **Likely cause:** Lighthouse flagged Google Fonts CSS as render-blocking on the home and CRM pages, with estimated savings from all render-blocking files of about 2 seconds on mobile. The mobile LCP element on both is text. Self-hosting the fonts with `next/font` is the first fix to test.
- **Lighthouse's SEO score of 100** doesn't cover many of the issues above.
- No console errors were recorded in these runs.

## 11. Build and security

| Check | Result |
|---|---|
| `main` build (Node 26.10.0, separate copy) | Passed; 20 of 20 static pages generated (includes non-page routes) |
| Branch build with the new Node setting (Node 24.22.3, separate copy) | Passed. Both new logos were later checked in that build |
| Lock file | Synced with the new name and Node setting; no dependency versions changed. `npm ci` passed on Node 24 |
| Lint | **Now set up (ESLint 10, `eslint-config-next` 16.4.6): 9 errors, 10 warnings in existing code** (SEO-PLAN Batch 1E) |
| Type-check | No separate check was run; this is a JavaScript project with no TypeScript setup |
| `npm audit` | Phase 1: 1 critical, 3 high. **After the upgrade: 0 vulnerabilities** |

`npm audit` offers non-breaking fixes for `nanoid` and `source-map-js`. Its fix for `next` and `postcss` is Next.js 16.4.6, a major upgrade. **The upgrade plan is in [NEXTJS-UPGRADE-PLAN.md](NEXTJS-UPGRADE-PLAN.md), and the work should happen before the SEO changes.** Some Next.js advisories don't apply to every setup (for example, some are for Windows-hosted or self-hosted sites), and this review didn't test whether the live site is exploitable.

Two critical advisories affect image optimisation with AVIF or SVG files. **Don't turn on new AVIF or SVG image optimisation until those advisories have been reviewed and fixed.** Not using `next/image` doesn't prove its image endpoint is unavailable.

## 12. Not verified

- Whether the profile's Guindy address is public yet (needs verification); correct Saturday hours; the Google Maps link; whether IAT Technologies has its own profile
- Why 7 live pages aren't indexed, and which sites link to this one
- Which home-page address Google has chosen (URL Inspection not done). The owner checked Security issues and Manual actions: none reported
- Form delivery (left for the owner to test), preview deployment access and indexing, and Vercel dashboard settings
- Screen readers, and keyboard use beyond the menus (layout at 320–1440px was tested in Chrome during the upgrade: the home page scrolls sideways at 320 and 375px)
- Every possible URL variant, deeper checks of subdomains or the training site, and secrets inside files in Git history

## 13. Status after Phase 1 (2 December 2026)

**Already on `main` and live. Don't cherry-pick or re-apply these in Phase 2:**

| On `main` | What | Originally |
|---|---|---|
| `1c923c5` (merge of PR #1) | Next.js 16.4.6 / React 19.3.1 upgrade, ESLint CLI, CSS blur fix (`5c95313`, `551d28a`, `202439d`, `2b6722f`) | `security/nextjs-16-upgrade` |
| `4bd4d59` | `/solutions` slides (Provider Management System and DocSync removed) and client conveyor | cherry-pick of `32caea7` on this branch |
| `a719bb4` | `Lom.avif` and `neopulse.avif` client logos | cherry-pick of `58c3baf` on this branch |

**Work now happens directly on `main`** (owner, 2 Dec 2026). The Phase 1 docs were copied onto `main` (`1305306`), and the re-check snapshot above is the new comparison point. `seo/baseline-audit` is no longer needed; its only change not on `main` is a README wording fix (planned in SEO-PLAN Batch 1). The live `/solutions` page now matches the approved content change, so Phase 2 comparisons with the Phase 1 live snapshot should expect those two projects to be gone.

**Owner decisions for the Phase 2 plan:**
- **Hours:** Mon–Sat 09:30–18:30, Sunday closed. Propose updating the contact page (currently Mon–Fri). The owner will make the Business Profile match.
- **Lint:** the 9 existing lint errors (and 10 warnings) go in Phase 2 as a separate low-risk batch.
- **Speed:** the slower lab mobile LCP after the upgrade is accepted for now. Font self-hosting (`next/font`) and other speed fixes are a **priority** in Phase 2.
- **Not-indexed pages:** include internal links, sitemap, canonical and unique title/content fixes for the 7 pages. The owner is requesting indexing.
- **Redirects:** the owner confirms them when reviewing the Phase 2 plan.

## 14. Needed from the owner

Answered on 2 December 2026: the upgrade plan is approved; `legalName` is "IAT Solutions"; the owner will update the existing profile (option A); the share link opens the website; the "IATT" logo is correct; Saturday is open 09:30–18:30; the owner will request indexing for the 7 pages; redirects will be confirmed in the Phase 2 plan.

1. ~~Confirm the phone number~~ Done: +91 89256 71055 (2 Dec 2026).
2. Send the **Google Maps link** for the profile, and confirm when the Guindy address and hours are public.
3. Use URL Inspection on the three home-page addresses and the 7 non-indexed pages (`DEPLOY-CHECKLIST.md`).
4. Complete the `ogd` and `mis-demo` checks (`DEPLOY-CHECKLIST.md`).
5. Confirm or reject the "to confirm" redirects in the Phase 2 plan.
6. Tell me when the live site is checked, so Phase 2 can start.

Target keywords are still `TODO` and will be proposed in Phase 2.
