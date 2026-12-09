/**
 * Production Static Prerendering Script for SN Associates & Co
 * Generates crawlable, SEO-optimized, route-specific HTML files for all public and private routes.
 * 
 * Features:
 * - Unique <title>, <meta description>, OpenGraph, and Twitter tags per route.
 * - Exact self-referencing canonicals strictly on https://snassociatesandco.com.
 * - Semantic initial HTML containing main H1, descriptive text, CTAs, and crawlable <a href="..."> links.
 * - Route-specific Schema.org JSON-LD structured data.
 * - Generates static HTML entry points in dist/<route>/index.html for Netlify 200 responses.
 * - Generates dist/404.html for true HTTP 404 responses on non-existent routes.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getAllProgrammaticRoutes } from '../data/programmaticSeoData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, '../dist');
const BASE_DOMAIN = 'https://snassociatesandco.com';

// 1. All 27 Primary Public Indexable Routes
const PUBLIC_ROUTES = [
  {
    path: '/',
    title: 'SN Associates & Co | Tax, Legal & Business Advisory Experts Bangalore',
    description: 'Expert Chartered Accountants & Legal Consultants in Bangalore. Specialized in Company Registration, GST, Income Tax, Auditing & Statutory Compliance since 2015.',
    canonical: 'https://snassociatesandco.com/',
    h1: 'Empowering Businesses with Strategic Financial & Legal Excellence',
    category: 'Home',
    schemaType: 'AccountingService',
    details: [
      'Comprehensive Tax, Legal, Compliance, and Digital solutions for startups, MSMEs, and enterprises since 2015.',
      'Headquartered in Electronic City, Bangalore with a dedicated team of practicing Chartered Accountants and Corporate Advocates.',
      'Over 500+ corporate clients served across Karnataka and nationwide in India.'
    ],
    features: [
      'Private Limited & LLP Incorporation within 7 Days',
      'End-to-End Monthly GST Filing & ITC Reconciliation',
      'Corporate & Individual Income Tax Planning & Audit',
      'Trademark Filing & Intellectual Property Protection',
      'Startup India DPIIT & MSME Udyam Certification'
    ]
  },
  {
    path: '/about',
    title: 'About Us | SN Associates & Co - Chartered Accountants Bangalore',
    description: 'Learn about SN Associates & Co, premier tax advisory and corporate legal consultancy founded by Mr. Nagendra M in Bangalore, serving 500+ enterprises since 2015.',
    canonical: 'https://snassociatesandco.com/about',
    h1: 'About SN Associates & Co - Tax & Legal Advisory',
    category: 'About',
    schemaType: 'AboutPage',
    details: [
      'Founded in 2015 by Mr. Nagendra M, Managing Partner & Senior Legal Consultant.',
      'Multi-disciplinary advisory firm offering chartered accountancy, corporate legal consulting, and statutory compliance management under one roof.',
      'Head office located at #1, 1st Floor, Electronic City Main Road, Bettadasanapura, Bangalore - 560100.'
    ],
    features: [
      '10+ Years of Proven Industry Experience',
      '500+ Active Corporate & MSME Clients',
      'Zero-Penalty Compliance Track Record',
      'Dedicated CA, CS & Legal Advisory Teams'
    ]
  },
  {
    path: '/services',
    title: 'Corporate, Tax & Compliance Services | SN Associates & Co',
    description: 'Explore our comprehensive corporate services: Company Incorporation, GST Filing, Tax Audits, Startup India, Trademark Registration, and DPDP Compliance in Bangalore.',
    canonical: 'https://snassociatesandco.com/services',
    h1: 'Comprehensive Business, Tax & Legal Solutions',
    category: 'Services',
    schemaType: 'Service',
    details: [
      'Explore 126+ certified professional services designed to protect and scale your business.',
      'From Day-1 entity incorporation to ongoing statutory audits, advance tax planning, and departmental notice representation.'
    ],
    features: [
      'Business Entity Incorporation (Pvt Ltd, LLP, OPC, Section 8)',
      'GST Registration, GSTR-1, GSTR-3B & DRC-01 Dispute Reply',
      'Income Tax Return Filing, Advance Tax & Section 44AB Audits',
      'Virtual CFO & Outsourced Accounting Services',
      'Statutory Trademark Registration & IP Defense'
    ]
  },
  {
    path: '/services/company-registration',
    title: 'Private Limited Company & LLP Registration in Bangalore | SN Associates & Co',
    description: 'Fast 7-day Company Registration in Bangalore. End-to-end Private Limited, LLP, OPC, and Partnership setup with DIN, MOA/AOA, PAN, TAN & Bank Account assistance.',
    canonical: 'https://snassociatesandco.com/services/company-registration',
    h1: 'Company Registration & Business Incorporation in Bangalore',
    category: 'Services',
    schemaType: 'Service',
    details: [
      'Register your Private Limited Company, LLP, or One Person Company in Bangalore with 100% online SPICe+ MCA filing.',
      'Complete statutory package including DSC (Digital Signature), DIN, name approval, MOA & AOA drafting, PAN, TAN, and EPFO/ESIC registration.'
    ],
    features: [
      'Guaranteed 7-day Incorporation Timeline',
      'Name Reservation on MCA RUN Portal',
      'Drafting of Articles and Memorandum of Association',
      'Zero Hidden Government Fee Guarantee',
      'Free 1-Year MSME Udyam Certificate'
    ]
  },
  {
    path: '/services/gst-registration-filing',
    title: 'GST Registration & Return Filing Services | SN Associates & Co',
    description: 'Fast GST Registration & monthly GSTR-1, GSTR-3B filing in Bangalore. 100% compliant ITC reconciliation, DRC-01 notice resolution & GST refund processing.',
    canonical: 'https://snassociatesandco.com/services/gst-registration-filing',
    h1: 'GST Registration & Monthly Return Filing Advisory',
    category: 'Services',
    schemaType: 'Service',
    details: [
      'Complete Goods & Services Tax (GST) compliance partner for startups, manufacturers, e-commerce sellers, and service providers.',
      'Automated GSTR-2B Input Tax Credit matching to prevent disallowed credits and cash flow leakage.'
    ],
    features: [
      'New GSTIN Registration in 3-5 Business Days',
      'Monthly GSTR-1 & GSTR-3B Timely Filing',
      'Annual Return Filing (GSTR-9 & GSTR-9C Reconciliation)',
      'Departmental Notice Representation (DRC-01 & DRC-01C Replies)',
      'Export Inverted Duty Structure GST Refund Filing'
    ]
  },
  {
    path: '/services/income-tax-filing',
    title: 'Income Tax Return (ITR) Filing & Tax Advisory | SN Associates & Co',
    description: 'Expert ITR filing for individuals, freelancers, LLPs & private limited companies. Capital gains optimization, advance tax calculation & notice resolution.',
    canonical: 'https://snassociatesandco.com/services/income-tax-filing',
    h1: 'Income Tax Return Filing & Strategic Direct Tax Advisory',
    category: 'Services',
    schemaType: 'Service',
    details: [
      'Expert direct tax consulting for salaried professionals, high net-worth individuals (HNIs), partnerships, and corporate enterprises.',
      'Strategic analysis of Old vs New Tax Regimes to minimize statutory tax liability legitimately.'
    ],
    features: [
      'ITR-1 to ITR-7 Accurate Preparation & Filing',
      'Section 44AB Tax Audit by Certified Chartered Accountants',
      'Advance Tax Quarterly Projections & TDS Reconciliation (AIS/TIS)',
      'Capital Gains Assessment for Stocks, Crypto, & Real Estate',
      'Section 143(1) & 148 Defective Return Notice Representation'
    ]
  },
  {
    path: '/services/trademark-registration',
    title: 'Trademark Registration & Brand Protection India | SN Associates & Co',
    description: 'Protect your brand name, logo & tagline. Comprehensive trademark search, TM application filing under correct classes, and opposition resolution in Bangalore.',
    canonical: 'https://snassociatesandco.com/services/trademark-registration',
    h1: 'Trademark Registration & Brand IP Protection in India',
    category: 'Services',
    schemaType: 'Service',
    details: [
      'Secure exclusive legal ownership of your business name, logo, slogan, and packaging with the Indian Intellectual Property Office.',
      'Comprehensive class search across 45 statutory Nice Classes to avoid expensive infringement disputes.'
    ],
    features: [
      'Pre-Filing Trademark Clearance & Conflict Search',
      'Same-Day TM Application Filing for Immediate ™ Symbol Usage',
      'Examination Report & Objection Response Drafting',
      'Opposition Defense & Legal Hearing Representation',
      '10-Year Trademark Renewal & Assignment Management'
    ]
  },
  {
    path: '/services/startup-india-msme',
    title: 'Startup India Recognition & MSME Udyam Registration | SN Associates & Co',
    description: 'Get Startup India DPIIT recognition for Section 80-IAC tax exemptions and MSME Udyam certificate for priority lending and Section 43B(h) protection.',
    canonical: 'https://snassociatesandco.com/services/startup-india-msme',
    h1: 'Startup India DPIIT & MSME Udyam Advisory',
    category: 'Services',
    schemaType: 'Service',
    details: [
      'Leverage statutory government incentives designed to fund and shield Indian startups and micro, small, and medium enterprises.',
      'Assistance with DPIIT recognition application, 80-IAC 3-year income tax holiday, and Section 56(2)(viib) angel tax exemption.'
    ],
    features: [
      'DPIIT Startup India Recognition Filing',
      'Section 80-IAC 100% Tax Exemption Application',
      'MSME Udyam Certificate within 24 Hours',
      'Section 43B(h) 45-Day Payment Recovery Protection',
      'Subsidized Patent and Trademark Filing Benefits'
    ]
  },
  {
    path: '/services/tax',
    title: 'Tax Advisory & Planning Services | SN Associates & Co',
    description: 'Strategic corporate and individual direct tax planning, advance tax management, and dispute representation in Bangalore.',
    canonical: 'https://snassociatesandco.com/services/tax',
    h1: 'Direct & Corporate Tax Advisory Services',
    category: 'Services',
    schemaType: 'Service',
    details: [
      'Proactive tax planning to reduce corporate effective tax rates while remaining 100% statutory compliant.',
      'Transfer pricing documentation, cross-border withholding tax (DTAA), and TDS compliance.'
    ],
    features: [
      'Corporate Tax Structuring & Advisory',
      'Quarterly TDS Return (24Q, 26Q) Filing',
      'Transfer Pricing Study & Form 3CEB Certification',
      'Dispute Representation before CIT(Appeals)'
    ]
  },
  {
    path: '/services/audit',
    title: 'Statutory, Tax & Internal Audit Services | SN Associates & Co',
    description: 'Independent statutory audits, internal risk audits, and tax audit reporting under Section 44AB by experienced Chartered Accountants.',
    canonical: 'https://snassociatesandco.com/services/audit',
    h1: 'Statutory, Internal & Tax Auditing Services',
    category: 'Services',
    schemaType: 'Service',
    details: [
      'Rigorous independent audit and assurance services delivering transparent financial statements for banks, investors, and regulatory bodies.',
      'Statutory audits under Companies Act 2013, internal risk assessments, and forensic accounting.'
    ],
    features: [
      'Statutory Company Audits under Companies Act 2013',
      'Tax Audit under Section 44AB of Income Tax Act',
      'Internal Financial Controls (IFC) Review',
      'Stock & Asset Verification Audits'
    ]
  },
  {
    path: '/services/gst',
    title: 'GST Advisory, Filing & Litigation Support | SN Associates & Co',
    description: 'End-to-end GST solutions: monthly GSTR-1 & GSTR-3B filings, input tax credit reconciliation, and response to DRC-01 notices.',
    canonical: 'https://snassociatesandco.com/services/gst',
    h1: 'Comprehensive Goods & Services Tax (GST) Advisory',
    category: 'Services',
    schemaType: 'Service',
    details: [
      'Holistic indirect taxation management ensuring full GST compliance, timely filing, and strategic dispute settlement.'
    ],
    features: [
      'GSTR-1, GSTR-3B, GSTR-9 Annual Compliance',
      'Automated ITC Reconciliation with GSTR-2B',
      'DRC-01 and ASMT-10 Notice Replies',
      'GST LUT Application for Zero-Rated Exports'
    ]
  },
  {
    path: '/tools/gst-calculator',
    title: 'Free GST Calculator Online | Calculate GST Amount & Total Price',
    description: 'Calculate GST amount, inclusive/exclusive prices for 5%, 12%, 18%, and 28% slabs instantly with our free online GST calculator.',
    canonical: 'https://snassociatesandco.com/tools/gst-calculator',
    h1: 'Interactive Goods & Services Tax (GST) Calculator',
    category: 'Tools',
    schemaType: 'WebApplication',
    details: [
      'Accurately calculate GST amount, CGST, SGST, IGST, and total invoice value for any transaction.',
      'Supports both GST Inclusive (reverse calculation) and GST Exclusive modes across 0%, 5%, 12%, 18%, and 28% statutory tax slabs.'
    ],
    features: [
      'Instant Accurate Calculation across all 4 GST Slabs',
      'Automatic CGST / SGST (Intra-state) and IGST (Inter-state) Split',
      'Reverse Calculation for Tax-Inclusive Invoicing',
      '100% Free Online Tool for Businesses and Accountants'
    ]
  },
  {
    path: '/tools/income-tax-calculator',
    title: 'Income Tax Calculator AY 2025-26 | Compare Old vs New Tax Regime',
    description: 'Free online Income Tax Calculator for FY 2024-25 / AY 2025-26. Compare tax liability between Old and New regimes with standard deduction & rebate.',
    canonical: 'https://snassociatesandco.com/tools/income-tax-calculator',
    h1: 'Income Tax Calculator for AY 2025-26 (FY 2024-25)',
    category: 'Tools',
    schemaType: 'WebApplication',
    details: [
      'Compare your personal income tax liability side-by-side between the Old Tax Regime and New Tax Regime under Finance Act provisions.',
      'Includes revised ₹75,000 standard deduction, Section 87A rebate up to ₹7 Lakhs, and deductions under 80C, 80D, 80CCD.'
    ],
    features: [
      'Direct Side-by-Side Old vs New Regime Comparison',
      'Updated AY 2025-26 Slabs & ₹75,000 Standard Deduction',
      'Section 87A Tax Rebate Calculation',
      'Accurate Surcharge & 4% Health & Education Cess Split'
    ]
  },
  {
    path: '/tools/incorporation-estimator',
    title: 'Company Incorporation Cost Estimator | SN Associates & Co',
    description: 'Estimate total government fees, stamp duty, and professional charges for registering a Private Limited, LLP, or OPC in India.',
    canonical: 'https://snassociatesandco.com/tools/incorporation-estimator',
    h1: 'Company Incorporation Cost & Fee Estimator',
    category: 'Tools',
    schemaType: 'WebApplication',
    details: [
      'Get transparent cost estimates for registering a Private Limited Company, LLP, One Person Company, or Partnership Firm in Karnataka and across India.',
      'Includes MCA SPICe+ statutory fees, state stamp duties, DIN, DSC, and professional advisory charges.'
    ],
    features: [
      'State-Wise Stamp Duty Estimation (Karnataka & All States)',
      'Authorized Capital Scale Projections',
      'Complete Breakdown of MCA Govt Fees vs Professional Advisory',
      'Zero Hidden Costs Guarantee'
    ]
  },
  {
    path: '/tools/compliance-health-check',
    title: 'Startup & MSME Compliance Health Check | Free Diagnostic Tool',
    description: 'Assess your business statutory compliance in 60 seconds. Instant audit score across GST ITC, MSME Section 43B(h), TDS, and ROC filings with penalty prevention roadmap.',
    canonical: 'https://snassociatesandco.com/tools/compliance-health-check',
    h1: 'Startup & MSME Statutory Compliance Health Check',
    category: 'Tools',
    schemaType: 'WebApplication',
    details: [
      'Take a 60-second interactive diagnostic assessment designed by practicing Chartered Accountants to evaluate your entity\'s statutory risk exposure.',
      'Audits GST 2B vs 3B ITC mismatches, MSME Section 43B(h) 45-day payment adherence, MCA annual return status, and Advance Tax liability.'
    ],
    features: [
      'Instant Diagnostic Score (0-100) with Risk Classification',
      'Actionable Penalty Prevention & Notice Risk Analysis',
      'Covers DRC-01C, Section 43B(h) profit disallowance, and DIN freeze risks',
      'Free 15-Minute Senior CA Consultation Roadmap'
    ]
  },
  {
    path: '/ca-firm-in-bangalore',
    title: 'Top Chartered Accountant (CA) Firm in Bangalore | SN Associates & Co',
    description: 'Leading CA firm in Bangalore specializing in Startup Incorporation, GST, Corporate Tax Audit, Virtual CFO & Legal Advisory. Electronic City, Koramangala & Whitefield.',
    canonical: 'https://snassociatesandco.com/ca-firm-in-bangalore',
    h1: 'Leading Chartered Accountant (CA) Firm in Bangalore',
    category: 'Local',
    schemaType: 'AccountingService',
    details: [
      'Premier Chartered Accountancy and Corporate Advisory firm headquartered in Electronic City, Bangalore, serving 500+ startups, IT enterprises, and MSMEs across Karnataka.',
      'Full-spectrum corporate tax planning, statutory audits under Companies Act 2013, GST compliance, transfer pricing, and ROC Bangalore liaison.'
    ],
    features: [
      'Dedicated Electronic City, Koramangala & Whitefield Startup Practice',
      'Over 500+ Corporate Clients & 10+ Years of Verified Practice',
      'ROC Karnataka (Kendriya Sadan) & Commercial Tax Direct Liaison',
      'Comprehensive Tax, Legal, Compliance & Virtual CFO under One Roof'
    ]
  },
  {
    path: '/compliance-calendar',
    title: 'Statutory & Tax Compliance Calendar 2025-26 | Due Dates Tracker',
    description: 'Never miss a statutory deadline. Complete calendar of GST, Income Tax, TDS, ROC, and Advance Tax due dates for FY 2025-26.',
    canonical: 'https://snassociatesandco.com/compliance-calendar',
    h1: 'Corporate & Tax Statutory Compliance Calendar 2025-26',
    category: 'Compliance',
    schemaType: 'AccountingService',
    details: [
      'Stay 100% compliant and avoid costly late fees and interest penalties with our comprehensive compliance deadline tracker.',
      'Covers monthly GSTR-1, GSTR-3B, quarterly TDS, advance tax installments, and annual MCA ROC filings.'
    ],
    features: [
      'Monthly GST Due Dates (GSTR-1, GSTR-3B, GSTR-2B Matching)',
      'Advance Tax Installment Deadlines (June 15, Sept 15, Dec 15, March 15)',
      'TDS & TCS Quarterly Deposit & Return Filing Due Dates',
      'Annual ROC Company Filing Deadlines (AOC-4, MGT-7, DIR-3 KYC)'
    ]
  },
  {
    path: '/case-studies',
    title: 'Client Case Studies & Proven Results | SN Associates & Co',
    description: 'Real case studies of how SN Associates & Co resolved complex tax assessments, streamlined corporate restructurings, and saved lakhs in penalties.',
    canonical: 'https://snassociatesandco.com/case-studies',
    h1: 'Client Success Stories & Advisory Case Studies',
    category: 'Proof',
    schemaType: 'AccountingService',
    details: [
      'Discover real-world examples of how our chartered accountants and legal experts resolved high-stakes tax notices, optimized capital structures, and defended client interests.'
    ],
    features: [
      '₹42 Lakhs GST DRC-01 Demand Successfully Dismissed',
      'Fast-Track 5-Day Cross-Border Subsidiary Incorporation',
      'DPIIT 80-IAC 3-Year Tax Holiday Secured for Tech Startup',
      'Section 43B(h) MSME Vendor Payment Workflow Implementation'
    ]
  },
  {
    path: '/book-consultation',
    title: 'Book Chartered Accountant & Legal Consultation | SN Associates & Co',
    description: 'Schedule a 1-on-1 strategic consultation with senior Chartered Accountants and corporate legal advisors in Bangalore. In-person or virtual advisory.',
    canonical: 'https://snassociatesandco.com/book-consultation',
    h1: 'Book a Strategic Advisory Consultation',
    category: 'Conversion',
    schemaType: 'AccountingService',
    details: [
      'Book a confidential 30-minute consultation with senior tax and legal practitioners at SN Associates & Co.',
      'Available virtually via Google Meet / Zoom or in-person at our Electronic City, Bangalore office.',
      'Direct expert guidance on company setup, GST disputes, tax optimization, and contract drafting.'
    ],
    features: [
      '1-on-1 Dedicated Time with Senior Managing Partners',
      'Actionable Written Advisory Roadmap after Call',
      'Flexible In-Person or High-Definition Video Scheduling',
      'Immediate Priority Scheduling Available'
    ]
  },
  {
    path: '/contact',
    title: 'Contact Us | SN Associates & Co Bangalore Office',
    description: 'Get in touch with SN Associates & Co in Electronic City, Bangalore. Phone: +91 7406581456, Email: snco.workspace@gmail.com.',
    canonical: 'https://snassociatesandco.com/contact',
    h1: 'Get in Touch with Our Advisory Team',
    category: 'Contact',
    schemaType: 'ContactPage',
    details: [
      'We welcome inquiries from startups, growing MSMEs, and established corporate enterprises.',
      'Visit our office at #1, 1st Floor, Electronic City Main Road, Bettadasanapura, Bangalore - 560100.',
      'Call or WhatsApp us at +91 7406581456 for immediate assistance.'
    ],
    features: [
      'Phone: +91 7406581456',
      'Email: snco.workspace@gmail.com',
      'Office Hours: Monday - Saturday, 9:30 AM - 6:30 PM',
      'Location: Electronic City, Bangalore, Karnataka, India'
    ]
  },
  {
    path: '/testimonials',
    title: 'Client Reviews & Testimonials | SN Associates & Co',
    description: 'Read what business founders, CFOs, and startup leaders say about their experience working with SN Associates & Co in Bangalore.',
    canonical: 'https://snassociatesandco.com/testimonials',
    h1: 'Client Feedback & Verified Testimonials',
    category: 'Proof',
    schemaType: 'AccountingService',
    details: [
      'Trusted by 500+ enterprises, startups, and business owners across India.',
      'Rated 4.9/5 stars for technical competence, responsiveness, and ethical diligence.'
    ],
    features: [
      '500+ Verified Business Reviews',
      '99.8% On-Time Filing & Compliance Record',
      'Dedicated Relationship Manager for Every Enterprise Client'
    ]
  },
  {
    path: '/resources',
    title: 'Business Guides, Legal Checklists & E-Books | SN Associates & Co',
    description: 'Download free compliance checklists, legal frameworks, and purchase statutory business registration guides curated by our expert team.',
    canonical: 'https://snassociatesandco.com/resources',
    h1: 'Knowledge Hub & Statutory Resources',
    category: 'Resources',
    schemaType: 'CollectionPage',
    details: [
      'Access practical business registration guides, compliance toolkits, and due diligence checklists curated by practicing advocates and chartered accountants.',
      'Download free frameworks or purchase comprehensive statutory e-books for ₹299.'
    ],
    features: [
      'How to Start Any Business in India Guide',
      'Proprietorship & Partnership Registration Checklists',
      'Section 43B(h) MSME Compliance Toolkit',
      'Immediate PDF & Drive Access via Client Portal'
    ]
  },
  {
    path: '/blog',
    title: 'Tax, Legal & Financial Insights Blog | SN Associates & Co',
    description: 'In-depth articles and practical guides on Indian taxation, corporate law, startup funding, MSME compliance, and financial regulations.',
    canonical: 'https://snassociatesandco.com/blog',
    h1: 'Tax, Legal & Corporate Insights',
    category: 'Blog',
    schemaType: 'Blog',
    details: [
      'Curated legal and tax commentary written by our in-house chartered accountants and corporate lawyers.',
      'Practical guides on tax saving, MCA regulatory circulars, and business growth strategies.'
    ],
    features: [
      'Direct Tax & Advance Tax Strategies',
      'GST Circulars, Case Rulings & Notifications',
      'Startup Legal Structures & Angel Tax Rules',
      'DPDP Act & Digital Privacy Mandates'
    ]
  },
  {
    path: '/news',
    title: 'Regulatory News, GST Circulars & Tax Notifications | SN Associates & Co',
    description: 'Stay updated with the latest CBIC circulars, CBDT notifications, MCA amendments, and statutory deadline extensions in India.',
    canonical: 'https://snassociatesandco.com/news',
    h1: 'Regulatory News & Compliance Bulletins',
    category: 'News',
    schemaType: 'NewsArticle',
    details: [
      'Real-time regulatory news tracking CBIC, CBDT, MCA, and RBI statutory notifications.'
    ],
    features: [
      'Official CBIC GST Circulars & Clarifications',
      'CBDT Direct Tax Deadlines & Sops',
      'MCA Company Law Amendments',
      'RBI Foreign Exchange & FDI Updates'
    ]
  },
  {
    path: '/snac-academy',
    title: 'SNAC Academy | Professional Finance, Tax & Corporate Law Training',
    description: 'Practical career-ready training programs in GST, Tally, Corporate Accounting, and Tax Filing mentored by practicing Chartered Accountants.',
    canonical: 'https://snassociatesandco.com/snac-academy',
    h1: 'SNAC Academy - Professional Finance & Tax Training',
    category: 'Academy',
    schemaType: 'EducationalOrganization',
    details: [
      'Career-focused practical education bridging the gap between college theory and corporate finance execution.',
      'Taught exclusively by practicing Chartered Accountants and Tax Consultants with real client case studies.'
    ],
    features: [
      'GST Masterclass (Practical Portal Filings)',
      'Corporate Accounting with Tally Prime & Excel',
      'Income Tax E-Filing & Audit Documentation',
      'Verified Certificate of Completion & Placement Support'
    ]
  },
  {
    path: '/store',
    title: 'Statutory Guides & Business E-Books Store | SN Associates & Co',
    description: 'Browse and purchase practical statutory guides: Proprietorship Registration, LLP setup, GST filing roadmaps, and business incorporation handbooks.',
    canonical: 'https://snassociatesandco.com/store',
    h1: 'Professional Academy & Legal Guides Store',
    category: 'Store',
    schemaType: 'CollectionPage',
    details: [
      'Practical legal roadmaps, drafting templates, and compliance guides crafted by senior advisors.',
      'All materials available for instant download and lifetime access via the Client Portal.'
    ],
    features: [
      'Complete Business Registration Guides (₹299 each)',
      'Statutory Draft Deed Templates (Partnership, LLP)',
      'Step-by-step Video Masterclasses',
      'Lifetime Updates & Google Drive Links'
    ]
  },
  {
    path: '/careers',
    title: 'Careers & Internship Opportunities | SN Associates & Co',
    description: 'Join our team of Chartered Accountants, tax consultants, and corporate law specialists in Bangalore. Explore open positions and articleship roles.',
    canonical: 'https://snassociatesandco.com/careers',
    h1: 'Build Your Career at SN Associates & Co',
    category: 'Careers',
    schemaType: 'AboutPage',
    details: [
      'Work alongside experienced practitioners in an innovative, tech-enabled advisory environment.',
      'Open roles for Audit Associates, GST Consultants, CA Articles, and Digital Growth Executives.'
    ],
    features: [
      'Exposure to 500+ Diverse Corporate Clients',
      'Modern Work Culture in Electronic City, Bangalore',
      'Comprehensive Mentorship & Professional Development',
      'Competitive Compensation & Performance Rewards'
    ]
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy & DPDP Act Compliance | SN Associates & Co',
    description: 'Our statutory privacy policy outlining data collection, processing, and rights under the Digital Personal Data Protection (DPDP) Act, 2023.',
    canonical: 'https://snassociatesandco.com/privacy-policy',
    h1: 'Privacy Policy & DPDP Compliance',
    category: 'Legal',
    schemaType: 'WebPage',
    details: [
      'SN Associates & Co is committed to safeguarding client confidentiality and personal data in strict compliance with the DPDP Act 2023.',
      'We do not sell or rent personal information to any third parties.'
    ],
    features: [
      'Statutory DPDP Act 2023 Compliance',
      'Full Right to Erasure & Data Correction',
      'Bank-Grade 256-bit SSL Data Encryption',
      'Designated Data Grievance Officer: snco.workspace@gmail.com'
    ]
  },
  {
    path: '/terms-of-service',
    title: 'Terms of Service & Engagement | SN Associates & Co',
    description: 'Terms and conditions governing professional engagement, digital advisory, e-book purchases, and website usage for SN Associates & Co.',
    canonical: 'https://snassociatesandco.com/terms-of-service',
    h1: 'Terms of Service & Client Engagement',
    category: 'Legal',
    schemaType: 'WebPage',
    details: [
      'These Terms of Service govern all professional consultations, digital product purchases, and online service engagements with SN Associates & Co.',
      'Subject to the jurisdiction of the competent courts of Bangalore, Karnataka.'
    ],
    features: [
      'Professional Code of Conduct & Client Confidentiality',
      'Transparent Pricing & Service Delivery Commitments',
      'Instant Digital Delivery for Educational Guides',
      'Bangalore, Karnataka Legal Jurisdiction'
    ]
  },
  // Target URL 1: Dedicated Trademark Service Hub
  {
    path: '/services/trademark',
    title: 'Trademark Registration & Brand Protection Services Bangalore | SN Associates & Co',
    description: 'Fast online trademark filing, TM search across 45 classes, logo protection, and objection hearing defense by corporate advocates in Bangalore.',
    canonical: 'https://snassociatesandco.com/services/trademark',
    h1: 'Trademark Registration & Brand IP Protection in India',
    category: 'Services',
    schemaType: 'Service',
    details: [
      'Protect your brand name, logo, slogan, and intellectual property across India with statutory trademark registration.',
      'Complete Nice Classification search, pre-filing conflict assessment, same-day filing for immediate ™ symbol usage, and defense against examiner objections.'
    ],
    features: [
      'Pre-Filing Clearance & Conflict Search across 45 Classes',
      'Same-Day TM Application Filing on IP India Portal',
      'Objection Response & Hearing Representation',
      '10-Year Trademark Renewal & Portfolio Management'
    ]
  },
  // Target URL 5: SIDBI Venture Debt & Fund of Funds Documentation
  {
    path: '/startup-loans/sidbi-venture-debt-fund-of-funds-documentation',
    title: 'SIDBI Venture Debt & Fund of Funds Documentation | SN Associates & Co',
    description: 'Statutory documentation, financial due diligence, and loan application advisory for SIDBI venture debt, CGTMSE credit guarantee, and Fund of Funds for Startups (FFS).',
    canonical: 'https://snassociatesandco.com/startup-loans/sidbi-venture-debt-fund-of-funds-documentation',
    h1: 'SIDBI Venture Debt & Startup Fund of Funds Documentation',
    category: 'Startup Finance',
    schemaType: 'Service',
    details: [
      'End-to-end statutory and financial documentation for early-stage and growth startups applying for SIDBI venture debt, CGTMSE-backed credit facilities, and government Fund of Funds schemes.',
      'Preparation of comprehensive Information Memorandums, CMA data, financial projections, promoter compliance disclosures, and statutory CA certifications.'
    ],
    features: [
      'SIDBI Venture Debt Application Structuring',
      'Fund of Funds for Startups (FFS) Statutory Review',
      'CMA Data & 5-Year Cash Flow Financial Modeling',
      'Statutory CA Net Worth & Due Diligence Certification'
    ]
  },
  // Target URL 6: Whitefield Location Authority Hub
  {
    path: '/locations/whitefield',
    title: 'Top Chartered Accountant (CA) & Legal Advisory in Whitefield Bangalore | SN Associates & Co',
    description: 'Expert CA and corporate legal consultants for IT enterprises, GCCs, and tech startups in Whitefield, Outer Ring Road, and ITPL Bangalore.',
    canonical: 'https://snassociatesandco.com/locations/whitefield',
    h1: 'Chartered Accountants & Legal Consultants in Whitefield, Bangalore',
    category: 'Local Advisory',
    schemaType: 'AccountingService',
    details: [
      'Specialized corporate accounting, tax audit, transfer pricing, and statutory legal consulting for businesses operating in Whitefield, EPIP Zone, ITPL, and Outer Ring Road corridors.',
      'Supporting multinational subsidiaries, software exporters under STPI/SEZ, and fast-scaling tech companies with zero-penalty statutory compliance.'
    ],
    features: [
      'Dedicated Whitefield & ITPL Corporate Advisory Team',
      'Cross-Border DTAA & Form 15CA/CB Withholding Tax Filing',
      'Statutory Company Audits under Companies Act 2013',
      '0% GST Export LUT Advisory & Refund Processing'
    ]
  },
  // Target URL 7: Peenya Industrial Area Location Hub
  {
    path: '/locations/peenya-industrial-area',
    title: 'Chartered Accountants & Tax Consultants in Peenya Industrial Area | SN Associates & Co',
    description: 'Dedicated CA, GST, factory compliance, and corporate tax advisory for manufacturing, engineering, and MSME units in Peenya Industrial Estate Bangalore.',
    canonical: 'https://snassociatesandco.com/locations/peenya-industrial-area',
    h1: 'Chartered Accountants for Peenya Industrial Area, Bangalore',
    category: 'Local Advisory',
    schemaType: 'AccountingService',
    details: [
      'On-ground chartered accountancy and statutory tax advisory for manufacturing enterprises, engineering firms, precision fabrication units, and MSMEs across Peenya Industrial Area Stages 1-4.',
      'Expertise in Section 43B(h) MSME payment compliance, factory GST ITC optimization, inverted duty refund claims, and statutory audit representation.'
    ],
    features: [
      'Specialized Manufacturing & MSME Industrial Practice',
      'Section 43B(h) 45-Day Supplier Compliance Governance',
      'Inverted Duty Structure GST Refund Processing',
      'Statutory Stock Audit & Factory Asset Verification'
    ]
  },
  // Target URL 8: Electronic City Headquarters Location Hub
  {
    path: '/locations/electronic-city',
    title: 'Chartered Accountants (CA) & Corporate Lawyers in Electronic City Bangalore | SN Associates & Co',
    description: 'Headquarters practice in Electronic City Phase 1 & 2. Comprehensive CA services, startup company registration, GST filing, and corporate legal contracts.',
    canonical: 'https://snassociatesandco.com/locations/electronic-city',
    h1: 'Chartered Accountants & Legal Advisory Headquarters in Electronic City',
    category: 'Local Advisory',
    schemaType: 'AccountingService',
    details: [
      'Headquartered in Electronic City, Bangalore, SN Associates & Co delivers high-touch chartered accountancy, corporate tax, and statutory legal solutions to 500+ enterprises.',
      'Centrally situated to serve Electronic City Phase 1, Phase 2, Bettadasanapura, Doddathoguru, and Begur industrial & IT corridors.'
    ],
    features: [
      'Corporate Headquarters at Bettadasanapura Main Road',
      'Fast 7-Day SPICe+ Private Limited & LLP Incorporation',
      'Monthly GST Return Filing & Dedicated Relationship Manager',
      'Virtual CFO & On-Site Statutory Audit Support'
    ]
  },
  // Target URL 9: Venture Legal Agreements Hub
  {
    path: '/venture-legal/term-sheet-sha-ssa-safe-note-drafting-review',
    title: 'Startup Term Sheet, SHA, SSA & SAFE Note Drafting & Review | SN Associates & Co',
    description: 'Corporate advocates specializing in founder-friendly fundraising agreements: Term Sheets, Shareholders Agreements (SHA), Share Subscription Agreements (SSA), and iSAFE notes.',
    canonical: 'https://snassociatesandco.com/venture-legal/term-sheet-sha-ssa-safe-note-drafting-review',
    h1: 'Startup Investment Agreements: Term Sheet, SHA, SSA & SAFE Notes',
    category: 'Venture Legal',
    schemaType: 'Service',
    details: [
      'Protect founders and company control during angel, pre-seed, seed, and Series A fundraising rounds with robust, customized venture capital contracts.',
      'Specialized drafting and adversarial clause negotiation covering liquidation preference, anti-dilution, ROFR, drag-along/tag-along rights, and ESOP pool carveouts.'
    ],
    features: [
      'Founder-Friendly Term Sheet Review & Advisory',
      'Shareholders Agreement (SHA) & Share Subscription Agreement (SSA) Drafting',
      'iSAFE (India SAFE) & Convertible Note Structuring',
      'CapTable Dilution Simulation & Governance Rights Protection'
    ]
  },
  // Target URL 11: DPDP Act 2023 & Privacy Audit Hub
  {
    path: '/corporate-compliance/dpdp-act-2023-ai-saas-privacy-compliance-audit',
    title: 'DPDP Act 2023 & AI/SaaS Data Privacy Compliance Audit | SN Associates & Co',
    description: 'Comprehensive statutory audit and legal advisory for Digital Personal Data Protection (DPDP) Act 2023 compliance, AI training consent, and SaaS privacy policies.',
    canonical: 'https://snassociatesandco.com/corporate-compliance/dpdp-act-2023-ai-saas-privacy-compliance-audit',
    h1: 'DPDP Act 2023 & AI / SaaS Privacy Compliance Audit',
    category: 'Corporate Compliance',
    schemaType: 'Service',
    details: [
      'Ensure your SaaS product, AI platform, or digital enterprise complies with India\'s Digital Personal Data Protection (DPDP) Act, 2023 and Consumer Protection E-Commerce Rules.',
      'Conduct full-scope Data Protection Impact Assessments (DPIA), design compliant consent architectures, draft statutory privacy policies, and structure Data Fiduciary governance.'
    ],
    features: [
      'Comprehensive DPDP Act 2023 Gap Analysis & Readiness Audit',
      'Consent Architecture & Notice Mechanism Drafting for AI / SaaS',
      'Data Protection Officer (DPO) & Grievance Redressal Setup',
      'Cross-Border Data Transfer Contracts & Vendor Due Diligence'
    ]
  }
];

// 2. Product Detail Routes (All 18 Store Items)
const PRODUCTS = [
  { id: 'ebook-start-business', title: 'How to Start Any Business in India – Legal + Practical Guide', price: 299, desc: 'A clean and visually engaging infographic roadmap outlining key legal, taxation, and operational steps to start a business in India.' },
  { id: 'ebook-proprietorship', title: 'Proprietorship Registration for All Types of Business', price: 299, desc: 'Step-by-step guide to sole proprietorship registration in India covering PAN, Aadhaar, bank current account, and MSME/GST licenses.' },
  { id: 'ebook-partnership-firm', title: 'Partnership Firm Registration + Sample Deed', price: 299, desc: 'Covers partnership name selection, deed drafting with profit-sharing clauses, notarization, and ROF registration.' },
  { id: 'ebook-llp-registration', title: 'Limited Liability Partnership (LLP) Registration Guide', price: 299, desc: 'Comprehensive roadmap for LLP registration under MCA SPICe+ with agreement drafting and compliance requirements.' },
  { id: 'ebook-pvt-ltd', title: 'Private Limited Company Registration Complete Manual', price: 299, desc: 'End-to-end company formation manual detailing SPICe+ Part A/B, DIN, MOA, AOA, and post-incorporation statutory compliance.' },
  { id: 'ebook-section-8-ngo', title: 'Section 8 NGO / Non-Profit Company Registration', price: 299, desc: 'Legal guide to incorporating Section 8 non-profits, 12A/80G tax exemptions, and CSR funding eligibility.' },
  { id: 'ebook-msme-udyam', title: 'MSME / Udyam Registration & Subsidy Handbook', price: 299, desc: 'Guide to securing Udyam registration, collateral-free credit under CGTMSE, and Section 43B(h) 45-day payment recovery.' },
  { id: 'ebook-gst-registration', title: 'GST Registration Manual for Regular & Composition Taxpayers', price: 299, desc: 'Step-by-step practical manual for applying for new GSTIN, handling clarifications, and bank verification.' },
  { id: 'ebook-gst-nil-filing', title: 'GST Nil Return Filing via SMS & Portal Manual', price: 299, desc: 'Quick-reference guide to filing zero-transaction GST returns accurately via SMS and online portal.' },
  { id: 'ebook-gstr1-filing', title: 'GSTR-1 & GSTR-3B Monthly Return Filing Step-by-Step', price: 299, desc: 'Practical walkthrough for monthly B2B/B2C sales reporting, ITC credit claims, and tax liability settlement.' },
  { id: '1', title: 'GST Practitioner Certification Program', price: 4999, desc: 'Comprehensive hands-on training covering GST registration, return filing, ITC reconciliation, and audit notice replies.' },
  { id: '2', title: 'Income Tax Return (ITR) Masterclass', price: 3999, desc: 'Learn e-filing for ITR-1 to ITR-4, capital gains computation, advance tax forecasting, and audit documentation.' },
  { id: '3', title: 'Corporate Accounting with Tally Prime & Excel', price: 4499, desc: 'Practical accounting workflows including ledger management, bank reconciliation, inventory tracking, and MIS reporting.' },
  { id: '4', title: 'Company Incorporation & MCA SPICe+ Filing', price: 4999, desc: 'Master corporate legal secretarial filings on MCA V3 portal for Pvt Ltd, LLP, and OPC incorporations.' },
  { id: '5', title: 'Payroll, TDS & Labour Law Compliances', price: 3499, desc: 'Salary structuring, PF & ESI computations, quarterly Form 24Q TDS filing, and statutory registers maintenance.' },
  { id: '6', title: 'Startup Legal Structuring & Term Sheets', price: 5999, desc: 'Essential legal foundation for founders: founder agreements, ESOP pools, SHA contracts, and DPIIT 80-IAC applications.' },
  { id: '7', title: 'Financial Modeling & Valuation for Analysts', price: 6999, desc: 'Build 3-statement financial models, DCF valuations, and investor presentation decks from scratch.' },
  { id: '8', title: 'Virtual CFO Leadership Program', price: 9999, desc: 'Executive masterclass for senior accountants moving into strategic corporate financial leadership roles.' }
];

// 3. Private / Non-Indexable Routes
const PRIVATE_ROUTES = [
  { path: '/cart', title: 'Shopping Cart | SN Associates & Co' },
  { path: '/checkout', title: 'Secure Checkout | SN Associates & Co' },
  { path: '/login', title: 'Client Portal Login | SN Associates & Co' },
  { path: '/auth/callback', title: 'Authenticating... | SN Associates & Co' },
  { path: '/my-learning', title: 'My Learning & Client Portal | SN Associates & Co' },
  { path: '/order-success', title: 'Order Confirmed | SN Associates & Co' },
  { path: '/enrollment', title: 'Course Enrollment | SN Associates & Co' },
  { path: '/reset-password', title: 'Reset Password | SN Associates & Co' },
  { path: '/admin', title: 'Admin Dashboard | SN Associates & Co' }
];

/**
 * Builds semantic HTML for `<div id="root">`
 */
