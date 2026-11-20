# Desi Chaap Di Hatti — Website

The official website for **Desi Chaap Di Hatti™**: authentic Delhi-style soya chaap, born in
Morabadi, Ranchi, now with 40+ franchise outlets across 7+ states.

Built with React 19, TypeScript, Vite 8, Tailwind CSS 4 and React Router 8.

---

## Contents

- [Quick start](#quick-start)
- [Scripts](#scripts)
- [Environment variables](#environment-variables)
- [Project structure](#project-structure)
- [Architecture notes](#architecture-notes)
- [Design system](#design-system)
- [Updating content](#updating-content)
- [Franchise enquiry API](#franchise-enquiry-api)
- [Deployment](#deployment)
- [Quality checks](#quality-checks)
- [Known limitations](#known-limitations)

---

## Quick start

Requirements: **Node.js 22.22 or newer** (`node -v`) and npm 10+.

```bash
npm install
cp .env.example .env      # optional — sensible defaults are built in
npm run dev               # http://localhost:5173
```

## Scripts

| Command                | What it does                                                   |
| ---------------------- | -------------------------------------------------------------- |
| `npm run dev`          | Start the Vite dev server with hot reload                      |
| `npm run build`        | Type-check (`tsc -b`) and build the production site to `dist/` |
| `npm run preview`      | Serve the production build at http://localhost:4173            |
| `npm run typecheck`    | TypeScript only                                                |
| `npm run lint`         | ESLint (`npm run lint:fix` to auto-fix)                        |
| `npm run format`       | Prettier, including Tailwind class sorting                     |
| `npm run format:check` | Prettier in check mode (for CI)                                |

## Environment variables

All variables are **optional**. Copy `.env.example` to `.env` (or set them in your host's
dashboard) and rebuild.

| Variable               | Default                        | Purpose                                                                   |
| ---------------------- | ------------------------------ | ------------------------------------------------------------------------- |
| `VITE_SITE_URL`        | `https://desichaapdihatti.com` | Canonical URLs, Open Graph tags and structured data                       |
| `VITE_API_BASE_URL`    | _(empty)_                      | Backend for franchise enquiries. Empty → enquiries are sent via WhatsApp  |
| `VITE_WHATSAPP_NUMBER` | `916207121035`                 | WhatsApp number for pre-filled enquiries (digits only, with country code) |
| `VITE_GOOGLE_MAPS_URL` | Google Maps link to Morabadi   | “Get directions” link for the main branch                                 |
| `VITE_FACEBOOK_URL`    | _(empty)_                      | Official Facebook page. Facebook buttons stay hidden until this is set    |
| `VITE_YOUTUBE_URL`     | Customer-review video          | YouTube channel used by the YouTube buttons                               |

> ⚠️ **Every `VITE_` variable is compiled into the public JavaScript bundle.** Never put API
> keys, tokens, passwords or database credentials in them. Secrets belong on the backend.

## Project structure

```text
├── public/                     Static files served as-is
│   ├── images/
│   │   ├── branding/           Logo, app icons, OG image, founder & partner photos
│   │   ├── categories/         Square crops for menu category cards
│   │   ├── food/               Dish photography (WebP)
│   │   └── gallery/            Gallery and reviewer images
│   ├── .htaccess               SPA fallback for Apache/LiteSpeed (Hostinger)
│   ├── _redirects              SPA fallback for Netlify
│   ├── favicon.svg, robots.txt, sitemap.xml, site.webmanifest
├── src/
│   ├── app/                    App shell: App.tsx, router.tsx, providers.tsx
│   ├── assets/icons/           Brand SVG icons (Instagram, WhatsApp, Google)
│   ├── components/
│   │   ├── common/             Button, Container, SectionHeading, PageHero, Reveal, states…
│   │   ├── layout/             AnnouncementBar, Navbar, MobileNavigation, MobileActionBar, SocialDock, Footer, PageLayout
│   │   ├── home/               One component per homepage section
│   │   ├── menu/               CategoryShowcase (one block per menu category)
│   │   ├── locations/          OutletCard, StatesList, MapEmbed
│   │   ├── forms/              FranchiseEnquiryForm + field helpers
│   │   └── seo/                Seo (per-page meta) and StructuredData (JSON-LD)
│   ├── pages/                  One component per route
│   ├── data/                   All business content (menu, categories, locations, reviews…)
│   ├── hooks/                  useMediaQuery
│   ├── services/               apiClient (axios) and enquiryService
│   ├── schemas/                Zod validation schemas
│   ├── types/                  Shared TypeScript types
│   ├── utils/                  cn(), constants (contact details, links), SEO helpers
│   ├── styles/animations.css   Keyframes not convenient in Tailwind
│   ├── index.css               Tailwind import + design tokens (@theme)
│   └── main.tsx                Entry point
├── vercel.json                 SPA fallback for Vercel
└── eslint.config.js, .prettierrc, tsconfig*.json, vite.config.ts
```

The `@/` import alias maps to `src/`.

## Architecture notes

- **Routing** — `src/app/router.tsx` uses React Router's data router. The home page is bundled
  up front; every other page is code-split with the route `lazy` API, so the router finishes
  loading a page before it navigates (hash links like `/franchise#enquiry` scroll correctly).
  `ScrollRestoration` handles scroll position on navigation and back/forward.
- **No global state library.** State is local to the components that use it (hero dish
  switcher, Connect menu, video reel, form).
- **Menu shows categories only.** By design, the public Menu page lists the eight categories
  (photo, description, dish count) and sends visitors to order online, without listing every
  dish. The full menu stays in `src/data/menu.ts` as the source of truth for counts.
- **Content is data, not JSX.** Business details (phone, email, links) are in
  `src/utils/constants.ts`; the menu, locations, reviews, story and gallery are in `src/data/`.
- **SEO** — React 19 hoists the `<title>`, `<meta>` and `<link rel="canonical">` rendered by
  `<Seo>` into `<head>`. The home page also outputs schema.org `Restaurant` JSON-LD.
  `public/sitemap.xml` lists every route.
- **Privacy-friendly embeds** — Google Maps and YouTube load only when the visitor clicks
  them. There are no analytics or advertising trackers.
- **Accessibility** — skip link, landmark regions, visible focus styles, labelled controls,
  `aria-invalid`/`aria-describedby` on form errors, focus moves to the first invalid field,
  the mobile menu closes on Escape and returns focus to the menu button, and all animation respects
  `prefers-reduced-motion`.

## Design system

The "Tandoor Glow" design language: warm orange → turmeric-yellow gradients, soft glowing
shadows, cream backgrounds and espresso-brown text. Tokens are defined once in
`src/index.css` under `@theme`, and Tailwind generates utilities from them.

| Token group | Examples                                                                           |
| ----------- | ---------------------------------------------------------------------------------- |
| Colours     | `orange-50…800`, `yellow-100…600`, `cream-50…300`, `ink-950…300`, `leaf-600`       |
| Gradient    | `bg-flame` (orange → yellow fill), `.text-flame` (gradient text)                   |
| Typography  | `font-display` (Plus Jakarta Sans) for headings, `font-sans` (Inter) for body text |
| Radii       | `rounded-card` (1.75rem), `rounded-pill`                                           |
| Shadows     | `shadow-warm`, `shadow-warm-lg`, `shadow-glow`, `shadow-soft`, `shadow-lift`       |
| Components  | `.eyebrow` / `.eyebrow-light` labels, `.card-warm` + `.card-warm-hover` cards      |
| Containers  | `max-w-site` (78rem), `max-w-prose` (44rem)                                        |
| Breakpoints | Tailwind defaults plus `xs` (375px)                                                |
| Motion      | `ease-out-soft`, `ease-spring`; keyframes in `src/styles/animations.css`           |

Buttons are gradient pills with a glow. A light sweeps across them on hover, the trailing
icon nudges forward, and they press in softly on click. There are seven variants (`primary`,
`primary-on-dark`, `yellow`, `dark`, `outline`, `outline-light`, `ghost`) and three sizes.
`<Button to="/menu">` renders a router link, `<Button href="https://…">` an external link
that opens in a new tab, and anything else a `<button>`.

**Interactive pieces:** a hero dish switcher (auto-rotates until touched), count-up stats, a
scrolling dish ticker, a floating **Connect** button that fans out WhatsApp, Call, Instagram,
YouTube and Facebook, and a reel-style video review carousel. All animation is switched off
for visitors who prefer reduced motion.

## Updating content

| To change…                           | Edit                                                               |
| ------------------------------------ | ------------------------------------------------------------------ |
| Phone, email, WhatsApp, socials      | `src/utils/constants.ts`                                           |
| Menu items (drives dish counts)      | `src/data/menu.ts`                                                 |
| Category names, taglines, photos     | `src/data/categories.ts`                                           |
| Homepage “signature” dishes          | `featuredDishes` in `src/data/menu.ts`                             |
| Outlets and live states              | `src/data/locations.ts`                                            |
| Delivery platforms                   | `src/data/orderingPlatforms.ts`                                    |
| Google review quotes                 | `src/data/testimonials.ts`                                         |
| **Video reviews / reels**            | `src/data/videoReviews.ts` (paste YouTube links)                   |
| Social buttons                       | `src/data/socialLinks.ts`, `VITE_FACEBOOK_URL`, `VITE_YOUTUBE_URL` |
| Founder letter, milestones, partners | `src/data/story.ts`                                                |
| Gallery                              | `src/data/gallery.ts`                                              |
| Legal “last updated” date            | `LEGAL_LAST_UPDATED` in `src/utils/constants.ts`                   |

When you add a new route, also add it to `public/sitemap.xml`.

**Images:** put new photos in `public/images/…` as WebP, roughly 1000px wide, under 150 KB.

**Menu transcription notes.** The menu was transcribed in full from the previous site (172
unique dishes). Obvious typos were corrected (“Aalu/Aaloo” → “Aloo”, “Chowmin” → “Chowmein”,
“Shezwan” → “Schezwan”, “Stuff Mushroom” → “Stuffed Mushroom”, “Noodles Spring Roll Roll” →
“Noodles Spring Roll”, “Laccha” under Naan → “Laccha Naan”). A duplicate “Veg Peri Peri Momo”
under Fried Momos was removed. Prices were not on the previous site and are intentionally not
shown.

## Franchise enquiry API

The franchise form validates input on the client with Zod (`src/schemas/franchiseEnquirySchema.ts`).
What happens on submit depends on `VITE_API_BASE_URL`:

- **Not set (default):** the site builds a pre-filled WhatsApp message to
  `VITE_WHATSAPP_NUMBER` and shows a **Send on WhatsApp** button. No backend is needed, and
  nothing is sent until the visitor taps Send in WhatsApp.
- **Set:** the site sends a POST request to `${VITE_API_BASE_URL}/franchise-enquiries`.

### Contract

```http
POST /franchise-enquiries
Content-Type: application/json
```

```json
{
  "fullName": "Asha Verma",
  "phone": "+919876543210",
  "whatsapp": "+919876543210",
  "email": "asha@example.com",
  "city": "Kanke Road, Ranchi",
  "state": "Jharkhand",
  "message": "I have a 400 sq ft shop near the college.",
  "source": "website",
  "submittedAt": "2026-10-26T09:30:00.000Z"
}
```

`email` and `message` may be `null`. Phone numbers are normalised to `+91XXXXXXXXXX`.

| Response                              | Site behaviour                                        |
| ------------------------------------- | ----------------------------------------------------- |
| `2xx` with optional `{ "id": "…" }`   | Thank-you message (shows the reference id if present) |
| `4xx` with `{ "message": "…" }`       | Shows that message to the visitor                     |
| `429`                                 | “Too many attempts” message                           |
| `5xx`, timeout (15s) or network error | Generic error, with phone and Google Form fallbacks   |

### What the backend must do

1. **Allow CORS** from the site's origin (for example `https://desichaapdihatti.com`) for
   `POST` requests with `Content-Type: application/json`.
2. **Validate again on the server.** Client-side validation can be bypassed.
3. **Rate-limit** by IP and reject non-empty honeypot data. The form includes a hidden
   `company` field. The client blocks submission when it is filled, so the field itself is
   never sent.
4. **Notify the team**, for example by email to info@desichaapdihatti.com, a Google Sheet, or
   a CRM. Keep any credentials server-side.
5. Keep handling consistent with the Privacy Policy (`src/pages/PrivacyPolicyPage.tsx`).
   The policy text switches automatically when an API is configured.

Any serverless platform works, such as Cloudflare Workers, Vercel/Netlify Functions, Google
Apps Script, or a small Express app.

## Deployment

The build output is a static site in `dist/`. Because it is a single-page app, the host must
serve `index.html` for unknown paths so that `/menu` and other routes work when someone
refreshes the page or opens a link directly. Fallback configs for common hosts are included.

### Hostinger / Apache / LiteSpeed (current host)

```bash
npm ci
npm run build
```

Upload the **contents** of `dist/` to `public_html/`, including the hidden `.htaccess` file,
using hPanel File Manager or FTP. `.htaccess` handles the SPA fallback and sets cache
headers.

### Netlify

Build command `npm run build`, publish directory `dist`. `public/_redirects` is copied into
the build automatically.

### Vercel

Framework preset **Vite**. The root `vercel.json` rewrites unknown paths to `index.html`.

### Nginx

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

### Before go-live

- Set `VITE_SITE_URL` if the domain changes. Also update `public/robots.txt` and
  `public/sitemap.xml`, which are static files.
- Optionally deploy the enquiry backend and set `VITE_API_BASE_URL`.
- Have the Privacy Policy and Terms reviewed by the business or its legal partner.

## Quality checks

```bash
npm run typecheck && npm run lint && npm run format:check && npm run build
```

## Known limitations

- **Single verified outlet address.** Only the Morabadi flagship has a published address.
  The previous site listed Bhagalpur and Bhilai outlets in its source code but hid them, so
  they are not shown here. To add outlets, append them to `outlets` in
  `src/data/locations.ts`.
- **Swiggy link.** It is carried over from the previous site. Its URL slug refers to a
  “Tetartoli, Lalpur” listing, not Morabadi, so confirm it is the intended outlet.
- **Opening hours** were not published on the previous site and are not shown.
- **Facebook** — no official page could be verified, so Facebook buttons are hidden until
  `VITE_FACEBOOK_URL` is set. The YouTube buttons link to a food vlogger's review video until
  `VITE_YOUTUBE_URL` is set to the brand's own channel.
- **Menu prices** are not shown (see above).
