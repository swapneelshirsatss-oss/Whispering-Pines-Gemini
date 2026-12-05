---
name: whispering-pines-brand-editorial
description: Brand voice, author rules, canonical NAP, and booking conversion directives for Whispering Pines Resort by Casa De Bello.
---

# Whispering Pines Resort — Brand Editorial & Marketing Directives

This skill governs all content creation, blog writing, schema generation, and booking funnel copy for **Whispering Pines Resort by Casa De Bello**.

## 1. Brand Identity & Canonical Entity
- **Official Name**: Whispering Pines Resort by Casa De Bello - Near Mukteshwar
- **Official Address**: Malla Ramgarh, Bhowali-Ramgarh-Mukteshwar Rd, Mukteshwar, Nainital, Uttarakhand 263137 *(Strict Guardrail: Never prefix with "House No. 23-13/4")*
- **Google Verified Rating**: 4.6★ (440 verified Google reviews as of 5 Dec 2026)
- **Zero Third-Party Hotel Brands (5 Dec 2026 Ads Compliance)**: NEVER mention any former or third-party hotel brand anywhere on the site, URLs, redirects, schema, `llms.txt`, image metadata, or ads.
- **Google Maps CID**: `https://maps.google.com/?cid=8386667112972057918`
- **Google Travel Entity**: `https://www.google.com/travel/hotels/entity/ChgIvvqZseCp27F0GgwvZy8xaGR6ejNrcDcQAQ`
- **Official Contact**: Phone: `075050 29696` | WhatsApp: `+91 75050 29696`
- **Deployment Rule (Swapneel, 5 Dec 2026)**: Always push/merge via GitHub `main` (never Hostinger MCP direct deploy).
- **Individual Client Sheet**: `1ckrQRuTmjyKvgJnukxIJg3SKkNRz3lMFWp_J0J2zxAM` (tab `Blog_SEO_Roadmap_2026_27`, aligned with `growguest-agency-manager`).

## 2. Author & E-E-A-T Standards
- **Official Author for Blog & Travel Guides**: **`Gaurav Pandey`** (`Managing Director & Founder, Casa De Bello Pvt Ltd`, confirmed 21 Nov 2026; approved bio phrase: `"native Kumaon travel enthusiast"`). Never use "Director", "Resident Director", or "CEO".
- Never invent fictitious author names. Every article must include verified host E-E-A-T credentials, honest trade-offs, and direct WhatsApp contact.

## 3. Customer Personas & Target Segments
- **Urban Families & Couples (Delhi-NCR drive corridor)**: Focus on 4-star Himalayan-view rooms matching `/book-now/` (`Deluxe Rooms with Himalayan View` from ₹3,500 CP, `Premium room with Himalayan view` from ₹5,500 CP, `Cottage Room With Himalayan View` from ₹7,500 CP, `Family Twin-Bed Room With Himalayan View` from ₹10,000 CP, ex-GST), room heating, Kumaoni food, bonfires, and 180° Nanda Devi snow peak views. *(27 Nov 2026 Guardrail: Do NOT promote "luxury villa" in keywords, GBP, or SEO copy; 18 Nov 2026 Guardrail: NO swimming pool — never mention a pool.)*
- **Leisure & Relaxation First**: Keep 150 Mbps Fiber Wi-Fi as a dependable background convenience, never a headline hook.
- **Pet Owners**: Emphasize private enclosed fruit orchard lawns and 100% pet-friendly resort rooms (`₹0` pet surcharge).

## 4. Technical Publishing & SEO Rules
- All new blog posts must be registered in `src/data/blogPosts.tsx` and `public/sitemap-blog.xml`.
- Preload LCP hero image in `<Fragment slot="head">` with `fetchpriority="high"`.
- Use automated IndexNow submission for instant search indexing.
- Register all new pages and blog posts in `public/llms.txt` for Generative Engine Optimization (GEO).

