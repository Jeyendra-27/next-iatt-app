# Redirect map

Permanent redirects live in `redirects()` in `next.config.mjs` (`permanent: true`, so Next.js sends **308**, the permanent equivalent of 301). **Keep every redirect in place for at least a year**, ideally for good.

Host and trailing-slash redirects are handled by Vercel and Next.js and are not listed here: non-`www` → `www`, `http` → `https` (308), and `/path/` → `/path` (308).

## Active

| Old URL | New URL | Reason | Added |
|---|---|---|---|
| `/home` (and `/home/`) | `/` | Old home page | 3 Dec 2026 |
| `/index` (and `/index/`) | `/` | Vercel served a 200 copy of the home page here | 3 Dec 2026 |
| `/about-us` (and `/about-us/`) | `/about` | Old About page ("Crawled, not indexed" in Search Console) | 3 Dec 2026 |
| `/data-and-ai-services-2` (and `/…/`) | `/services/ai-ml-solutions` | Old data and AI services page (was a 404) | 3 Dec 2026 |
| `/mobility-services` (and `/…/`) | `/services/mobile-app-development` | Old mobile app services page (Google reported a soft 404) | 3 Dec 2026 |

All approved by the site owner on 3 Dec 2026.

## Hops

Next.js removes a trailing slash **before** applying redirects, so the slash versions take two permanent hops, e.g. `/about-us/` → `/about-us` → `/about` (both 308). The owner accepted this exception to the single-hop rule on 3 Dec 2026: the only one-hop alternative would change trailing-slash handling for every live URL. Old URLs on `https://iatsolutions.co/…/` (non-`www`) add one more host hop in front.

Verified on a local production build, 3 Dec 2026: every chain ends in a 200 page, no loops, query strings are kept, and all 15 live URLs still return 200 directly.

## Kept as 404 (no relevant page)

`/devops-solutions-and-services-2/`, `/iot-platform-for-industries/` (no matching service; owner chose 404), `/home-decor-catalog/` (not IAT Solutions work), `/sample-page-2/`, `/unveiling-the-allure-astonishing-tales-of/`, `/wordpress-resources-at-greengeeks/`, `/shigotoba`.

## Adding a redirect

1. Add `{ source: '/old-path', destination: '/new-path', permanent: true }` to `redirects()`. Write the source **without** a trailing slash; the slash version is covered automatically.
2. Point it straight at the final URL (never at another redirect), and at the closest relevant page, not the home page by default.
3. Add a row above with the date and reason.
4. Remove the old URL from `src/lib/routes.js`, the navbar, the footer and in-page links.
