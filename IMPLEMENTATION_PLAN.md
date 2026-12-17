# IMPLEMENTATION_PLAN.md — SN Associates & Co

**Date:** 03 December 2026  
**Working Strategy:** Branch safely from `logo_and_engagement_refresh` (`fec7637`) into `phase-1-foundation-and-conversion` (preserving `main` and existing worktrees untouched). No production deploy without explicit owner approval.

---

## Phase 0 — Discovery, Backup & Audit (Complete)
- [x] Inspect repository branches, worktrees, `package.json`, `netlify.toml`, routes, forms, and live site (`https://snassociatesandco.com/`).
- [x] Run baseline test suite (`scripts/verify-build-audit.js`) on `fec7637`.
- [x] Create `PROJECT_AUDIT.md`, `TARGET_ARCHITECTURE.md`, `CONTENT_AND_CLAIMS_REGISTER.md`, and `IMPLEMENTATION_PLAN.md`.

## Phase 1 — Foundation, Conversion & Safety Fixes (Current Safe Scope)
1. **Fix Broken Contact Form Backend:**
   - Wire `Contact.tsx` to persist leads via `formDb` (Supabase) AND trigger email notification via `/.netlify/functions/send-email` (or add a dedicated `netlify/functions/leads.js` that validates input, persists/forwards, and returns clean status), plus add privacy consent checkbox and accessible validation.
2. **Fix Hardcoded Email Function URL & CORS:**
   - Update `services/emailService.ts` to use relative `/.netlify/functions/send-email` instead of hardcoded `https://sn-associates-and-co.netlify.app/...`.
   - Restrict `netlify/functions/send-email.js` CORS header to allowed origins.
3. **Remove High-Risk Absolute Guarantees & Outdated Labels:**
   - Remove `Success Rate: 100%` and `100% Compliant` from `Home.tsx`.
   - Remove `100% Name Approval Guarantee` and outdated `FY 2025-26` label from `IncorporationEstimatorPage.tsx`; add clear `Estimate Only` disclaimer.
   - Add clear `Illustrative estimate only` disclaimer to `IncomeTaxCalculatorPage.tsx` and `GstCalculatorPage.tsx`.
4. **Add Dedicated `/disclaimer` Route:**
   - Ensure `/disclaimer` is routed in `App.tsx`, linked in `Footer.tsx`, and included in `sitemap.xml` + `prerender.js`.
5. **SEO & Accessibility Hygiene:**
   - Remove misleading global `FAQPage` JSON-LD from `index.html` (keep `FAQPage` only where FAQs are rendered, or remove per Google guidance).
   - Ensure WhatsApp / phone / consultation CTAs track clean non-PII events (`whatsapp_click`, `phone_click`, `generate_lead`).
6. **Verify Build & Audit:**
   - Run `npm run build` (`vite build && node scripts/prerender.js`) and `npm test` (`node scripts/verify-build-audit.js`).

## Phase 2 — Core Services & Local SEO (Next)
- Reconcile live `sitemap.xml` routes (`/locations`, remaining Bengaluru/Karnataka hubs, `/startup-packages/*`) with the codebase so zero live backlinks 404.
- Audit and upgrade the 9 Bengaluru + 5 Karnataka location pages against the Section 11 uniqueness & service-coverage template.
- Standardize public email (`info@snassociatesandco.com` vs `snco.workspace@gmail.com`) once owner confirms.

## Phase 3 — Industry Landing Pages & Knowledge Centre
- Build `/industries/*` pages for verified customer segments.
- Add author/reviewer metadata and `lastReviewed` dates to guides/blog posts.

## Phase 4 — Interactive Tools & Compliance Calendar
- Audit & update `ComplianceCalendar.tsx` for FY 2026-27 / AY 2027-28.
- Build Document Checklist Builder & Business Registration Pathway Checker.

## Phase 5 — CRM & Operational Improvements
- Extend `AdminDashboard.tsx` (`forms` tab) with lead status workflow (`new`, `contacted`, `qualified`, `consultation_booked`, `proposal_sent`, `converted`, `not_proceeding`, `spam`), internal notes, follow-up reminders, and duplicate phone/email detection.

## Phase 6 — Measurement & Continuous Improvement
- Connect Search Console & GA4 conversion reporting after owner-approved deployment.
