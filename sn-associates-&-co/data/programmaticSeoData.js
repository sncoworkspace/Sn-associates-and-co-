/**
 * Programmatic State, District & Service SEO Data
 * Single source of truth for React routes, build-time prerendering, and sitemap generation.
 * 65 Locations × 5 Core Services = 325 Unique Crawl-Ready SEO Pages
 */

export const BASE_DOMAIN = 'https://snassociatesandco.com';

export const SEO_LOCATIONS = [
  // --- 31 Districts of Karnataka ---
  { slug: 'bengaluru-urban', name: 'Bengaluru Urban', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT (₹200/month for salary ≥ ₹25,000)', industries: 'SaaS, IT Services, FinTech, D2C & Startups' },
  { slug: 'bengaluru-rural', name: 'Bengaluru Rural', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Industrial Compliance', industries: 'Aerospace, Logistics, Warehousing & Manufacturing' },
  { slug: 'mysuru', name: 'Mysuru', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & State GST Compliance', industries: 'IT Parks, Manufacturing, Tourism & Heritage Enterprises' },
  { slug: 'mangaluru', name: 'Mangaluru (Dakshina Kannada)', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Export-Import Customs/GST', industries: 'Port Logistics, Banking, Healthcare & Seafood Exports' },
  { slug: 'hubballi-dharwad', name: 'Hubballi-Dharwad', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & North Karnataka MSME Registry', industries: 'Engineering, Agri-Business, Education & Retail' },
  { slug: 'belagavi', name: 'Belagavi', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Foundry/Auto GST Compliance', industries: 'Foundries, Hydraulics, Sugar Mills & Aerospace' },
  { slug: 'tumakuru', name: 'Tumakuru', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Industrial Estate Compliance', industries: 'Food Processing, Machine Tools & Smart City MSMEs' },
  { slug: 'kalaburagi', name: 'Kalaburagi', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Regional Trade Compliance', industries: 'Cement, Pulses Trading, Education & Healthcare' },
  { slug: 'shivamogga', name: 'Shivamogga', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Agro-MSME Tax Advisory', industries: 'Arecanut Trade, Engineering & Tourism' },
  { slug: 'ballari', name: 'Ballari', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Industrial GST Audit', industries: 'Steel, Mining Ancillaries, Textiles & Logistics' },
  { slug: 'vijayapura', name: 'Vijayapura', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Agri-Export Compliance', industries: 'Horticulture Exports, Solar Energy & Trading' },
  { slug: 'davanagere', name: 'Davanagere', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Textile/Edu Tax Compliance', industries: 'Textiles, Education Institutions & Agro-Processing' },
  { slug: 'udupi', name: 'Udupi', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Coastal MSME Advisory', industries: 'Hospitality, Fisheries, Healthcare & Fintech' },
  { slug: 'hassan', name: 'Hassan', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Plantation Tax Advisory', industries: 'Coffee Estates, SEZ Manufacturing & Tourism' },
  { slug: 'mandya', name: 'Mandya', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Agro-Industrial Compliance', industries: 'Sugar Mills, Dairy, Agro-Processing & Retail' },
  { slug: 'kolar', name: 'Kolar', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Industrial Corridor Advisory', industries: 'Electronics Manufacturing, Dairy & Horticulture' },
  { slug: 'chikkaballapura', name: 'Chikkaballapura', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Agri-Tech Compliance', industries: 'Floriculture, Logistics & Warehouse Hubs' },
  { slug: 'chitradurga', name: 'Chitradurga', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Renewable Energy Compliance', industries: 'Wind/Solar Energy, Textiles & Agriculture' },
  { slug: 'raichur', name: 'Raichur', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Agri-Trade GST Filing', industries: 'Rice Mills, Power Generation & Trading' },
  { slug: 'bidar', name: 'Bidar', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Pharma/MSME Compliance', industries: 'Pharmaceuticals, Agro-Processing & Handicrafts' },
  { slug: 'bagalkot', name: 'Bagalkot', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Manufacturing Tax Advisory', industries: 'Cement, Sugar, Textiles & Granite' },
  { slug: 'gadag', name: 'Gadag', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & MSME Udyam Advisory', industries: 'Textiles, Printing, Cotton & Trading' },
  { slug: 'haveri', name: 'Haveri', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Agri-Export Compliance', industries: 'Spice & Chilli Trading, Cold Storage & MSMEs' },
  { slug: 'koppal', name: 'Koppal', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Steel/Toy Cluster Compliance', industries: 'Steel Plants, Toy Manufacturing & Rice Mills' },
  { slug: 'ramanagara', name: 'Ramanagara', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Industrial Estate Compliance', industries: 'Bidadi Auto Hub, Silk, Granite & Toys' },
  { slug: 'chamarajanagar', name: 'Chamarajanagar', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Eco-Tourism/MSME Compliance', industries: 'Granite, Silk, Eco-Tourism & Trading' },
  { slug: 'chikkamagaluru', name: 'Chikkamagaluru', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Estate/Hospitality Advisory', industries: 'Coffee & Tea Estates, Homestays & Tourism' },
  { slug: 'kodagu', name: 'Kodagu', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Plantation/Hospitality Tax', industries: 'Coffee Plantations, Resorts & Spices' },
  { slug: 'uttara-kannada', name: 'Uttara Kannada', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Coastal Trade Compliance', industries: 'Ports, Tourism, Timber & Fisheries' },
  { slug: 'yadgir', name: 'Yadgir', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Pharma Park Compliance', industries: 'Pharma Cluster, Textiles & Agriculture' },
  { slug: 'vijayanagara', name: 'Vijayanagara', state: 'Karnataka', type: 'District', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & Heritage/Industrial Tax', industries: 'Tourism, Steel Ancillaries & Agro-Trade' },

  // --- Pan-India States & Major Metro / Industrial Districts (34) ---
  { slug: 'karnataka', name: 'Karnataka', state: 'Karnataka', type: 'State', roc: 'ROC Bangalore', ptNote: 'Karnataka PT & State GST Compliance', industries: 'IT, Biotech, Aerospace, Manufacturing & Startups' },
  { slug: 'maharashtra', name: 'Maharashtra', state: 'Maharashtra', type: 'State', roc: 'ROC Mumbai / Pune', ptNote: 'Maharashtra PT (PTRC & PTEC) Compliance', industries: 'Finance, SaaS, Auto, Pharma & D2C Brands' },
  { slug: 'mumbai', name: 'Mumbai', state: 'Maharashtra', type: 'Metro Hub', roc: 'ROC Mumbai', ptNote: 'Maharashtra PTRC & PTEC Monthly/Annual Filing', industries: 'FinTech, Capital Markets, Media, Logistics & D2C' },
  { slug: 'pune', name: 'Pune', state: 'Maharashtra', type: 'Metro Hub', roc: 'ROC Pune', ptNote: 'Maharashtra PT & SaaS/Auto Export Compliance', industries: 'SaaS, Automotive, EV & EdTech Startups' },
  { slug: 'tamil-nadu', name: 'Tamil Nadu', state: 'Tamil Nadu', type: 'State', roc: 'ROC Chennai / Coimbatore', ptNote: 'Tamil Nadu Municipal Half-Yearly PT Compliance', industries: 'Auto Manufacturing, SaaS, Textiles & Electronics' },
  { slug: 'chennai', name: 'Chennai', state: 'Tamil Nadu', type: 'Metro Hub', roc: 'ROC Chennai', ptNote: 'Chennai Corporation Half-Yearly PT Compliance', industries: 'SaaS, EV Manufacturing, Healthcare & Shipping' },
  { slug: 'coimbatore', name: 'Coimbatore', state: 'Tamil Nadu', type: 'Metro Hub', roc: 'ROC Coimbatore', ptNote: 'Coimbatore Municipal PT & Textile GST Advisory', industries: 'Textiles, Precision Engineering, Pumps & IT' },
  { slug: 'telangana', name: 'Telangana', state: 'Telangana', type: 'State', roc: 'ROC Hyderabad', ptNote: 'Telangana PT & T-Hub Startup Compliance', industries: 'Pharma, IT, Biotech & Cloud Infrastructure' },
  { slug: 'hyderabad', name: 'Hyderabad', state: 'Telangana', type: 'Metro Hub', roc: 'ROC Hyderabad', ptNote: 'Telangana PT & HITEC City Export GST Refunds', industries: 'Life Sciences, SaaS, AI & Enterprise Tech' },
  { slug: 'andhra-pradesh', name: 'Andhra Pradesh', state: 'Andhra Pradesh', type: 'State', roc: 'ROC Vijayawada', ptNote: 'Andhra Pradesh PT & Port-Based GST Compliance', industries: 'Aquaculture, Ports, Pharma & Electronics' },
  { slug: 'visakhapatnam', name: 'Visakhapatnam', state: 'Andhra Pradesh', type: 'Metro Hub', roc: 'ROC Vijayawada', ptNote: 'AP PT & SEZ/Port Export Compliance', industries: 'Maritime Logistics, IT SEZ & Pharma' },
  { slug: 'gujarat', name: 'Gujarat', state: 'Gujarat', type: 'State', roc: 'ROC Ahmedabad', ptNote: 'Gujarat PT & Industrial/GIFT City Advisory', industries: 'Chemicals, Textiles, Diamonds & Renewables' },
  { slug: 'ahmedabad', name: 'Ahmedabad', state: 'Gujarat', type: 'Metro Hub', roc: 'ROC Ahmedabad', ptNote: 'Gujarat PT & GIFT City/Startup Tax Advisory', industries: 'Pharma, Textiles, FinTech & Engineering' },
  { slug: 'surat', name: 'Surat', state: 'Gujarat', type: 'Metro Hub', roc: 'ROC Ahmedabad', ptNote: 'Gujarat PT & Export LUT/ITC Reconciliation', industries: 'Diamonds, Man-Made Textiles & E-Commerce' },
  { slug: 'delhi', name: 'Delhi NCR', state: 'Delhi', type: 'Metro Hub', roc: 'ROC Delhi', ptNote: 'No State PT in Delhi; MCA/GST Central Compliance', industries: 'D2C, Consulting, LegalTech, Trade & Media' },
  { slug: 'gurugram', name: 'Gurugram', state: 'Haryana', type: 'Metro Hub', roc: 'ROC Delhi & Haryana', ptNote: 'No PT in Haryana; Startup & Angel Tax Advisory', industries: 'Unicorns, Enterprise SaaS, Logistics & FinTech' },
  { slug: 'noida', name: 'Noida', state: 'Uttar Pradesh', type: 'Metro Hub', roc: 'ROC Kanpur', ptNote: 'No PT in UP; Electronics & IT SEZ Compliance', industries: 'Consumer Electronics, IT, Media & EdTech' },
  { slug: 'uttar-pradesh', name: 'Uttar Pradesh', state: 'Uttar Pradesh', type: 'State', roc: 'ROC Kanpur', ptNote: 'UP MSME & ODOP Export GST Advisory', industries: 'Electronics, Leather, Agro-Processing & IT' },
  { slug: 'rajasthan', name: 'Rajasthan', state: 'Rajasthan', type: 'State', roc: 'ROC Jaipur', ptNote: 'No PT in Rajasthan; Tourism & Handicrafts GST', industries: 'Tourism, Stones, Textiles & Startups' },
  { slug: 'jaipur', name: 'Jaipur', state: 'Rajasthan', type: 'Metro Hub', roc: 'ROC Jaipur', ptNote: 'Export LUT & E-Commerce GST Reconciliation', industries: 'Gems & Jewellery, D2C Handicrafts & Tech' },
  { slug: 'west-bengal', name: 'West Bengal', state: 'West Bengal', type: 'State', roc: 'ROC Kolkata', ptNote: 'West Bengal PT & Annual Return Compliance', industries: 'IT, Tea, Jute, Steel & Trading' },
  { slug: 'kolkata', name: 'Kolkata', state: 'West Bengal', type: 'Metro Hub', roc: 'ROC Kolkata', ptNote: 'West Bengal PT Enrollment & Return Filing', industries: 'Banking, Consulting, IT & Logistics' },
  { slug: 'kerala', name: 'Kerala', state: 'Kerala', type: 'State', roc: 'ROC Ernakulam', ptNote: 'Kerala Local Body Half-Yearly PT Compliance', industries: 'IT Parks, Spices Exports, Tourism & NRI Wealth' },
  { slug: 'kochi', name: 'Kochi', state: 'Kerala', type: 'Metro Hub', roc: 'ROC Ernakulam', ptNote: 'Kochi Corporation PT & NRI/Marine Tax Advisory', industries: 'SaaS, Shipping, Tourism & NRI Investments' },
  { slug: 'madhya-pradesh', name: 'Madhya Pradesh', state: 'Madhya Pradesh', type: 'State', roc: 'ROC Gwalior', ptNote: 'Madhya Pradesh PT & Industrial GST Advisory', industries: 'Pharma, Auto, Agro-Business & IT' },
  { slug: 'indore', name: 'Indore', state: 'Madhya Pradesh', type: 'Metro Hub', roc: 'ROC Gwalior', ptNote: 'MP PT & Central India Startup Compliance', industries: 'IT Services, Pharma, Namkeen & Food Tech' },
  { slug: 'haryana', name: 'Haryana', state: 'Haryana', type: 'State', roc: 'ROC Delhi & Haryana', ptNote: 'No State PT; Manufacturing & Startup Compliance', industries: 'Automobiles, Logistics, IT & Textiles' },
  { slug: 'punjab', name: 'Punjab', state: 'Punjab', type: 'State', roc: 'ROC Chandigarh', ptNote: 'Punjab Development Tax (₹200/month) Compliance', industries: 'Sports Goods, Auto Parts, Textiles & Agro' },
  { slug: 'chandigarh', name: 'Chandigarh', state: 'Chandigarh', type: 'Metro Hub', roc: 'ROC Chandigarh', ptNote: 'Tricity Startup, IT & NRI Tax Advisory', industries: 'IT Services, Consulting, Healthcare & Retail' },
  { slug: 'odisha', name: 'Odisha', state: 'Odisha', type: 'State', roc: 'ROC Cuttack', ptNote: 'Odisha PT & Mining/IT Compliance', industries: 'Metals, Mining Ancillaries, IT & Seafood' },
  { slug: 'bihar', name: 'Bihar', state: 'Bihar', type: 'State', roc: 'ROC Patna', ptNote: 'Bihar PT & MSME/Trading Tax Advisory', industries: 'Agro-Processing, Retail, Education & Logistics' },
  { slug: 'assam', name: 'Assam', state: 'Assam', type: 'State', roc: 'ROC Guwahati', ptNote: 'Assam PT & North-East Industrial Subsidy Advisory', industries: 'Tea, Oil & Gas, Tourism & Handicrafts' },
  { slug: 'goa', name: 'Goa', state: 'Goa', type: 'State', roc: 'ROC Goa', ptNote: 'No State PT; Hospitality, Pharma & Remote Tech', industries: 'Hospitality, Pharmaceuticals, Marine & Tech' },
  { slug: 'jharkhand', name: 'Jharkhand', state: 'Jharkhand', type: 'State', roc: 'ROC Ranchi', ptNote: 'Jharkhand PT & Industrial MSME Compliance', industries: 'Steel, Heavy Engineering, Mining & Power' },
  { slug: 'chhattisgarh', name: 'Chhattisgarh', state: 'Chhattisgarh', type: 'State', roc: 'ROC Bilaspur', ptNote: 'Chhattisgarh PT & Core Sector Tax Compliance', industries: 'Power, Steel, Cement & Rice Milling' }
];

export const SEO_SERVICES = [
  {
    key: 'itr-filing-2027',
    pathPrefix: '/itr-filing-2027',
    name: 'ITR Filing 2027',
    shortName: 'ITR Filing 2027',
    targetKeyword: 'ITR Filing 2027',
    turnaround: '24 - 48 Hours',
    titleFor: (loc) => `ITR Filing 2027 in ${loc.name} | Online Income Tax Return & CA Tax Filing – SN Associates & Co`,
    descFor: (loc) => `File your ITR 2027 (AY 2026-27 & FY 2026-27) in ${loc.name}, ${loc.state} with expert Chartered Accountants. Salaried, Business, Capital Gains, NRI & Section 44AB Tax Audit.`,
    h1For: (loc) => `ITR Filing 2027 & Income Tax Advisory in ${loc.name}`,
    featuresFor: (loc) => [
      'ITR-1, ITR-2, ITR-3, ITR-4 & Corporate ITR-6 Filing for 2027',
      'New vs Old Tax Regime Optimization & Section 80C/80D/54 Planning',
      'AIS, TIS & Form 26AS Reconciliation with Zero Notice Risk',
      'Capital Gains (Stocks, Mutual Funds, Property) & Crypto Reporting',
      'Section 44AB Tax Audit & Income Tax Notice (143(1)/148) Defense'
    ]
  },
  {
    key: 'gst-services',
    pathPrefix: '/gst-services',
    name: 'GST Registration & Return Filing',
    shortName: 'GST Services',
    targetKeyword: 'GST Registration & Filing',
    turnaround: '3 - 5 Business Days',
    titleFor: (loc) => `GST Registration & Filing in ${loc.name} | Best GST Consultant – SN Associates & Co`,
    descFor: (loc) => `Fast GST Registration, monthly GSTR-1 & GSTR-3B return filing, GSTR-2B ITC reconciliation, and DRC-01 notice replies in ${loc.name}, ${loc.state}.`,
    h1For: (loc) => `GST Registration, Monthly Filing & Notice Defense in ${loc.name}`,
    featuresFor: (loc) => [
      'New GSTIN Registration & Core/Non-Core Amendments',
      'Monthly & Quarterly GSTR-1, GSTR-3B & GSTR-9 Annual Returns',
      'Automated GSTR-2B vs Purchase Register ITC Reconciliation',
      'LUT Filing for Exporters & E-Commerce Seller GST Compliance',
      'Departmental Notice Replies (ASMT-10, DRC-01, Show Cause)'
    ]
  },
  {
    key: 'company-registration',
    pathPrefix: '/company-registration',
    name: 'Company Registration (Pvt Ltd / LLP / OPC)',
    shortName: 'Company Registration',
    targetKeyword: 'Company Registration',
    turnaround: '5 - 7 Business Days',
    titleFor: (loc) => `Company Registration in ${loc.name} | Pvt Ltd, LLP & Startup Setup – SN Associates & Co`,
    descFor: (loc) => `Register your Private Limited Company, LLP, or OPC in ${loc.name}, ${loc.state} in 7 days via ${loc.roc}. Complete SPICe+, DIN, MOA/AOA, PAN, TAN & Startup India.`,
    h1For: (loc) => `Company Registration & Business Incorporation in ${loc.name}`,
    featuresFor: (loc) => [
      `End-to-End SPICe+ Incorporation under ${loc.roc}`,
      'Digital Signature Certificates (DSC) & Director Identification (DIN)',
      'Custom MOA, AOA, LLP Agreement & Co-Founder Equity Structuring',
      'Instant PAN, TAN, EPFO, ESIC & Bank Account Opening Support',
      'Post-Incorporation INC-20A, Auditor Appointment & ROC Filings'
    ]
  },
  {
    key: 'trademark-registration',
    pathPrefix: '/trademark-registration',
    name: 'Trademark & IP Registration',
    shortName: 'Trademark Registration',
    targetKeyword: 'Trademark Registration',
    turnaround: 'Same-Day TM-A Filing',
    titleFor: (loc) => `Trademark Registration in ${loc.name} | Brand Name & Logo TM Filing – SN Associates & Co`,
    descFor: (loc) => `Protect your brand name, logo, and slogan in ${loc.name}, ${loc.state} with same-day TM-A filing, class search, and Examination Report reply.`,
    h1For: (loc) => `Trademark Registration & Brand IP Protection in ${loc.name}`,
    featuresFor: (loc) => [
      'Comprehensive IP India Trademark Search across All 45 Classes',
      'Same-Day TM-A Filing with Instant ™ Symbol Usage Rights',
      'Section 9 & Section 11 Examination Report Objection Replies',
      'MSME / Startup 50% Government Fee Rebate Documentation',
      'Trademark Renewal, Assignment & Opposition Hearing Representation'
    ]
  },
  {
    key: 'ca-audit',
    pathPrefix: '/ca-audit',
    name: 'CA & Tax Audit Services',
    shortName: 'Audit & Assurance',
    targetKeyword: 'CA & Tax Audit Services',
    turnaround: 'Dedicated CA Partner',
    titleFor: (loc) => `CA & Tax Audit Services in ${loc.name} | Statutory & 44AB Audit – SN Associates & Co`,
    descFor: (loc) => `Certified Statutory Audit, Section 44AB Tax Audit, Internal Audit, and Virtual CFO services for businesses in ${loc.name}, ${loc.state}.`,
    h1For: (loc) => `Chartered Accountant, Tax & Statutory Audit in ${loc.name}`,
    featuresFor: (loc) => [
      'Statutory Financial Audit under Companies Act, 2013',
      'Section 44AB Tax Audit (Form 3CA/3CB & 3CD) for FY 2026-27',
      'Internal Risk Controls, Inventory & Stock Audit',
      'Virtual CFO MIS Reporting, Cash-Flow & Investor Due Diligence',
      `${loc.ptNote}`
    ]
  }
];

export function getProgrammaticRoute(serviceKey, locationSlug) {
  const service = SEO_SERVICES.find((s) => s.key === serviceKey);
  const location = SEO_LOCATIONS.find((l) => l.slug === locationSlug);
  if (!service || !location) return null;

  const routePath = `${service.pathPrefix}/${location.slug}`;
  return {
    path: routePath,
    service,
    location,
    title: service.titleFor(location),
    description: service.descFor(location),
    canonical: `${BASE_DOMAIN}${routePath}`,
    h1: service.h1For(location),
    category: service.shortName,
    schemaType: 'Service',
    details: [
      `Dedicated Chartered Accountant, Tax & Corporate Legal support for individuals, startups, and MSMEs in ${location.name}, ${location.state}.`,
      `100% online document collection and government portal filing aligned with ${location.roc} and ${location.ptNote}.`,
      `Tailored compliance advisory for ${location.industries} across ${location.name}.`
    ],
    features: service.featuresFor(location)
  };
}

export function getAllProgrammaticRoutes() {
  const routes = [];
  for (const service of SEO_SERVICES) {
    for (const location of SEO_LOCATIONS) {
      const route = getProgrammaticRoute(service.key, location.slug);
      if (route) {
        routes.push(route);
      }
    }
  }
  return routes;
}
