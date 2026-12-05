## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Google Site Name & SERP Branding Rules

Whenever updating site metadata, `Layout.astro`, or JSON-LD schemas:
- **`WebSite` Schema**: Set `name` to `"Whispering Pines Resort"`. Provide an `alternateName` array containing `["Whispering Pines Resort by Casa De Bello Mukteshwar Road", "Whispering pines resort by casa de bello Mukteshwar road", "Whispering Pines Resort by Casa De Bello - Near Mukteshwar", "Whispering Pines Resort by Casa De Bello", "Whispering Pines Resort Mukteshwar", "Whispering Pines Resort near Mukteshwar", "Whispering Pines by Casa De Bello", "Casa De Bello - Whispering Pines Mukteshwar Road", "Casa De bello - Whsipering pines Mukteshwar Road", "Casa De Bello Mukteshwar - ramgarh", "Casa De Bello Mukteshwar - Ramgarh"]`.
- **OpenGraph `og:site_name`**: Ensure `<meta property="og:site_name" content="Whispering Pines Resort by Casa De Bello Mukteshwar Road" />` is declared in `Layout.astro`.
- **Primary Address Format**: Always format the official property address as `"Malla Ramgarh, Bhowali-Ramgarh-Mukteshwar Rd, Mukteshwar, Nainital, Uttarakhand 263137"`.

## Google Business Profile (GBP) & NAP Standards

Whenever updating contact details, footer components, or local schemas:
- **Official Entity / GMB Name**: Set to `"Whispering Pines Resort by Casa De Bello Mukteshwar Road"` (with exact GMB casing `"Whispering pines resort by casa de bello Mukteshwar road"` included in `alternateName`).
- **Primary Address Format**: Always format as `"Malla Ramgarh, Bhowali-Ramgarh-Mukteshwar Rd, Mukteshwar, Nainital, Uttarakhand 263137"`.
- **Primary Phone Format**: Display `"075050 29696"` (with optional `(+91 75050 29696)` international notation), click-to-call `href="tel:+917505029696"`, and WhatsApp `https://wa.me/917505029696`.
- **Google Maps CID Link (No Shortlinks)**: Always reference `https://maps.google.com/?cid=8386667112972057918` in footer address links, component links, and JSON-LD `hasMap`. NEVER use `maps.app.goo.gl` shortlinks anywhere in the codebase to avoid breaking Google Knowledge Graph entity reconciliation.
- **Google Travel Entity**: Maintain link `https://www.google.com/travel/hotels/entity/ChgIvvqZseCp27F0GgwvZy8xaGR6ejNrcDcQAQ`.

## Generative Engine Optimization (GEO) & AI Discovery Standards

Whenever updating site layout, documentation, or robots directives:
- **LLM Knowledge Base Link**: Ensure `<link rel="alternate" type="text/markdown" href="/llms.txt" title="Whispering Pines Resort LLM Knowledge Base" />` is declared in `<head>` via `Layout.astro`.
- **AI Crawler Allowances in `public/robots.txt`**: Explicitly allow leading AI search engines (`GPTBot`, `ChatGPT-User`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `cohere-ai`). Block scraping data-harvesters (`Bytespider`, `CCBot`).
- **Synchronized LLM Data**: Keep `public/llms.txt` and `public/llms-full.txt` up-to-date with new landing pages, amenities, room configurations, and direct-booking channels.

## Astro Head Slot Scoping Rules

When injecting JSON-LD schemas, preloads, or custom scripts into page templates:
- **Top-Level `<Fragment slot="head">`**: Always place `<Fragment slot="head">` directly as an immediate child of the `<Layout>` component.
- **Never Nest Slots Inside Child Elements**: Never put `<script slot="head">` or `<link slot="head">` inside nested `<div>` or child wrapper blocks, as Astro will fail to route them to `<head>` and will instead render them in `<body>`.

## Core Brand USP & Strategic Positioning Rules