## 5. Continuous Learnings & Engineering Standards
- **Strict Canonical Google Maps CID Link**: Never use shortlinks (`maps.app.goo.gl`) anywhere in code, components, or blog posts. Always use the canonical Google Maps CID link: `https://maps.google.com/?cid=8386667112972057918` to preserve Google Knowledge Graph entity reconciliation.
- **Astro Head Slot Scoping**: Always place `<Fragment slot="head">` as an immediate child of the `<Layout>` component. Never nest `<script slot="head">` inside nested `<div>` blocks, which causes Astro to render scripts into the `<body>`.
- **Generative Engine Optimization (GEO)**: Maintain the `<link rel="alternate" type="text/markdown" href="/llms.txt" />` discovery tag in `Layout.astro` and explicitly permit AI crawlers (`Applebot-Extended`, `cohere-ai`, `ClaudeBot`, `GPTBot`, `PerplexityBot`) in `public/robots.txt`.
- **Four-Sitemap Architecture**: Maintain both root index and segmented sitemaps (`sitemap.xml`, `sitemap-index.xml`, `sitemap-website.xml`, `sitemap-blog.xml`) in `public/robots.txt`.
- **Google Ads Conversion & Attribution Standards**:
  - **Account ID**: `AW-18455442099` with Google Tag initialized with `allow_enhanced_conversions: true` and `conversion_linker: true`.
  - **Verified Call Conversion Action**: `AW-18455442099/Vc_dCNLMo_UcEN7JhfND` mapped to phone number `7505029696`.
  - **Primary Canonical Landing Page**: `https://whisperingpinesresort.in/book-now/` is the official paid ads destination URL; `/book-direct/` must permanently 301-redirect to `/book-now/`.
  - **Universal Conversion Dispatcher**: Use `window.trackBookingConversion(action, category, label, extra)` across all CTAs to ensure synchronous dispatch to both Google Ads and GTM (`GTM-PL8FVLPX`).
  - **WhatsApp Attribution Tagging**: Automatically inject `sessionStorage` attribution into WhatsApp payloads so front desk staff can trace ad campaigns directly.
- **Global Hotel AggregateRating SERP Standard**: Maintain the official `Hotel` entity schema with `AggregateRating` inside `src/layouts/Layout.astro` (`ratingValue`: `"4.6"`, `reviewCount`: `"440"`, `bestRating`: `"5"`, `worstRating`: `"1"`). This guarantees Google Search Engine indexation and rich star snippets on SERPs across the entire website domain.
- **Review Count Synchronization Protocol**: Whenever the Google review count increases, update all 10 synchronized layers in a single pass:
  1. `src/layouts/Layout.astro` (Hotel AggregateRating JSON-LD)
  2. `src/data.ts` (`RESORT_INFO.rating.reviewCount` & `reviewCountNumeric`)
  3. `src/components/ResortLodgingSchema.astro` (Homepage Resort schema)
  4. `src/components/FooterSection.astro` (Footer Google badge & tooltip)
  5. `src/components/ReviewsHeader.astro` (Reviews page header pill)
  6. `src/components/SEOAboutContent.astro` (Trust section heading)
  7. Landing page schemas: `src/pages/book-now.astro`, `destination-wedding-uttarakhand.astro`, `corporate-offsite-resort-mukteshwar.astro`, `about-whispering-pines-resort-ramgarh.astro`, `reviews.astro`
  8. Blog schemas and copy in `src/pages/blog/[slug].astro`, `src/data/blogPosts.tsx`, and standalone blog articles
  9. LLM Discovery files: `public/llms.txt` and `public/llms-full.txt`
  10. System rules: `AGENTS.md`

