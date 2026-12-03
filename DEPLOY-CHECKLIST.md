# Deploy checklist: www.iatsolutions.co

Updated 3 December 2026, after Phase 4 ([SEO-AUDIT.md](SEO-AUDIT.md)). Batches 1–5 are live. Sections 1–4 are one-off tasks for the owner; sections 5–7 apply to every future release.

## 1. Search Console and Bing: do now

### Sitemaps
- [ ] In Search Console → **Sitemaps**, resubmit `https://www.iatsolutions.co/sitemap.xml` (it now has real `lastmod` dates).
- [ ] Remove the old `https://iatsolutions.co/sitemap_index.xml`, which ends in 404. Optional: remove the duplicate non-`www` `sitemap.xml`. Removing a sitemap doesn't remove pages from Google.
- [ ] In **Bing Webmaster Tools**, add the site if it isn't there (you can import it from Search Console) and submit the same sitemap.

### Request indexing
In Search Console, paste each address into the search bar at the top, run **Test live URL**, then **Request indexing**. Do each once; repeated requests don't help.
- [ ] The 7 pages that weren't indexed: `/services/crm-hrm-erp` (**priority**), `/services/mobile-app-development`, `/services/ai-ml-solutions`, `/services/cms-website-development`, `/contact`, `/ai-solutions`, `/terms`.
- [ ] Pages with new titles (Batch 4): `/about`, `/services`, `/solutions`, `/web-ecommerce`.
- [ ] Save a screenshot of each result in `seo-data/`. On the inspected pages, **User-declared canonical** should now be the page's own address.

### Check the home-page addresses
- [ ] Inspect `https://www.iatsolutions.co/`. Expected: indexed, with itself as both the user-declared and Google-selected canonical. If Google picked a different address, share a screenshot before changing anything.

### Rich results and social previews
- [ ] Run the home page and `/services/crm-hrm-erp` through **Google's Rich Results Test** (search.google.com/test/rich-results). Breadcrumbs should be valid on the service page; Organization data shows in the "detected items".
- [ ] Optional: check a shared link preview in LinkedIn's Post Inspector or by pasting a link into WhatsApp. It should show that page's own title and the IAT Solutions image.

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

The **IAT Solutions** profile (category **Software company**) is being updated from the old Nungambakkam office to Guindy, and Google has asked for re-verification. Update this profile; don't create a second one.

- [ ] Make sure the profile shows exactly what the website shows:
  - **Address:** RV Towers, 10, Grand Southern Trunk Road, Opp. HTC Global, SIDCO Industrial Estate, Guindy, Chennai, Tamil Nadu 600032, India
  - **Phone:** +91 89256 71055
  - **Hours:** Mon–Sat 09:30–18:30, Sunday closed
  - **Website:** `https://www.iatsolutions.co/` (the profile currently has `https://iatsolutions.co/`, which redirects; changing it is optional but cleaner)
- [ ] Check the map pin, and complete Google's verification if asked. Don't create a second profile if that happens.
- [ ] When the public listing shows the Guindy address, send the **Google Maps link** to the profile (not the `share.google` link, which opens the website). Then `LocalBusiness` schema can be switched on: the confirmed details are already in `src/lib/site.js`.
- [ ] If IAT Technologies has its own profile, keep its own name, category and website. Don't present one business as two.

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
- [ ] Update IAT Solutions listings to the exact Guindy address in section 3. Use the confirmed phone (+91 89256 71055) and hours (Mon–Sat 09:30–18:30, Sunday closed).
- [ ] Claim a listing before editing it. Report duplicates instead of creating more, and don't delete one until you've checked its reviews and links.
- [ ] Check email signatures, documents and company profiles for the old address.
- [ ] Search again after 2–4 weeks.

The website was checked too: there are no Nungambakkam or Chetpet references in the code or the text of the 15 live pages. The correct Guindy address, phone and hours have been on `/contact` since 3 December 2026.

## 5. Before each release