Whenever drafting page copy, meta tags, schemas, or hero sections:
- **Core USP — 180° Himalayan View From ALL Rooms**: The primary signature differentiator of Whispering Pines Resort is that **every single room and balcony** commands a direct, unobstructed 180° panoramic view of the Nanda Devi and Trishul Himalayan snow peaks. Never imply only select rooms have the view.
- **Leisure, Relaxation & Pure Unwinding First**: People travel to Whispering Pines for peace, crisp mountain air, slow living, and relaxation away from city stress. Do NOT make internet speed or workcation tech the headline hook. Wi-Fi is an ambient background convenience, not the primary reason to visit.
- **Great Variety of Delicious Food**: Champion the resort's culinary offerings: authentic regional Kumaoni cuisine, diverse multi-cuisine comfort menus, fresh farm-to-table organic ingredients, and nightly bonfires with live barbecue setups.
- **Unique Mountain Location**: Celebrate Malla Ramgarh's peaceful fruit bowl orchards (peaches, plums, apples, apricots) and tranquil pine ridge setting.

## Target Customer Personas & Feeder Corridors

Whenever designing landing pages, writing travel guides, or updating navigation/footer silos:
- **Target Personas**:
  - **Urban Families & Multi-Gen Groups**: Emphasize 3-BHK Alpine Villa (10 Pax), heated living quarters, and 180° Nanda Devi views from all bedrooms.
  - **Couples & Relaxation Seekers**: Highlight serene privacy, romantic sunrise peak views from bed, rich food variety, and starlit bonfire dinners.
  - **Leisure & Wellness Travelers**: Focus on slow living, crisp mountain air, orchard walks, pine forest tranquility, and unwinding.
  - **Pet Owners**: Highlight private enclosed orchard lawns and pet-welcoming cottage rooms.
  - **Weekend Escapes**: Target 6.5–7.5 hour drive searches from Delhi NCR.
  - **Zero Third-Party Brands (5 Dec 2026 Ads Compliance)**: NEVER mention any former or third-party hotel brand anywhere on site, URLs, redirects, schema, `llms.txt`, metadata, or ads.
- **Primary Drive-To Corridor (6–8h)**: Delhi/South Delhi, Gurugram, Noida, Ghaziabad, Faridabad, Meerut, Agra, Lucknow, Kanpur, Chandigarh.
- **Secondary Metro Hubs**: Mumbai, Bengaluru, Kolkata, Pune, Ahmedabad, Surat (connecting via Pantnagar Airport PGH, IGI Airport DEL, Kathgodam KGM).
- **Distance & Transit Matrix**: Maintain verified route data in `src/data/transitMatrix.ts` and embed `DistanceTransitMatrix.astro` across location-sensitive landing pages.

## IndexNow & Instant Indexing Rules

- **Dual-Endpoint IndexNow Protocol**: Automated post-build submission in `astro.config.mjs` (`indexNowIntegration()`) and the standalone CLI tool (`scripts/submit-indexnow.mjs`) dispatches concurrently to both:
  1. Central Gateway: `https://api.indexnow.org/indexnow` (Bing, Yandex, Seznam, Naver)
  2. Bing Direct: `https://www.bing.com/indexnow`
- **On-Demand Single URL Re-Crawl**: Run `npm run indexnow [optional-url]` to immediately notify search engines of newly published or updated content without needing a full production build.
- **Primary XML Sitemaps**: Maintain references to `sitemap.xml`, `sitemap-index.xml`, `sitemap-website.xml`, and `sitemap-blog.xml` in `public/robots.txt`.
- **Sitemap Synchronization**: When adding a new core landing page, register it in `public/sitemap-website.xml`. When adding a new blog article, register it in `public/sitemap-blog.xml`.

## Blog Publishing & Synchronized Registry Rules

Whenever publishing a new blog article or travel guide:
1. **Page Creation**: Place the page at `src/pages/blog/<slug>.astro`. Always include:
   - Full JSON-LD schemas (`WebSite`, `BlogPosting`, `Resort`, `FAQPage`).
   - LCP hero image preload tag in `<Fragment slot="head">` with `fetchpriority="high"`.
   - Verified Host E-E-A-T banner (`Gaurav Pandey, Managing Director & Founder`).
   - Mid-article and sticky WhatsApp direct-booking CRO conversion cards.
