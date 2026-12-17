# PROJECT_AUDIT.md — SN Associates & Co (Phase 0 Baseline Audit)

**Audit Date:** 03 December 2026  
**Audited Website:** https://snassociatesandco.com/  
**Audited Workspace:** `c:\Users\CSC\Documents\sn assocites`  
**Latest Development Branch Observed:** `logo_and_engagement_refresh` (`fec7637`) in worktree `C:\Users\CSC\.gemini\antigravity\worktrees\sn assocites\logo_and_engagement_refresh`

---

## 1. Executive Summary & Critical Repository Finding

The repository currently has a **split-branch and dual-folder structure** that must be understood before any code changes:

1. **Root directory (`c:\Users\CSC\Documents\sn assocites`) on branch `main` (`7be8635`):**
   - Contains a legacy root React 19 + Vite 6 + `HashRouter` app (`App.tsx`, `pages/`, `components/`).
   - Also contains the nested `sn-associates-&-co/` directory with uncommitted local modifications (`Disclaimer.tsx`, `netlify/`, `api/`, `vercel.json`, `AdminDashboard.tsx`, etc.).
2. **Worktree `logo_and_engagement_refresh` (`fec7637`):**
   - Contains the actively developed application in `sn-associates-&-co/` with 24+ commits ahead of `main`, including `BrowserRouter`, `react-helmet-async`, static HTML prerendering (`scripts/prerender.js`), automated build/SEO audit (`scripts/verify-build-audit.js`), 45+ page components, statutory service hubs, 4 interactive tools, 3 local SEO pages (`/locations/whitefield`, `/locations/peenya-industrial-area`, `/locations/electronic-city`, plus `/ca-firm-in-bangalore`), embeddable calculators, `ComplianceCalendar`, `CaseStudies`, and `netlify/functions/send-email.js`.
