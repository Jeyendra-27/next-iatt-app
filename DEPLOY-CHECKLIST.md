# Deploy checklist: www.iatsolutions.co

Updated 2 December 2026. Sections 1–4 are manual tasks for now. Sections 5–7 are for releases and will be updated in later phases. The Next.js upgrade goes first and has its own steps in [NEXTJS-UPGRADE-PLAN.md](NEXTJS-UPGRADE-PLAN.md).

## 1. Search Console: do now

### Inspect the three home-page addresses

In Search Console, open the **`iatsolutions.co` Domain property**. Paste each full address into the search bar at the top:

- [ ] `https://www.iatsolutions.co/`
- [ ] `https://iatsolutions.co/`
- [ ] `http://www.iatsolutions.co/`

For each one, save a screenshot in `seo-data/` showing:
- [ ] Whether it's on Google, and its indexing status
- [ ] Last crawl date and whether the page could be fetched
- [ ] **User-declared canonical** and **Google-selected canonical**, if shown

**Expected:** the first address is indexed, with itself as Google's chosen canonical. The other two are redirects. The first address currently has no user-declared canonical, so "None" is expected there. Don't request indexing for the two redirects. If Google chose another address, don't change any redirects; share the screenshots first.

`http://iatsolutions.co/` also appears in the redirect report. Inspecting it is optional.

### Inspect the 7 live pages that aren't indexed

- [ ] `https://www.iatsolutions.co/services/crm-hrm-erp` (**priority**)
- [ ] `https://www.iatsolutions.co/services/mobile-app-development`
- [ ] `https://www.iatsolutions.co/services/ai-ml-solutions`
- [ ] `https://www.iatsolutions.co/services/cms-website-development`
- [ ] `https://www.iatsolutions.co/contact`
- [ ] `https://www.iatsolutions.co/ai-solutions`
- [ ] `https://www.iatsolutions.co/terms`
- [ ] Save each result in `seo-data/`. Run **Test live URL** to check Google can access the page. You can request indexing for important pages, but avoid repeated requests.

### Sitemaps

- [ ] Keep `https://www.iatsolutions.co/sitemap.xml`.
- [ ] Remove the old `https://iatsolutions.co/sitemap_index.xml`, which now ends in 404.
- [ ] Optional: remove the duplicate `https://iatsolutions.co/sitemap.xml`. Its redirect can stay.

Removing a sitemap here doesn't remove any pages from Google.

## 2. Check the `ogd` subdomain: do now

**Why:** Google found `http://ogd.iatsolutions.co/mis_laravel/storage/app/public/`. If the web server exposes the whole Laravel project, it may also expose passwords, logs or uploaded files. DNS points to `75.119.152.53`. Our connection tests failed, but **that doesn't prove the files are private**.

Only test systems you own or are authorised to check. Don't share passwords, log contents or file contents in chat, screenshots or Git.

### Step 1: Find the server and its owner

- [ ] On your computer, run `dig +short ogd.iatsolutions.co A`. On 2 December it returned `75.119.152.53`.
- [ ] Check your hosting accounts and invoices for that IP address. Confirm **you still control that server**. Access to the DNS settings alone doesn't prove this.
- [ ] If you **don't** control it, go to **Case D**. Don't test it any further.
- [ ] If you do, find out whether anyone still needs the app or its data. Also check `mis-demo.iatsolutions.co`, which uses the same IP address.

### Step 2: Check the server settings

Sign in through your hosting control panel or your usual secure login.

- [ ] Check whether the server and its web service (Nginx or Apache) are running. Don't start a stopped service just to test it.
- [ ] Find the `ogd` site settings, including its **document root** (the folder it makes public). For Laravel, this should end in **`/mis_laravel/public`**, not `/mis_laravel` or the folder above it.
- [ ] Check HTTP and HTTPS, other ports, the firewall and any other domains that use the same folder. The app might be private on one address but public on another.
- [ ] Check whether `public/storage` links to `storage/app/public`. Laravel often uses this link for **public uploads**, so fixing the document root **doesn't make those files private**.
- [ ] Check that directory listing is off (`autoindex off` in Nginx; no `Indexes` option in Apache).
- [ ] Check the app's settings on the server: live apps need `APP_DEBUG=false`. Don't copy the `.env` file anywhere.

### Step 3: Check from outside your network