2. **Data Registry**: Add the post object to `src/data/blogPosts.tsx` (`BLOG_POSTS` array) with unique `id`, `slug`, `customUrl`, `title`, `excerpt`, `date`, and `imageUrl`.
3. **Sitemap**: Add the new page entry to `public/sitemap-blog.xml` with current `<lastmod>` and `<priority>1.0</priority>`.
4. **LLM Knowledge Base**: Register the new article in `public/llms.txt`.
5. **Google Docs Ingestion**: When given a Google Doc URL, fetch raw content via `https://docs.google.com/document/d/<DOC_ID>/export?format=txt`.

## Google "Add to Preferred Sources" Standards

- Domain: `whisperingpinesresort.in`
- Preferred source elements must be maintained in:
  - `src/layouts/Layout.astro` (head script & preconnects)
  - `src/components/FooterSection.astro` & `src/components/FooterSection.tsx` (brand footer column)
  - `src/components/Navbar.tsx` (mobile menu drawer)

## Image Rendering & SSR Standards

Whenever creating or modifying image components, galleries, or Astro islands:
- **Native Browser Lazy Loading**: Always render `<img>` tags directly into the SSR HTML output. Never suppress `<img>` tags during SSR using client-only `isInView` state guards, and never hide images behind JavaScript `onLoad` opacity transitions (`opacity-0` race conditions when cached by the browser).
- **Decoupled Container & Image Styling**: When using `LazyImage` or wrapper components, pass container layout classes to `className` (e.g. `w-full h-full`) and image styling to `imgClassName` (e.g. `w-full h-full object-cover transition-transform group-hover:scale-105`).
- **Interactive Overlays**: Always add `pointer-events-none` to color tints, hover overlays, or gradient masks on top of images so they do not obstruct clicks, taps, or modal triggers.

## Content Security Policy (CSP) & Cache Invariants

Whenever updating `public/.htaccess` or `public/_headers`:
- **Measurement Directives Invariant**: Never restrict `connect-src` or `script-src` without including:
  - Google Ads (`*.googleadservices.com`, `googleads.g.doubleclick.net`, `*.doubleclick.net`, `stats.g.doubleclick.net`)
  - Google Tag Assistant (`tagmanager.google.com`, `*.googletagmanager.com`)
  - Google endpoints (`www.google.com`, `*.google.com`, `www.google.co.in`, `*.google.co.in`)
  - **Google Website Call Metrics & Static Assets (`https://www.gstatic.com`, `https://*.gstatic.com`)**: Required for Google Ads dynamic telephone call tracking (`wcm/loader.js`). Missing this results in `script-src-elem` CSP blocks and breaks phone call conversion reporting.
- **HTML Cache Revalidation Invariant**: Always ensure `text/html` has `max-age=0, no-cache, no-store, must-revalidate`. Never allow global `ExpiresDefault` to apply 30-day caching to HTML files, ensuring that new deployments and header updates take effect without edge CDN lag.
- **Dual-Header Synchronization**: Maintain exact 1-to-1 directive parity between `public/.htaccess` and `public/_headers`.

## Header Navigation & Menu Architecture Standards

Whenever refactoring or adding links to header navigation:
- **Desktop Nav Simplicity (Maximum 5 Links)**: Keep the desktop navigation row clean, airy, and uncluttered (`space-x-4 lg:space-x-7`). Restrict visible desktop links to a maximum of 5 high-intent anchors (e.g. `Stay & Villas`, `Amenities`, `Gallery`, `VIP Privileges`, `Contact`).
- **Direct VIP Booking Callout**: Use a dedicated, styled anchor for direct privileges (e.g. `VIP Privileges` linking to `/book-now/`) with subtle visual accent (gold pulse badge, custom padding) and fire `trackAdsConversion("generate_lead", "booking", "nav_vip_privileges")` on click.
- **Drawer Depth for Informational Content**: House secondary brand pages (`About Us`, `Reviews`, external brand sister sites) exclusively within the responsive mobile slide-out drawer rather than crowding the main desktop header bar.

## Direct Booking & WhatsApp CRO Standards

