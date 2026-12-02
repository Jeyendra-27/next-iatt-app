# Next.js security upgrade plan

**Status: done. Merged into `main` (PR #1, `1c923c5`) and live, 2 December 2026.** See [Results](#results-2-december-2026).

## Recommendation

Upgrade from **Next.js 14.2.35 and React 18.3.1** to **Next.js 16.4.6 and React 19.3.1**. Do this on its own branch and publish it **before any SEO changes**.

**Overall risk: medium.** It's a two-version jump, but the site is fully static and the trial build worked. The main risks are animations, menus and page transitions, which HTML checks can't test.

## Why upgrade

| Option | Support | `npm audit` result |
|---|---|---|
| Stay on 14.2.35 | **Unsupported** | 1 critical, 3 high |
| 15.5.29 (tested with React 18) | Security updates only until **31 January 2027** | 0 critical, 3 high, 1 moderate |
| **16.4.6 (tested with React 19.3.1)** | **Active LTS** | **0 issues** |

- Next.js 14's critical advisories cover Windows-hosted servers and image optimisation with AVIF or SVG files. Some advisories may not affect this site. We haven't tested whether the live site can be exploited.
- Moving to Next.js 15 would mean another major upgrade soon. The official version 15 guide also sets React 19 as the minimum, so the React 18 build above was only a comparison. **Use 15.5.29 only as a short-term fallback** if 16 has a serious problem, and test it with React 19 first.
- Check for newer 16.x security releases and advisories on the day of the upgrade. If there's a newer stable 16.4.x patch, I'll tell you and repeat these tests before using it.

**Sources:** [version 15 guide](https://nextjs.org/docs/app/guides/upgrading/version-15), [version 16 guide](https://nextjs.org/docs/app/guides/upgrading/version-16), [support policy](https://nextjs.org/support-policy), plus npm package and audit data.

## What the trial showed

Next.js 14.2.35 and 16.4.6 were built from the same branch code and run locally on Node 24.

| Check | Result |
|---|---|
| Version 16 build | Passed; all page routes are still static |
| 15 live pages | **No differences** in status, titles, `name`/`property` meta tags, canonicals, headings or HTML text |
| `robots.txt` and sitemap | Same (ignoring build-time `lastmod` dates) |
| `/about/` | Still a 308 to `/about` |
| Unknown pages and slugs | Still 404. Only the order of the 404 page's title text changed |
| New AVIF logos | 200 with the correct type on both versions |
| Warnings | `eslint` in `next.config.mjs` is no longer supported. `next start` also warns about `output: 'standalone'` on **both** versions |

**Not tested:** Vercel, page transitions, animations, mobile layout, accessibility, browser console or hydration errors, form delivery and Lighthouse on version 16. `/index` was 404 locally on both versions but 200 on live Vercel, so **URL behaviour must be checked on a Vercel preview.**

## Proposed changes

| File | Change | Why |
|---|---|---|
| `package.json`, `package-lock.json` | `next` 16.4.6; `react` and `react-dom` 19.3.1, as exact versions | Security fixes, and the versions we tested |
| `next.config.mjs` | Remove only the `eslint` block | Version 16 no longer supports it. Keep `reactStrictMode: false` and `output: 'standalone'` |
| `src/app/layout.js` | Add `data-scroll-behavior="smooth"` to `<html>`; keep `lang="en"` | `globals.css` uses smooth scrolling. This keeps the current behaviour when moving between pages |
| `package.json` | Replace `next lint` with the ESLint command line. Add `eslint` and `eslint-config-next` as development dependencies, using matching versions | Version 16 removes `next lint`. `eslint-config-next` 16 needs ESLint 9 or later |
| `eslint.config.mjs` | Add a basic Next.js configuration | There's no ESLint setup today. Existing issues will be reported, not fixed as part of this upgrade unless the upgrade needs it |

Next.js may also generate TypeScript files or settings. I'll review any generated changes and won't commit them unless they're needed. The official codemod can change unrelated files, so I recommend **making these few edits by hand**.

There will be no changes to URLs, visible content, titles, descriptions, canonicals, robots, sitemap entries, redirects or the form. `next/image` and AVIF/SVG optimisation won't be turned on.

### Other changes to know about

- **Browsers:** version 16 supports Chrome, Edge and Firefox 111+, and Safari 16.4+. Older browsers may have problems. There's no analytics to show how many visitors use them.
- **Node:** version 16 needs 20.9 or later. Node 24.x is suitable.
- **Build tool:** version 16 uses Turbopack by default. This project has no custom webpack setup.
- **Page loading:** the client router cache and link prefetching work differently, so test navigation and network requests.
- **Not used in this project:** Middleware, server request APIs, server-side data fetching, dynamic routes and Server Actions.

## Steps

### 1. Prepare
1. Get approval for this plan.
2. **Choose the starting point.** I recommend `main`, so the security update can go live without the SEO documents or the approved `/solutions` and logo changes. If you want those changes live first, publish them separately.
3. Create `security/nextjs-16-upgrade` from that point. If it starts from `main`, bring over **only** the `.nvmrc`, Node setting, package name and description, and matching lock file. Also bring over `.gitignore` so generated files aren't committed. Don't merge the whole SEO branch.
4. Build the **unchanged** starting point, and record its HTML and Lighthouse results for comparison.
5. Note the current live Vercel deployment so it can be restored.

### 2. Upgrade
1. Update Next.js and React, and make the two compatibility edits. Commit these together.
2. Set up ESLint in a separate commit.
3. Run `npm ci`, `npm run build`, `npm run lint` and `npm audit` on Node 24. This is a JavaScript project, so there's no separate TypeScript check unless the upgrade adds TypeScript settings.
4. If lint finds existing issues, list them and ask before making unrelated changes.

### 3. Test
1. Compare all 15 pages with the unchanged starting build **and** the Phase 1 snapshot. If approved content changes were published first, list those differences separately.
2. Check status codes, titles, descriptions, canonicals, robots, OG/Twitter tags, headings, text, internal links, `robots.txt` and the sitemap. Ignore build-time `lastmod` values.
3. Check the trailing-slash redirect, `/index`, unknown pages and unknown service slugs. Compare host-level behaviour on Vercel, because a local server can't reproduce it.
4. Test at 320, 375, 768, 1024 and 1440px. Cover menus, keyboard use, slides, client logos, animations, scrolling, Back/Forward and reduced motion. Check for console and hydration errors.
5. Run mobile and desktop Lighthouse on the same four pages, several times for each version, and label the results as lab data.
6. Check the form's fields and messages **without submitting it**. The owner tests delivery.

### 4. Preview and publish
1. **Ask for approval to push.** Vercel should then create a preview. First confirm the preview is password-protected or sends `X-Robots-Tag: noindex`. If not, stop and protect it. Don't add indexing rules to the site code.
2. Repeat the important checks on the preview. The owner reviews it and approves publishing.
3. Publish **only** the upgrade. Straight away, check all 15 pages, redirects, 404s, `robots.txt`, the sitemap and for any stray `noindex`. The owner then tests the live form.
4. Check Vercel and browser errors closely that day, then for 2–3 days. Keep checking Search Console as normal.
5. Once it's stable, **bring the upgraded code into the SEO branch** and take a new technical snapshot. Keep the original baseline for SEO comparisons. Start Phase 2 only when the owner approves it.

## Stop or roll back if

- The build fails, or a critical or high audit issue remains without an agreed plan.
- A URL, status code, canonical, title, robots setting or main content changes unexpectedly.
- There are hydration errors, broken navigation, missing content or form problems.
- Several Lighthouse runs show a clear slowdown without an agreed reason.

**Before publishing:** don't merge the branch. **After publishing:** use Vercel's rollback to restore the noted deployment, then revert the upgrade on a branch before deploying again. There's no database change to undo. Rolling back also **brings back the old security issues**, so fix and republish quickly. Don't leave version 14 live as the long-term answer.

## Please approve

1. Next.js **16.4.6** and React **19.3.1** (or a newer 16.4.x security patch, after I tell you and repeat the tests).
2. Starting `security/nextjs-16-upgrade` from **`main`**, with only the listed setup files brought over.
3. The new browser requirements.
4. Adding ESLint as development dependencies. This could be a separate task, but `next lint` won't work on version 16.

Approving this plan allows local work on the upgrade branch only. **Pushing and publishing each need separate approval.**

## Results (2 December 2026)

Branch `security/nextjs-16-upgrade`, from `main` (`f652391`). Local only; not pushed.

| Commit | What |
|---|---|
| `5c95313` | Setup files from the SEO branch: `.nvmrc`, Node 24, package name and description, lock file, `.gitignore`; untracks `.DS_Store` files (local copies kept) |
| `551d28a` | `next` 16.4.6, `react`/`react-dom` 19.3.1 (exact); remove `eslint` from `next.config.mjs`; `data-scroll-behavior="smooth"` on `<html>` |
| `202439d` | `eslint` 10.16.0 + `eslint-config-next` 16.4.6 (dev, exact), `eslint.config.mjs`, `lint` script is `eslint .` (ESLint 9 is now unsupported upstream) |
| `2b6722f` | **Unplanned fix:** swap `backdrop-filter` / `-webkit-backdrop-filter` order in 14 CSS rules (values unchanged). Turbopack dropped the standard property, which removed the frosted-glass blur in Chrome on the navbar, menus, drawer, modal, slide-deck bars and service cards |

**Checks (Node 24.23.0, macOS, local production build, Chrome headless):**

| Check | Result |
|---|---|
| `npm ci`, `npm run build` | Pass, no warnings; all routes static |
| `npm audit` | 0 vulnerabilities |
| `npx tsc --noEmit -p jsconfig.json` (TypeScript 5.9.3) | Pass. `jsconfig.json` has no `checkJs`, so this checks very little |
| `npm run lint` | **Fails: 9 errors, 10 warnings, all in existing code** (React Compiler rules in `SlideDeck.js`, `GridCanvas.js`, `Navbar.js`, `TechGrid.js`; `<img>` warnings). Not fixed; owner to decide |
| HTML vs Next.js 14 (15 pages + redirects, 404s, `robots.txt`, sitemap) | Same, except the order of the 404 title text |
| HTML vs Phase 1 live snapshot (title, description, canonical, robots, H1, OG, Twitter, JSON-LD) | All 15 pages same |
| Layout at 320, 375, 768, 1024, 1440px (75 combinations) | Element positions and page heights identical; full-page screenshots within 0.007% after the CSS fix |
| Console, hydration, failed requests | None on either version. Next.js 16 adds "preloaded but not used" warnings for CSS of linked pages (its prefetching) |
| Menus, drawer, dropdowns, Escape, client navigation, Back/Forward, scroll restoration, `#contact` links, keyboard tab order, route classes | Same on both versions |
| Animations (scroll reveal, conveyor, canvas grid, slide decks via keys and wheel, scroll progress) | Same on both versions, desktop and mobile |
| Form | Same fields; **not submitted** |
| JavaScript (home, gzip, executed) | 109 KB → 148 KB (React 19 / Next.js 16 runtime; webpack build is the same size) |

**Lighthouse 12.8.2, lab data, local server, 3 runs each (median LCP):**

| Page | Mobile v14 → v16 | Desktop v14 → v16 |
|---|---|---|
| `/` | perf 85–92 → 88–89; LCP 3.36 → 3.88 s | perf 62–100 → 100; LCP 0.59 → 0.24 s |
| `/services` | 93–95 → 94–95; 3.02 → 2.99 s | 98–100 → 93–99; 0.72 → 0.87 s |
| `/services/crm-hrm-erp` | 90–92 → 84–90; 3.46 → 3.88 s | 97–99 → 87–97; 0.94 → 1.76 s |
| `/services/custom-web-applications` | 91–95 → 88–92; 3.39 → 3.92 s | 98–99 → 98–99; 0.93 → 0.92 s |

Mobile LCP is about 0.4–0.5 s slower in the lab on 3 of 4 pages, and TBT rose from 0 to about 17 ms. First Contentful Paint improved (e.g. 1.6 → 0.9 s on the CRM page). Accessibility, best practices, SEO and CLS are unchanged. Render-blocking Google Fonts CSS is still the biggest LCP cost on both versions (Phase 2).

**Not tested:** Vercel build and preview, host redirects, `/index` (200 on Vercel only), Safari, Firefox, real phones, touch gestures on real devices, screen readers, form delivery, field data.