3. **Live Production Site (`https://snassociatesandco.com/`):**
   - Served via **Netlify Edge** (`Server: Netlify`, `X-Nf-Request-Id`), with HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`.
   - Live `sitemap.xml` (`lastmod: 2026-10-24`) includes 59+ URLs including `/locations`, 14 `/locations/*` hubs, `/startup-packages/legal-launchpad-3-year-tax-exemption`, `/startup-legal-and-loan-support`, and `/loans/*` pages that are **not present in `logo_and_engagement_refresh` (`fec7637`) or `main` (`7be8635`)**. The live site is therefore running a build deployed from another source/branch not currently checked out in `logo_and_engagement_refresh` or `main`.

---

## 2. Current Framework, Tooling & Stack (`sn-associates-&-co` on `fec7637`)

| Layer | Observed Implementation | Notes |
|---|---|---|
| **Frontend Framework** | React `^19.2.1`, React DOM `^19.2.1`, TypeScript `~5.8.2` | Uses `BrowserRouter` (`react-router-dom ^7.10.1`) |
| **Build Tool** | Vite `^6.2.0` + `@vitejs/plugin-react ^5.0.0` | `npm run build` runs `vite build && node scripts/prerender.js` |
| **Styling** | Tailwind CSS `^4.1.18` (`@tailwindcss/vite`, `@tailwindcss/postcss`) | Google Fonts: `Plus Jakarta Sans`, `Inter` |
| **SEO / Head** | `react-helmet-async ^3.0.0` + custom `scripts/prerender.js` | Prerenders static HTML per route into `dist/` |
| **Hosting & Routing** | Netlify (`netlify.toml`) | `publish = "dist"`, `functions = "netlify/functions"`, 301 apex/www normalization, `/api/* -> /.netlify/functions/:splat`, `/* -> /404.html (404)` |
| **Database / Auth** | Supabase (`@supabase/supabase-js ^2.48.1`) | Project ref `caxpqdkabqqkwrhrajus` configured in `services/config.ts` with fallback anon key |
| **Email** | Netlify Function `netlify/functions/send-email.js` + `services/emailService.ts` | Uses `RESEND_API_KEY` env var on Netlify; `from: 'SN Associates <onboarding@resend.dev>'` |
| **Payments** | Razorpay checkout script in `index.html` (`checkout.razorpay.com/v1/checkout.js`) | Used for Store / Courses / Consultation flows |
| **AI / Chat** | `@google/genai ^1.31.0` | Used in `ChatWidget` / `blogEngine.ts` |
| **Testing / Verification** | `node scripts/verify-build-audit.js` | Passes locally on `fec7637` (36 sitemap URLs, 301 checks, 404 check, prerender checks) |

---

## 3. Route & Page Inventory

### A. Routes in `logo_and_engagement_refresh` (`fec7637`)
- **Core:** `/`, `/about`, `/services`, `/contact`, `/book-consultation`, `/testimonials`, `/careers`, `/resources`, `/blog`, `/news`, `/snac-academy`, `/store`, `/product/:id`, `/cart`, `/checkout`, `/order-success`, `/login`, `/auth/callback`, `/my-learning`, `/enrollment`, `/reset-password`, `/privacy-policy`, `/terms-of-service`, `/admin`, `* -> NotFound`
- **Service Hubs:** `/services/tax`, `/services/audit`, `/services/gst`, `/services/trademark`, `/services/company-registration`, `/services/gst-registration-filing`, `/services/income-tax-filing`, `/services/trademark-registration`, `/services/startup-india-msme`
- **Venture / Corporate Hubs:** `/startup-loans/sidbi-venture-debt-fund-of-funds-documentation`, `/venture-legal/term-sheet-sha-ssa-safe-note-drafting-review`, `/corporate-compliance/dpdp-act-2023-ai-saas-privacy-compliance-audit`
- **Tools & Embeds:** `/tools/gst-calculator`, `/tools/income-tax-calculator`, `/tools/incorporation-estimator`, `/tools/compliance-health-check`, `/embed/gst-calculator`, `/embed/income-tax-calculator`
- **Locations & Proof:** `/ca-firm-in-bangalore`, `/locations/whitefield`, `/locations/peenya-industrial-area`, `/locations/electronic-city`, `/compliance-calendar`, `/case-studies`

### B. Additional Live Routes Observed on `https://snassociatesandco.com/sitemap.xml` (Missing from `fec7637`)
- `/locations` directory and 11 additional locality pages (`/locations/hsr-layout`, `/locations/koramangala`, `/locations/indiranagar`, `/locations/manyata-tech-park`, `/locations/bommasandra`, `/locations/jp-nagar`, `/locations/mysuru`, `/locations/mangaluru`, `/locations/hubballi-dharwad`, `/locations/belagavi`, `/locations/tumakuru`)
- `/startup-legal-and-loan-support`, `/startup-packages/legal-launchpad-3-year-tax-exemption`
- `/loans/*` (5 pages), `/startup-loans/cgss-*`, `/startup-loans/cgtmse-*`, `/startup-loans/karnataka-elevate-*`
- `/venture-legal/dpiit-*`, `/venture-legal/co-founder-*`, `/venture-legal/legal-financial-due-diligence-*`
- `/corporate-compliance/fema-*`, `/corporate-compliance/msme-samadhaan-*`, `/corporate-compliance/virtual-general-counsel-*`

---

## 4. Forms, Lead Journey & CRM/Admin Audit

1. **Contact Form (`pages/Contact.tsx`):**
   - Submits `POST` to `${API_URL}/api/leads`.
   - **Critical Risk:** `netlify.toml` rewrites `/api/*` to `/.netlify/functions/:splat`, but `netlify/functions/leads.js` **does not exist** in `fec7637` (only `send-email.js` exists). On Netlify without an external `VITE_API_URL`, contact form submissions will fail with 404 unless wired to `formDb` (Supabase) or a Netlify Function!
   - Also fires `gtag('event', 'conversion', { send_to: '${ADS_ID}/contact_form_submission' })` (placeholder label comment in code).
2. **Book Consultation (`pages/BookConsultation.tsx`):**
   - Uses `formDb.getConsultants()`, `formDb.getPublicBookedSlots()`, and `formDb.submitBooking()` backed by Supabase (`services/localDb.ts`).
3. **Email Notifications (`services/emailService.ts` & `netlify/functions/send-email.js`):**
   - `emailService.ts` hardcodes `https://sn-associates-and-co.netlify.app/.netlify/functions/send-email` instead of relative `/.netlify/functions/send-email`.
   - `send-email.js` sends from `SN Associates <onboarding@resend.dev>` (Resend sandbox domain, not a verified `@snassociatesandco.com` domain) and sets `Access-Control-Allow-Origin: '*'`.
4. **Admin / CRM (`pages/AdminDashboard.tsx`):**
   - Existing tabs: `dashboard`, `users`, `orders`, `blogs`, `forms`, `logs`, `store`, `services`, `resources`, `settings`, `academy-library`, `academy-analytics`, `internships`.
   - Admin authorization checks `AUTHORIZED_ADMIN_EMAILS` (`snco.workspace@gmail.com`, `admin@snassociatesandco.com`) in `services/authService.ts`.

---

## 5. SEO, Analytics, Content & Security Findings

1. **Contact Email Mismatch:** Live site brief lists `info@snassociatesandco.com`, whereas `index.html`, `Contact.tsx`, `Footer.tsx`, `Careers.tsx`, `PrivacyPolicy.tsx`, and `OrderSuccess.tsx` in `fec7637` display `snco.workspace@gmail.com`.
2. **Outdated Calculator Label & Absolute Guarantee:** `IncorporationEstimatorPage.tsx` displays `FY 2025-26` (current date is Dec 2026 / FY 2026-27) and states `100% Name Approval Guarantee`.
3. **Unverified / High-Risk Claims:** `Home.tsx` displays `5000+` Clients Served, `100%` Success Rate, `100% Compliant`, `10,000+ ITRs filed`. `CaseStudies.tsx` lists `100%` ITC Leakage Plugged and `₹0 (100% Relief)` without documented client sign-off in the repo.
4. **Structured Data Risks (`index.html`):** Contains global `AccountingService` + `FAQPage` JSON-LD on every page via `index.html` template. `AccountingService` lists `snco.workspace@gmail.com` and `areaServed: India`.
5. **Analytics (`index.html` & `components/Analytics.tsx`):** GA4 `G-DM6K805EKR` and Google Ads `AW-17851081020` are installed in `index.html` and managed in `Analytics.tsx`.
6. **Navigation Overload (`components/Layout.tsx`):** Top nav has 11 items (`Home`, `About Us`, `Services`, `Compliance Calendar`, `Case Studies`, `Resources`, `Blog`, `SNAC Academy`, `Courses`, `Careers`, `Contact`), plus Cart/Account/Book Consultation, exceeding the clean 7-item task-oriented target.
7. **Security:**
   - Supabase anon key is in `services/config.ts` (public anon key is normal for client apps, provided RLS is strictly enforced on all Supabase tables).
   - No `.env` secrets are committed in `fec7637`.
   - `netlify.toml` includes strong security headers (`X-Frame-Options: DENY`, `HSTS`, `nosniff`, `Referrer-Policy`).

---

## 6. Unknowns Requiring Owner / Environment Verification

1. **Source of Current Live Netlify Build:** Which local folder, zip (`SN-Associates-CRM-source-2026-08-31.zip`), or external repo produced the live `2026-10-24` deployment on `snassociatesandco.com`?
2. **Official Email & Resend Domain:** Should all public pages use `info@snassociatesandco.com` or `snco.workspace@gmail.com`? Is `snassociatesandco.com` verified in Resend?
3. **Supabase RLS & Edge Functions:** Live RLS policies on `leads`, `bookings`, `orders`, `profiles` in project `caxpqdkabqqkwrhrajus` cannot be verified from client code alone.
4. **Google Business Profile, Search Console & Ads Labels:** Exact GBP primary/secondary categories, Search Console verification status, and actual Google Ads conversion label for `contact_form_submission`.
5. **Professional Credentials & Claim Evidence:** Documentary proof for 5,000+ clients, 10,000+ ITRs, ₹150 Cr+ capital, 4.9/5 rating, and qualified CA/Advocate sign-off for tax/legal pages.
