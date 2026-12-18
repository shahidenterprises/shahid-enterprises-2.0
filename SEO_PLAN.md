# Comprehensive Technical, On-Page, Schema & Competitor SEO Plan — Shahid Enterprises

**Target Domain:** `https://www.shahid-enterprises.com/`  
**Codebase Audited:** `Shahid Enterprises 2.0` (Next.js `16.2.4` App Router, React `19.2.4`, TypeScript `5.9.3`, hosted on Vercel)  
**Audit Date:** December 13, 2026  
**Weighted Site Health Score (`seo-engine`):** **66.2 / 100** (Homepage `66`, Hubs `65–66`, Inner Pages `63–71`; Schema Score `0 / 100` across all 10 live URLs)  
**Scope:** Full technical, rendering, on-page, asset, schema, and B2B competitor audit + implementation blueprint (`SEO_PLAN.md` only — no application source files modified yet).

---

## Executive Scorecard

| Audit Dimension | Current Live State | Score / Status | Primary Root Cause |
|---|---|---|---|
| **Weighted Site Health** | `66.2 / 100` across 10 routes | Needs Fix | `schema: 0` everywhere + title truncation + skipped headings + image dimension warnings |
| **Robots & Index Directives** | `robots.txt` (`200`), `index, follow` | Passing | `Allow: /` for all bots; zero `noindex` or `X-Robots-Tag` blocks |
| **Canonical & Redirect Hygiene** | `https://shahid-enterprises.com/` -> **`307`** -> `www` | **Critical Warning** | Temporary `307` on apex domain + 2-hop HTTP chain + root `layout.tsx` canonical inheritance trap |
| **SSR / Hydration Parity** | Hero/body `opacity: 0`; `StatCounter` `0+`; JSON-LD missing in raw HTML | **Critical** | `<Script>` defers JSON-LD after hydration; `<AnimatedSection>` hides DOM at `opacity: 0`; `StatCounter` SSRs `0+` |
| **Structured Data (JSON-LD)** | `0` blocks detected by `seo-engine` in raw HTML on all 10 pages | **Critical (0/100)** | Next.js `<Script>` serializes schema into `__next_f` JS chunks instead of raw `<script type="application/ld+json">` |
| **Meta Titles & Descriptions** | Duplicate `\| Shahid Enterprises \| Shahid Enterprises` on 9/10 pages | **Warning** | `layout.tsx` `title.template` collides with hardcoded brand suffixes in inner page `title` strings |
| **Heading Hierarchy** | 1–5 skipped heading levels (`h1 -> h3`, `h2 -> h4`) per page | **Warning** | Card titles (`h3`/`h4`), footer `<h4>`s, and `SectionHeading` (`h2`) break outline across every route |
| **Broken Links & Assets** | `/logo.png` (`404`), `Footer` `href="#"`, `/llms.txt` (`404`) | **Warning** | `public/manifest.json` points to missing `/logo.png`; placeholder Facebook `#` link in `Footer.tsx` |
| **Off-Page & Index Authority** | `0` Common Crawl captures (`CC-MAIN-2026-47`), `0` external directory mentions | **Critical** | Newly deployed domain (`Nov 2026` rebuild) with zero third-party B2B backlinks/citations vs decades-old rivals |

---

## 1. Diagnosis: Why the Site Is Not Appearing on Google

> [!CRITICAL]
> **Clarification on Indexation vs. Ranking Invisibility:** Live `search_web` checks for `site:shahid-enterprises.com` and `site:www.shahid-enterprises.com` show the domain itself is *crawlable* and partially known to Google's index (there is **no** `robots.txt` block and **no** `noindex` directive). However, the site fails to appear in commercial B2B searches—and fails to get full pages indexed/ranked—due to **seven verified codebase, deployment, and authority blockers**.

### 1.1 `robots.txt`, `noindex`, and `sitemap.xml` Check

