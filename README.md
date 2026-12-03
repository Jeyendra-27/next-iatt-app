# IAT Solutions website

The website for IAT Solutions, a software development company in Chennai:
https://www.iatsolutions.co. IAT Solutions is a child company of IAT
Technologies, which runs its training division on its own site
(iattechnologies.com). Training content belongs there, not here.

Built with Next.js 16 (App Router), React 19, JavaScript (not TypeScript) and
plain CSS. Hosted on Vercel, deployed from the `main` branch on GitHub.

> **Every push to `main` goes live immediately.** There is no staging step, so
> run the checks in [Before you push](#before-you-push) on a local production
> build first.

## Requirements

- Node.js 24 (the version Vercel uses; pinned in `.nvmrc` and `package.json`
  `engines`). With nvm: `nvm use`.
- npm (the repo uses `package-lock.json`; don't add another lock file).

## Run it locally

```bash
npm install
npm run dev                  # development server: http://localhost:3000
npm run build && npm start   # production build, as it runs on Vercel
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build. Every page should be listed as `○ (Static)` |
| `npm start` | Serves the production build on port 3000 |
| `npm run lint` | ESLint (flat config in `eslint.config.mjs`). Must show 0 errors |
| `npx tsc --noEmit -p jsconfig.json` | Type-check (uses the TypeScript installed with ESLint) |

## Environment variables

None. The site needs no environment variables or API keys. The contact form
posts straight to Formspree from the browser (endpoint in
`src/components/ContactForm.js`, delivering to contact@iatsolutions.co).
If a variable is ever added, document it here and in a committed
`.env.example`, and set it in Vercel before deploying the code that reads it.
Never commit `.env*` files.

## Before you push

1. `npm run build`, `npm run lint` and `npx tsc --noEmit -p jsconfig.json` all pass.
2. Start the production build (`npm start`) and check the pages you changed, and
   the most important ones (`/`, `/services`, `/services/crm-hrm-erp`,
   `/services/custom-web-applications`): status 200, the correct title,
   description and single H1, no `noindex`, and no console errors.
3. Check the layout at 320, 375, 768, 1024 and 1440px wide (no sideways scroll).
4. `git status`: stage files by name, and make sure nothing from `seo-data/`,
   `.next/`, `node_modules/` or any `.env*` file is included.

Don't send test messages through the contact form; test the live form after
deploying.

## How it's organised

```
src/app/
  layout.js              root layout: <html lang="en">, site-wide metadata, fonts,
                         skip link, Navbar
  page.js                home page metadata + structured data; renders home-page.js
  home-page.js, home.css home page content
  <route>/page.js        one folder per page ("use client" pages)
  <route>/layout.js      that page's metadata and structured data (buildMetadata)
  services/page.js       /services metadata; renders services-page.js (no
                         services/layout.js, because it would wrap /services/*)
  <route>/<route>.css    that page's styles, scoped under .route-<name>
  not-found.js           404 page (real 404 status, noindex)
  error.js               error page shown if a page crashes
  global-error.js        last-resort error page (replaces the whole layout)
  sitemap.js             /sitemap.xml, generated from src/lib/routes.js
  robots.js              /robots.txt (blocks everything on Vercel previews only)
  globals.css            shared styles: reset, tokens, navbar, footer, focus, skip link
src/components/          Navbar, Footer, ContactForm, SlideDeck, GridCanvas, home widgets
src/hooks/               useRouteClass, useSlideDeck, useScrollReveal, useCountUp
src/lib/site.js          site facts: name, URL, logo, contact details, social links
src/lib/routes.js        every indexable page, with its last-modified date
src/lib/seo.js           buildMetadata(): title, description, canonical, robots,
                         Open Graph and Twitter tags for one page
src/lib/schema.js        structured data (JSON-LD) builders
src/components/seo/      JsonLd and PageJsonLd components
src/lib/*-slides.js      slide content for /services, /solutions, /ai-solutions
public/                  images, favicon, og-image.png
next.config.mjs          security headers (CSP is Report-Only for now), and
                         X-Robots-Tag: noindex on Vercel preview deployments
```

Each page calls `useRouteClass("<name>")`, which adds `route-<name>` to `<html>`
while the page is shown. Page CSS is scoped under that class, so styles don't
leak between pages. Because the class sits on `<html>`, a rule like
`.route-about a` also matches the navbar and skip link; keep page selectors
specific.

## Pages

| URL | Folder |
|---|---|
| `/` | `src/app/page.js` |
| `/about` | `src/app/about/` |
| `/services` | `src/app/services/page.js` (slide deck) |
| `/services/crm-hrm-erp` | `src/app/services/crm-hrm-erp/` |
| `/services/mobile-app-development` | `src/app/services/mobile-app-development/` |
| `/services/custom-web-applications` | `src/app/services/custom-web-applications/` |
| `/services/cms-website-development` | `src/app/services/cms-website-development/` |
| `/services/ai-ml-solutions` | `src/app/services/ai-ml-solutions/` |
| `/services/software-testing-qa` | `src/app/services/software-testing-qa/` |
| `/solutions` | `src/app/solutions/` (slide deck) |
| `/ai-solutions` | `src/app/ai-solutions/` (slide deck) |
| `/web-ecommerce` | `src/app/web-ecommerce/` |
| `/contact` | `src/app/contact/` |
| `/terms` | `src/app/terms/` |
| `/privacy` | `src/app/privacy/` |

URLs have no trailing slash (`/about/` redirects to `/about`), and the live
host is `www.iatsolutions.co`.

## Adding a page

1. Pick one clear topic that no existing page already targets.
2. Add the page to `src/lib/routes.js`: `path`, `name` (used in breadcrumbs),
   `lastModified` (today), and `parent: "/services"` for a service page. This
   puts it in the sitemap; the build fails if a page with metadata is missing.
3. Create `src/app/<lowercase-hyphenated-name>/` with `page.js` and `layout.js`.
   Copy an existing service page as a starting point.
4. In `layout.js`, define the page once and use it for both metadata and
   structured data:
   ```js
   const PAGE = {
     path: "/new-page",
     title: "New page",          // the template adds " — IAT Solutions"
     description: "About 140–160 characters, unique to this page.",
   };
   export const metadata = buildMetadata(PAGE);
   // the layout renders <PageJsonLd {...PAGE} /> before {children}
   ```
5. In `page.js`: exactly one `<h1>`, then `<h2>`/`<h3>` in order; wrap the
   content in `<main id="main" tabIndex={-1}>` with `<Footer />` after it; give
   meaningful images descriptive `alt` text and decorative ones `alt=""`.
6. Link to it from the navbar and/or footer (`src/components/Navbar.js` and
   `Footer.js` each have their own link lists) and from at least one related
   page. New service pages appear in every "Related services" row automatically.
7. Run the checks in [Before you push](#before-you-push).

When you change what a visitor reads on a page, update its `lastModified` date
in `src/lib/routes.js`.

## Removing or renaming a page

URLs that Google has indexed must keep working. Never delete or rename a page
without a permanent redirect to the closest matching page (not the home page by
default):

1. Add the redirect to `redirects()` in `next.config.mjs` with
   `permanent: true`, pointing straight at the final URL.
2. Record it in `REDIRECTS.md`.
3. Remove the old URL from `src/lib/routes.js`, the navbar, the footer and in-page links.
4. Check that the old URL answers with one redirect to a page that returns 200.

## Images

Images live in `public/images/` and are served at `/images/...`. Don't rename
or move existing files; their URLs may be indexed by Google Images or linked
from elsewhere. Name new files in lowercase with hyphens
(`crm-dashboard.png`). Client logos for the home page carousel are in
`public/images/Clients/` and listed in `src/components/ClientsConveyor.js`.

## Blog

There's no blog yet. Don't add blog routes or placeholder posts until there is
real content to publish.

## SEO project documents

The site is going through a staged SEO, performance and accessibility project.
See `CLAUDE.md` (rules and project facts), `SEO-BASELINE.md` (how the site
looked before any change), `SEO-PLAN.md` (planned batches), `REDIRECTS.md` and
`DEPLOY-CHECKLIST.md`. Search Console exports go in `seo-data/`, which is
gitignored and must never be committed.
