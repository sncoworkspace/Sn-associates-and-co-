# TARGET_ARCHITECTURE.md — SN Associates & Co

**Date:** 03 December 2026  
**Target Domain:** `https://snassociatesandco.com/`

---

## 1. Platform & Stack Decision (Preserve Existing Stack)

Per Rule 3 (no unapproved platform migrations):
- **Frontend:** React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + `react-router-dom` (`BrowserRouter`) + `react-helmet-async`.
- **Static SEO Prerendering:** Keep `scripts/prerender.js` + `scripts/verify-build-audit.js` so every indexable route outputs static HTML with unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, `<h1>`, and JSON-LD.
- **Hosting & Edge Routing:** Netlify (`netlify.toml` with single-hop 301 canonicalization to `https://snassociatesandco.com`, `/404.html` 404 handling, and `/.netlify/functions/*`).
- **Backend / Database / Auth:** Supabase (`@supabase/supabase-js`) with strict Row Level Security (RLS).
- **Transactional Email:** Netlify Function (`/.netlify/functions/send-email`) calling Resend API with `RESEND_API_KEY` stored in Netlify server environment variables (never client-side).

---

## 2. Target Information Architecture & Navigation

### Top-Level Navigation (7 Primary Items)
1. **Home** (`/`)
2. **Services** (`/services`) — dropdown/hub for Incorporation, GST, Income Tax, Accounting/CFO, Legal/DPDP, Startup Advisory
3. **Industries** (`/industries` — Phase 3)
4. **Locations** (`/locations` — Electronic City HQ + Bengaluru & Karnataka service coverage)
5. **Resources** (`/resources` — Guides, Blog, Compliance Calendar, Calculators/Tools, Checklists)
6. **About Us** (`/about`)
7. **Contact** (`/contact`) + Primary CTAs: **WhatsApp** & **Book Consultation** (`/book-consultation`)

*Secondary links (SNAC Academy, Courses/Store, Careers, Privacy Policy, Terms of Service, Disclaimer) remain accessible in the footer and utility/mobile menus without crowding the primary header.*

---

## 3. URL & Canonical Architecture

- **Canonical Convention:** `https://snassociatesandco.com/<path>` (no trailing slash on sub-routes, matching existing `netlify.toml`, `sitemap.xml`, and `verify-build-audit.js`).
- **Preserved High-Value Routes:**
  - `/`, `/about`, `/services`, `/contact`, `/book-consultation`, `/resources`, `/blog`, `/news`, `/snac-academy`, `/store`, `/careers`, `/testimonials`, `/compliance-calendar`, `/case-studies`, `/privacy-policy`, `/terms-of-service`
  - `/services/company-registration`, `/services/gst-registration-filing`, `/services/income-tax-filing`, `/services/trademark`, `/services/trademark-registration`, `/services/startup-india-msme`, `/services/gst`, `/services/tax`, `/services/audit`
  - `/ca-firm-in-bangalore`, `/locations/electronic-city`, `/locations/whitefield`, `/locations/peenya-industrial-area` (plus `/locations` directory and verified hubs in Phase 2)
  - `/tools/gst-calculator`, `/tools/income-tax-calculator`, `/tools/incorporation-estimator`, `/tools/compliance-health-check`
- **301 Redirects:** Preserve existing 301s in `netlify.toml` and map any retired/live-only URLs to their closest equivalent page before removing any route.
- **Noindex Routes:** `/admin`, `/cart`, `/checkout`, `/order-success`, `/login`, `/auth/callback`, `/reset-password`, `/my-learning`, `/embed/*`.

---

## 4. Lead Generation, CRM & Security Architecture

```text
Visitor (Service / Location / Tool / Contact / Consultation)
   │
   ├──► WhatsApp CTA (wa.me/917406581456 + context prefill + whatsapp_click event)
   ├──► Phone CTA (tel:+917406581456 + phone_click event)
   └──► Enquiry Form (Contact / Book Consultation)
           │
           ├──► Client validation + honeypot/anti-spam + privacy consent checkbox
           ├──► Persist to Supabase `leads` / `bookings` (via formDb / server endpoint)
           ├──► Trigger Netlify Function `/.netlify/functions/send-email` (Resend)
           │       ├──► Internal notification to monitored firm inbox
           │       └──► Customer acknowledgement (reference + expected response window)
           ├──► Analytics: `generate_lead` / `consultation_request` (NO PII in GA4)
           └──► CRM Admin (`/admin` -> Forms/Leads tab)
```

### Security & Privacy Controls
- Never expose `RESEND_API_KEY`, service-role keys, or admin credentials in client bundles.
- Restrict `Access-Control-Allow-Origin` on Netlify Functions to `https://snassociatesandco.com` (plus `localhost` in dev).
- Do not request PAN, Aadhaar, bank statements, or OTPs on public first-contact forms.
- Require explicit consent checkbox + link to `/privacy-policy` and `/disclaimer`.

---

## 5. Local SEO & Structured Data Architecture

- **One Real Office:** `#1, 1st Floor, Electronic City Main Road, Bettadasanapura, Bangalore – 560100`.
- **Service-Area Clarity:** Locality pages (`/locations/*`) explicitly state service delivery mode (Electronic City office appointment, remote/online, or onsite where available) and never fabricate local branch addresses or pins.
- **JSON-LD Rules:**
  - `Organization` / `AccountingService` for the verified Electronic City office only.
  - `BreadcrumbList` per page.
  - `Article` / `BlogPosting` for guides/blog posts with author & reviewed date.
  - Remove misleading global `FAQPage` markup from `index.html` where FAQs are not visible on every page.