function buildSemanticBody(route) {
  const isHome = route.path === '/';

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Compliance Calendar', href: '/compliance-calendar' },
    { label: 'Calculators', href: '/tools/gst-calculator' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Resources', href: '/resources' },
    { label: 'Blog', href: '/blog' },
    { label: 'Store', href: '/store' },
    { label: 'Contact', href: '/contact' }
  ];

  const servicesList = [
    { name: 'Company Registration (SPICe+)', href: '/services/company-registration' },
    { name: 'GST Registration & Returns', href: '/services/gst-registration-filing' },
    { name: 'Income Tax & Section 44AB', href: '/services/income-tax-filing' },
    { name: 'Trademark & Brand Protection', href: '/services/trademark-registration' },
    { name: 'Startup India & MSME Udyam', href: '/services/startup-india-msme' },
    { name: 'Corporate Tax Advisory', href: '/services/tax' },
    { name: 'Statutory & Internal Audit', href: '/services/audit' },
    { name: 'GST Dispute Representation', href: '/services/gst' }
  ];

  const toolsList = [
    { name: 'GST Slabs & ITC Calculator', href: '/tools/gst-calculator' },
    { name: 'Income Tax Calculator (AY 2025-26)', href: '/tools/income-tax-calculator' },
    { name: 'Company Incorporation Estimator', href: '/tools/incorporation-estimator' },
    { name: 'Statutory Compliance Calendar', href: '/compliance-calendar' }
  ];

  return `
    <div class="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      <!-- Crawlable Header & Navigation -->
      <header role="banner" class="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-xs">
        <div class="bg-slate-900 text-slate-100 py-2 px-4 text-xs font-semibold">
          <div class="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
            <div class="flex items-center gap-4">
              <a href="tel:+917406581456" class="hover:text-emerald-400 font-bold transition">📞 +91 7406581456</a>
              <a href="mailto:snco.workspace@gmail.com" class="hover:text-blue-400 transition">✉️ snco.workspace@gmail.com</a>
            </div>
            <div class="hidden sm:flex items-center gap-2">
              <span>📍 Electronic City, Bangalore</span>
              <span>• Mon-Sat: 9:30 AM - 6:30 PM</span>
            </div>
          </div>
        </div>

        <div class="max-w-7xl mx-auto px-4 py-3 sm:py-4 flex items-center justify-between gap-4">
          <a href="/" class="flex items-center gap-3 group text-slate-900 text-decoration-none">
            <img src="/logo.png" alt="SN Associates & Co Logo" class="h-10 sm:h-12 w-auto object-contain" />
            <div class="flex flex-col">
              <span class="font-serif font-black text-lg sm:text-xl text-slate-900 leading-tight tracking-tight">SN ASSOCIATES & CO.</span>
              <span class="text-[9px] uppercase tracking-widest text-slate-500 font-bold">Tax, Legal & Business Experts</span>
            </div>
          </a>

          <nav role="navigation" aria-label="Main Navigation" class="hidden xl:flex items-center space-x-1">
            ${navLinks.map(l => `<a href="${l.href}" class="px-3 py-1.5 rounded-full text-xs font-bold text-slate-700 hover:text-blue-700 hover:bg-slate-100 transition">${l.label}</a>`).join('\n            ')}
          </nav>

          <div class="flex items-center gap-3">
            <a href="/book-consultation" class="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2 rounded-full shadow-md transition">
              <span>📅 Book Free Call</span>
            </a>
          </div>
        </div>
      </header>

      <!-- Main Crawlable Page Content -->
      <main id="main-content" role="main" class="flex-grow">
        <!-- Hero Section -->
        <section class="bg-gradient-to-b from-slate-900 via-slate-900 to-blue-950 text-white py-16 sm:py-20 px-4">
          <div class="max-w-5xl mx-auto text-center">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-xs font-bold uppercase tracking-wider mb-6">
              <span>${route.category || 'Statutory Advisory'}</span>
            </div>
            <h1 class="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
              ${route.h1}
            </h1>
            <p class="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8 font-light">
              ${route.description}
            </p>
            <div class="flex flex-wrap justify-center gap-4">
              <a href="/book-consultation" class="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3.5 rounded-full shadow-lg transition">
                Book Expert Consultation
              </a>
              <a href="tel:+917406581456" class="bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold px-8 py-3.5 rounded-full border border-slate-700 transition">
                Call +91 7406581456
              </a>
            </div>
          </div>
        </section>

        <!-- Structured Content Body -->
        <section class="py-16 px-4 bg-white">
          <div class="max-w-5xl mx-auto">
            ${route.details && route.details.length > 0 ? `
              <div class="mb-12">
                <h2 class="text-2xl sm:text-3xl font-black text-slate-900 mb-6">Overview & Statutory Framework</h2>
                <div class="space-y-4 text-slate-700 leading-relaxed text-base sm:text-lg">
                  ${route.details.map(d => `<p>${d}</p>`).join('\n                  ')}
                </div>
              </div>
            ` : ''}

            ${route.features && route.features.length > 0 ? `
              <div class="mb-12 bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-10">
                <h2 class="text-xl sm:text-2xl font-bold text-slate-900 mb-6">Key Offerings & Compliance Scope</h2>
                <ul class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  ${route.features.map(f => `
                    <li class="flex items-start gap-3 text-slate-800 font-medium">
                      <span class="text-emerald-500 font-black text-lg">✓</span>
                      <span>${f}</span>
                    </li>
                  `).join('\n                  ')}
                </ul>
              </div>
            ` : ''}

            <!-- Important Internal Links Grid -->
            <div class="pt-8 border-t border-slate-200">
              <h2 class="text-xl font-bold text-slate-900 mb-6">Related Statutory Services & Free Tools</h2>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                ${servicesList.slice(0, 4).map(s => `
                  <a href="${s.href}" class="p-4 rounded-2xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 transition flex flex-col justify-between group">
                    <span class="font-bold text-sm text-slate-900 group-hover:text-blue-700">${s.name}</span>
                    <span class="text-xs text-blue-600 font-semibold mt-2">Learn More →</span>
                  </a>
                `).join('\n                ')}
                ${toolsList.slice(0, 4).map(t => `
                  <a href="${t.href}" class="p-4 rounded-2xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50 transition flex flex-col justify-between group">
                    <span class="font-bold text-sm text-slate-900 group-hover:text-emerald-700">${t.name}</span>
                    <span class="text-xs text-emerald-600 font-semibold mt-2">Use Tool Free →</span>
                  </a>
                `).join('\n                ')}
              </div>
            </div>
          </div>
        </section>
      </main>

      <!-- Crawlable Accessible Footer -->
      <footer role="contentinfo" class="bg-slate-950 text-slate-400 py-16 px-4 border-t border-slate-800">
        <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <!-- Firm Info -->
          <div>
            <div class="flex items-center gap-2 mb-4">
              <img src="/logo-base.png" alt="SN Associates" class="h-10 w-auto bg-white rounded p-1" />
              <span class="font-serif font-black text-white text-base">SN ASSOCIATES & CO.</span>
            </div>
            <p class="text-xs leading-relaxed text-slate-400 mb-4">
              Chartered Accountants, Tax Advisory & Corporate Law Consultants based in Electronic City, Bangalore since 2015.
            </p>
            <div class="text-xs space-y-1 text-slate-300">
              <p>📍 #1, 1st Floor, Electronic City Main Road, Bettadasanapura, Bangalore - 560100</p>
              <p>📞 Phone: <a href="tel:+917406581456" class="text-white hover:text-blue-400 font-bold">+91 7406581456</a></p>
              <p>✉️ Email: <a href="mailto:snco.workspace@gmail.com" class="text-white hover:text-blue-400">snco.workspace@gmail.com</a></p>
            </div>
          </div>

          <!-- Services Directory -->
          <div>
            <h4 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Statutory Services</h4>
            <ul class="space-y-2 text-xs">
              ${servicesList.map(s => `<li><a href="${s.href}" class="hover:text-white transition">${s.name}</a></li>`).join('\n              ')}
            </ul>
          </div>

          <!-- Free Tools & Proof -->
          <div>
            <h4 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Tools & Knowledge</h4>
            <ul class="space-y-2 text-xs">
              ${toolsList.map(t => `<li><a href="${t.href}" class="hover:text-white transition">${t.name}</a></li>`).join('\n              ')}
              <li><a href="/case-studies" class="hover:text-white transition">Client Case Studies</a></li>
              <li><a href="/testimonials" class="hover:text-white transition">Client Reviews (4.9★)</a></li>
              <li><a href="/resources" class="hover:text-white transition">Statutory E-Books & Guides</a></li>
              <li><a href="/blog" class="hover:text-white transition">Tax & Legal Blog</a></li>
            </ul>
          </div>

          <!-- Navigation & Legal -->
          <div>
            <h4 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Corporate & Legal</h4>
            <ul class="space-y-2 text-xs">
              <li><a href="/about" class="hover:text-white transition">About Our Firm</a></li>
              <li><a href="/book-consultation" class="hover:text-white transition">Book Consultation</a></li>
              <li><a href="/snac-academy" class="hover:text-white transition">SNAC Academy</a></li>
              <li><a href="/store" class="hover:text-white transition">Digital Store</a></li>
              <li><a href="/careers" class="hover:text-white transition">Careers & Articleship</a></li>
              <li><a href="/privacy-policy" class="hover:text-white transition">Privacy Policy (DPDP)</a></li>
              <li><a href="/terms-of-service" class="hover:text-white transition">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div class="max-w-7xl mx-auto pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          <p>© 2026 SN Associates & Co. All rights reserved. Self-Referencing Canonical Domain: https://snassociatesandco.com</p>
        </div>
      </footer>
    </div>
  `;
}