Use mobile data with Wi-Fi and any VPN turned off, in a private browser window where you're signed out. You can also run the commands below from a computer using your phone's hotspot. They request **only headers**, so they don't download file contents:

```bash
curl -I --max-time 15 http://ogd.iatsolutions.co/
curl -I --max-time 15 https://ogd.iatsolutions.co/
curl -I --max-time 15 http://ogd.iatsolutions.co/mis_laravel/storage/app/public/
curl -I --max-time 15 https://ogd.iatsolutions.co/mis_laravel/storage/app/public/
curl -I --max-time 15 http://ogd.iatsolutions.co/mis_laravel/.env
curl -I --max-time 15 https://ogd.iatsolutions.co/mis_laravel/.env
curl -I --max-time 15 http://ogd.iatsolutions.co/mis_laravel/storage/logs/laravel.log
curl -I --max-time 15 https://ogd.iatsolutions.co/mis_laravel/storage/logs/laravel.log
```

**Don't open the `.env` or log addresses in a browser.** Don't ignore certificate warnings or use `curl -k`. If HTTPS fails, note the error and check the server settings.

- [ ] Open only the two storage **folder** addresses in the private window. A page titled "Index of" or a list of files means directory listing is on. Don't open files that may contain personal data.
- [ ] If you know a safe, non-sensitive test file in that folder, check its exact address with `curl -I` too. **A blocked folder doesn't prove its files are blocked.** If you don't know one, rely on the server settings from Step 2.

| Result | What it means |
|---|---|
| `200` for a storage folder | It may be public. Check in the private window whether it's a file list, login page or error page |
| `200` for `.env` or a log | **Treat it as urgent.** It could be an error page, but block access first, then check on the server |
| `301`, `302`, `307` or `308` | Check the `Location` address. If it's yours, run `curl -I` on it and use that result |
| `401` or `403` | That address is blocked, but other files may not be. Check the server settings |
| `404` | Not found at that address. Files may still be public elsewhere |
| `405` | The server doesn't accept this type of check, so it's inconclusive. Use the server settings |
| `5xx` | Server error, so it's inconclusive. Use the server settings |
| Timeout, connection failure or certificate error | **Inconclusive.** Check the server settings and firewall |

### Step 4: Choose what to do

#### Case A: you control it and still need it: lock it down

- [ ] If private files may be exposed, **block public access at the firewall or web server now.** Keep your own secure access. Save access logs and a private backup before changing or deleting anything.
- [ ] Set the document root to the full path ending in `/mis_laravel/public`. Make sure no other domain, port or alias exposes the main project folder.
- [ ] Turn off directory listing. Block `.env`, `.git`, logs, backups and other private files. Test the web server settings before reloading them.
- [ ] Move private uploads out of `storage/app/public` and serve them only to signed-in users with permission. Have a Laravel developer do this, because moving files can break the app. Anything that must stay public should be safe for anyone to see.
- [ ] For a private internal app, require a login, VPN or approved IP addresses for the **whole** site, including uploads.
- [ ] Use HTTPS, set `APP_DEBUG=false`, and install security updates for the server, PHP, Laravel and its packages.
- [ ] Repeat Steps 2 and 3, including a safe test file. Make sure authorised users can still use the app.

#### Case B: you control it but no longer need it: shut it down

- [ ] If private files may be exposed, block public access now. Keep access logs.
- [ ] Back up anything you must keep in a private place, and check that the backup works. Check which data you're required to keep or delete.
- [ ] Turn off the `ogd` site on the server, **including access through the IP address and other domains**. Check for shared databases and apps first, especially `mis-demo`. Don't shut down the whole server if anything else uses it.
- [ ] Delete the `ogd` DNS record using Step 5. **Deleting DNS alone doesn't protect the files**, as they may still be available through the IP address or another domain.
- [ ] Delete old files and databases only after checking the backup and getting approval from whoever is responsible for the data.

#### Case C: you control it, but the connection fails

- [ ] Use Step 2 to find out why. **Don't assume it's safe**, because it could come back online.
- [ ] If you still need it, secure it using Case A **before** making it available again.
- [ ] If you don't, follow Case B.

#### Case D: you no longer control the server, or can't confirm who does

