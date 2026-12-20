# She's Offline

The personal creator website for **Harmony**, published at **https://shesoffline.xyz**.

> _I don't chase. I radiate._

A mobile-first personal landing page for visitors arriving from Instagram (bio, Stories, DMs). It leads to four destinations:

| Path         | Page                                                                    |
| ------------ | ----------------------------------------------------------------------- |
| `/`          | Hero photo, tagline and the three destinations (plus Instagram/email)   |
| `/exclusive` | **My Private World / Beyond the Feed**: one photo, 18+ notice, OnlyFans |
| `/wishlist`  | **Spoil me ♡**: product grid linking to Throne                          |
| `/gifts`     | **Make my day ♡**: one button to the gifting provider                   |
| `/style`     | **Shop My Style**: looks Harmony wears, with affiliate links per piece  |
| `/legal`     | **Privacy & terms**, linked from the footer                             |

**The four destinations are always on the homepage and their pages always exist.** Until a provider URL is configured, its button (Continue, Gift this, See my full wishlist, Send a gift, Shop, Shop the full look) is shown disabled and links nowhere. The Privacy & terms page is published only after owner review; until then it's visible locally with `npm run dev:preview`. The About page is switched off (`site.pages.about`).

It is a fully static site, with no backend, database, accounts, cookies or payment handling. Gifts, payments and subscriptions all happen on the providers' own websites.

---

## Contents