| Check | Live Observation | Codebase Source | Verdict & Issue |
|---|---|---|---|
| **`robots.txt`** | `200 OK`, `User-agent: * / Allow: /`, `Sitemap: https://www.shahid-enterprises.com/sitemap.xml` (`has_global_block: false`) | [`src/app/robots.ts`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/robots.ts#L1-L11) | **Not blocked.** Allows `Googlebot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`. Recommended: explicitly separate search indexers vs. training bots if training opt-out is desired later, and keep search bots explicitly allowed. |
| **Meta & Header `robots`** | `<meta name="robots" content="index, follow"/>`; no `X-Robots-Tag: noindex` on any of the 10 routes | [`src/app/layout.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/layout.tsx#L85-L95) | **Not blocked.** No accidental `noindex` anywhere. |
| **`sitemap.xml`** | `200 OK`, 10 URLs listed (`complete: true`) | [`src/app/sitemap.ts`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/sitemap.ts#L1-L66) | **Flaw:** Uses `lastModified: new Date()` on all 10 entries, generating identical current timestamps on every build/request. Google ignores `lastmod` signals when dates change without real content edits. Also lacks trailing slash consistency (`https://www.shahid-enterprises.com` vs `/`) and covers only 10 generic pages. |

### 1.2 Canonicals & Redirect Chain Issues (`307` Temporary Redirect)

> [!CRITICAL]
> **Live `307 Temporary Redirect` on Apex Domain:** Probing `https://shahid-enterprises.com/` returns HTTP **`307 Temporary Redirect`** -> `https://www.shahid-enterprises.com/`, and `http://shahid-enterprises.com/` executes a **2-hop chain** (`308` -> `https://shahid-enterprises.com/` -> **`307`** -> `https://www.shahid-enterprises.com/`).

1. **Why this hurts Google indexation:** Even though [`next.config.ts`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/next.config.ts#L65-L74) configures `permanent: true` for host `shahid-enterprises.com`, Vercel's edge domain layer is intercepting the apex domain *before* Next.js and serving a `307` temporary redirect. Because `307` tells Googlebot the redirect is temporary, Google may retain `shahid-enterprises.com` as canonical or split PageRank/crawl equity between apex and `www`.
2. **Root `layout.tsx` Canonical Landmine:** [`src/app/layout.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/layout.tsx#L53-L55) sets `alternates: { canonical: "https://www.shahid-enterprises.com" }` globally. Every current inner page manually overrides this, **but any newly added page (such as new product/programmatic pages) that omits `alternates.canonical` automatically inherits the homepage canonical**, instructing Google to de-index that new page as a homepage duplicate.
3. **Homepage Canonical vs. Sitemap Trailing Slash Mismatch:** Raw HTML emits `<link rel="canonical" href="https://www.shahid-enterprises.com"/>` (no trailing slash), while HTTP GET requests resolve to `https://www.shahid-enterprises.com/` (with trailing slash). Standardize the root URL to `https://www.shahid-enterprises.com/` across canonical, `og:url`, `sitemap.ts`, and JSON-LD.

### 1.3 SSR & Client-Side Rendering Failures

1. **Zero JSON-LD in Raw Server HTML (`schema.score: 0` across all 10 pages):**
   - [`src/app/layout.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/layout.tsx#L203-L207), [`src/app/products/page.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/products/page.tsx#L144-L148), and [`src/app/faq/page.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/faq/page.tsx#L103-L159) use Next.js `<Script type="application/ld+json" ... />` without `strategy="beforeInteractive"`.
   - Next.js defaults `<Script>` to `afterInteractive`, serializing the schema inside React flight JS (`self.__next_f.push(...)`) and injecting `<script type="application/ld+json">` only *after* client hydration. Live HTML checks confirmed `HOME_HAS_LD_JSON_TAG: False`, `PRODUCTS_HAS_LD_JSON_TAG: False`, and `FAQ_HAS_LD_JSON_TAG: False`. First-wave HTML crawlers and non-JS AI bots (`OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`) see **zero structured data**.
2. **Entire Page Copy & Hero `<h1>` Rendered at `opacity: 0` (`AnimatedSection.tsx` + `PageHero.module.css`):**
   - [`src/app/globals.css`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/globals.css#L284-L294) sets `.animate-on-scroll { opacity: 0; transform: translateY(24px); }`.
   - [`src/components/AnimatedSection.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/components/AnimatedSection.tsx#L11-L39) (`'use client'`) only adds `.is-visible` inside `useEffect` via `IntersectionObserver` (`threshold: 0.1, rootMargin: '0px 0px -50px 0px'`).
   - On [`src/app/page.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/page.tsx#L87-L106), even the **above-the-fold Hero `<h1>` and primary CTAs** sit inside `<AnimatedSection>` at `opacity: 0`! Inner pages use `@keyframes heroReveal` starting at `opacity: 0` for `1.2s` in [`src/app/PageHero.module.css`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/PageHero.module.css#L35-L47). This directly hurts **LCP (Largest Contentful Paint)** and risks below-the-fold sections remaining invisible (`opacity: 0`) during Google Web Rendering Service (WRS) snapshots.
3. **`StatCounter` Renders `0+` in Initial SSR HTML:**
   - [`src/components/StatCounter.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/components/StatCounter.tsx#L14) initializes `useState(0)`. Live raw HTML literally serves `0+ Years Experience`, `0+ Export Countries`, `0+ Satisfied Clients`, and `0% Quality Assured` until client-side `IntersectionObserver` runs.
4. **High-Trust Regulatory Credentials Locked Behind `ssr: false` Click Modals:**
   - Official proof strings—`REG # 06-MINFAL-SHE` (only briefly mentioned on `/certifications` card text, full establishment record in [`EuCertificate.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/components/EuCertificate.tsx#L81)), `Certificate #HACCP 191583 · ACS Registrars Pakistan` ([`HaccpCertificate.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/components/HaccpCertificate.tsx#L84)), and `Custom Packaging` inquiry modal ([`WhyChooseUsGrid.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/components/WhyChooseUsGrid.tsx#L9-L10))—are loaded via `dynamic(..., { ssr: false })` and never appear in SSR HTML unless clicked.

### 1.4 Broken Links, 404 Assets & Code Hygiene Issues

| Asset / Link | Location | Live HTTP / Behavior | Impact |
|---|---|---|---|
| **`/logo.png`** (192×192 & 512×512) | [`public/manifest.json`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/public/manifest.json#L15-L24) | **`404 Not Found`** | Broken PWA manifest icons generate crawler 404s. |
| **Dead Facebook Link (`href="#"`)** | [`src/components/Footer.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/components/Footer.tsx#L24) | Opens current page `#` in `target="_blank"` | Broken social entity signal on all 10 pages. |
| **Missing `/llms.txt` & `/llms-full.txt`** | Domain root | **`404 Not Found`** | AI assistants/crawlers have no curated Markdown discovery map. |
| **Missing `not-found.tsx`** | `src/app/` | Generic Next.js 404 | Users/bots hitting typos get no internal links back to key hubs. |
| **Placeholder Typo `[3000]`** | [`src/app/faq/page.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/faq/page.tsx#L39) | Live HTML renders `Our standard MOQ is [3000] hanks` | Looks like unedited template text; inconsistent with JSON-LD `3000 hanks`. |
| **Wrong Domain in Email Template** | [`src/app/api/contact/route.ts`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/api/contact/route.ts#L121) | References `shahidenterprises.com` (missing hyphen) | Brand/domain inconsistency in buyer email notifications. |
| **Unused Legacy Media (~11.5 MB)** | `public/images/*.png`, `*.jpg`, `public/*.svg` | Bloated 8K PNGs (`600–1020 KB` each) & Next/Vercel starter SVGs | Repo bloat; only `.webp`/brand `.svg` assets are referenced. |

### 1.5 Zero-Authority & Fresh Rebuild Signal Deficit

- **Common Crawl Presence (`seo-engine backlinks shahid-enterprises.com`):** **`0` archived captures** in `CC-MAIN-2026-47`.
- **Third-Party Mentions (`search_web`):** Querying `"Shahid Enterprises" Multan -site:shahid-enterprises.com` surfaced **zero external B2B trade directories, Chamber listings, or industry citations**, whereas competitors appear in Volza, ExportHub, Cybo, Pakistan Agri Exporters, Business YellowPages, and Scribd.
- **Deployment Timeline:** Git history shows domain canonical fixes started Apr 2026 and the major SEO/metadata rewrite landed Nov 21–22, 2026. Without external referring domains, clean `301` consolidation, or deep keyword pages, Google withholds page-1 visibility on competitive commercial export terms.

---

## 2. Diagnosis: Why Competitors Outrank Us for B2B Export Keywords

### 2.1 SERP Contenders & Head-to-Head Metric Comparison

Audited live with `seo-engine page` across the five target keywords (`sheep casings`, `natural sheep casings`, `Afghani sheep casings`, `exporter of sheep casings`, `manufacturer of sheep casings`):

| Signal | **Shahid Enterprises** (`/`) | **Five Stars Casing** (`fivestarcasing.com/`) | **Five Stars SKU** (`/1628-mm-ab-...`) | **KB Casings Hub** (`kbcasing.com/kb-casings-leading-...`) | **Shahab Sheep Casings** (`shahabsheepcasings.com/`) | **COCO Traders** (`cocotraders.com/`) | **Oversea Casing** (`overseacasing.com/`) |
|---|---|---|---|---|---|---|---|
| **`seo-engine` Page Score** | **66 / 100** | **91 / 100** | **89–90+ / 100** | **90 / 100** | **81 / 100** | **67 / 100** | **89 / 100** |
| **Content Score / Words** | `81` / `552` words | `76` / `632` words | `80` / `682` words | `82` / `528` words | `57` / `408` words | `84` / `491` words | `82` / `1,283` words |
| **Title Tag Width / Fit** | `75` chars (too long); inner pages **`69–109` chars** (double brand!) | `50` chars (`Fivestars salted Sheep Casing Exporter \| fivestars`) | Exact SKU title | `66` chars (`Leading Natural Sheep Casings Manufacturer in Pakistan \| KB Casing`) | `22` chars | `65` chars | `54` chars |
| **H1 Exact Keyword Match** | `Premium Natural Sheep Casings` (no "exporter"/"manufacturer") | `Wel come to – Five Stars Casing` + H4 `Natural Sheep Casings Manufacturer & Exporter` | `16mm-28mm AB Natural Sheep Casings` | `Leading Natural Sheep Casings Manufacturer in Pakistan` | Missing H1 (`h1_count: 0`) | `COCO Traders Processors, Importers & Exporters of Sheep Casings` | Missing H1 |
| **Direct Answer Blocks (40–80w)** | **`0`** (`0` on `/products`, `/faq`, `/export-markets`) | **`7`** | `0` (deep SKU bullet breakdown) | `0` (7 structured `<h2>` sections) | `0` | `2` | **`10`** |
| **HTML Tables (`table_count`)** | **`0`** across all 10 pages | `0` | `0` (structured spec lists) | `0` | `0` | **`1`** | `0` |
| **Raw HTML JSON-LD Score** | **`0 / 100`** (`0` blocks) | **`100 / 100`** (`WebSite`) | Valid schema | **`95 / 100`** (`Article` w/ dates) | **`100 / 100`** (`@graph`: Org, WebSite, Breadcrumb, CollectionPage) | `0 / 100` | **`100 / 100`** (`@graph`: Place, Org, WebSite, WebPage, Article) |
| **TTFB (ms)** | **`529 ms`** *(Advantage!)* | `2,134 ms` | `2,976 ms` | `3,333 ms` | `5,239 ms` | `1,664 ms` | `1,524 ms` |
| **Apex -> WWW Redirect** | **`307` Temporary** *(Flaw)* | `301` Permanent | N/A | `301` Permanent | N/A | `301` Permanent | `301` Permanent |
| **Sitemap Keyword URLs** | `10` generic pages | `14` URLs (incl. caliber SKUs) | — | **`19` URLs** targeting exact keyword slugs | `10` URLs | — | WordPress multi-page |

### 2.2 Why Competitors Win Each Keyword Cluster

1. **Keyword-Dedicated Landing Pages vs. Consolidated Generic Routes:**
   - `kbcasing.com` ranks for `"manufacturer of sheep casings"` and `"exporter of sheep casings"` despite slow TTFB (`3,333ms`) and `44` missing image alts because it built **dedicated, slug-matched pages** (e.g., `/kb-casings-leading-manufacturer-and-exporter-of-natural-sheep-casings`, `/kb-casings-is-a-leading-and-unique-exporter-of-sheep-casings-based-in-gujranwala-pakistan`, `/products-sheep-casings`, `/blogs-natural-sheep-casings`) with exact-match `<title>`, `<h1>`, and `<h2>` alignment.
   - Shahid Enterprises packs *both* Afghani Sheep Casings and Goat Casings onto a single `/products` page (`387 words`) whose `<h1>` is literally `"Products & Services"`, while `/about` (`<h1>Our Legacy of Excellence</h1>`) and `/export-markets` (`<h1>Export Markets & Reach</h1>`) have **`0.00%` exact keyword density** for `"manufacturer of sheep casings"` and `"exporter of sheep casings"`.
2. **Missing B2B Technical & Procurement Entities:**
   - Top competitors (`fivestarcasing.com`, `zulfiqaralisheepcasings.com`, `cocotraders.com`, `dat-schaub.com`, `overseacasing.com`) explicitly surface commercial buyer specifications in crawlable HTML:
     - **HS Code `0504.00`** (Customs tariff classification for animal guts/bladders/casings).
     - **Veterinary / EU Establishment Number** visibly in SSR text (e.g., Five Stars publishes `AQD-107-FSC`; Zulfiqar Ali publishes `AQD-115-ZA` and `NTN A267774-6`). Shahid Enterprises hides `06-MINFAL-SHE` inside a client-only modal and `HACCP 191583` inside `HaccpCertificate.tsx`!
     - **Caliber-to-Sausage Application Matrix:** Competitors explicitly map `14/16mm`, `16/18mm`, `18/20mm`, `20/22mm`, `22/24mm`, `24/26mm`, `26/28mm` to *Chipolatas, Breakfast Links, Frankfurters, Wieners, Bockwurst, Merguez, Nürnberger, Bratwurst, Snack Sticks*.
     - **Hank & Yield Specs:** Standard hank length (`91.4 meters` / `100 yards`), strands per hank, shelf life (`12–24 months`), stuffing capacity per hank, preservation (`wet-salted` vs `dry-salted` vs `brine` / `tubed`), and barrel/drum packing counts.
3. **Raw HTML Structured Data & Freshness Signals:**
   - Competitors (`fivestarcasing.com`, `kbcasing.com`, `shahabsheepcasings.com`, `overseacasing.com`) emit `95–100/100` valid JSON-LD in raw HTML and freshness dates (`datePublished`/`dateModified`), while Shahid Enterprises emits `0` JSON-LD blocks in raw HTML (`<Script>` bug) and `has_publish_date: false` on every page.
4. **Top 3 Highest-Leverage Deltas (`Signal Deficit × Implementation Leverage`):**
   1. **Fix SSR Rendering & Schema Emission (`<script>` + remove `opacity: 0` trap + `301` redirect):** Instant technical leap over slow WordPress/Zyro competitors (`529ms` Vercel TTFB vs their `1,664–5,239ms`).
   2. **Launch Intent-Specific Hub & Spoke Landing Pages (`/natural-sheep-casings`, `/afghani-sheep-casings`, `/sheep-casings-manufacturer-exporter`, etc.):** Captures exact-match commercial intent currently ceded to `fivestarcasing.com` and `kbcasing.com`.
   3. **Fix Duplicate `<title>` Template + Generic `<h1>`s + Add Caliber/Grade Specification Tables & GEO Answer Blocks:** Immediately closes keyword alignment and Information Gain gaps on existing pages.

---

## 3. Technical & Rendering Remediation Checklist

### 3.1 Priority `CRITICAL` Fixes (Days 1–7)

1. **Eliminate the `307 Temporary Redirect` on Apex Domain:**
   - **Action:** In **Vercel Dashboard -> Project -> Settings -> Domains**, verify `www.shahid-enterprises.com` is set as the Primary Domain and change the apex `shahid-enterprises.com` redirect status from **307 Temporary Redirect** to **308 Permanent Redirect** (or **301**). Verify via `seo-engine headers https://shahid-enterprises.com/ --json` and `http://shahid-enterprises.com/` that hop #1 returns `308`/`301` directly to `https://www.shahid-enterprises.com/` with zero `307`.
   - Keep the permanent host redirect in [`next.config.ts`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/next.config.ts#L65-L74) as a fallback, and standardize `trailingSlash: false` across canonicals and `sitemap.ts` (specifically using `https://www.shahid-enterprises.com/` for root and no trailing slash for subpaths, matching Vercel's live resolution).
2. **Replace Next.js `<Script type="application/ld+json">` with Native `<script type="application/ld+json">`:**
   - **Files:** [`src/app/layout.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/layout.tsx#L203-L207), [`src/app/products/page.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/products/page.tsx#L144-L148), [`src/app/faq/page.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/faq/page.tsx#L103-L159).
   - **Action:** Remove `import Script from 'next/script'` where used for JSON-LD and render standard HTML `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />` inside Server Components. Verify in `Invoke-WebRequest` / `curl` raw HTML and `seo-engine schema <url> --json` that `score` jumps from `0` to `100`.
3. **Remove `layout.tsx` Global `alternates.canonical` Inheritance Trap:**
   - **File:** [`src/app/layout.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/layout.tsx#L53-L55).
   - **Action:** Delete `alternates: { canonical: "https://www.shahid-enterprises.com" }` from `RootLayout` metadata. Keep `metadataBase: new URL("https://www.shahid-enterprises.com")`, and define explicit self-referencing `alternates: { canonical: "/..." }` on **every individual `page.tsx`** (`/` on homepage).
4. **Fix `opacity: 0` SSR Visibility & LCP Blocking (`AnimatedSection.tsx`, `globals.css`, `PageHero.module.css`):**
   - **Files:** [`src/app/globals.css`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/globals.css#L284-L294), [`src/components/AnimatedSection.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/components/AnimatedSection.tsx), [`src/app/page.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/page.tsx#L87-L106), [`src/app/PageHero.module.css`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/PageHero.module.css#L35-L47).
   - **Action:**
     - **Never wrap above-the-fold Hero `<h1>` / CTAs in `<AnimatedSection>`** (remove from `src/app/page.tsx` lines 87–106) and remove `opacity: 0` from `@keyframes heroReveal` in `PageHero.module.css` so Hero text paints immediately at `opacity: 1` for fast LCP.
     - Default `.animate-on-scroll` to `opacity: 1` in SSR CSS, or scope initial `opacity: 0` strictly behind a runtime class (and respect `@media (prefers-reduced-motion: reduce)`) with a short timeout fallback so below-the-fold sections are never hidden from WRS or non-scrolling renderers.
5. **Fix `StatCounter.tsx` SSR `0+` Output:**
   - **File:** [`src/components/StatCounter.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/components/StatCounter.tsx#L13-L14).
   - **Action:** Initialize `const [count, setCount] = useState(end);` so SSR HTML renders **`50+ Years Experience`, `20+ Export Countries`, `500+ Satisfied Clients`, `100% Quality Assured`**—and optionally animate from `Math.floor(end * 0.6)` or via CSS transform on client intersection without ever emitting `0+` in HTML.

### 3.2 Priority `WARNING` & `TIP` Technical Fixes (Days 7–14)

- **Fix Broken `/logo.png` in `public/manifest.json`:** Update lines 16 and 21 of [`public/manifest.json`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/public/manifest.json#L15-L24) from `"/logo.png"` to `"/icon.png"` (or generate dedicated `192x192` and `512x512` PNG icons in `public/`).
- **Fix Dead Facebook Link in `Footer.tsx`:** In [`src/components/Footer.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/components/Footer.tsx#L24), replace `href="#"` with the real verified Facebook Company Page URL—or remove the Facebook icon until a live official page exists.
- **Fix `[3000]` Typo & Domain Typo:** Change `[3000]` -> `3,000` in [`src/app/faq/page.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/faq/page.tsx#L39); fix `shahidenterprises.com` -> `www.shahid-enterprises.com` in [`src/app/api/contact/route.ts`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/api/contact/route.ts#L121).
- **Surface Registration Numbers & Certificates in SSR HTML:** Move `EU Establishment Reg # 06-MINFAL-SHE` and `HACCP Certificate # 191583 (ACS Registrars Pakistan)` into SSR-rendered text on `/certifications`, `/about`, and `Footer.tsx` rather than keeping them trapped inside `ssr: false` modal components.
- **Fix `sitemap.ts` `lastModified` & Coverage:** Replace dynamic `new Date()` with explicit static ISO release/revision dates per route (`'2026-12-13'`), use `https://www.shahid-enterprises.com/` for root, and register all new landing pages once published.
- **Create `public/llms.txt` and `src/app/not-found.tsx`:** Add a clean Markdown `/llms.txt` directory mapping all product, specification, certification, and export market URLs for AI crawlers (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`), and build a custom `not-found.tsx` linking to `/`, `/natural-sheep-casings`, `/afghani-sheep-casings`, `/products`, and `/contact`.
- **Update `robots.ts` Explicitly for Search vs. Training Governance:** Explicitly list `Googlebot`, `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `ChatGPT-User`, `Claude-User`, `Perplexity-User` with `Allow: /` so search/AI citation crawlers are unambiguously permitted.

---

## 4. Exact Meta Tag Fixes (All Existing Routes + Root Layout)

### 4.1 Root Layout Fix (`src/app/layout.tsx`)

> [!WARNING]
> **Critical Bug in Current `layout.tsx`:** `title.template: "%s | Shahid Enterprises"` is appended onto every child page `title` that *already* includes `| Shahid Enterprises`, producing `96–109` character titles ending in `| Shahid Enterprises | Shahid Enterprises`. Also, omitting `twitter` or `openGraph` on child pages leaks the homepage OG/Twitter values onto `/privacy-policy`, `/terms`, and all inner Twitter cards.

**Exact Root `metadata` Configuration (`src/app/layout.tsx`):**
- Remove `alternates.canonical` from `layout.tsx`.
- Keep `title: { default: "Natural Sheep Casings Exporter Pakistan | Shahid Enterprises", template: "%s | Shahid Enterprises" }`.
- Strip `| Shahid Enterprises` / `| Shahid Enterprises Pakistan` from every child page's `title` string so `template` appends `| Shahid Enterprises` **once**.
- Remove deprecated/ignored `keywords` meta array bloat if desired (Google ignores `<meta name="keywords">`), or keep clean minimal metadata while adding explicit `openGraph` and `twitter` defaults on every child route.

### 4.2 Exact Meta Title, Description, Canonical & OG/Twitter Table

*(All titles below are measured **including** the ` | Shahid Enterprises` suffix injected by `layout.tsx` `title.template`, keeping total SERP length within **48–60 chars** and meta descriptions within **140–158 chars**.)*

| Route | Child `title` Value (`layout.tsx` appends `\| Shahid Enterprises`) | Final Rendered `<title>` (Char Count) | Exact `<meta name="description">` (Char Count) | `alternates.canonical` | Unique `og:title` / `og:url` / `twitter` Fix |
|---|---|---|---|---|---|
| **`/`** (`page.tsx`) | *Uses `title` directly* (`Natural Sheep Casings Exporter Pakistan \| Shahid Enterprises`) | `Natural Sheep Casings Exporter Pakistan \| Shahid Enterprises` (**60 chars**) | `EU-approved manufacturer & exporter of natural sheep casings and goat casings from Pakistan since 1970. Calibers 14/16mm–26/28mm, HACCP & Halal.` (**147 chars**) | `https://www.shahid-enterprises.com/` | Align `og:url` to `https://www.shahid-enterprises.com/`, `og:title` & `twitter:title` to match rendered title. |
| **`/products`** | `Natural Sheep & Goat Casings Catalog` | `Natural Sheep & Goat Casings Catalog \| Shahid Enterprises` (**58 chars**) | `Bulk natural sheep casings, Afghani casings, and goat casings in calibers 14/16mm–26/28mm (grades AA–C). Salted & dry-salted. EU & Halal certified.` (**152 chars**) | `https://www.shahid-enterprises.com/products` | Add `twitter` object (`summary_large_image`) matching `/images/afghani_casings.webp`. |
| **`/about`** | `Sheep Casings Manufacturer Since 1970` | `Sheep Casings Manufacturer Since 1970 \| Shahid Enterprises` (**59 chars**) | `Family-owned natural sheep casings manufacturer in Multan, Pakistan since the 1970s. EU Reg #06-MINFAL-SHE, HACCP #191583, and Halal certified.` (**145 chars**) | `https://www.shahid-enterprises.com/about` | Add `twitter` object matching `/images/factory.webp`. |
| **`/certifications`** | `EU Licensed & HACCP Casings Exporter` | `EU Licensed & HACCP Casings Exporter \| Shahid Enterprises` (**58 chars**) | `EU Export License (06-MINFAL-SHE), HACCP (#191583), Halal, and FBR approved sheep casings facility in Multan, Pakistan. Full batch traceability.` (**144 chars**) | `https://www.shahid-enterprises.com/certifications` | Add `twitter` object matching `/images/cert_eu_8k.webp`. |
| **`/export-markets`** | `Sheep Casings Exporter to Europe & GCC` | `Sheep Casings Exporter to Europe & GCC \| Shahid Enterprises` (**60 chars**) | `Direct exporter of salted natural sheep casings and goat casings to Germany, UK, France, Netherlands, UAE, Saudi Arabia & North Africa. Sea & air.` (**149 chars**) | `https://www.shahid-enterprises.com/export-markets` | Add `twitter` object matching `/images/logistics_global.webp`. |
| **`/testimonials`** | `Global Buyer Reviews & Testimonials` | `Global Buyer Reviews & Testimonials \| Shahid Enterprises` (**57 chars**) | `Trusted by sausage manufacturers in Germany, France, UK, UAE, and Saudi Arabia for calibrated natural sheep casings and reliable export logistics.` (**146 chars**) | `https://www.shahid-enterprises.com/testimonials` | Add `twitter` object; update `og:image` with `width: 1200, height: 630, alt`. |
| **`/faq`** | `Natural Sheep Casings Export FAQ` | `Natural Sheep Casings Export FAQ \| Shahid Enterprises` (**54 chars**) | `Answers on MOQ (3,000 hanks), sheep casing calibers (14/16mm–26/28mm), LC/TT payment terms, EU health certificates, shipping lead times, and Halal.` (**148 chars**) | `https://www.shahid-enterprises.com/faq` | Add `twitter` object and `alt` on `og:image`. |
| **`/contact`** | `Request a Natural Casings Quote` | `Request a Natural Casings Quote \| Shahid Enterprises` (**53 chars**) | `Request wholesale pricing, samples, or bulk export quotes for natural sheep casings and goat casings from Pakistan. 24-hour response via email/WhatsApp.` (**153 chars**) | `https://www.shahid-enterprises.com/contact` | Add `twitter` object and `alt` on `og:image`. |
| **`/privacy-policy`** | `Privacy Policy` | `Privacy Policy \| Shahid Enterprises` (**36 chars**) | `Privacy policy for Shahid Enterprises B2B buyers and website visitors. How we protect inquiry, company, and export contact data.` (**129 chars**) | `https://www.shahid-enterprises.com/privacy-policy` | Add page-specific `openGraph` & `twitter` (stops homepage OG leakage!) + consider `robots: { index: false, follow: true }` or keep low priority. |
| **`/terms`** | `Export Terms & Conditions` | `Export Terms & Conditions \| Shahid Enterprises` (**47 chars**) | `Standard B2B export terms for ordering natural sheep and goat casings from Shahid Enterprises: EXW/CIF pricing, L/C & T/T terms, and quality claims.` (**149 chars**) | `https://www.shahid-enterprises.com/terms` | Add page-specific `openGraph` & `twitter` (stops homepage OG leakage!). |

---

## 5. Semantic H1 / H2 / H3 / H4 Hierarchy Fixes

### 5.1 Global Component Violations

1. **[`src/components/Footer.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/components/Footer.tsx#L17-L62):** Uses `<h4>` for all four footer column headings (`Shahid Enterprises`, `Quick Links`, `Legal & Support`, `Contact Us`). On pages whose last body section is `<h2>` (`/`, `/certifications`, `/export-markets`, `/testimonials`, `/faq`, `/privacy-policy`, `/terms`) or `<h3>` (`/contact`), `seo-engine` flags **skipped heading levels (`h2 -> h4`)** on every single page.
   - **Fix:** Replace footer column `<h4>` tags with `<p className={styles.footerHeading}>` (styled identically) or `<h2 className={styles.footerHeading}>` inside `<footer>`. Using `<p>` (with `role` omitted or styled visually) keeps the main document outline strictly dedicated to page content.
2. **[`src/components/SectionHeading.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/components/SectionHeading.tsx#L11-L19):** Hardcodes `<h2>` for every section header. When cards inside a page use `<h4>` (e.g., `Home` Market cards, `TestimonialCard.tsx`, `About` timeline/values/quality/process cards, `Products` packaging cards, `Certifications` QA cards, `ExportMarkets` capability cards), it creates an **`h2 -> h4` skip** on every page.
   - **Fix:** Change card titles directly beneath an `<h2>` `SectionHeading` from `<h4>` -> `<h3>` (`TestimonialCard.tsx`, `Home` markets, `About` cards, `Products` packaging cards, `Certifications` QA cards, `ExportMarkets` capability cards).

### 5.2 Per-Page Heading Outline Rewrite (Exact `H1` -> `H2` -> `H3`)

| Route | Current Broken Outline | Fixed Semantic Outline (Zero Skips + Keyword Aligned) |
|---|---|---|
| **`/`** (`page.tsx`) | `H1`: Premium Natural Sheep Casings for Europe & the Gulf -> `H2` -> `H3` (Why) -> `H2` -> `H3` (Products) -> `H2` -> **`H4`** (Markets!) -> `H2` -> **`H4`** (Testimonials!) -> `H2` -> **`H4`** (Footer!) | **H1:** `Natural Sheep Casings Manufacturer & Exporter from Pakistan`<br>**H2:** `Why Global Sausage Makers Choose Shahid Enterprises` (cards: **H3**)<br>**H2:** `Wholesale Natural Sheep & Goat Casings` (**H3:** `Afghani Sheep Casings`, **H3:** `Natural Goat Casings`, **H3:** `Caliber & Grade Specifications` table)<br>**H2:** `Direct Export Across Europe, the Gulf & North Africa` (**H3:** `Europe`, **H3:** `Gulf & Middle East`)<br>**H2:** `Trusted by International Meat Processors` (**H3:** buyer names in `TestimonialCard`)<br>**H2:** `Ready to Source EU-Approved Natural Casings?` |
| **`/about`** | `H1`: Our Legacy of Excellence -> **`H3`** (Story!) -> `H2` -> **`H4`** (Timeline!) -> **`H3`** (CEO!) -> `H2` -> **`H4`** (Values!) -> `H2` -> **`H4`** (Quality!) -> `H2` -> `H3` (Video) -> `H2` -> **`H4`** (Export!) | **H1:** `Manufacturer of Natural Sheep Casings Since the 1970s`<br>**H2:** `Five Decades of Casing Craftsmanship in Multan, Pakistan` (sub-cards: **H3**)<br>**H2:** `Company Milestones Since 1970` (**H3:** each decade)<br>**H2:** `Leadership Message — Muhammad Abdullah, CEO`<br>**H2:** `Manufacturing Standards & Core Values` (**H3:** each value)<br>**H2:** `4-Step Quality Control & Cleaning Process` (**H3:** Sourcing, Processing, Inspection, Packaging)<br>**H2:** `Inside Our Multan Processing Facility` (**H3:** `Watch Our Casing Production Line`)<br>**H2:** `7-Step B2B Export Workflow` (**H3:** steps 01–07) |
| **`/products`** | `H1`: Products & Services -> **`H3`** (Afghani Sheep Casings!) -> **`H3`** (Goat Casings!) -> `H2` -> **`H4`** (Packaging!) -> `H2` | **H1:** `Natural Sheep Casings & Goat Casings for Export`<br>**H2:** `Salted & Dry-Salted Natural Casings Catalog` (**H3:** `Afghani Natural Sheep Casings (14/16mm–26/28mm)`, **H3:** `Halal Natural Goat Casings`, **H3:** `Sheep Casing Caliber & Sausage Application Chart`)<br>**H2:** `Export Packaging, Bulk Drums & OEM Sizing` (**H3:** Export Packaging, Bulk Supply, OEM / Custom Sizing)<br>**H2:** `Request Samples or Bulk Export Pricing` |
| **`/certifications`** | `H1`: Certifications & Quality -> **`H3`** (CertsList!) -> `H2` -> **`H4`** (QA cards!) -> `H2` | **H1:** `EU Export Licensed, HACCP & Halal Natural Casings`<br>**H2:** `Official Regulatory Accreditations & Establishment Numbers` (**H3:** `EU Export License (Reg #06-MINFAL-SHE)`, `HACCP Certified (#191583)`, `Halal Supply-Chain Certification`, `FBR Export Registration`)<br>**H2:** `Batch Traceability & Food Safety Controls` (**H3:** 6 QA cards)<br>**H2:** `Verify Documentation or Book a Facility Audit` |
| **`/export-markets`** | `H1`: Export Markets & Reach -> `H2` -> `H3` (Regions) -> `H2` -> **`H4`** (Capabilities!) -> `H2` | **H1:** `Global Exporter of Natural Sheep Casings to Europe & GCC`<br>**H2:** `Regional Supply Coverage & Transit Times` (**H3:** Europe, Gulf & Middle East, North Africa & Mediterranean)<br>**H2:** `End-to-End Cold-Chain & Customs Export Solutions` (**H3:** 4 capability cards)<br>**H2:** `Partner with a Certified Pakistani Casings Exporter` |
| **`/testimonials`** | `H1`: Client Testimonials -> `H2` -> **`H4`** (Authors!) -> `H2` | **H1:** `International Buyer Reviews — Natural Sheep Casings`<br>**H2:** `Trusted by European, Gulf & Asian Meat Processors` (**H3:** client names in `TestimonialCard`)<br>**H2:** `Start a Bulk Supply Partnership` |
| **`/faq`** | `H1`: Frequently Asked Questions -> `H2` -> `H3` -> `H2` -> **`H4` (Footer!)** | **H1:** `Natural Sheep Casings Export FAQ — MOQ, Calibers & Compliance`<br>(Keep clean **H2** groups -> **H3** questions; fix Footer `<h4>` -> `<p>` to eliminate final `h2 -> h4` skip.) |
| **`/contact`** | `H1`: Contact Us -> **`H3`** (Send Us an Inquiry!) -> **`H4`** (Get in Touch!) | **H1:** `Contact Our Sheep Casings Export Team — Multan, Pakistan`<br>**H2:** `Request Wholesale Pricing or Trial Samples` (**H3:** `Direct Export Desk & Business Hours`, **H3:** `Multan Processing Facility Location`) |

---

## 6. Internal Linking Architecture & Hub-and-Spoke Plan

### 6.1 Current Internal Linking Weaknesses

1. **Generic Anchor Text:** Product cards on `/` link to `/products` with `"Learn More →"` ([`src/app/page.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/page.tsx#L157)) and buttons use `"View Products"`, `"Get a Quote"`, `"Contact Us"`—passing zero keyword relevance to destination URLs.
2. **Flat Single-Tier Architecture (No Keyword Hubs/Spokes):** Only 8 visible pages exist in `Navbar`/`Footer`. None link to dedicated keyword landing pages (`/natural-sheep-casings`, `/afghani-sheep-casings`, `/sheep-casings-manufacturer-exporter`, `/goat-casings`, `/sheep-casings-calibers`).
3. **Interactive Dead-Ends:** Card #4 in [`WhyChooseUsGrid.tsx`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/components/WhyChooseUsGrid.tsx#L50-L79) (`Custom Packaging`) is a `<button>` modal trigger rather than a link to OEM/caliber specs; `/export-markets` country tags (`Germany`, `Netherlands`, `UAE`, `Saudi Arabia`, `Morocco`) are plain `<span>` elements instead of contextual links to regional landing pages; `Navbar` has no dropdown under `Products` for key categories.

### 6.2 Target Hub-and-Spoke Internal Linking Map

```mermaid
flowchart TD
    Home["Homepage / (Tier 1 Root)"] --> NaturalHub["/natural-sheep-casings (Core Hub)"]
    Home --> AfghaniPage["/afghani-sheep-casings (Flagship Spoke)"]
    Home --> MfgPage["/sheep-casings-manufacturer-exporter (B2B Hub)"]
    Home --> ProductsHub["/products (Catalog Hub)"]
    Home --> GoatPage["/goat-casings (Category Spoke)"]
    ProductsHub --> NaturalHub
    ProductsHub --> AfghaniPage
    ProductsHub --> GoatPage
    ProductsHub --> CalibersPage["/sheep-casings-calibers (Spec Matrix)"]
    NaturalHub --> AfghaniPage
    NaturalHub --> CalibersPage
    NaturalHub --> MfgPage
    NaturalHub --> Certs["/certifications (EU & HACCP Trust)"]
    MfgPage --> About["/about (Heritage & QC)"]
    MfgPage --> Certs
    MfgPage --> Markets["/export-markets (Export Hub)"]
    Markets --> Europe["/export-markets/europe"]
    Markets --> Gulf["/export-markets/gulf"]
    Markets --> Africa["/export-markets/north-africa"]
    CalibersPage --> Contact["/contact (RFQ Conversion)"]
    AfghaniPage --> FAQ["/faq (MOQ & Terms)"]
    FAQ --> Contact
```

### 6.3 Exact Contextual Link & Anchor Text Upgrades

- **Navbar (`src/components/Navbar.tsx`):** Keep top-level concise (`Home`, `About Us`, `Products` with accessible dropdown to `/natural-sheep-casings`, `/afghani-sheep-casings`, `/goat-casings`, `/sheep-casings-calibers`, `Manufacturer & Exporter` or under About/Products, `Certifications`, `Export Markets`, `FAQ`, `Contact`).
- **Homepage (`src/app/page.tsx`):**
  - Hero secondary CTA: link `/products` -> `Explore Sheep & Goat Casings`.
  - Product Card #1: link directly to `/afghani-sheep-casings` with anchor `Explore Afghani Sheep Casings →`.
  - Product Card #2: link directly to `/goat-casings` with anchor `Explore Natural Goat Casings →`.
  - Why Choose Us Card #1 -> `/certifications` (`EU & HACCP Certified Natural Casings`); Card #2 -> `/sheep-casings-manufacturer-exporter` (`50+ Years Sheep Casings Manufacturer`); Card #3 -> `/export-markets` (`Europe & Gulf Export Network`); Card #4 -> link to `/products#packaging` (or `/sheep-casings-calibers`) instead of modal-only `<button>`.
  - Add in-body contextual links inside paragraphs: `"direct manufacturer and exporter of natural sheep casings"`, `"14/16mm to 26/28mm sheep casing caliber chart"`, `"EU Export License (#06-MINFAL-SHE)"`.
- **Footer (`src/components/Footer.tsx`):** Add a 5th/expanded link column `"Products & Specs"` linking directly to `/natural-sheep-casings`, `/afghani-sheep-casings`, `/goat-casings`, `/sheep-casings-calibers`, and `/sheep-casings-manufacturer-exporter` so all Tier-2 money pages sit within **1 click** from every page on the site.
- **Breadcrumbs (`BreadcrumbList` UI + JSON-LD):** Add visible semantic breadcrumbs (`Home > Products > Afghani Sheep Casings`) on all Tier-2/Tier-3 pages.

---

## 7. Image Alt Attributes, Dimensions (CLS) & Asset Optimization

### 7.1 Complete Image Alt & Attribute Audit (`src/`)

> [!WARNING]
> **CLS & Lazy-Loading Findings:** `seo-engine images` flagged missing `width`/`height` attributes across `fill`-positioned `<Image>` elements (`3` on `/`, `7` on `/about`, `3` on `/products`, `5` on `/certifications`, `2` on `/export-markets`). In addition, `<img>` elements in `CertificationStrip`, `CertsList`, `EuCertificate`, and `HalalCertificate` use raw `<img>` tags, and non-hero images in `About`, `Products`, and `Certifications` use generic non-descriptive `alt` attributes.

| File & Line | Image Source | Current `alt` Attribute | Recommended SEO & Accessibility `alt` | Technical / CLS / LCP Fix |
|---|---|---|---|---|
| [`src/app/page.tsx:76`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/page.tsx#L76-L83) | `/images/hero_home_8k.webp` | `"Premium natural sheep casings and goat casings for export — Shahid Enterprises Pakistan"` | `"Calibrated natural sheep casings for sausage manufacturing at Shahid Enterprises Pakistan"` | Keep `priority`, add `fetchPriority="high"`, ensure parent `.hero` has explicit `min-height: 100vh` (avoid CLS). |
| [`src/app/page.tsx:152`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/page.tsx#L152) | `/images/afghani_casings.webp` | `"Premium Afghani sheep casings being processed — natural casings for European and Gulf export"` | `"Salted Afghani natural sheep casings in hanks ready for European and Gulf export"` | Add explicit `aspect-ratio: 16 / 10` on `.productCardImage` (or pass explicit `width`/`height`). |
| [`src/app/page.tsx:164`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/page.tsx#L164) | `/images/goat_casings.webp` | `"Halal certified natural goat casings for international meat processors"` | `"Halal-certified natural goat casings sorted by caliber for snack sticks and chorizo"` | Same explicit aspect-ratio container fix. |
| [`src/app/about/page.tsx:38`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/about/page.tsx#L38-L45) | `/images/factory.webp` | `"Shahid Enterprises heritage natural casing processing facility in Multan, Pakistan"` | **Keep** (strong); add `fetchPriority="high"`. | Ensure `.pageHero` has fixed min-height; `sizes="100vw"`. |
| [`src/app/about/page.tsx:66`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/about/page.tsx#L66-L72) | `/images/factory.webp` | `"Modern cleaning and grading facility for high-quality natural sheep casings"` | **Duplicate `src` with hero!** Replace with `/images/afghani_sheep.webp` or distinct processing photo: `"Exterior and processing wing of Shahid Enterprises sheep casings factory in Multan"` | Avoid loading same `factory.webp` twice on one page; use explicit `width`/`height` instead of `fill` where aspect ratio is fixed. |
| [`src/app/about/page.tsx:135`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/about/page.tsx#L135-L141) | `/images/ceo_enhanced.webp` | `"Muhammad Abdullah, CEO of Shahid Enterprises — Driving global growth in the natural casings industry"` | `"Muhammad Abdullah, CEO of Shahid Enterprises natural sheep casings exporter, Multan"` | Use explicit `width`/`height` matching actual image dimensions to resolve CLS warning. |
| [`src/app/about/page.tsx:271-310`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/about/page.tsx#L271-L310) | `factory_interior_1..4.webp` | Good descriptive alts (4 images) | Keep descriptive alts; add specific caliber/step details (`"Water-flushing and caliber block testing of 18/20mm sheep casings"`, etc.) | Convert from `fill` to explicit `width`/`height` or CSS `aspect-ratio` to eliminate 4 CLS warnings. |
| [`src/app/products/page.tsx:152`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/products/page.tsx#L152-L159) | `/images/afghani_casings.webp` | `"Comprehensive catalog of premium natural sheep and goat casings for international export"` | `"Calibrated salted natural sheep casings and goat casings packed for wholesale export"` | Add `fetchPriority="high"`. |
| [`src/app/products/page.tsx:177`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/products/page.tsx#L177-L183) | `/images/afghani_casings.webp` & `/images/goat_casings.webp` | **`alt={product.title}`** (`"Afghani Sheep Casings"`, `"Goat Casings"`) — **Too generic!** | Product 1: `"Afghani natural sheep casings 14/16mm to 26/28mm grades AA–C for frankfurters and wieners"`<br>Product 2: `"Halal natural goat casings graded for chorizo, snack sticks, and specialty sausages"` | Switch from `fill` to explicit `width={600} height={450}` (matching image ratios) and update `src/app/products/page.tsx` array `alt` property. |
| [`src/app/certifications/page.tsx:40`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/certifications/page.tsx#L40-L47) | `/images/banner_certifications.webp` | **`"Shahid Enterprises Certifications"`** — **Too generic!** | `"EU Export License, HACCP and Halal quality certifications for Shahid Enterprises sheep casings"` | Add `fetchPriority="high"`. |
| [`src/components/CertsList.tsx:102`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/components/CertsList.tsx#L102-L108) | `cert_eu_8k.webp`, `cert_haccp_8k.webp`, `cert_halal_8k.webp`, `cert_fbr_8k.webp` | **`alt={`${cert.title} Document`}`** — **Generic!** | Per-cert descriptive alts: `"EU Export License Registration 06-MINFAL-SHE for natural casings export"`, `"HACCP Certificate 191583 issued by ACS Registrars Pakistan for casings processing"`, `"Halal Food Safety Certificate for Shahid Enterprises sheep and goat casings"`, `"Federal Board of Revenue (FBR) export registration certificate for Shahid Enterprises"` | Replace raw `<img>` on lines 24 & 49 with `next/image` or keep `width`/`height` + `loading="lazy"`; set `width`/`height` on card preview `<Image>`. |
| [`src/app/export-markets/page.tsx:66,89,114`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/export-markets/page.tsx#L66-L120) | `logistics_global.webp` (used **twice!**), `flag_eu.svg`, `flag_uae.svg` | `"Shahid Enterprises international export network..."`, **`"Europe Flag"`**, **`"North Africa & Mediterranean Flag"`** (Wait: North Africa reuses `flag_eu.svg`!) | Hero: `"Temperature-controlled sea and air freight logistics for Pakistani sheep casings export"`<br>Map: `"Global natural casings export routes from Multan, Pakistan to Europe, GCC and North Africa"`<br>Flags: Use a neutral globe/Africa SVG for North Africa instead of `flag_eu.svg`! | Remove duplicate `logistics_global.webp` (use `/images/packaging.webp` for hero or map — `packaging.webp` sits unused in `public/images/`!), set explicit `width`/`height`. |
| [`src/app/faq/page.tsx:162`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/faq/page.tsx#L162-L169) | `/images/logistics_global.webp` | **`"Shahid Enterprises FAQ"`** — **Too generic!** | `"International natural sheep casings shipping, MOQ, and export documentation FAQ"` | Add `fetchPriority="high"`. |
| [`src/app/contact/page.tsx:37`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/contact/page.tsx#L37-L44) | `/images/banner_contact.webp` | **`"Contact Shahid Enterprises"`** — **Too generic!** | `"Contact Shahid Enterprises export team in Multan, Pakistan for bulk sheep casings quotes"` | Add `fetchPriority="high"`. |
| [`src/app/testimonials/page.tsx:104`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/testimonials/page.tsx#L104-L111) | `/images/banner_testimonials.webp` | **`"Shahid Enterprises Client Testimonials"`** | `"European and Gulf sausage manufacturers reviewing Shahid Enterprises natural sheep casings"` | Add `fetchPriority="high"`. |
| [`src/app/privacy-policy/page.tsx:19`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/privacy-policy/page.tsx#L19-L26) | `/images/banner_privacy_8k.webp` | **`"Privacy Policy"`** | `"Shahid Enterprises B2B export buyer data privacy and GDPR compliance policy"` | Add `fetchPriority="high"`. |
| [`src/app/terms/page.tsx:19`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/app/terms/page.tsx#L19-L26) | `/images/banner_terms_8k.webp` | **`"Terms & Conditions"`** | `"Shahid Enterprises wholesale natural casings export terms, EXW pricing and L/C conditions"` | Add `fetchPriority="high"`. |
| [`src/components/CertificationStrip.tsx:53,80,91`](file:///c:/Users/Super/Desktop/Projects/Shahid%20Enterprises%202.0/src/components/CertificationStrip.tsx#L53-L91) | `eu_logo.svg`, `halal_logo_new.webp`, `fbr_logo.svg` | `"EU Export Licensed"`, `"Halal Certified"`, `"FBR Approved"` | Add `loading="lazy"` and keep explicit `width`/`height` (`40×40` / `48×48`); expand alt slightly (`"EU Export Licensed natural casings seal"`, etc.). | Already has `width`/`height`; add `loading="lazy" decoding="async"`. |

### 7.2 Unused Asset Cleanup & Unused Optimized Assets to Activate

- **Unused WebP assets ready to deploy on new/existing pages:** `/images/packaging.webp` (`114.8 KB`), `/images/afghani_sheep.webp` (`107.9 KB`), `/images/hero_bg.webp` (`44.9 KB`).
- **Delete unused legacy source PNGs/JPGs & Next.js starter SVGs (~11.5 MB repo cleanup):** `banner_certifications.png`, `logistics_global.png`, `cert_halal_8k.png`, `cert_fbr_8k.png`, `packaging.png`, `cert_haccp_8k.png`, `afghani_sheep.png`, `factory.png`, `banner_contact.png`, `banner_testimonials.png`, `hero_home_8k.png`, `cert_eu_8k.png`, `banner_privacy_8k.png`, `hero_bg.png`, `banner_terms_8k.png`, `ceo_enhanced.png`, `goat_casings.png`, `halal_logo_new.png`, `halal_logo.svg`, `afghani_casings.jpg`, `cert_haccp_original.jpg`, `ceo.jpg`, `factory_interior_1..4.jpg`, `goat_casings.jpg`, plus `public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`.

---

## 8. Production-Ready JSON-LD Structured Data Blueprints

> [!IMPORTANT]
> **2026 Schema Compliance Rules (`skills/seo/references/schema-status.md`):**
> 1. Render ALL JSON-LD blocks using native HTML **`<script type="application/ld+json">`**, **never** Next.js `<Script>`, so crawlers see them in raw SSR HTML.
> 2. **Never emit `"price": "0"`** on `Product`/`Offer` — Google's Merchant/Product parser flags `$0`/`€0` pricing on commercial goods. For B2B "request-a-quote" wholesale products, use `Offer` with `eligibleQuantity`, `availability`, `seller`, and `priceSpecification` (omitting fake `"price": "0"`), OR link `Product` cleanly without misleading `0` price, while supplying `additionalProperty` specs.
> 3. **Never fabricate `AggregateRating` or `Review` schema** unless verified, date-stamped, authentic third-party reviews are visibly tied to the product/business (do not risk spam penalties).
> 4. **`FAQPage` Policy Note (Updated May 7, 2026):** Google retired `FAQPage` rich results for **all** sites on May 7, 2026 and sunsetted Search Console FAQ reporting. Keeping valid `FAQPage` JSON-LD causes **no penalty** and remains useful for semantic Q&A / AI retrieval, provided every question & answer matches visible page copy identically (fixing the current 9-vs-11 question mismatch and `[3000]` bracket bug).

### 8.1 Global `Organization` + `WebSite` Schema (Root `src/app/layout.tsx`)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": "https://www.shahid-enterprises.com/#organization",
      "name": "Shahid Enterprises",
      "legalName": "Shahid Enterprises",
      "url": "https://www.shahid-enterprises.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.shahid-enterprises.com/icon.png",
        "width": 512,
        "height": 512
      },
      "image": "https://www.shahid-enterprises.com/images/factory.webp",
      "description": "Pakistan-based manufacturer, processor, and exporter of natural sheep casings, Afghani sheep casings, and natural goat casings since the 1970s. EU Export License #06-MINFAL-SHE, HACCP #191583, and Halal certified.",
      "foundingDate": "1970",
      "founder": {
        "@type": "Person",
        "name": "Muhammad Abdullah",
        "jobTitle": "CEO & Principal"
      },
      "telephone": "+923059312383",
      "email": "contact@shahid-enterprises.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Behind Dream Land Cinema, Jilani Road",
        "addressLocality": "Multan",
        "addressRegion": "Punjab",
        "postalCode": "60000",
        "addressCountry": "PK"
      },
      "areaServed": [
        { "@type": "Place", "name": "Europe" },
        { "@type": "Place", "name": "Gulf Cooperation Council" },
        { "@type": "Place", "name": "Middle East" },
        { "@type": "Place", "name": "North Africa" }
      ],
      "hasCredential": [
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "EU Export License",
          "name": "EU Establishment Approval #06-MINFAL-SHE"
        },
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "Food Safety Certification",
          "name": "HACCP Certificate #191583 (ACS Registrars Pakistan)"
        },
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "Religious Compliance",
          "name": "Halal Supply-Chain Certification"
        }
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+923059312383",
        "email": "contact@shahid-enterprises.com",
        "contactType": "sales",
        "availableLanguage": ["English", "Urdu"]
      },
      "sameAs": [
        "https://www.linkedin.com/company/shahidenterprises-official/"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.shahid-enterprises.com/#website",
      "url": "https://www.shahid-enterprises.com/",
      "name": "Shahid Enterprises",
      "publisher": {
        "@id": "https://www.shahid-enterprises.com/#organization"
      },
      "inLanguage": "en"
    }
  ]
}
```

### 8.2 `Product` / `ItemList` + `BreadcrumbList` Schema (`/products`, `/natural-sheep-casings`, `/afghani-sheep-casings`, `/goat-casings`)

*(Use `Product` on single-product pages `/afghani-sheep-casings`, `/natural-sheep-casings`, `/goat-casings`, and `CollectionPage` + `ItemList` on `/products`. Below is the blueprint for `/afghani-sheep-casings` and the product entries for `/products`.)*

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.shahid-enterprises.com/afghani-sheep-casings#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.shahid-enterprises.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Natural Sheep Casings",
          "item": "https://www.shahid-enterprises.com/natural-sheep-casings"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Afghani Sheep Casings",
          "item": "https://www.shahid-enterprises.com/afghani-sheep-casings"
        }
      ]
    },
    {
      "@type": "Product",
      "@id": "https://www.shahid-enterprises.com/afghani-sheep-casings#product",
      "name": "Afghani Natural Sheep Casings",
      "description": "Export-grade Afghani natural sheep casings (HS Code 0504.00) in calibers 14/16mm to 26/28mm, graded AA, A, AB, B, and C. Wet-salted and dry-salted hanks packed in food-grade export drums. EU Reg #06-MINFAL-SHE, HACCP #191583, and Halal certified.",
      "category": "Natural Sheep Casings",
      "sku": "SE-ASC-1428",
      "mpn": "0504.00",
      "image": [
        "https://www.shahid-enterprises.com/images/afghani_casings.webp",
        "https://www.shahid-enterprises.com/images/factory_interior_1.webp"
      ],
      "brand": {
        "@type": "Brand",
        "name": "Shahid Enterprises"
      },
      "manufacturer": {
        "@id": "https://www.shahid-enterprises.com/#organization"
      },
      "countryOfOrigin": {
        "@type": "Country",
        "name": "PK"
      },
      "additionalProperty": [
        { "@type": "PropertyValue", "name": "Caliber Range", "value": "14/16mm to 26/28mm" },
        { "@type": "PropertyValue", "name": "Quality Grades", "value": "AA, A, AB, B, C" },
        { "@type": "PropertyValue", "name": "Preservation", "value": "Wet-salted and Dry-salted" },
        { "@type": "PropertyValue", "name": "HS Tariff Code", "value": "0504.00" },
        { "@type": "PropertyValue", "name": "Minimum Order Quantity", "value": "3,000 hanks" }
      ],
      "offers": {
        "@type": "Offer",
        "url": "https://www.shahid-enterprises.com/contact",
        "availability": "https://schema.org/InStock",
        "itemCondition": "https://schema.org/NewCondition",
        "businessFunction": "http://purl.org/goodrelations/v1#Sell",
        "eligibleQuantity": {
          "@type": "QuantitativeValue",
          "minValue": 3000,
          "unitText": "hanks"
        },
        "priceSpecification": {
          "@type": "PriceSpecification",
          "priceCurrency": "EUR",
          "description": "Wholesale B2B export quotes provided per caliber, grade, and EXW/CIF terms."
        },
        "seller": {
          "@id": "https://www.shahid-enterprises.com/#organization"
        }
      }
    }
  ]
}
```

### 8.3 Complete `FAQPage` + `BreadcrumbList` Schema (`/faq` — Synced 100% with All 11 Visible Questions)

*(Remember: Include all 11 visible questions—currently items #9 "What shipping and export documents do you provide?" and #11 "Can I visit or audit your facility?" are omitted from `faq/page.tsx` JSON-LD, and `[3000]` must be fixed to `3,000` in both visible JSX and JSON-LD!)*

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.shahid-enterprises.com/" },
        { "@type": "ListItem", "position": 2, "name": "FAQ", "item": "https://www.shahid-enterprises.com/faq" }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is your minimum order quantity (MOQ)?",
          "acceptedAnswer": { "@type": "Answer", "text": "Our standard MOQ is 3,000 hanks per shipment. We also offer trial/sample orders for new buyers. Contact us to discuss your specific requirements." }
        },
        {
          "@type": "Question",
          "name": "Can I request product samples before placing a bulk order?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. We offer sample orders for qualified buyers. Please contact our export team with your company details and we will arrange samples." }
        },
        {
          "@type": "Question",
          "name": "What calibers of sheep casings do you offer?",
          "acceptedAnswer": { "@type": "Answer", "text": "We supply sheep casings in all standard calibers from 14/16mm up to 26/28mm, sorted by quality grades: AA, A, AB, B, and C." }
        },
        {
          "@type": "Question",
          "name": "Do you offer custom caliber sorting or private label packaging?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. We offer OEM and custom sizing options. Contact us with your specifications and we will provide a tailored quote." }
        },
        {
          "@type": "Question",
          "name": "Are your products Halal certified?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. All our products are sourced and processed under full Halal compliance, certified throughout the supply chain from sourcing to final packaging." }
        },
        {
          "@type": "Question",
          "name": "Which countries do you export to?",
          "acceptedAnswer": { "@type": "Answer", "text": "We currently export to Germany, Netherlands, UK, France, Italy, Spain, Poland, UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman, Morocco, and more. Contact us if your country is not listed." }
        },
        {
          "@type": "Question",
          "name": "What are your payment terms?",
          "acceptedAnswer": { "@type": "Answer", "text": "We accept Letter of Credit (LC), Telegraphic Transfer (T/T), and advance payment. Terms are discussed and agreed upon per order." }
        },
        {
          "@type": "Question",
          "name": "How long does shipping take?",
          "acceptedAnswer": { "@type": "Answer", "text": "Sea freight to Europe typically takes 25–35 days. Gulf shipments take approximately 10–20 days. Air freight is available for urgent orders." }
        },
        {
          "@type": "Question",
          "name": "What shipping and export documents do you provide?",
          "acceptedAnswer": { "@type": "Answer", "text": "We provide Commercial Invoice, Packing List, Certificate of Origin, Health Certificate, Halal Certificate, Phytosanitary Certificate, and Bill of Lading." }
        },
        {
          "@type": "Question",
          "name": "Are you EU approved for export?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. Our facility holds a valid EU Export License (Reg #06-MINFAL-SHE) for natural casings of animal origin, compliant with EU food safety regulations." }
        },
        {
          "@type": "Question",
          "name": "Can I visit or audit your facility?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. We welcome facility visits and third-party audits at our Multan, Pakistan processing plant. Please contact us to schedule in advance." }
        }
      ]
    }
  ]
}
```

### 8.4 Route-Level Schema Assignment

- `/about`: `AboutPage` + `BreadcrumbList` + `Person` (`Muhammad Abdullah`) linked to `#organization`.
- `/contact`: `ContactPage` + `BreadcrumbList` linked to `#organization`.
- `/export-markets` & regional pages: `WebPage` + `BreadcrumbList` + `Service` (`areaServed` array of countries).
- `/certifications`: `WebPage` + `BreadcrumbList` + `hasCredential` definitions.

---

## 9. Programmatic & Keyword-Cluster Landing Page Plan

### 9.1 Keyword Clustering & Intent Separation (`seo-cluster` Rules)

Applying SERP-overlap and search-intent rules, target keywords split into distinct commercial/informational hubs—**do not cannibalize** them on a single generic page:

| Cluster | Primary Target Keyword | Secondary / Long-Tail Keywords | Search Intent | Target URL |
|---|---|---|---|---|
| **Core Commercial Hub** | `natural sheep casings` | `sheep casings`, `natural sheep sausage casings`, `halal sheep casings`, `buy natural sheep casings wholesale` | Commercial / Category Hub | **`/natural-sheep-casings`** |
| **Origin / Flagship Spoke** | `Afghani sheep casings` | `Afghani sheep casings supplier`, `Afghan natural sheep casings`, `Afghani salted sheep casings Pakistan` | Commercial / Product Origin | **`/afghani-sheep-casings`** |
| **Manufacturer & Exporter B2B Hub** | `manufacturer of sheep casings` & `exporter of sheep casings` | `sheep casings manufacturer Pakistan`, `sheep casings exporter`, `wholesale sheep casings supplier Multan` | B2B Supplier / Vendor Selection | **`/sheep-casings-manufacturer-exporter`** |
| **Secondary Category Spoke** | `natural goat casings` | `halal goat casings exporter`, `goat casings for snack sticks and chorizo` | Commercial / Product | **`/goat-casings`** |
| **Technical Spec Spoke** | `sheep casing calibers` | `16/18mm sheep casings`, `20/22mm sheep casings`, `22/24mm sheep casings`, `sheep casing grading AA AB` | Commercial-Technical Investigation | **`/sheep-casings-calibers`** |
| **Regional Export Spokes** | `sheep casings exporter Europe` / `GCC` / `North Africa` | `EU approved sheep casings Germany`, `halal sheep casings UAE Saudi Arabia`, `sheep casings Morocco` | Geo-Targeted B2B Trade | **`/export-markets/europe`**, **`/export-markets/gulf`**, **`/export-markets/north-africa`** |

### 9.2 Doorway-Page & Scaled Content Abuse Quality Gates (`seo-programmatic` + `qrg-and-spam-policies.md`)

> [!WARNING]
> **Anti-Slop & Doorway Prevention Gate:** Google's Scaled Content Abuse and Doorway Page policies penalize templated B2B city/country/caliber swaps where sibling pages recycle the same paragraph boilerplate. Every programmatic or cluster URL **must** satisfy all five gates before deployment:

1. **Uniqueness Bar Per URL:**
   - Distinct structured data module unique to that URL (e.g., caliber-to-sausage yield calculator/table on `/sheep-casings-calibers`; EU TRACES & Regulation 2019/627 veterinary compliance table on `/export-markets/europe`; Halal slaughter/GCC port transit matrix on `/export-markets/gulf`; Afghani vs. local breed elasticity & wall-thickness comparison on `/afghani-sheep-casings`).
   - Non-interpolated editorial narrative (`600–1,000+` original words grounded in Multan plant data, HS Code `0504.00`, AQD/MINFAL `#06-MINFAL-SHE`, HACCP `#191583`).
2. **GEO Direct-Answer Block First:** Every page opens directly beneath `<h1>` with a self-contained **40–80 word direct-answer summary** naming the exact entity (`Shahid Enterprises`), location (`Multan, Pakistan`), compliance (`EU #06-MINFAL-SHE`, `HACCP #191583`, `Halal`), and specs—maximizing featured snippet and AI Overview/ChatGPT/Perplexity citability.
3. **Zero Client Hydration Gaps:** All programmatic templates must render full text, spec tables, `<h1>`–`<h3>`, canonicals, and `<script type="application/ld+json">` on the server (SSR/SSG via Next.js App Router data config).
4. **Controlled Batch Rollout (30/50 Gate):** Build the **6 Tier-1/Tier-2 core pages first** (`/natural-sheep-casings`, `/afghani-sheep-casings`, `/sheep-casings-manufacturer-exporter`, `/goat-casings`, `/sheep-casings-calibers`, plus 3 regional export pages = **8 new URLs total**). Never generate thin country-by-country permutations (`sheep-casings-exporter-poland`, `sheep-casings-exporter-spain`) unless backed by country-specific customs/import protocols and distinct case data.
5. **Pre-Ship Automated Gate:** Run `seo-engine page <url> --fail-on warning --json` and `seo-engine crawl <site-url> --fail-on critical --json` before merging to production.

### 9.3 Exact Content Blueprints for Priority New Landing Pages

#### A. `/natural-sheep-casings` (Primary Category Hub)
- **Title (`56 chars`):** `Natural Sheep Casings Wholesale & Export | Shahid Enterprises` (`title` prop: `Natural Sheep Casings Wholesale & Export`)
- **Meta Description (`150 chars`):** `EU-approved natural sheep casings for sausage manufacturing. Calibers 14/16mm to 26/28mm, grades AA–C, wet or dry-salted. Halal & HACCP certified export.`
- **H1:** `Natural Sheep Casings for Commercial Sausage Production`
- **40–80 Word Answer Block:** Explain why natural sheep submucosa casings deliver superior tenderness ("snap"), smoke permeability, and cooking shrink compared to collagen/artificial skins, plus Shahid Enterprises' calibrated supply (`14/16mm–26/28mm`, grades `AA–C`, `91.4m` hanks, `3,000`-hank MOQ).
- **Unique Structured Modules:**
  1. **Caliber & Sausage Pairing Table** (`14/16mm` Snack Sticks/Cocktail -> `16/18mm` Chipolatas -> `18/20mm` Breakfast Links -> `20/22mm` Wieners/Hot Dogs -> `22/24mm` Frankfurters -> `24/26mm` & `26/28mm` Bockwurst/Bratwurst/Merguez).
  2. **Quality Grade Comparison Table** (`AA`, `A`, `AB`, `B`, `C` — wall clarity, tensile strength, knot/pinhole tolerance, pieces per hank).
  3. **Preservation & Hank Yield Table** (Wet-salted vs. dry-salted, shelf life `12–24 months`, storage temperature `4–10°C`, meat stuffing yield kg/hank).
- **Schema:** `Product` + `BreadcrumbList` + `FAQPage` (buyer prep/soaking & storage questions).

#### B. `/afghani-sheep-casings` (Flagship Origin Spoke)
- **Title (`55 chars`):** `Afghani Sheep Casings Exporter Pakistan | Shahid Enterprises` (`title` prop: `Afghani Sheep Casings Exporter Pakistan`)
- **Meta Description (`151 chars`):** `Premium Afghani sheep casings processed and graded in Multan, Pakistan. High tensile strength for high-speed sausage stuffers. EU, HACCP & Halal approved.`
- **H1:** `Afghani Sheep Casings — Graded for High-Speed Sausage Lines`
- **40–80 Word Answer Block:** Explain why Afghani highland sheep casings are prized across Germany, UK, Netherlands, and the Gulf for wall elasticity, burst resistance on automated stuffing horns, uniform milky-white appearance, and Pakistan cross-border processing/EU veterinary certification (`06-MINFAL-SHE`).
- **Unique Structured Modules:**
  1. **Afghani vs. Standard Sheep Casing Performance Table** (elasticity, burst strength, stuffing machine compatibility, visual clarity).
  2. **Processing & Export Flow from Afghanistan Livestock -> Multan HACCP Plant -> EU/GCC Ports** (using `/images/afghani_sheep.webp` + `/images/afghani_casings.webp` + `/images/factory_interior_1.webp`).
  3. **Available Caliber & Packing Specs** (`200–350 hanks` per food-grade HDPE export barrel/drum).
- **Schema:** `Product` + `BreadcrumbList`.

#### C. `/sheep-casings-manufacturer-exporter` (B2B Commercial Intent Hub)
- **Title (`59 chars`):** `Sheep Casings Manufacturer & Exporter | Shahid Enterprises` (`title` prop: `Sheep Casings Manufacturer & Exporter`)
- **Meta Description (`154 chars`):** `Direct manufacturer & exporter of natural sheep casings in Multan, Pakistan since 1970. EU Reg #06-MINFAL-SHE, HACCP #191583, Halal. L/C & T/T bulk export.`
- **H1:** `Manufacturer & Exporter of Natural Sheep Casings Since 1970`
- **40–80 Word Answer Block:** Direct statement establishing Shahid Enterprises as a **direct factory processor (not a broker)** located in Multan, Pakistan (`Behind Dream Land Cinema, Jilani Road`), manufacturing and exporting salted natural sheep casings (`HS Code 0504.00`) under EU approval `#06-MINFAL-SHE` and HACCP `#191583`.
- **Unique Structured Modules:**
  1. **Direct Manufacturer Credentials & Export Capacity Table** (Establishment Code `06-MINFAL-SHE`, HACCP `#191583`, HS Code `0504.00`, MOQ `3,000` hanks, Sample Trial Program, Payment Terms `Irrevocable L/C` / `T/T`, Incoterms `EXW Multan` / `CFR` / `CIF`, Transit `25–35 days` EU sea freight / `10–20 days` GCC / air freight).
  2. **7-Step Factory Processing & Export Documentation Checklist** (Veterinary Ante/Post-Mortem Sourcing -> Scraping/Desliming -> Water-Pressure Calibration -> Grading `AA–C` -> Salt Curing -> Lab Micro Testing -> Export Health/Halal/Origin Certs).
- **Schema:** `Organization` + `Service` (`areaServed`: EU, UK, GCC, North Africa) + `BreadcrumbList`.

#### D. Supporting Cluster Spokes (Phase 2 Expansion)
- **`/goat-casings`:** Dedicated `Product` page targeting `natural goat casings`, `halal goat casings exporter`, snack sticks, chorizo, and merguez applications (`14/16mm–26/28mm`).
- **`/sheep-casings-calibers`:** Interactive/filterable technical reference matrix (`14/16mm` to `26/28mm`, hank length `91.4m / 100 yds`, strands/hank, meat yield/hank, stuffing nozzle sizes) — designed as a linkable industry asset for food technologists.
- **`/export-markets/europe`, `/export-markets/gulf`, `/export-markets/north-africa`:** Region-specific compliance hubs detailing EU veterinary border inspection/TRACES documentation (`Germany, Netherlands, UK, France, Italy, Spain, Poland`), GCC SFDA/Halal Arabic documentation (`UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman`), and North African Halal supply (`Morocco, Algeria, Tunisia, Egypt`).

---

## 10. 90-Day SEO & Authority Growth Roadmap

### Days 0–30: Technical Foundations, Rendering Parity & On-Page Fixes
- **Deploy Infrastructure Fixes:** Fix Vercel apex `shahid-enterprises.com` **`307` -> `308`/`301` permanent redirect**; remove global canonical from `layout.tsx`; fix `manifest.json` `/logo.png` -> `/icon.png`; fix `Footer.tsx` `#` link; fix `[3000]` FAQ typo; fix `sitemap.ts` `lastModified` dates; add `/llms.txt` and `not-found.tsx`.
- **Fix SSR Visibility & Schema:** Switch JSON-LD from `<Script>` to native `<script type="application/ld+json">`; fix `StatCounter` `0+` SSR state; remove initial `opacity: 0` from Hero & `AnimatedSection` SSR render; surface `06-MINFAL-SHE` and `HACCP #191583` in SSR HTML.
- **Deploy Meta, Heading & Alt Overhaul:** Apply all Section 4 meta tags (killing duplicate `| Shahid Enterprises`), Section 5 semantic `H1`–`H3` outlines, and Section 7 descriptive `alt` + explicit dimensions across existing 10 routes.
- **Verification Gate:** Run `seo-engine crawl https://www.shahid-enterprises.com/ --max-pages 100 --fail-on warning --json` and verify `page_score >= 90` and `schema.score == 100` on all 10 routes.

### Days 31–60: Hub-and-Spoke Expansion & Content Depth
- **Ship Tier-1 Keyword Hubs:** Launch `/natural-sheep-casings`, `/afghani-sheep-casings`, `/sheep-casings-manufacturer-exporter`, `/goat-casings`, and `/sheep-casings-calibers` with unique spec tables, 40–80 word GEO answer blocks, `Product`/`BreadcrumbList` JSON-LD, and internal hub-and-spoke links in `Navbar` + `Footer`.
- **Ship Regional Export Spokes:** Launch `/export-markets/europe`, `/export-markets/gulf`, and `/export-markets/north-africa` with customs/documentation specifics.
- **Submit & Monitor in Google Search Console:** Resubmit updated `sitemap.xml`, run `seo-engine gsc inspect` on every new/updated URL, and trigger `seo-engine indexnow` for Bing/Yandex discovery.

### Days 61–90: Off-Page Authority, B2B Citations & Drift Monitoring
- **Close the Zero-Backlink Gap:** Register verified company profiles with exact NAP (`Shahid Enterprises`, `Behind Dream Land Cinema, Jilani Road, Multan 60000, Pakistan`, `+92 305 9312383`, `https://www.shahid-enterprises.com/`) and EU Reg `#06-MINFAL-SHE` across high-authority trade ecosystems where competitors already appear:
  - **Pakistan Trade & Regulatory Directories:** TDAP (Trade Development Authority of Pakistan), Multan Chamber of Commerce & Industry (MCCI), Pakistan Agri Exporters, Business YellowPages Pakistan.
  - **Global B2B Trade Marketplaces & Data Portals:** Alibaba / TradeKey / ExportHub / Kompass / Europages / Volza supplier verification / INSCA (International Natural Sausage Casing Association) or ENSCA directories if eligible.
  - **Google Business Profile (GBP):** Claim/verify physical factory profile in Multan (`Behind Dream Land Cinema, Jilani Road`) under manufacturer/exporter categories linking to `https://www.shahid-enterprises.com/`.
  - **B2B Linkable Assets:** Publish a downloadable `Natural Sheep Casings Technical Specification & Caliber Guide (PDF)` and interactive stuffing yield guide on `/sheep-casings-calibers` to attract editorial links from sausage equipment and meat-processing blogs.
- **Ongoing Regression Control:** Run `seo-engine drift baseline` after Day-30 and Day-60 deploys and `seo-engine drift compare --fail-on change` in CI alongside `seo-engine gsc query` to track impression and CTR growth across all 5 B2B keyword clusters.