- [ ] If nobody in your company uses it, **delete the `ogd` A record promptly** using Step 5. Otherwise, someone else could end up controlling what appears on your subdomain.
- [ ] If you're not sure, check quickly with your IT team or hosting provider. If someone needs the app, move it to a server you control.
- [ ] Don't try to access or change someone else's server. If your data might still be there, ask the hosting provider for help, and follow "If private data was exposed" below.

### Step 5: Delete the DNS record at GreenGeeks (Cases B and D only)

GreenGeeks menu names may differ slightly.

1. [ ] Sign in to GreenGeeks and open **cPanel** for the account that manages `iatsolutions.co`.
2. [ ] Open **Zone Editor**, then click **Manage** next to `iatsolutions.co`. If you can't find it, ask GreenGeeks support to help you find the active DNS zone.
3. [ ] Take a private screenshot of the current records, or export them if you can.
4. [ ] Find the **A** record named `ogd.iatsolutions.co` (or `ogd`) with the value `75.119.152.53`. Also look for an **AAAA** or **CNAME** record with the same name. If anything looks different, check before deleting it.
5. [ ] Delete **only the `ogd` address record or records**. Don't change the main domain, `www`, nameserver, **MX, SPF or other email records**, or the **`google-site-verification` TXT record**.
6. [ ] Remove `mis-demo` only after checking separately that it isn't needed. Follow the same steps for its own records.
7. [ ] After the record's TTL (cache time) has passed, run these commands. They should return nothing:
   ```bash
   dig +short ogd.iatsolutions.co A
   dig +short ogd.iatsolutions.co AAAA
   dig +short ogd.iatsolutions.co CNAME
   ```
8. [ ] Check that the main website, email and Search Console verification still work.

### If private data was exposed

- [ ] Block access first. Keep server logs, and note what was exposed and when. Don't delete evidence.
- [ ] If `.env` or other secrets were exposed, change the affected database, email, API and cloud passwords or keys. Check their logs for unusual activity.
- [ ] **Ask a Laravel developer before changing `APP_KEY`.** Changing it carelessly can sign users out and make encrypted data unreadable.
- [ ] If personal data may have been exposed, promptly contact whoever handles privacy or legal matters. They can decide whether anyone must be notified.
- [ ] After blocking access, use **Search Console → Removals** to temporarily hide the affected addresses. This **doesn't secure the files** or permanently remove them from Google. Don't rely on `robots.txt` to protect private files.

## 3. Google Business Profile: do now

The **IAT Solutions** profile (category: **Software company**) appears to show the old Nungambakkam office. The recommended option is to update this profile, not create another one. See the options in section 7 of [SEO-BASELINE.md](SEO-BASELINE.md).

- [ ] Choose a profile option before making changes.
- [ ] Open the share link `https://share.google/CrXEj3lxLlEpomJZ6`. Check whether it opens the **IAT Solutions** profile or an **IAT Technologies** one. If it's the wrong profile, send the correct link.
- [ ] Save screenshots of the **Contact, Location and Hours** tabs in `seo-data/`. Record the current address, phone and hours before editing.
- [ ] If you choose option A, update the address in the existing profile to:
  **RV Towers, 10, Grand Southern Trunk Road, Opp. HTC Global, Guindy Industrial Estate, Guindy, Chennai, Tamil Nadu 600032, India**
- [ ] Check the map pin. Be ready for Google to ask you to verify the new address. Don't create a second profile if that happens.
- [ ] Confirm the phone number, opening hours and website (`https://www.iatsolutions.co/`). Send us the exact phone and hours; they're still `TODO`.
- [ ] Check the description that Google didn't approve. If you edit it, keep it short and factual, and follow Google's current rules.
- [ ] If IAT Technologies has its own profile, use its own name, category and website. Check Google's current rules for separate businesses at the same address. Don't present one business as two.
- [ ] Send a final screenshot when the changes are live. `LocalBusiness` schema waits until the profile and website details match.

## 4. Update old Nungambakkam listings

Update existing listings instead of creating new ones. Save each listing's link and a "before" screenshot first.

| Where to check | Listing link | Updated or removed | Date |
|---|---|---|---|
| Google Maps / Business Profile | | | |
| Justdial | | | |
| Sulekha | | | |
| IndiaMART | | | |
| Bing Places | | | |
| Apple Maps / Apple Business Connect | | | |
| Instagram profile | | | |
| Other directories and job sites | | | |