Whenever designing or refactoring direct booking pages, room cards, or conversion CTAs:
- **WhatsApp Visual Dominance**: All primary direct booking buttons must use authentic WhatsApp green (`#25D366` hover `#1EBE5D`), an animated concentric pulse ring, and explicit direct saving microcopy (*"Save up to 20% direct • ⚡ < 5m reply"*; never a fixed or flat percentage).
- **Multi-Viewport Availability**:
  - **Desktop**: Maintain the persistent floating WhatsApp concierge pill at `bottom-6 right-6 z-50 hidden md:flex`.
  - **Mobile**: Maintain the mobile sticky bottom bar with WhatsApp highlighted as the hero CTA.
  - **Pre-Header**: Include a 1-click WhatsApp Concierge pill in the top resident privilege ribbon beside `{RESORT_PHONE_DISPLAY}`.
- **Dynamic Payload Synchronization**: Ensure the client-side JavaScript calculator updates the pre-filled WhatsApp message payload across `#btn-whatsapp-submit`, `#mobile-sticky-whatsapp`, and `#desktop-floating-whatsapp` simultaneously.
- **Conversion Measurement Invariant**: Every WhatsApp CTA click must fire `generate_lead` / `trackAdsConversion` to Google Ads and Google Tag Manager.
- **Google Ads Conversion Mapping Standards**:
  - **Account ID**: `AW-18455442099`. Conversions are fired **only by GTM-PL8FVLPX tags**, never by site code (no `gtag('event','conversion')` calls — verified 26 Nov 2026 that the old code-side calls used a wrong phone label and unlabelled leads).
  - **Website Call Click**: label `6IIeCM_Hw7EdELPlnuBE`, GTM tag "Click to call", trigger: link click URL contains `tel:`.
  - **WhatsApp Lead Click**: label `IVsxCI2DxaIdELPlnuBE`, GTM tag "Google Ads", triggers: link click URL contains `wa.me`, plus custom event `generate_lead` whose `event_label` is `calculator_whatsapp_submit`, `wedding_proposal_submission` or `corporate_offsite_proposal_submission` (these open WhatsApp via `window.open`, so no link click). Adding a new `window.open` WhatsApp flow means adding its `event_label` to that GTM trigger.
  - **Attribution Persistence**: Capture `gclid`, `gbraid`, `wbraid`, and UTM parameters into `sessionStorage` on landing page arrival so attribution is preserved throughout the session and injected into WhatsApp payloads.

## Google Tag Manager (GTM) & Tag Hygiene Standards

Whenever updating `<head>`, `Layout.astro`, landing page templates, or analytics integrations:
- **GTM Container Singleton Invariant**: Google Tag Manager container `GTM-PL8FVLPX` must appear **strictly once** across the entire document.
  - **`<head>` Placement**: Position the `<script>` container snippet as the **very first element** inside `<head>`, before any auxiliary scripts or stylesheets.
  - **`<body>` Placement**: Position the `<noscript>` fallback iframe **immediately after the opening `<body>` tag** with zero intervening elements.
