# CONTENT_AND_CLAIMS_REGISTER.md — SN Associates & Co

**Purpose:** Track all regulated, statutory, numerical, credential, and absolute claims across the codebase and live website. No unverified claim may be published as fact without owner/qualified-professional sign-off and an official source.

**Last Updated:** 03 December 2026

---

## 1. High-Risk & Absolute Claims (Immediate Action Required)

| ID | File / Location | Current Wording / Claim | Risk Category | Status | Recommended Action |
|---|---|---|---|---|---|
| C-01 | `Home.tsx:405` | `Success Rate: 100%` | Absolute guarantee | **UNVERIFIED — REMOVE/REPLACE** | Replace with verifiable process metric (e.g., `Dedicated CA & Legal Review` or `Structured Filing Workflow`). |
| C-02 | `Home.tsx:492` | `100% Compliant` | Absolute guarantee | **UNVERIFIED — REMOVE/REPLACE** | Reword to `Statutory Compliance Support`. |
| C-03 | `IncorporationEstimatorPage.tsx:478` | `100% Name Approval Guarantee` | Absolute guarantee (MCA decides) | **UNVERIFIED — REMOVE** | Replace with `Name availability check & MCA SPICe+ filing support (subject to MCA/CRC approval)`. |
| C-04 | `IncorporationEstimatorPage.tsx:174` | `MCA SPICe+ & State Stamp Duty Engine (FY 2025-26)` | Outdated FY label (current: Dec 2026 / FY 2026-27) | **NEEDS REVIEW** | Audit stamp duty & MCA fees for FY 2026-27; add prominent `Estimate Only` disclaimer & last-reviewed date. |
| C-05 | `Home.tsx:403,507`, `About.tsx:173,332,333` | `5,000+ Clients Served`, `10,000+ ITRs Filed` | Numerical scale claim | **NEEDS EVIDENCE** | Owner must provide internal records/date range or remove/qualify. |
| C-06 | Live homepage (brief Sec 5) | `₹150 Cr+ capital facilitated`, `4.9/5` rating | Financial/rating claim | **NEEDS EVIDENCE** | Verify exact Google Business Profile rating/count and define/substantiate capital facilitated. |

---

## 2. Regulated Statutory, Tax, Scheme & Legal Claims

| ID | File / Location | Subject | Official Source to Verify | Status | Required Qualification |
|---|---|---|---|---|---|
| R-01 | `StartupIndiaServices.tsx:14,16`, live `/startup-packages/legal-launchpad-3-year-tax-exemption` | Section 80-IAC 100% 3-Year Tax Holiday | [Startup India](https://www.startupindia.gov.in/) / [Income Tax](https://www.incometax.gov.in/) | **NEEDS REVIEW** | State eligibility criteria, IMB certification requirement, and that approval is granted solely by Inter-Ministerial Board. |
| R-02 | `SidbiVentureDebtPage.tsx:60`, live `/startup-loans/*` | CGSS, CGTMSE, SIDBI, PMEGP, MUDRA, Karnataka ELEVATE | [NCGTC](https://www.ncgtc.in/), [CGTMSE](https://www.cgtmse.in/), [SIDBI](https://www.sidbi.in/) | **NEEDS REVIEW** | State scheme limits/terms are set by administering bodies/lenders; SN Associates provides advisory/documentation only; funding not guaranteed. |
| R-03 | `IncomeTaxCalculatorPage.tsx` | New vs Old Tax Regime slabs & Std Deduction (`₹75,000` / `₹50,000`) | [Income Tax India](https://www.incometax.gov.in/) | **NEEDS ANNUAL REVIEW** | Label applicable Assessment Year / Financial Year clearly and add `Illustrative estimate only — not tax advice` disclaimer. |
| R-04 | `CaseStudies.tsx:43,70,108` | `Securing Section 80-IAC`, `100% ITC Leakage Plugged`, `₹0 (100% Relief)` | Internal client records | **NEEDS CLIENT PERMISSION** | Confirm anonymization/written client permission and documentary proof, or mark as illustrative/remove. |
| R-05 | `GstServices.tsx:21,124`, `IncomeTaxServices.tsx:128` | `100% On-Time Filing`, `100% GSTR-2B Matching`, `100% CA Verified Filing` | ICAI / Internal QA | **NEEDS REVIEW** | Replace `100%` marketing absolutes with accurate process descriptions (`CA-Reviewed Filing`, `Automated GSTR-2B Reconciliation`). |

---

## 3. Contact, Identity & Entity Consistency Register

| Field | Brief / Live Site | Codebase (`fec7637`) | Verification Needed |
|---|---|---|---|
| **Brand Name** | `SN Associates & Co` | `SN Associates & Co` / `SN ASSOCIATES & CO.` | Confirm exact legal entity name |
| **Office Address** | `#1, 1st Floor, Electronic City Main Road, Bettadasanapura, Bangalore – 560100` | Matches across `index.html`, `Contact.tsx`, `Footer.tsx` | Confirm customer visit/appointment policy |
| **Phone / WhatsApp** | `+91 7406581456` | `+91 7406581456` | Verified consistent |
| **Primary Email** | `info@snassociatesandco.com` | `snco.workspace@gmail.com` | **Owner to confirm** which email should be public-facing |
| **Founders** | `Nagendra M` (Founder), Est. 2015 *(Owner instructed: remove S Shilpa)* | `Mr. Nagendra M` in `index.html` | Confirm bio, qualifications, and photo permission for Nagendra M |
| **Hours** | `Monday–Saturday, 9:30 AM–6:30 PM` | Matches `index.html` | Confirm holiday policy |