- [ ] Search Google and Bing for `"IAT Solutions" Nungambakkam`, `"IAT Solutions" Chetpet`, and your phone numbers.
- [ ] Try `"IAT Technologies" Nungambakkam` too, but **check which company each listing is for before changing it**. Don't turn a parent company or training listing into an IAT Solutions one.
- [ ] Update IAT Solutions listings to the exact Guindy address in section 3. Only use a phone number and hours after you've confirmed them.
- [ ] Claim a listing before editing it. Report duplicates instead of creating more, and don't delete one until you've checked its reviews and links.
- [ ] Check email signatures, documents and company profiles for the old address.
- [ ] Search again after 2–4 weeks.

The website was checked too: there are no Nungambakkam or Chetpet references in the code or the text of the 15 live pages. Its incorrect Guindy address still needs an approved update.

## 5. Before each release

- [x] Next.js 16 security upgrade published (PR #1, 2 Dec 2026).
- [ ] Batch approved, committed on `main` (one commit per batch), and the local pre-push checks in CLAUDE.md passed. **Every push to `main` goes live immediately; previews aren't used.** Note the current live Vercel deployment in case you need to roll back.
- [ ] Check that `.gitignore` is correct and Git isn't tracking `seo-data/`, `node_modules`, `.next`, `.vercel` or any `.env` files except `.env.example`.
- [ ] Check that the lock file is committed, and that `npm ci`, `npm run build`, `npm run lint` and `npx tsc --noEmit -p jsconfig.json` pass on Node 24.
- [ ] Set any environment variables that control indexing in Vercel Production **before** deploying code that uses them. There are none today.
- [ ] Previews (if any are created) must stay protected: Vercel Deployment Protection on, and after SEO-PLAN Batch 2E they also send `X-Robots-Tag: noindex`. Production must **never** be noindexed: after each push, `curl` the live `robots.txt` and headers.
- [ ] Compare pages with the baseline. Every URL, status code, redirect, canonical, robots setting, title or content change must be approved.
- [x] **`/solutions`** (8 projects) and the **NeoPulse/Lom client logos** are live (2 Dec 2026).
- [ ] In Vercel → Domains, check that both domains are added, `www` is the main one, and both have valid SSL certificates.
- [ ] Compare the website's DNS records with what Vercel currently asks for. **Don't change MX or other email records, or the Google verification record.**

## 6. Right after each release

- [ ] Open all 15 pages. Check that they return 200, with the approved title, description and canonical. (Before the SEO changes, 13 pages are expected to have no canonical.)
- [ ] Check that public pages have no `noindex` in the HTML or `X-Robots-Tag` header. `robots.txt` should allow crawling, and the sitemap should list the approved pages.
- [ ] Check the HTTP, HTTPS, `www` and non-`www` versions. `http://iatsolutions.co/` currently takes two redirects. Don't weaken HTTPS to shorten this.
- [ ] Check that unknown pages return 404. Any approved new redirect should reach its final page in one step, starting from the original old address.
- [ ] Check the live `/solutions` page and client logos, if they were in the release.
- [ ] **Owner only:** send a real test through the live contact form. Check the success message, and that it reaches `contact@iatsolutions.co`.
- [ ] If schema or sharing tags changed, test them with Google's Rich Results Test, the Schema.org validator and social preview tools.
- [ ] Check analytics, conversions and consent if they've been added. No analytics is installed today.
- [ ] If there's a serious problem, roll back in Vercel. **After the Next.js upgrade, remember that rolling back to version 14 brings back its security issues.**

## 7. Search engines and monitoring

- [ ] If page URLs or sitemap details changed, resubmit `https://www.iatsolutions.co/sitemap.xml` in Search Console and Bing Webmaster Tools.
- [ ] Inspect important changed pages, and request indexing if needed.
- [ ] If URLs changed, keep their redirects permanently (at least a year).
- [ ] **Week 1:** check Search Console for new 404s, `noindex`, canonical or crawling problems. Check the 7 non-indexed pages.
- [ ] **Weeks 2–4:** compare protected pages with the baseline, especially `/solutions` and the services pages. Use matching date ranges, and don't compare the 126-day export with a full six months. Look into any big drops.
- [ ] **Week 6:** review indexing, search performance and business listings again.
- [ ] Check Core Web Vitals once there's enough data. Right now there isn't enough for mobile or desktop, so this is neither a pass nor a fail.
- [ ] Check that the Business Profile and website details still match.