- **Strict Prohibition of Hardcoded `gtag.js`**: NEVER insert hardcoded Google tag loaders (`https://www.googletagmanager.com/gtag/js?id=AW-...` or `id=G-...`) or hardcoded `gtag('config', 'AW-...')` calls into HTML, Astro layouts, or standalone landing pages. All Google Ads and GA4 tags are managed exclusively inside the GTM container (`GTM-PL8FVLPX`) to prevent duplicate "Container Loaded" events and double-counted conversions.
- **Decoupled Session Attribution**: The session-level attribution store (capturing `gclid`, `gbraid`, `wbraid`, and UTMs into `sessionStorage['wpr_ads_attribution']`) must execute independently without re-injecting or re-initializing Google Tag scripts.
- **Client-Side Event Dispatching**: Conversion helpers (`trackAdsConversion`, `trackBookingConversion`) push **only** to `window.dataLayer` (`window.dataLayer.push(...)`). Never add a second `gtag('event', …)` copy of the same event: GTM treats it as another `generate_lead` and fires the Google Ads tag twice (found and removed 26 Nov 2026, PR #35). GA4 receives `generate_lead` from the GTM tag "GA4 - generate_lead" (trigger: Custom Event `generate_lead`, params `event_label`, `value`, `currency`).

## Canonical Entity & Geographic Ground-Truth Invariants (AEO / GEO Fact Parity)

All copy, metadata, structured data, calculator models, and LLM text files must strictly maintain the following facts with zero deviations:
- **Canonical Address**: `Malla Ramgarh, Bhowali-Ramgarh-Mukteshwar Rd, Mukteshwar, Nainital, Uttarakhand 263137`
- **Direct Booking Offer**: "Up to 20% off direct + direct-only perks" (rates are dynamic; never "flat 25%", never "Best Rate Guaranteed" or any price guarantee). The separate 25% dining privilege at the restaurant is real.
- **Official Booking Engines**: `https://casadebello-book.whisperingpinesresort.in/` (whitelabel) / `https://whisperingpinesresort.bookingjini.in/`
- **Google Verified Rating**: `4.6★ (440 verified Google reviews)` (check the client profile before changing)
- **Total Capacity & Inventory**: `25 premium rooms` + `1 standalone 3-BHK private alpine villa` (Sleeps up to 70 residential guests; outdoor lawn events & weddings up to 100 guests)
- **Room Categories (confirmed 5 Dec 2026 — match `/book-now/` & BookingJini)**: `Deluxe Rooms with Himalayan View`, `Premium room with Himalayan view`, `Cottage Room With Himalayan View`, `Family Twin-Bed Room With Himalayan View` (never "stone cottages")
- **Wi-Fi**: Dedicated `150 Mbps Enterprise Fiber Wi-Fi` across all rooms, lawns, and desks (Never say "ambient Wi-Fi")
- **Amenities**: 2,200 sq ft Nanda Devi Lawn at 1,780m, working organic fruit orchards, wood-fired fireplaces, bonfire pits, pet-friendly lawns (**STRICT RULE [Neel, 18 Nov 2026]: The resort has NO swimming pool available. Never mention a pool in any copy, title, meta, schema, or ad.**)
- **Key Distances & Transit Times**:
  - **Kainchi Dham (Neem Karoli Baba Ashram)**: `22 km (~45 mins drive)`
  - **Bhalu Gaad Waterfall**: `16 km (~35 mins drive)`
  - **Mukteshwar Dham Temple & Chauli Ki Jali**: `25 km (~45-50 mins drive)`
  - **Nainital Mall Road**: `26 km (~55 mins drive)`
  - **Bhimtal Lake**: `26 km (~50 mins drive)`
  - **Kathgodam Railway Station (KGM)**: `43 km (~1.5 hours drive via Bhowali Rd)`
  - **Pantnagar Airport (PGH)**: `76 km (~2.5 hours drive via NH 109)`
  - **Delhi / NCR**: `~340 km (6.5 to 7.5 hours drive via NH 9)`

## Sticky Direct Booking Bar & Universal Tracking Standards

Whenever maintaining or refactoring bottom conversion bars or global tracking:
- **Sticky Bar Placement**: Ensure `<StickyDirectBookingBar />` remains mounted globally right before `</body>` in `Layout.astro`.
- **Mobile Body Padding Invariant**: The sticky bar must enforce `padding-bottom: 68px` on `document.body` for viewports under 768px (via both CSS media query and JavaScript resize handler) so sticky bars never obscure footer text or interactive links.
- **Dynamic WhatsApp Page Attribution**: The sticky WhatsApp button (`#sticky-direct-wa-btn`) must dynamically append the current `window.location.pathname` to the WhatsApp pre-filled text upon page load, allowing on-site hosts to trace which page converted the guest.
- **Universal Delegated Click Tracking**: Maintain delegated click listeners for:
  - `a[href*="wa.me"]`, `a[href*="whatsapp.com"]` -> dispatches `whatsapp_chat_click` (`lead_generation`)
  - `a[href^="tel:"]` -> dispatches `phone_call_click` (`phone_conversion`)
  - `a[href*="bookingjini.in"]`, `a[href*="/book-now"]` -> dispatches `booking_engine_click` (`ecommerce`)
  Dispatches synchronously to `window.dataLayer` only (GTM container `GTM-PL8FVLPX`), with no `gtag()` copy and no inline `onclick` attributes.

## Dynamic FAQPage Schema Standards in Layout

- **Optional `faqs` Prop**: `Layout.astro` accepts an optional `faqs?: Array<{ question: string; answer: string }>` prop and automatically renders a valid Schema.org `FAQPage` JSON-LD block inside `<head>`.
- **No Schema Duplication**: When passing `faqs` to `<Layout faqs={...}>`, never insert a manual `<script type="application/ld+json">` for `FAQPage` in child page `<Fragment slot="head">`. This prevents duplicate schema errors in Google Rich Results.

## Astro Component Editing Invariants

- **Frontmatter Delimiter Preservation**: Always preserve the opening `---` fence at line 1 of any `.astro` file when performing code edits. Omitting the opening `---` causes Vite/Astro to parse frontmatter JavaScript as JSX/HTML template, throwing fatal compiler errors (`Expected } but found :`).

## Git & Version Control Rules

- **No Auto-Commit or Auto-Push**: Do NOT perform automatic git commits or git pushes (`git commit`, `git push`). Make all code edits directly in project files and present them for review. Only commit or push to Git when explicitly requested by the user.
- **GitHub-Only Deploy (5 Dec 2026)**: Always push/merge Whispering Pines via GitHub `main` (never Hostinger MCP). Benign `Deploy to GitHub Pages` fail (`✗ 1/2`) can be ignored; only `build` matters. If Hostinger fails to clone, click **Redeploy** in hPanel, then verify live `Last-Modified`.
- **Windows PowerShell Command Chaining**: In Windows PowerShell (PS 5.1), avoid `&&` token chaining as it triggers syntax parse errors. Chain multiple terminal statements using `;` or execute them as distinct commands.

## GrowGuest standard: read first (added 2026-11-16)

1. Client profile: `D:\AI-Skills-Vault\shared-context\client-profiles\whispering-pines.md`. This is the ground truth for name, address, phone, Maps ID, rooms and offers. If the profile and the website disagree, the profile wins. Ask before changing either.
2. Project rules: the sections above in this `AGENTS.md` plus `CLAUDE.md`.
3. `STATE.md`: where the last session stopped and what is open.
4. `DESIGN.md`, then `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/SEO_MARKETING.md`, `docs/TESTING.md`.

### Facts that must never be wrong
- Name: Whispering Pines Resort by Casa De Bello
- Address: Malla Ramgarh, Bhowali-Ramgarh-Mukteshwar Rd, Mukteshwar, Nainital, Uttarakhand 263137. NEVER prefix with "House No. 23-13/4".
- Phone / WhatsApp: 075050 29696 (+91 75050 29696)
- Google Maps CID: `8386667112972057918`. Never use `maps.app.goo.gl` shortlinks.
- Booking page: https://whisperingpinesresort.in/book-now/
- Always "4-star alpine resort" (27 Nov 2026: do NOT focus on "luxury villa" in keywords, GBP descriptions, or marketing copy). NEVER "stone cottage".
- Direct saving: up to 20% (never a fixed %) · ₹0 pet fee · conference hall up to 80 delegates · check-in 13:00, check-out 11:00
- Host / author: Gaurav Pandey, Managing Director & Founder, Casa De Bello Pvt Ltd (confirmed 21 Nov 2026; use this exact title everywhere, including schema `jobTitle`)
- Master page for Mukteshwar resort searches: `/blog/best-resort-to-stay-near-mukteshwar/` (all old URLs 301 there)
- GBP posts: no phone numbers or URLs in the text
- GTM: GTM-PL8FVLPX · Google Ads: AW-18455442099
- Never invent prices, reviews, ratings, awards or amenities. Write `[TODO: ...]` and ask.

### Where facts live in this code
Main data is in `src/data/hotelData.ts`, but the phone number is ALSO typed into about 39 files under `src/`. When a fact changes, search the whole `src` folder.

### Session rules
- Start every session by reading the client profile, this file and `STATE.md`.
- Edit local files only. Swapneel commits, pushes and deploys.
- Before saying "done": run the checks in `docs/TESTING.md`, then update `STATE.md` with what changed, what was tested and what was NOT tested.