1. [Architecture](#architecture)
2. [Local development](#local-development)
3. [Commands](#commands)
4. [Testing](#testing)
5. [Updating photographs](#updating-photographs)
6. [Updating copy](#updating-copy)
7. [Configuring links](#configuring-links)
8. [Configuring gifts](#configuring-gifts)
9. [Analytics](#analytics)
10. [Deployment (Cloudflare Pages)](#deployment-cloudflare-pages)
11. [Domain setup (Namecheap → Cloudflare)](#domain-setup-namecheap--cloudflare)
12. [Privacy and security](#privacy-and-security)
13. [Launch checklist](#launch-checklist)
14. [Technical decisions](#technical-decisions)

---

## Architecture

**Stack:** React 19, TypeScript (strict), Vite 8, Tailwind CSS 4, React Router 8, Lucide icons, Node 22 and npm. It is hosted on Cloudflare as a Worker serving static assets (see Deployment).

```
website/
├── index.html               # HTML shell; <!-- site:head --> is replaced per page at build time
├── build/                   # Build-time code (runs in Node, never shipped)
│   ├── site-plugin.ts       #   Vite plugin: per-route HTML, 404.html, robots.txt, sitemap, _headers
│   ├── head.ts              #   <title>, description, canonical, robots, Open Graph, Twitter/X tags
│   └── headers.ts           #   Content-Security-Policy and other security headers
├── public/                  # Served as-is
│   ├── images/{hero,profile,wishlist,exclusive,social}/
│   ├── favicon.svg, favicon-32.png, apple-touch-icon.png
├── scripts/
│   ├── optimize-images.ts   # npm run images: resize, AVIF/WebP, strip EXIF/GPS
│   └── generate-brand-assets.ts  # npm run brand-assets: placeholders, social image, icons
├── src/
│   ├── config/              # ← Everything you edit lives here
│   │   ├── site.ts          #   Brand, domain, taglines, page flags, indexing, analytics
│   │   ├── links.ts         #   Instagram, OnlyFans, Throne, gifting provider, email
│   │   ├── gifts.ts         #   Wishlist items, gift amounts
│   │   ├── content.ts       #   All page copy
│   │   ├── images.ts        #   Every image, with dimensions and alt text
│   │   ├── legal.ts         #   Privacy notice and terms, generated from the config above
│   │   ├── routes.ts        #   Page titles, descriptions, enabled routes
│   │   ├── navigation.ts    #   Header and footer links
│   │   └── types.ts         #   Types for all of the above
│   ├── analytics/           # Provider-agnostic event tracking
│   ├── components/
│   │   ├── layout/          #   SiteLayout, header, mobile menu, footer, error boundary
│   │   ├── ui/              #   ResponsiveImage, InternalLink, ExternalLink, PageHeader…
│   │   └── wishlist/        #   GiftCard
│   ├── lib/                 # Pure helpers: link validation, UTM attribution, gift sorting
│   ├── pages/               # One component per route
│   └── index.css            # Design tokens (Tailwind @theme) and base styles
└── e2e/                     # Playwright browser tests
```

**How a page is served.** `npm run build` produces a normal single-page app. A small Vite plugin then writes one HTML file per enabled route (`wishlist.html`, `gifts.html`, …), each with its own title and social preview tags. Cloudflare Pages serves `wishlist.html` at the clean URL `/wishlist`, so:

- Link previews in Instagram DMs, iMessage and WhatsApp show the right title for each page (link-preview crawlers don't run JavaScript).
- Direct visits and refreshes of nested routes work, with a `200` status.
- Unknown paths get `404.html` with a real `404` status, and the app renders the "This page is offline" page.

**Design system.** The colours are warm ivory `#F7F0E8`, champagne `#E8D3BA`, muted gold `#B39773`, warm taupe `#927968`, deep espresso `#30211B` and soft black `#171413`. There is also a darker taupe `#6E5A4C`, used for small text so it meets WCAG AA contrast. Headings use **Cormorant Garamond** and body text uses **Jost**. Both are self-hosted variable fonts, with no Google Fonts requests. Nothing animates in: photos, headings and buttons are visible immediately. Motion is limited to 150–250 ms hover transitions and the menu fade, all switched off when the visitor's device asks for reduced motion.

---

## Local development

Requirements: Node.js 22.18 or newer (`.nvmrc` pins 22.22.2) and npm.

```bash
cd website
npm install
npx playwright install chromium webkit   # once, for browser tests
npm run dev                              # http://localhost:5173
npm run dev:preview                      # same, with unfinished features shown
```

## Commands

| Command                | What it does                                                   |
| ---------------------- | -------------------------------------------------------------- |
| `npm run dev`          | Development server with hot reload (what production shows)     |
| `npm run dev:preview`  | Development server with unfinished features visible            |
| `npm run build`        | Type-check, then production build into `dist/`                 |
| `npm run preview`      | Serve `dist/` on http://localhost:4173 with the production CSP |
| `npm run typecheck`    | TypeScript only                                                |
| `npm run lint`         | ESLint                                                         |
| `npm run format`       | Prettier (write); `format:check` to verify                     |
| `npm test`             | Unit and component tests (Vitest)                              |
| `npm run test:e2e`     | Build production and preview, then Playwright browser tests    |
| `npm run check`        | **Everything above.** Run before every push                    |
| `npm run images`       | Optimize photographs from `images-src/` (see below)            |
| `npm run brand-assets` | Regenerate placeholders, social image and icons                |

## Testing

- **Unit and component tests** (`src/**/*.test.ts(x)`, `build/*.test.ts`): link validation, UTM handling, analytics payloads (including checks that no personal data is sent), the site as shipped (unfinished features hidden), fully configured (`src/configured.test.tsx`) and in preview mode, plus the generated head tags and security headers.
- **Browser tests** (`e2e/`), in WebKit (iPhone 15) and Chromium (Pixel 8), against two builds served with the production CSP:
  - **production** (`dist/`): all three destinations present, unconfigured provider buttons disabled with no external links, unreviewed legal page not published; 404, headers and robots correct
  - **preview** (`dist-preview/`): UTM preservation, the browser back button, direct loads and refreshes, 404 handling, the mobile menu, the skip link, no entrance animations, no dead links or popups, and identical content for every user agent and referrer
- **Layout sweep** at **375, 390, 430, 768 and 1440 px** on every page: no horizontal overflow, every image loads, and touch targets are at least 44 px on phones. A separate test checks all three destinations fit in Instagram's in-app viewport (375–430 × 660).

## Updating photographs

All images are defined in `src/config/images.ts`. Placeholders are labelled **PLACEHOLDER** so they can't be mistaken for finished artwork; the wishlist items still use them. My Private World uses the hero photo until a dedicated one is supplied.

1. **Export the originals** as JPEG or PNG. From an iPhone, use AirDrop or Photos → Export, since HEIC isn't supported. Use full resolution, at least 1600 px wide for hero and exclusive photos and 1000 px for gifts.
2. **Put them in `images-src/<group>/`**, where the group is `hero`, `profile`, `wishlist`, `exclusive` or `social`. For example: `images-src/hero/harmony-golden-hour.jpg`. This folder is git-ignored, so originals are never committed.
3. **Run `npm run images`.** For each photo this:
   - applies the camera rotation, then **removes all EXIF, GPS, XMP and IPTC metadata** (location, device, timestamps)
   - writes AVIF and WebP versions at 480, 800, 1200 and 1600 px wide to `public/images/<group>/`
   - re-reads every output and fails if any metadata survived
   - prints a ready-to-paste line, for example:
     ```ts
     optimized('/images/hero/harmony-golden-hour', [480, 800, 1200, 1600], 1600, 2133, 'DESCRIBE THE PHOTO'),
     ```
4. **In `src/config/images.ts`**, replace the matching `placeholder(…)` call with that line and write real alt text: a short, natural description of the photo.
5. Delete the unused `placeholder-*.svg` file, then run `npm run check`.

**Before publishing any photo, also check it yourself.** Look for anything identifying in the frame: house numbers, street signs, landmarks near home, car plates, workplace badges, mail, or reflections in mirrors and windows. Removing metadata doesn't remove what's visible in the picture.

**Social preview image.** `public/images/social/og-default.jpg` is a 1200×630 typographic card. To use a photo instead, export a 1200×630 JPEG, run it through `npm run images` (or strip its metadata some other way), replace the file, and keep `width` and `height` in `images.social` correct.

## Updating copy

All text is in **`src/config/content.ts`**. Brand name, taglines and creator name are in **`src/config/site.ts`**. Page titles and descriptions used in link previews come from these files through `src/config/routes.ts`.

Never add a legal name, home address, family details, workplace or specific location anywhere on the site.

## Configuring links

Everything external is in **`src/config/links.ts`**. Each one starts as `null`; until it's set, the matching button is shown disabled.

```ts
export const links: LinksConfig = {
  instagram: { url: 'https://www.instagram.com/yourhandle/', handle: '@yourhandle' },
  onlyFans: { url: 'https://onlyfans.com/yourhandle' },
  wishlist: { providerName: 'Throne', url: 'https://throne.com/yourhandle' },
  gifting: { providerName: 'Provider', url: 'https://…' },
  email: 'hello@shesoffline.xyz',
};
```

| Set this        | And this appears                                                         |
| --------------- | ------------------------------------------------------------------------ |
| `instagram.url` | Instagram icon in the hero and footer                                    |
| `email`         | Email icon in the hero and footer; the address in the privacy notice     |
| `onlyFans.url`  | **My Private World** on the homepage, in navigation, and `/exclusive`    |
| `wishlist.url`  | **Spoil Me** and the "See my full wishlist" button (also: any live item) |
| `gifting.url`   | **Make My Day** with one "Send a gift" button                            |

- Only `https://` URLs are accepted. Anything else (typos, `http://`, `javascript:`) is treated as missing.
- External links open in the **same tab** on purpose, because new windows and popups are unreliable in Instagram's in-app browser.
- **Monetary gifting:** before adding a provider, confirm its terms allow personal, voluntary gifts for a creator like Harmony. Visitors choose the amount on the provider's page.
- **Email:** use a dedicated inbox, not a personal address. Cloudflare Email Routing can forward `hello@shesoffline.xyz` for free.
- **Turning a page off** regardless of links: set its flag in `site.pages` in `src/config/site.ts`.

## Configuring gifts

**`src/config/gifts.ts`** holds the wishlist. Add, remove or reorder entries; no component changes are needed.

```ts
{
  id: 'silk-robe',                 // unique; used in analytics
  name: 'Something Silky',
  price: 95,                       // display only, in dollars
  currency: 'USD',
  url: 'https://throne.com/…',     // the item on Throne; null = disabled button
  available: true,                 // false hides it
  order: 3,                        // lower = earlier
  image: images.gifts.silk,        // replace the placeholder with a real photo
},
```

- The grid is two columns on phones, three on tablets and four on desktop. Each card shows the photo, name, price and a **Gift this** button.
- **Suggested amounts** on `/gifts` are in `giftAmounts`. One appears only if you give it a `url`, and only do that if the provider officially offers links for an exact amount. Never build one by guessing URL parameters. With no amount links, the page shows a single button to the provider.
- Throne handles fulfilment, so Harmony's shipping address is never shown here.

## Configuring Shop My Style

**`src/config/style.ts`** holds the looks. Each look is a photo of Harmony wearing it plus any number of pieces:

```ts
{
  id: 'golden-hour',               // unique; used in analytics
  title: 'Golden Hour',
  description: 'Florals, bare shoulders and warm light.',
  image: images.hero,              // a photo of Harmony in the look (see images.ts)
  shopAllUrl: null,                // optional link to shop the whole look (e.g. a collection)
  featured: true,                  // featured looks come first, labelled "Featured look"
  order: 1,
  products: [
    { id: 'floral-dress', brand: 'Brand', name: 'Floral dress', price: 89, url: 'https://…' },
  ],
},
```

- `price` is optional; leave it out if it changes often. A piece or look without a `url` shows a disabled button.
- The commission disclosure sits at the top of the page, and each list of pieces is labelled "Affiliate links". Keep the wording in `content.style.disclosure` accurate for the programs you join, and use only links you've been given by those programs.
- The three looks shipped are placeholders ("Brand name", no links). The first uses the hero photo.

## Analytics

Analytics is **off** until you configure it (`analytics: { provider: 'none' }` in `src/config/site.ts`).

**Recommended: [Plausible](https://plausible.io)** (paid, cookieless, no consent banner needed in most places). To enable it:

1. Create the site `shesoffline.xyz` in Plausible.
2. In `src/config/site.ts`:
   ```ts
   analytics: { provider: 'plausible', domain: 'shesoffline.xyz', apiHost: 'https://plausible.io' },
   ```
3. Rebuild. The Content-Security-Policy is regenerated automatically to allow the Plausible endpoint, and the privacy policy updates to describe it.
4. In Plausible → Site settings → Goals, add a **custom event goal** for each event below. Under **Custom properties**, add `link_type`, `gift_id`, `amount`, `currency`, `source`, `medium`, `campaign` and `page`.

Events are sent straight to Plausible's Events API with `fetch`, with no third-party script. Use `provider: 'debug'` locally to log events to the console.

| Event                     | When                                      | Properties                        |
| ------------------------- | ----------------------------------------- | --------------------------------- |
| `page_view`               | Every page                                | —                                 |
| `homepage_cta_click`      | One of the three homepage calls to action | `link_type`                       |
| `wishlist_view`           | `/wishlist` opened                        | —                                 |
| `wishlist_item_click`     | A gift's provider link                    | `gift_id`, `amount`, `currency`   |
| `wishlist_provider_click` | "View my full wishlist"                   | `link_type`                       |
| `gift_amount_selected`    | An amount chosen on `/gifts`              | `amount`, `currency`              |
| `gift_provider_click`     | "Continue to …" on `/gifts`               | `amount`, `currency`, `link_type` |
| `exclusive_link_click`    | The OnlyFans link                         | `link_type`                       |
| `instagram_link_click`    | Any Instagram link                        | `link_type` (placement)           |

Every event also carries `page`, `source` (the `utm_source`, a recognised referrer such as `instagram`, or `direct`) and, when present, `medium` and `campaign`.

**What is never sent:** names, emails, Instagram usernames, payment details, full referrer URLs (only the hostname), or any query parameters other than `utm_*`. No cookies or storage are used. Campaign attribution travels in the URL only.

### Campaign links for Instagram

Use these consistently:

| Placement            | Link                                                                                         |
| -------------------- | -------------------------------------------------------------------------------------------- |
| Bio                  | `https://shesoffline.xyz/?utm_source=instagram&utm_medium=bio`                               |
| Story                | `https://shesoffline.xyz/?utm_source=instagram&utm_medium=story&utm_campaign=<name>`         |
| DM                   | `https://shesoffline.xyz/?utm_source=instagram&utm_medium=dm`                                |
| Straight to wishlist | `https://shesoffline.xyz/wishlist?utm_source=instagram&utm_medium=story&utm_campaign=<name>` |

The `utm_*` parameters are carried forward as visitors move between pages, so a click on `/gifts` is still attributed to the Story that brought them in.

### Evaluating conversions

**Every event is a click or a view on this site. None of them means a gift, payment or subscription happened.** Those complete on Throne, OnlyFans or the gifting provider, and only their dashboards can confirm them.

- **Click-through rate** (in Plausible): for example, `exclusive_link_click ÷ visitors to /exclusive`, or `homepage_cta_click` by `link_type` to see which call to action works best. Filter by `source`, `medium` or `campaign` to compare bio, Story and DM traffic.
- **Funnels** (Plausible → Funnels): for example, `/` → `homepage_cta_click` → `/wishlist` → `wishlist_item_click`.
- **Real conversions:** compare outbound clicks over a period with what the provider reports for the same period, such as Throne gifts received, new OnlyFans subscribers, or gifting-provider payments. For example, "In the launch week, 140 `exclusive_link_click` events and 9 new subscribers on OnlyFans" gives an approximate click-to-subscriber rate. It is approximate because providers don't share which visitor converted, and this site deliberately can't tell.

## Deployment (Cloudflare Pages)

> Verified against Cloudflare's and Namecheap's documentation on 19 December 2026. Dashboard labels change from time to time; if one doesn't match, look for the nearest equivalent.
>
> **Note:** Cloudflare now recommends **Workers Builds** for _new_ Git-connected projects, but **Pages with Git integration is still supported**, and this project targets it. A Git-integrated Pages project can't later be switched to Direct Upload.
>
> **Live project:** the `shesoffline` project was actually created as a **Worker** (Workers Builds). Its settings are: Root directory `website`, Build command `npm run build`, Deploy command `npx wrangler deploy`. `wrangler.jsonc` tells Wrangler to upload `dist/` as static assets, serve `/wishlist` from `wishlist.html`, and use `404.html` for unknown paths. `_headers` still applies.

**Nothing here has been done for you.** Creating accounts, repositories and DNS changes are left for you to do and approve.

### 1. Create a private GitHub repository

The Git repository is the parent `ShesOffline/` folder. Its `.gitignore` tracks **only** `website/`, so the photos and videos in that folder are never committed.

```bash
cd ~/Desktop/dev/ShesOffline
git branch -m master main        # production branch is "main"
git add .gitignore website
git status                       # confirm only website/ files are staged
git commit -m "Initial She's Offline website"
gh repo create shesoffline --private --source=. --remote=origin --push
```

(Without the `gh` CLI: create an empty **private** repository on github.com, then `git remote add origin git@github.com:<you>/shesoffline.git && git push -u origin main`.)

### 2. Create a Cloudflare account

Sign up at https://dash.cloudflare.com/sign-up. The **Free** plan covers everything this site needs (Pages, DNS, SSL, redirects).

### 3. Connect the repository to Cloudflare Pages

1. In the Cloudflare dashboard, open **Workers & Pages** and click **Create application**. Choose **Pages** (or "Get started"/"Continue to Pages" at the bottom), then **Import an existing Git repository**.
2. Choose **GitHub**, authorize Cloudflare (you can limit it to just this repository), select `shesoffline` and click **Begin setup**.
3. Under **Set up builds and deployments**:

   | Field                            | Value            |
   | -------------------------------- | ---------------- |
   | Project name                     | `shesoffline`    |
   | Production branch                | `main`           |
   | Framework preset                 | `None` (or Vite) |
   | Build command                    | `npm run build`  |
   | Build output directory           | `dist`           |
   | Root directory (advanced) → Path | `website`        |

4. Under **Environment variables**, add `NODE_VERSION` = `22.22.2`. `.nvmrc` also pins it; this makes it explicit. No other variables are needed, because the site has no secrets.
5. Click **Save and Deploy**. When it finishes, the site is live at `https://shesoffline.pages.dev` (or a similar name).

### 4. Preview deployments

- Every push to a branch other than `main` gets its own preview at `https://<branch>.shesoffline.pages.dev`, plus a unique per-deploy URL. Pull requests from the same repository get previews too.
- Previews are **public by default**, but Cloudflare adds `X-Robots-Tag: noindex` to them. To restrict them: **Workers & Pages → shesoffline → Settings → General → Enable access policy** (Cloudflare Access, free for small teams). This protects previews only, not production.
- Typical flow: `git switch -c new-photos`, commit, push, review the preview link on your phone, then merge to `main` to publish.

## Domain setup (Namecheap → Cloudflare)

An apex domain (`shesoffline.xyz`, not `www.`) can only be attached to Pages if Cloudflare runs the domain's DNS. So the domain stays registered at Namecheap, but its nameservers move to Cloudflare.

### 5. Add shesoffline.xyz to Cloudflare

1. Cloudflare dashboard → **Domains** → **Onboard a domain** (labelled "Add a site" in some accounts).
2. Enter `shesoffline.xyz`, let Cloudflare scan the existing DNS records, and choose the **Free** plan.
3. Review the imported records. **If you use Namecheap email forwarding or other email for this domain, make sure its MX/TXT records are here**, because Namecheap's host records are _not_ carried over automatically.
4. Cloudflare shows **two assigned nameservers** (for example `ada.ns.cloudflare.com` and `bob.ns.cloudflare.com`). They are specific to your account; copy them exactly.

### 6. Point Namecheap at Cloudflare

1. **If DNSSEC is on for this domain, turn it off first.** In Namecheap: Domain List → Manage → **Advanced DNS** → DNSSEC toggle. Cloudflare requires this before nameservers change, and you can re-enable DNSSEC through Cloudflare afterwards.
2. Namecheap → **Domain List** → **Manage** next to `shesoffline.xyz`.
3. In **Nameservers**, choose **Custom DNS**, enter the two Cloudflare nameservers, and click the green ✓.
4. Namecheap says this can take **up to 24 hours** (rarely longer). Cloudflare emails you when the zone becomes **Active**.

Domain registration privacy stays on at Namecheap; moving DNS doesn't change WHOIS privacy.

### 7. Attach the domain to the Pages project

1. **Workers & Pages** → `shesoffline` → **Custom domains** → **Set up a custom domain**.
2. Enter `shesoffline.xyz` → **Continue** → confirm. Cloudflare creates the DNS record for you.
3. **Optional `www` → apex redirect.** `_redirects` can't redirect by hostname, so use Cloudflare's rules (free):
   - **DNS** → add a record: type **A**, name `www`, IPv4 `192.0.2.1` (a placeholder; the redirect answers before it's used), **Proxied** (orange cloud).
   - **Rules** → **Redirect Rules** → **Create rule** → template **"Redirect from WWW to root"**, status **301**, preserve the query string (so `utm_*` survives). Alternatively, use **Bulk Redirects** with source `www.shesoffline.xyz`, target `https://shesoffline.xyz`, **301**, and "Preserve query string", "Subpath matching" and "Preserve path suffix" ticked.
4. **SSL/TLS** → set the encryption mode to **Full (strict)** and turn on **Always Use HTTPS** under **Edge Certificates**.

### 8. Verify HTTPS and DNS

```bash
dig NS shesoffline.xyz +short          # → your two *.ns.cloudflare.com nameservers
dig shesoffline.xyz +short             # → Cloudflare IPs
curl -sI https://shesoffline.xyz/ | head -20          # 200, plus content-security-policy etc.
curl -sI https://shesoffline.xyz/wishlist | head -3   # 200, no redirect
curl -sI https://shesoffline.xyz/nope | head -1       # 404
curl -sI "https://www.shesoffline.xyz/gifts?utm_source=test" | grep -i location
                                       # → https://shesoffline.xyz/gifts?utm_source=test
```

Then:

- Open the site in a browser and check the padlock.
- Paste a page link into https://securityheaders.com.
- Check social previews with the Facebook Sharing Debugger (https://developers.facebook.com/tools/debug/) and by sending yourself the link in an Instagram DM.

## Privacy and security

- **No data collection.** There are no forms, accounts, cookies, local storage or checkout. Analytics is off by default and cookieless when enabled.
- **No secrets.** There are no API keys and no `VITE_*` environment variables. Anything in client config is public, so keep it that way.
- **Security headers** are generated into `dist/_headers` from `build/headers.ts`:
  - a strict **Content-Security-Policy**: only this origin, no inline scripts, no framing, and the analytics endpoint only when enabled
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - a `Permissions-Policy` that turns off camera, microphone, geolocation, payment and similar features
  - `Cross-Origin-Opener-Policy`
  - `Strict-Transport-Security`

  `npm run preview` and the browser tests enforce the same CSP, so a change that would break production fails locally first. If you turn on Cloudflare Web Analytics' automatic injection, its script will be blocked by the CSP. Use Plausible as described, or add its domains to `build/headers.ts`.

- **External links** go through `safeExternalUrl()` (only `https://`) and open in the same tab, with `rel="external noopener"`. The referrer policy shares only `https://shesoffline.xyz/` with destinations.
- **Every visitor sees the same content**, whatever their user agent, referrer or platform. There is no cloaking, no crawler-specific content and no deceptive redirects, and a test checks this.
- **Search indexing** is **off** by default (`indexing: false` in `src/config/site.ts`). Every page then sends `<meta name="robots" content="noindex">` and `X-Robots-Tag: noindex`, and no sitemap is generated. Set it to `true` to be listed in search engines; a sitemap is then generated and linked from `robots.txt`.

  **noindex is not privacy.** It asks search engines not to list the site, but the site is still public: anyone with the link can open it, link previews still work, and platforms such as Instagram/Meta can still fetch and review it. `robots.txt` intentionally allows crawling, because a crawler that's blocked can't see the noindex instruction.

- **No source maps** are published. Set `SOURCEMAP=true` for a local debugging build only.
- **Photos:** use the EXIF/GPS-stripping workflow above, and check the frame for identifying details.
- Nothing on this site guarantees compliance with Meta's or any platform's policies, or uninterrupted distribution on Instagram. Keep the content non-explicit and the links honestly labelled, as they are now.

## Launch checklist

Content and assets:

- [ ] A real product photo for each wishlist item (and optionally a dedicated My Private World photo), via `npm run images`, with alt text written
- [ ] Each photo checked for identifying details (addresses, landmarks, plates, reflections)
- [ ] Copy in `src/config/content.ts` reviewed in Harmony's voice; no legal name, location, workplace or family details
- [ ] Social preview image decided (typographic default or a photo) and checked in the Facebook Sharing Debugger

Links and providers:

- [ ] Instagram URL and handle set
- [ ] OnlyFans URL set, and the 18+ notice wording reviewed
- [ ] Throne wishlist URL and per-item URLs set; prices match
- [ ] Monetary gifting provider chosen, **its terms confirmed to allow this use**, and the URL set; amount links only if the provider supports them
- [ ] Creator email set (a dedicated inbox, e.g. Cloudflare Email Routing)

Legal, privacy and analytics:

- [ ] Privacy & terms text reviewed (ideally by a qualified adviser), then `legalStatus.reviewed: true` and `lastUpdated` set in `src/config/legal.ts`
- [ ] Analytics decision made (none, or Plausible configured with its goals and properties)
- [ ] Indexing decision made (`indexing` true or false)

Deploy:

- [ ] `npm run check` passes
- [ ] GitHub repository is **private**; Cloudflare Pages connected; `NODE_VERSION` set
- [ ] Domain active on Cloudflare; custom domain attached; **Full (strict)** and **Always Use HTTPS** on; `www` redirect added (optional)
- [ ] The `curl` checks in step 8 pass
- [ ] Tested on a real phone from the Instagram bio link, a Story link and a DM, in both Safari and Chrome

## Technical decisions

| Decision                                            | Why                                                                                                  |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Static SPA plus per-route HTML generated at build   | Page-specific link previews and real 404s without SSR or a runtime                                   |
| `wishlist.html` rather than `wishlist/index.html`   | Cloudflare serves `.html` files at clean URLs; directory indexes would add a trailing-slash redirect |
| Self-hosted variable fonts (`@fontsource-variable`) | No third-party requests (privacy, CSP) and faster first paint                                        |
| Attribution kept in the URL, not in storage         | UTM survives internal navigation with no cookies and no consent banner                               |
| Plausible via its Events API (no script tag)        | Cookieless, simpler CSP (`connect-src` only), and no third-party JavaScript on the page              |
| Same-tab external links                             | Popups and `target="_blank"` misbehave in Instagram's in-app browser                                 |
| Native `<dialog>` for the mobile menu               | Built-in focus trapping, Escape handling and an inert background                                     |
| No entrance animations                              | Content is visible the moment the page loads, which matters on slow in-app connections               |
| Unfinished features hidden, previewed locally       | Visitors never see placeholders, fake products or controls that lead nowhere                         |
| TypeScript 6.0 (not 7)                              | `typescript-eslint` does not support TypeScript 7 yet                                                |
| Vite's preview enforces the CSP                     | Policy regressions surface in local and browser tests                                                |
