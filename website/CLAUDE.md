# CLAUDE.md: She's Offline

The personal creator website for Harmony at https://shesoffline.xyz. It is a static React SPA hosted on Cloudflare: a simple, mobile-first landing page that takes Instagram visitors to four destinations (My Private World → OnlyFans, Spoil Me → wishlist, Make My Day → gifting provider, Shop My Style → affiliate links in `src/config/style.ts`). See README.md for setup, deployment and the launch checklist.

## Repository layout

- The Git root is the parent folder `ShesOffline/`. Its `.gitignore` tracks **only** `website/`, because the parent folder holds personal photos and videos that must never be committed. Don't change that ignore rule, and don't move or `git add` anything outside `website/`.
- Deployed as a Cloudflare **Worker** with static assets (Workers Builds): Root directory `website`, build command `npm run build`, deploy command `npx wrangler deploy`, configured by `wrangler.jsonc` (serves `dist/`).

## Commands

`npm run dev`, `npm run dev:preview` (shows unfinished features), `npm run build`, `npm test`, `npm run test:e2e` and `npm run check` (runs everything). **Run `npm run check` before calling any change done.** It runs typecheck, lint, Prettier, Vitest, and a production build plus Playwright (WebKit and Chromium, viewports 375–1440).

## Architecture

- `src/config/*` is the **only** place content, links, gifts, images, feature flags, analytics and indexing are defined. Pages read config; they never hard-code copy or URLs. Gifts are added, removed or reordered in `gifts.ts` with no component changes.
- `src/config/features.ts` decides what is public. The four destinations and their pages are always shown; a provider button whose URL is missing is rendered as a disabled `DisabledAction` (or a disabled "Coming soon" on a wishlist card) and links nowhere. `/legal` is published only after owner review; `src/config/preview.ts` (`VITE_PREVIEW_UNFINISHED=true`, `npm run dev:preview`) shows it before then. **Never fabricate links, and don't remove navigation, pages, photos or content without the owner's approval.**
- `src/config/routes.ts` is the single source for page titles, descriptions and enabled routes, used by the app and by the build.
- `build/site-plugin.ts` writes `<route>.html` for each enabled route, with page-specific meta, plus `404.html`, `robots.txt`, an optional `sitemap.xml`, and `_headers` (CSP and security headers from `build/headers.ts`). Files in `src/config/` and `build/` are loaded by Node at build time: **use explicit `.ts` extensions in their relative imports** and keep them free of browser APIs, CSS or asset imports.
- `src/analytics/` is a provider-agnostic `track(event, props)`. Event names and props are typed in `events.ts`.
- `src/lib/` holds pure helpers, which are unit-tested.
- Layout components are in `components/layout`, reusable primitives in `components/ui`, and one component per route in `pages/`.

## Conventions

- TypeScript strict with `noUncheckedIndexedAccess`; no `any` and no non-null assertions (`!`).
- Tailwind v4 with design tokens in `src/index.css` `@theme`. Use the palette tokens (`ivory`, `champagne`, `gold`, `taupe`, `taupe-deep`, `espresso`, `ink`). Small text uses `taupe-deep` or darker, because `taupe` and `gold` fail contrast on ivory and are for large text and decoration only.
- Shared component classes are `.eyebrow`, `.button-primary`, `.button-secondary` and `.text-link`.
- Internal links use `InternalLink` (it preserves `utm_*`). External links use `ExternalLink` with a URL passed through `safeExternalUrl()` or `mailtoHref()`.
- Images use `ResponsiveImage` with an `ImageAsset` from `config/images.ts` (it needs explicit width/height and real alt text). Only above-the-fold images get `priority`.
- No inline `<script>` and no `style=""` attributes in HTML; the CSP forbids them. React `style` props are fine but unnecessary, so prefer Tailwind arbitrary values (e.g. `[animation-delay:120ms]`).
- Comments only where the logic isn't obvious. No dead code.

## Design philosophy

A luxury fashion-editorial feel: a private invitation, not a link-in-bio template or a SaaS UI. That means large photography, a serif display face (Cormorant Garamond) with a light sans (Jost), generous whitespace, hairline borders and minimal navigation. Keep it simple: an elegant personal invitation, not a corporate site, link aggregator or shop. Avoid badges, filters, heavy gradients and gratuitous animation. **No entrance animations**: photos, headings and buttons are visible immediately. Transitions are 150–250 ms and respect `prefers-reduced-motion`. Touch targets are at least 44 px. Design for mobile first, especially Instagram's in-app browser (about 390×660 usable); the desktop layout must still feel deliberate.

## Hard constraints

- **Non-explicit content only.** No explicit content or imagery is hosted here.
- **No backend, database, auth, Supabase/Firebase or payment processing** unless a future requirement truly needs one. The site must stay static.
- **Never fabricate** provider deep links, amount-specific URLs, payment APIs, or completed or successful transactions. A missing link is `null` and renders a graceful unavailable state. Analytics events are clicks or views, never conversions.
- **Same content for everyone.** No user-agent, referrer or platform-specific behaviour, link cloaking, crawler-specific content or deceptive redirects.
- **External links open in the same tab** (no `target="_blank"` or popups, because of Instagram's in-app browser) and must clearly state their destination. The OnlyFans link must be labelled as OnlyFans and paired with the 18+ notice.
- **Affiliate links** on Shop My Style always sit beneath the commission disclosure; never remove or weaken it.
- **Gifts are voluntary.** Never promise content, services or anything else in exchange.
- **Privacy.** Never add Harmony's legal name, address, location, workplace or family details. Never send names, emails, Instagram usernames, payment data, full referrer URLs or non-UTM query parameters to analytics. No cookies or storage. No Meta Pixel or ad trackers. No secrets in client code or `VITE_*` variables.
- **No scraped photographs.** Use only local placeholders or photos the owner supplies, processed with `npm run images` (which strips EXIF and GPS).
- **Privacy & terms** (`/legal`) is generated from config (`src/config/legal.ts`) and published only after the owner sets `reviewed` and `lastUpdated`. Describe only what the site actually does. Don't invent a legal entity, address, email or jurisdiction, and never publish placeholder text.
- **Don't deploy, change DNS, create accounts or purchase anything** without the owner's explicit approval.