- [ ] Change approved; committed on `main` (one commit per batch, files staged by name). **Every push to `main` goes live immediately; previews aren't used.** Note the current live Vercel deployment in case you need to roll back.
- [ ] `npm run build`, `npm run lint` (0 errors and warnings) and `npx tsc --noEmit -p jsconfig.json` pass on Node 24.
- [ ] Local production build (`npm run build && npm start`) checked: every page 200 with its approved title, description, canonical and one H1; no `noindex`; no console errors; no sideways scroll at 320, 375, 768, 1024 and 1440 px.
- [ ] Git isn't tracking `seo-data/`, `node_modules`, `.next`, `.vercel` or any `.env` files.
- [ ] Any new page is in `src/lib/routes.js` (so it's in the sitemap), uses `buildMetadata()`, and is linked from the navbar, footer or a related page (see README → Adding a page).
- [ ] Any removed or renamed URL has a permanent redirect in `next.config.mjs` and a row in [REDIRECTS.md](REDIRECTS.md).
- [ ] When you change what a page says, update its `lastModified` date in `src/lib/routes.js`.
- [ ] No environment variables are needed. If one is ever added that affects indexing, set it in Vercel Production **before** deploying the code that reads it.
- [ ] Vercel → Domains: both `iatsolutions.co` and `www.iatsolutions.co` are added, `www` is primary, both have valid SSL. Don't change MX, email or the `google-site-verification` DNS records at GreenGeeks.

## 6. Right after each release

Run these in Terminal (expected results in brackets):

```bash
curl -s https://www.iatsolutions.co/robots.txt                         # [Allow: / and the sitemap line]
curl -sI https://www.iatsolutions.co/ | grep -i x-robots-tag            # [prints nothing]
curl -s https://www.iatsolutions.co/ | grep -o '<meta name="robots"[^>]*>'   # [index, follow]
curl -sIL https://iatsolutions.co/ | grep -i "^HTTP\|^location"          # [308 -> https://www.iatsolutions.co/ -> 200]
curl -s -o /dev/null -w "%{http_code}\n" https://www.iatsolutions.co/nope-xyz   # [404]
```

- [ ] Open the pages you changed and the protected pages (home, `/services`, `/services/crm-hrm-erp`, `/services/custom-web-applications`): they load, look right, and show the approved title.
- [ ] Any new redirect ends on a 200 page (`curl -sIL <old URL>`).
- [ ] **Owner:** send one real message through the live contact form and check it reaches `contact@iatsolutions.co`.
- [ ] If schema or sharing tags changed: Rich Results Test and a social preview check.
- [ ] If something is wrong: Vercel → Deployments → previous **Ready** deployment → **⋯** → **Instant Rollback**. (Don't roll back past the Next.js 16 upgrade; older versions have security issues.)

### Two weeks after this release: enforce the security policy
- [ ] Open a few pages in Chrome → right-click → **Inspect** → **Console**. If there are no "Report Only" Content Security Policy messages, ask for the one-line change that renames the header in `next.config.mjs` from `Content-Security-Policy-Report-Only` to `Content-Security-Policy`, test it locally, and push.

## 7. Monitoring

- [ ] **Week 1:** Search Console → **Pages**: new 404s, "Excluded by noindex" (should be none), "Duplicate without user-selected canonical" (should fall), "Page with redirect" (expected for the old URLs in REDIRECTS.md). Check the 7 previously non-indexed pages.
- [ ] **Weeks 2–4:** Search Console → **Performance**: compare clicks, impressions and average position for the protected pages with the same-length period before 3 December (see SEO-BASELINE). Pages with new titles (Batch 4) may fluctuate for a few weeks; if one drops sharply and stays down, its old title can be restored on its own.
- [ ] **Week 6:** review indexing and queries again; decide whether CRM, HRMS and ERP need their own pages (SEO-PLAN Batch 4).
- [ ] **Core Web Vitals:** check once Search Console has enough data (none yet for mobile or desktop).
- [ ] **Vercel → Usage → Image Optimization:** check after a week that it's well within your plan.
- [ ] **Business Profile:** after verification, confirm name, address, phone, hours and website still match the site, then switch on `LocalBusiness` schema.
- [ ] Keep every redirect in REDIRECTS.md permanently (at least a year).