## 6. Direct vs OTA CRO Directives & Comparison Standards
- **Direct Booking Advantage Representation**: Whenever publishing high-intent pillar guides, accommodation overviews, or travel guides, integrate the `<DirectVsOtaTable />` component to highlight the 3 core direct perks:
  1. **Tariff**: Up to 20% off direct + direct-only perks (rates are dynamic; never write "flat 25%" or "Best Rate Guaranteed").
  2. **Room Allocation**: Priority 180° unobstructed Nanda Devi & Trishul balcony view allocation.
  3. **Perks & Hospitality**: 100% Pet-friendly (₹0 pet surcharge) and flexible check-in coordinated directly with host Gaurav Pandey.
- **Placement Guidelines**:
  - On room and suite pages: Place `<DirectVsOtaTable />` immediately following the room inventory card list.
  - On pillar travel guides: Place `<DirectVsOtaTable />` right after the AEO direct answer block or editorial introduction.
- **Dedicated Pillar Route Architecture**: When a blog guide requires custom interactive Astro components (e.g. `DirectVsOtaTable.astro`), instantiate a dedicated page at `src/pages/blog/<slug>.astro` and define `customUrl: "/blog/<slug>/"` in `src/data/blogPosts.tsx` so `[slug].astro` avoids route conflicts.

## 7. Keyword Cannibalisation & Consolidation Playbook (Mukteshwar Search Intent)
- **Problem Statement**: Multiple URLs competing for Mukteshwar resort intent dilutes ranking equity across SERPs (`/resort-near-mukteshwar/`, `/blog/resort-near-mukteshwar/`, `/blog/stay-near-mukteshwar-kainchi-dham/`).
- **Designated Master Canonical URL**: **`https://whisperingpinesresort.in/blog/best-resort-to-stay-near-mukteshwar/`** is the single authoritative canonical target absorbing 100% of ranking equity and impressions.
- **Permanent 301 Redirect Rules (Apache `.htaccess` & `astro.config.mjs`)**:
  - `^resort-near-mukteshwar/?$` ➔ `https://whisperingpinesresort.in/blog/best-resort-to-stay-near-mukteshwar/` [R=301,L]
  - `^blog/resort-near-mukteshwar/?$` ➔ `https://whisperingpinesresort.in/blog/best-resort-to-stay-near-mukteshwar/` [R=301,L]
  - `^blog/stay-near-mukteshwar-kainchi-dham/?$` ➔ `https://whisperingpinesresort.in/blog/best-resort-to-stay-near-mukteshwar/` [R=301,L]
  - `^stay-near-mukteshwar-kainchi-dham/?$` ➔ `https://whisperingpinesresort.in/blog/best-resort-to-stay-near-mukteshwar/` [R=301,L]
- **Internal Linking Invariant**: All site navigation, breadcrumbs, footers, blog cross-links, and sitemaps must link exclusively to `/blog/best-resort-to-stay-near-mukteshwar/`. Deprecated URLs must never be linked internally.
- **AEO Direct Answer Invariant**: Maintain a 40–55 word direct answer block targeting altitude (1,780m), 25 km / 45 mins distance from Mukteshwar, 2,200 sq ft Nanda Devi lawn & fruit orchards, 180° Nanda Devi snow peaks (NO swimming pool), families/couples/pet-friendly rooms (no luxury villa pitch), and up to 20% off direct on WhatsApp.
- **Zero-AI-Slop & Blog Roadmap Invariant (5 Dec 2026)**: Every individual blog in the 28-blog roadmap (`WP-B01..WP-B13`, `WP-N01..WP-N15`, tracked in Sheet `1ckrQRuTmjyKvgJnukxIJg3SKkNRz3lMFWp_J0J2zxAM`) must pass `avoid-ai-writing` (`0` prose Tier-1A AI-isms, `0` em-dashes), include an above-the-fold comparison table + First-Hand Host Trade-Offs, and deploy via GitHub `main`.
- **Structured Data Standards**: Dynamic blog layout (`src/pages/blog/[slug].astro`) must inject full Hotel/Resort schema with verified `sameAs` array pointing to Google Maps CID (`https://maps.google.com/?cid=8386667112972057918`), Google Travel Entity, and official Casa De Bello channels.


