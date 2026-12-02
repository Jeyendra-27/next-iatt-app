# Redirect map

**Status: proposed only. No redirects are active.** Batch 5 of [SEO-PLAN.md](SEO-PLAN.md) adds the approved rows to `redirects()` in `next.config.mjs` as permanent redirects (Next.js sends 308, the permanent equivalent of 301). Keep every redirect in place for at least a year.

Host and trailing-slash redirects are handled by Vercel and Next.js and are not listed here: non-`www` → `www`, `http` → `https` (308), and `/path/` → `/path` (308).

## Proposed

| Old URL | New URL | Status | Reason | Added |
|---|---|---|---|---|
| `/home/` | `/` | Planned (owner exception) | Old home page | — |
| `/about-us/` | `/about` | To confirm | Old About page; Google reports it as "Crawled, not indexed" | — |
| `/data-and-ai-services-2/` | `/services/ai-ml-solutions` | To confirm | Old data and AI services page (404) | — |
| `/mobility-services/` | `/services/mobile-app-development` | To confirm | Probably mobile app services (Google: soft 404) | — |
| `/devops-solutions-and-services-2/` | `/services` | To confirm; recommend keeping the 404 | No DevOps page exists | — |
| `/iot-platform-for-industries/` | `/services` | To confirm; recommend keeping the 404 | No IoT page exists | — |
| `/home-decor-catalog/` | `/web-ecommerce` | To confirm | Only if it was a portfolio demo | — |
| `/index` | `/` | To confirm (optional) | Vercel serves a 200 copy of the home page; the planned canonical already points to `/` | — |

## Keep as 404 (no relevant target)

`/sample-page-2/`, `/unveiling-the-allure-astonishing-tales-of/`, `/wordpress-resources-at-greengeeks/`, `/shigotoba`.

## Hops

Tested locally on 2 December 2026: Next.js removes the trailing slash first, so `/home/` → `/home` → `/` is **two permanent hops** (both 308). The old URLs Google knows are on `https://iatsolutions.co/…/`, which adds a host hop before that. Accepting two hops needs the owner's OK (exception to the single-hop rule); see SEO-PLAN Batch 5.
