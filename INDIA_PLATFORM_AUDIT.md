# INDIA_PLATFORM_AUDIT.md — SN Associates & Co (India-Wide Expansion Audit)

**Date:** 07 December 2026  
**Existing Website:** https://snassociatesandco.com/  
**Active Feature Branch:** `phase-1-foundation-and-conversion`  
**App Directory:** `sn-associates-&-co/`

---

## 1. Existing Stack & Capabilities Audited
- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, `react-router-dom` (`BrowserRouter`), `react-helmet-async`.
- **Static SEO & Verification:** `scripts/prerender.js` (generates static HTML per route) + `scripts/verify-build-audit.js` (validates HTTP 200, 404 handler, 301 canonicals, H1, and `sitemap.xml`).
- **Backend / DB / Email:** Supabase (`@supabase/supabase-js`) + Netlify Functions (`netlify/functions/send-email.js` using Resend).
- **Existing Coverage (Pre-Expansion):**
  - 9 Bengaluru & 5 Karnataka location hubs (`/locations`, `/locations/*`).
  - 6 Industry hubs (`/industries`, `/industries/*`).
  - Core statutory service hubs (`/services/company-registration`, `/services/gst-registration-filing`, `/services/income-tax-filing`, `/services/trademark`, `/services/trademark-registration`, `/services/startup-india-msme`, `/services/gst`, `/services/tax`, `/services/audit`).
  - 5 interactive tools (`/tools/gst-calculator`, `/tools/income-tax-calculator`, `/tools/incorporation-estimator`, `/tools/compliance-health-check`, `/tools/document-checklist-builder`).
  - CRM lead management in `AdminDashboard.tsx` (`forms` tab).

## 2. Gaps Identified for India-Wide Expansion
1. **Service Taxonomy:** Need all 10 top-level service categories and individual service detail pages (`/services/{category}/{service}`) with official authority, legislation, documents, and publication status.
2. **National Geographical Database:** Need all 28 States, 8 Union Territories, priority cities, localities/industrial areas (Bengaluru, Chennai, Hyderabad, Mumbai/Navi Mumbai, Pune, Delhi NCR, Ahmedabad, Kolkata), and the priority Krishnagiri & Hosur cluster.
3. **LGD District Reconciliation:** Full ~780+ district dataset from `https://lgdirectory.gov.in/` requires automated sync/import; current repo stores a versioned starter dataset with explicit `verificationStatus` tracking and a Coverage Validation Dashboard to prevent false 100% completion claims.
4. **Keyword & Service+Location Architecture:** Need structured keyword clusters (without fabricated search volumes) and hierarchical `/locations/{state}/{district}/{city}/{service}` routing.