/**
 * Creates route-specific Schema.org JSON-LD
 */
function buildSchema(route) {
  const baseSchema = {
    '@context': 'https://schema.org',
    '@type': 'AccountingService',
    '@id': `${BASE_DOMAIN}/#organization`,
    'name': 'SN Associates & Co',
    'url': BASE_DOMAIN,
    'logo': `${BASE_DOMAIN}/logo.png`,
    'image': `${BASE_DOMAIN}/logo.png`,
    'telephone': '+91-7406581456',
    'email': 'snco.workspace@gmail.com',
    'priceRange': '₹₹',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': '#1, 1st Floor, Electronic City Main Road, Bettadasanapura',
      'addressLocality': 'Bangalore',
      'addressRegion': 'Karnataka',
      'postalCode': '560100',
      'addressCountry': 'IN'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 12.8396,
      'longitude': 77.6775
    }
  };

  if (route.schemaType === 'WebApplication') {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      'name': route.title,
      'url': route.canonical,
      'applicationCategory': 'BusinessApplication',
      'operatingSystem': 'Any',
      'description': route.description,
      'provider': baseSchema
    };
  }

  if (route.schemaType === 'Service') {
    return {
      '@context': 'https://schema.org',
      '@type': 'Service',
      'name': route.h1,
      'serviceType': route.category,
      'provider': baseSchema,
      'areaServed': {
        '@type': 'Country',
        'name': 'India'
      },
      'description': route.description
    };
  }

  return baseSchema;
}

/**
 * Injects route metadata into template HTML
 */
function injectMetadata(templateHtml, route, isPrivate = false) {
  let html = templateHtml;

  // 1. Replace Title
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${route.title}</title>`);

  // 2. Replace Meta Description
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?>/i,
    `<meta name="description" content="${route.description || ''}" />`
  );

  // 3. Replace Canonical
  const canonicalTag = `<link rel="canonical" href="${route.canonical}" />`;
  if (html.includes('<link rel="canonical"')) {
    html = html.replace(/<link\s+rel="canonical"[\s\S]*?>/i, canonicalTag);
  } else {
    html = html.replace('</head>', `  ${canonicalTag}\n</head>`);
  }

  // 4. Set Robots
  const robotsDirective = isPrivate
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  if (html.includes('<meta name="robots"')) {
    html = html.replace(/<meta\s+name="robots"[\s\S]*?>/i, `<meta name="robots" content="${robotsDirective}" />`);
  } else {
    html = html.replace('</head>', `  <meta name="robots" content="${robotsDirective}" />\n</head>`);
  }

  // 5. Replace OpenGraph & Twitter tags
  html = html.replace(/<meta\s+property="og:title"[\s\S]*?>/i, `<meta property="og:title" content="${route.title}" />`);
  html = html.replace(/<meta\s+property="og:description"[\s\S]*?>/i, `<meta property="og:description" content="${route.description || ''}" />`);
  html = html.replace(/<meta\s+property="og:url"[\s\S]*?>/i, `<meta property="og:url" content="${route.canonical}" />`);

  html = html.replace(/<meta\s+property="twitter:title"[\s\S]*?>/i, `<meta property="twitter:title" content="${route.title}" />`);
  html = html.replace(/<meta\s+property="twitter:description"[\s\S]*?>/i, `<meta property="twitter:description" content="${route.description || ''}" />`);
  html = html.replace(/<meta\s+property="twitter:url"[\s\S]*?>/i, `<meta property="twitter:url" content="${route.canonical}" />`);

  // 6. Injected Route-Specific Schema
  const schemaObj = buildSchema(route);
  const schemaScript = `\n  <script type="application/ld+json">\n  ${JSON.stringify(schemaObj, null, 2)}\n  </script>`;
  html = html.replace('</head>', `${schemaScript}\n</head>`);

  // 7. Inject Semantic Content inside <div id="root">
  const bodyContent = buildSemanticBody(route);
  html = html.replace(/<div id="root">[\s\S]*?<\/body>/i, `<div id="root">\n${bodyContent}\n  </div>\n</body>`);

  return html;
}

/**
 * Builds 404.html page
 */
function build404Page(templateHtml) {
  const notFoundRoute = {
    path: '/404',
    title: '404 - Page Not Found | SN Associates & Co',
    description: 'The requested page or statutory document could not be located on SN Associates & Co.',
    canonical: 'https://snassociatesandco.com/404',
    h1: '404 - Page Not Found',
    category: 'Error',
    schemaType: 'WebPage',
    details: [
      'The requested URL does not match any current page, service, or calculator on our website.',
      'If you followed an old link or bookmark, please explore our updated services directory or return to the homepage.'
    ],
    features: [
      'Return to Homepage (/)',
      'Browse Corporate & Tax Services (/services)',
      'Use Free GST & Tax Calculators (/tools/gst-calculator)',
      'Schedule a Direct Advisory Call (/book-consultation)'
    ]
  };

  return injectMetadata(templateHtml, notFoundRoute, true);
}

/**
 * Main Execution Loop
 */
export async function runPrerender() {
  console.log('🚀 Starting Build-Time Prerendering & Technical SEO Generation...');

  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Build template not found at ${templatePath}. Run vite build first.`);
  }

  const baseHtml = fs.readFileSync(templatePath, 'utf8');

  let generatedCount = 0;

  // 1. Prerender All 27 Public Routes
  for (const route of PUBLIC_ROUTES) {
    const renderedHtml = injectMetadata(baseHtml, route, false);

    if (route.path === '/') {
      fs.writeFileSync(path.join(DIST_DIR, 'index.html'), renderedHtml, 'utf8');
    } else {
      const targetDir = path.join(DIST_DIR, route.path.replace(/^\//, ''));
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), renderedHtml, 'utf8');
    }
    generatedCount++;
    console.log(`  ✓ Prerendered [200]: ${route.path} -> canonical: ${route.canonical}`);
  }

  // 1b. Prerender 325 Programmatic State, District & Service SEO Routes
  const programmaticRoutes = getAllProgrammaticRoutes();
  for (const route of programmaticRoutes) {
    const renderedHtml = injectMetadata(baseHtml, route, false);
    const targetDir = path.join(DIST_DIR, route.path.replace(/^\//, ''));
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), renderedHtml, 'utf8');
    generatedCount++;
  }
  console.log(`  ✓ Prerendered [200]: ${programmaticRoutes.length} programmatic State/District × Service SEO pages`);

  // 1c. Generate complete sitemap.xml (36 primary + 325 programmatic = 361 canonical URLs)
  const allSitemapRoutes = [...PUBLIC_ROUTES, ...programmaticRoutes];
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allSitemapRoutes
    .map((r) => {
      const priority = r.path === '/' ? '1.0' : r.path.startsWith('/services') || r.path.startsWith('/itr-filing-2027') ? '0.8' : '0.7';
      return `  <url>\n    <loc>${r.canonical}</loc>\n    <lastmod>2026-12-09</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.resolve(__dirname, '../public/sitemap.xml'), sitemapXml, 'utf8');
  console.log(`  ✓ Updated sitemap.xml with ${allSitemapRoutes.length} canonical URLs`);

  // 2. Prerender 18 Product Detail Routes
  for (const prod of PRODUCTS) {
    const prodRoute = {
      path: `/product/${prod.id}`,
      title: `${prod.title} | SN Associates & Co`,
      description: prod.desc,
      canonical: `${BASE_DOMAIN}/product/${prod.id}`,
      h1: prod.title,
      category: 'Store',
      schemaType: 'Product',
      details: [
        prod.desc,
        `Official statutory publication by SN Associates & Co. Available for instant access in your Client Portal.`
      ],
      features: [
        `Price: ₹${prod.price}`,
        'Instant Access via Google Drive & Client Portal',
        'Verified Statutory Guidance by Senior Advocates & CAs',
        'Includes Editable Checklists & Drafting Templates'
      ]
    };

    const renderedHtml = injectMetadata(baseHtml, prodRoute, false);
    const targetDir = path.join(DIST_DIR, 'product', prod.id);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), renderedHtml, 'utf8');
    generatedCount++;
    console.log(`  ✓ Prerendered [200]: /product/${prod.id} -> canonical: ${prodRoute.canonical}`);
  }

  // 3. Generate Private Routes with NOINDEX
  for (const priv of PRIVATE_ROUTES) {
    const privRoute = {
      path: priv.path,
      title: priv.title,
      description: 'Client authentication and portal access.',
      canonical: `${BASE_DOMAIN}${priv.path}`,
      h1: priv.title,
      category: 'Client Portal',
      schemaType: 'WebPage',
      details: ['Secure client-side transactional portal.'],
      features: []
    };

    const renderedHtml = injectMetadata(baseHtml, privRoute, true);
    const targetDir = path.join(DIST_DIR, priv.path.replace(/^\//, ''));
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), renderedHtml, 'utf8');
    generatedCount++;
    console.log(`  ✓ Generated [200 NOINDEX]: ${priv.path}`);
  }

  // 4. Generate 404.html for Netlify
  const notFoundHtml = build404Page(baseHtml);
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');
  generatedCount++;
  console.log(`  ✓ Generated [404]: /404.html`);

  console.log(`\n🎉 Successfully prerendered ${generatedCount} static HTML routes with 100% valid SEO!`);
}

// Execute if run directly
runPrerender().catch(err => {
  console.error('Prerender error:', err);
  process.exit(1);
});
