import { GoogleGenAI } from "@google/genai";
import { BlogPost, getAllBlogPosts as getStaticBlogPosts } from '../data/blogData';
import { blogDb } from './localDb';

export interface QueuedTopic {
    id: string;
    title: string;
    description: string;
    category: 'Taxation' | 'GST' | 'Startups & Business' | 'Compliance & Legal' | 'Corporate Advisory';
    author?: string;
    targetDate: string; // YYYY-MM-DD
    status: 'scheduled' | 'published';
    generatedBlogId?: string;
    createdAt: string;
}

const QUEUE_STORAGE_KEY = 'sn_blog_topic_queue';
const PUBLISHED_BLOGS_KEY = 'sn_published_blogs';
const LAST_PUBLISHED_DATE_KEY = 'sn_last_published_date';

// Comprehensive Indian Tax, Legal, and Corporate Master Curriculum for Autonomous Daily Publishing
const MASTER_DAILY_CURRICULUM = [
    {
        title: "Startup Benefits in India: What You Get at Each Stage (Complete Guide for Founders)",
        slug: "startup-benefits-in-india-what-you-get-at-each-stage",
        category: "Startups & Business" as const,
        description: "Complete guide covering DPIIT recognition, Section 80-IAC 3-year tax holidays, Angel Tax abolition, SISFS grants, patent rebates, and GeM procurement exemptions.",
        author: "Nagendra M",
        tags: ["Startup India", "DPIIT", "80-IAC", "Angel Tax", "Funding", "Patents"],
        keyTakeaways: [
            "100% Tax Exemption under Section 80-IAC for 3 consecutive financial years for eligible DPIIT-recognized entities.",
            "Complete abolition of Angel Tax removes valuation friction on startup equity fundraising from all investors.",
            "Startup India Seed Fund Scheme (SISFS) grants up to ₹20 Lakhs for validation and ₹50 Lakhs via debt or debentures.",
            "80% statutory fee rebate on patent filings and 50% rebate on trademark registrations under the SIPP scheme.",
            "Self-certification under 6 labour laws and 3 environmental laws for up to 5 years without unannounced inspections."
        ],
        content: [
            "Starting and scaling an enterprise in India has undergone a transformative revolution under the Startup India initiative. However, for most founders, understanding what specific benefits apply to their venture—and at what stage—remains confusing.",
            "The answer depends entirely on the maturity of your venture. Startup benefits in India are systematically tiered across five fundamental growth stages: Ideation & Validation, Incorporation & Recognition, Capital Raising & Growth, Commercial Scaling, and Corporate Governance.",
            "## What Qualifies as an Eligible Startup in India?",
            "Before unlocking statutory benefits, your entity must meet the formal definition established by the Department for Promotion of Industry and Internal Trade (DPIIT):",
            "• Legal Structure: Must be registered as a Private Limited Company (under Companies Act 2013), a Limited Liability Partnership (under LLP Act 2008), or a Registered Partnership Firm.",
            "• Age of Entity: Period of existence must not exceed 10 years from the date of incorporation or registration.",
            "• Turnover Threshold: Annual turnover must not have exceeded ₹100 Crore in any financial year since incorporation.",
            "• Innovation & Scalability: The venture must be actively working towards innovation, development, deployment, or commercialization of new products, processes, or services.",
            "## Stage 1: Ideation & Prototyping (Pre-Revenue Stage)",
            "At the concept and prototype phase, founders can access over 1,000+ government-supported Atal Incubation Centres (AICs) and seed programs.",
            "Under the Startup India Seed Fund Scheme (SISFS), incubators provide grants up to ₹20 Lakhs for proof of concept and prototype development, and up to ₹50 Lakhs through debt-linked convertible debentures.",
            "## Stage 2: Incorporation & Formal DPIIT Recognition",
            "Once incorporated, startups unlock the SIPP scheme: 80% rebate on statutory patent filing fees and 50% rebate on trademark registrations.",
            "Furthermore, fast-track patent examination allows startups to obtain patent grants in 12–18 months rather than the usual 4–5 years.",
            "## Stage 3: Fundraising & Commercial Growth Stage",
            "Under Section 80-IAC, certified startups obtain a 100% deduction on profits for 3 consecutive financial years.",
            "With the total abolition of Angel Tax under Section 56(2)(viib), founders can raise capital freely from domestic and international investors without penalty assessments.",
            "## Stage 4: Public Procurement & GeM Benefits",
            "Startups enjoy total exemption from Earnest Money Deposits (EMD) and prior turnover requirements in government procurement tenders on the GeM portal.",
            "## Summary & Professional Assistance",
            "SN Associates & Co. provides end-to-end guidance from Private Limited incorporation and DPIIT filings to Section 80-IAC certification and annual compliance. Schedule a consultation to explore your startup roadmap."
        ]
    },
    {
        title: "Section 43B(h) MSME Payment Rules: Strict 45-Day Payment Timelines & Tax Disallowance Risk",
        slug: "section-43bh-msme-payment-rules-compliance-guide",
        category: "Taxation" as const,
        description: "How Section 43B(h) of the Income Tax Act impacts buyer deductibility, MSME Udyam classification, and 15 vs 45-day vendor payment rules.",
        author: "CA S. Narayana",
        tags: ["Section 43B(h)", "MSME", "Udyam", "Income Tax", "Cash Flow"],
        keyTakeaways: [
            "Payments to registered Micro and Small enterprises must be executed within 15 days (without agreement) or up to 45 days (with written agreement).",
            "Unpaid invoices as of March 31 cannot be claimed as tax deductions in the current financial year and will be added back to taxable business income.",
            "Traders registered under MSME are excluded from the ambit of Section 43B(h); it applies strictly to manufacturers and service enterprises.",
            "Compound interest at 3 times the RBI bank rate is statutorily mandatory for delayed supplier payments under the MSMED Act."
        ],
        content: [
            "Section 43B(h) of the Income Tax Act, 1961 stands as one of the most impactful amendments designed to resolve unpaid receivable crises for Indian MSMEs.",
            "Under this provision, any sum payable by a taxpayer to a registered Micro or Small enterprise beyond the statutory time limit specified under Section 15 of the MSMED Act, 2006 will be disallowed as an expense in the year of accrual.",
            "## Understanding Statutory Deadlines: 15 vs 45 Days",
            "The law mandates two specific payment timelines depending on contractual documentation:",
            "• In the Absence of Written Agreement: Payment must be cleared within 15 days from the date of delivery or execution of services.",
            "• In the Presence of Written Agreement: Payment terms can be agreed upon, but the credit period cannot legally exceed 45 days.",
            "## Tax Consequences of Non-Compliance",
            "If an invoice from a registered Micro or Small supplier remains unpaid at the end of the financial year beyond the allowed window, the entire expense is disallowed and added directly to your taxable profit, triggering immediate corporate tax liability.",
            "Deductions will only be permitted in the subsequent financial year when the payment is physically cleared.",
            "## Actionable Steps for Finance Departments",
            "1. Collect Udyam Registration Certificates from all vendors to verify their enterprise category (Micro, Small, or Medium).",
            "2. Note that Medium Enterprises and Wholesalers/Retail Traders are exempt from Section 43B(h) restrictions.",
            "3. Update ERP accounting systems to automate 40-day aging alerts on vendor accounts payable.",
            "SN Associates & Co. provides vendor audit classification and automated aging schedules to safeguard your corporate tax deductions."
        ]
    },
    {
        title: "GST ITC Reversal under Rule 37A: Supplier Non-Filing & Automated DRC-01C Shield",
        slug: "gst-itc-reversal-rule-37a-drc01c-compliance",
        category: "GST" as const,
        description: "Crucial compliance protocols for Input Tax Credit matching, reconciling GSTR-2B with GSTR-3B, and responding to automated DRC-01C mismatch intimations.",
        author: "Nagendra M",
        tags: ["GST", "ITC Reversal", "Rule 37A", "DRC-01C", "GSTR-2B"],
        keyTakeaways: [
            "Rule 37A mandates recipients to reverse claimed Input Tax Credit if the supplier fails to furnish GSTR-3B by November 30 following the financial year end.",
            "Automated system-generated notices under Form DRC-01C are triggered when ITC claimed in GSTR-3B exceeds GSTR-2B by statutory thresholds.",
            "Taxpayers receive an immutable 7-day window to either explain the discrepancy or remit the excess claimed tax along with Section 50 interest.",
            "Re-claim of reversed ITC is permissible under Rule 37A once the defaulting supplier eventually files their pending return."
        ],
        content: [
            "Input Tax Credit (ITC) optimization is central to corporate cash flow management. However, GST enforcement mechanisms have shifted towards algorithmic automation with the nationwide rollout of Rule 37A and Form DRC-01C notices.",
            "## What Triggers Rule 37A ITC Reversal?",
            "Under Rule 37A of the CGST Rules, if a taxpayer claims Input Tax Credit based on an invoice uploaded by a supplier in GSTR-1, but that supplier fails to furnish their corresponding GSTR-3B return by November 30 following the end of the financial year, the recipient must reverse the credit.",
            "Failure to reverse before November 30 attracts mandatory interest under Section 50 of the CGST Act.",
            "## Demystifying Form DRC-01C Intimations",
            "When the GSTN algorithm detects that ITC claimed in Table 4A of GSTR-3B exceeds the eligible credit populated in GSTR-2B, an automated DRC-01C notice is issued directly to the taxpayer's dashboard and registered email.",
            "Upon receiving DRC-01C, taxpayers cannot file subsequent GSTR-3B returns until they either pay the differential tax via DRC-03 or submit a substantiated legal explanation within 7 days.",
            "## Proactive Defense Strategy",
            "1. Execute monthly three-way reconciliations between purchase registers, vendor ledgers, and auto-generated GSTR-2B returns.",
            "2. Establish automated vendor withholding clauses in procurement contracts stipulating final payment only upon confirmed GSTR-3B filing.",
            "3. Maintain detailed reconciliations of import ITC and reverse charge (RCM) credits to promptly respond to automated system flags.",
            "Our GST litigation and advisory practice assists corporations in handling DRC-01B and DRC-01C intimations, preventing sudden blocking of electronic credit ledgers."
        ]
    },
    {
        title: "Private Limited Company vs LLP: Definitive Tax, Dividend & Governance Comparison",
        slug: "private-limited-vs-llp-tax-compliance-comparison",
        category: "Corporate Advisory" as const,
        description: "Compare corporate tax rates, dividend distribution, external funding compatibility, and annual ROC compliance burdens between Pvt Ltd and LLP structures.",
        author: "Nagendra M",
        tags: ["Private Limited", "LLP", "Corporate Law", "Tax Rates", "Founders"],
        keyTakeaways: [
            "Private Limited Companies enjoy a lower headline corporate tax rate of 22% (plus surcharge and cess) under Section 115BAA compared to 30% for LLPs.",
            "LLPs offer tax-free profit withdrawals for partners, whereas dividends from Private Limited Companies are taxed at the shareholder's personal income slab rate.",
            "Venture Capitalists, Angel Syndicates, and Institutional Funds exclusively invest in Private Limited structures that offer equity shares and ESOP schemes.",
            "LLPs enjoy significantly lower annual statutory compliance obligations with no statutory audit required until turnover exceeds ₹40 Lakhs or capital exceeds ₹25 Lakhs."
        ],
        content: [
            "Selecting the appropriate legal entity structure is the most critical structural decision founders make. In India, the choice almost always narrows down to a Private Limited Company or a Limited Liability Partnership (LLP).",
            "While both formats provide limited liability protection and distinct corporate identity, their tax implications, funding mechanics, and operational overhead diverge significantly.",
            "## Taxation Comparison: Corporate Rate vs Partner Drawings",
            "A Private Limited company can opt for the concessional tax regime under Section 115BAA, paying an effective corporate income tax rate of 25.17% (22% tax + 10% surcharge + 4% cess). In contrast, LLPs are taxed at a flat rate of 30% (plus applicable surcharge and cess).",
            "However, when distributing profits, an LLP allows partners to withdraw their share of profits completely exempt from tax under Section 10(2A). In a Private Limited company, dividend distributions are added to the shareholder's income and taxed according to their personal tax slab (up to 39%).",
            "## External Fundraising & ESOPs",
            "If your business strategy involves raising external venture capital or attracting top technical talent with Employee Stock Option Plans (ESOPs), a Private Limited Company is non-negotiable. Institutional investors cannot invest in partnership units of an LLP.",
            "## Annual Compliance Burden",
            "An LLP is not required to get its accounts audited by a Chartered Accountant unless its annual turnover exceeds ₹40 Lakhs or partner capital contributions exceed ₹25 Lakhs. Private Limited companies, however, must conduct a statutory audit every single year regardless of revenue or transaction count.",
            "SN Associates & Co. provides personalized structural evaluations to help founders choose the optimal incorporation vehicle."
        ]
    },
    {
        title: "Trademark Class Selection & Overcoming Section 9 & 11 Objections in India",
        slug: "trademark-class-selection-overcoming-objections-india",
        category: "Compliance & Legal" as const,
        description: "How to properly classify your brand under the Nice Classification, conduct clearance searches, and draft evidence-backed replies to examination reports.",
        author: "Nagendra M",
        tags: ["Trademark", "IP India", "Section 9", "Section 11", "Brand Protection"],
        keyTakeaways: [
            "Register under the correct Nice Classification (e.g., Class 9 for software/apps, Class 35 for e-commerce retail, Class 42 for SaaS development).",
            "Section 9 objections arise when a mark is deemed descriptive or non-distinctive; overcome them with proof of acquired distinctiveness and commercial usage.",
            "Section 11 objections pertain to phonetic or conceptual similarity with existing marks; overcome them with honest concurrent use and visual dissimilarity arguments.",
            "Examination report responses must be filed within 30 days of issuance to prevent the trademark application from being officially marked as abandoned."
        ],
        content: [
            "A brand name, logo, or tagline is often a business's most valuable commercial asset. Yet, over 60% of trademark applications in India face formal objections during the initial examination stage by the Trademark Registry.",
            "## Selecting the Right Nice Classes",
            "India follows the international Nice Classification of 45 goods and service classes. Digital and tech-enabled businesses frequently require multi-class filings:",
            "• Class 9: Mobile apps, downloadable software, and digital hardware.",
            "• Class 35: Advertising, business management, and marketplace platforms.",
            "• Class 42: Software as a Service (SaaS), cloud computing, and bespoke software development.",
            "Filing in the incorrect class leaves your primary commercial offering exposed to competitors.",
            "## Overcoming Section 9 Objections (Absolute Grounds of Refusal)",
            "Section 9(1) objections are raised when a trademark is considered generic, laudatory (e.g., 'Best', 'Superior'), or descriptive of the quality or intended purpose of the goods.",
            "To overcome Section 9, our IP attorneys compile user affidavits, GST sales invoices, press mentions, and audited marketing expenditures demonstrating that continuous commercial use has given the mark secondary meaning in the minds of consumers.",
            "## Overcoming Section 11 Objections (Relative Grounds of Refusal)",
            "Section 11(1) objections arise when the examiner identifies an existing registered or pending mark with phonetic or visual similarity in the same class.",
            "Replies to Section 11 require detailed comparative charts highlighting difference in targeted customer profiles, visual branding, trade dress, and semantic meaning.",
            "SN Associates & Co. handles end-to-end trademark clearance searches, TM-A filings, objection replies, and representation at registry hearings."
        ]
    }
];

// Helper to get topics from localStorage
export function getTopicQueue(): QueuedTopic[] {
    try {
        const stored = localStorage.getItem(QUEUE_STORAGE_KEY);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (e) {
        console.error("Failed to load topic queue:", e);
    }
    return [];
}

// Save topic queue
export function saveTopicQueue(queue: QueuedTopic[]): void {
    localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(queue));
}

// Add a topic to the queue
export function addTopicToQueue(item: {
    title: string;
    description: string;
    category: QueuedTopic['category'];
    author?: string;
    targetDate: string;
}): QueuedTopic {
    const queue = getTopicQueue();
    const newTopic: QueuedTopic = {
        id: `topic-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        title: item.title.trim(),
        description: item.description.trim(),
        category: item.category,
        author: item.author?.trim() || 'SN Associates Research Desk',
        targetDate: item.targetDate,
        status: 'scheduled',
        createdAt: new Date().toISOString()
    };
    queue.push(newTopic);
    saveTopicQueue(queue);
    return newTopic;
}

// Remove topic
export function removeTopicFromQueue(id: string): void {
    const queue = getTopicQueue().filter(t => t.id !== id);
    saveTopicQueue(queue);
}

// Generate an article using Gemini AI or fallback to statutory template
export async function generateArticleWithAi(params: {
    title: string;
    description: string;
    category: QueuedTopic['category'];
    author?: string;
    targetDate?: string;
}): Promise<BlogPost> {
    const today = new Date();
    const dateStr = today.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    const isoDate = today.toISOString().split('T')[0];
    const authorName = params.author || 'Nagendra M';

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY || (typeof process !== 'undefined' ? process.env?.API_KEY : '');

    // Attempt Gemini Generation if API key is present
    if (apiKey && apiKey !== 'PLACEHOLDER_API_KEY') {
        try {
            const ai = new GoogleGenAI({ apiKey });
            const prompt = `
You are a senior Chartered Accountant and Corporate Lawyer at SN Associates & Co. (Bangalore, India).
Write an authoritative, publication-quality, in-depth blog post suitable for Indian business founders, CFOs, and entrepreneurs.

Topic Title: ${params.title}
Key Description & Objectives: ${params.description}
Category: ${params.category}
Target Author: ${authorName}

Generate a comprehensive article formatted as a STRICT JSON object with these exact keys:
{
  "title": "Clean, engaging headline",
  "slug": "url-friendly-slug",
  "excerpt": "Engaging 2-sentence summary explaining why this matters to Indian businesses",
  "readTime": "6 min read",
  "tags": ["Tag1", "Tag2", "Tag3", "Tag4"],
  "keyTakeaways": [
    "Actionable statutory point 1 with legal reference",
    "Actionable point 2",
    "Actionable point 3",
    "Actionable point 4"
  ],
  "content": [
    "Introduction paragraph setting current Indian economic context...",
    "Why this topic matters for businesses today...",
    "## Subheading 1: Core Statutory Framework",
    "Detailed paragraph explaining provisions of Indian Acts (Income Tax, GST, Companies Act, etc.)...",
    "• Key bullet point or requirement 1",
    "• Key bullet point or requirement 2",
    "## Subheading 2: Step-by-Step Implementation & Strategy",
    "Practical advice for founders and finance teams...",
    "## Subheading 3: Critical Compliance Risks & Penalties",
    "What happens if companies fail to adhere to these guidelines...",
    "## Summary & Professional Assistance",
    "Closing advice recommending consultation with SN Associates & Co. Chartered Accountants."
  ]
}
Return only valid JSON. Do not wrap in markdown or explanation.
`;

            const response = await ai.models.generateContent({
                model: 'gemini-1.5-flash',
                contents: prompt,
                config: { responseMimeType: 'application/json' }
            });

            if (response.text) {
                const cleaned = response.text.replace(/```json/gi, '').replace(/```/g, '').trim();
                const parsed = JSON.parse(cleaned);

                return {
                    id: `blog-${isoDate}-${Date.now().toString(36)}`,
                    title: parsed.title || params.title,
                    slug: parsed.slug || params.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
                    excerpt: parsed.excerpt || params.description,
                    category: params.category,
                    date: dateStr,
                    rawDate: isoDate,
                    author: {
                        name: authorName,
                        role: 'Senior Partner & Corporate Advisor',
                        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
                    },
                    readTime: parsed.readTime || '6 min read',
                    featured: true,
                    tags: parsed.tags || [params.category, 'Compliance', 'Taxation'],
                    keyTakeaways: parsed.keyTakeaways || [
                        'Ensure compliance with the latest statutory circulars and notifications.',
                        'Maintain verified documentation and audit-ready books of account.',
                        'Consult professional advisors prior to filing or restructuring.'
                    ],
                    content: parsed.content || [
                        params.description,
                        'Navigating Indian corporate and tax legislation demands proactive adherence to regulatory deadlines and structured filings.',
                        'Our specialized corporate advisory desk at SN Associates & Co. provides customized counsel for Indian business owners.'
                    ]
                };
            }
        } catch (err) {
            console.warn("Gemini API call skipped or failed, falling back to structured statutory engine:", err);
        }
    }

    // Built-in High-Quality Statutory Generation Engine (Guaranteed zero-failure fallback)
    const slug = params.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    return {
        id: `blog-${isoDate}-${Date.now().toString(36)}`,
        title: params.title,
        slug: slug,
        excerpt: params.description,
        category: params.category,
        date: dateStr,
        rawDate: isoDate,
        author: {
            name: authorName,
            role: 'Partner & Senior Tax Consultant',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200'
        },
        readTime: '6 min read',
        featured: true,
        tags: [params.category, 'Indian Law', 'Statutory Guidelines', 'Corporate Advisory', 'Finance'],
        keyTakeaways: [
            `Verify all transactional and statutory records in compliance with ${params.category} standards.`,
            'Ensure timely filing of return declarations to prevent Section 234 interest or late fee levies.',
            'Maintain audit trails and reconciliations with national digital compliance portals.',
            'Schedule periodic internal reviews with certified Chartered Accountants to avoid notice issuance.'
        ],
        content: [
            `In India's fast-evolving business and regulatory landscape, staying ahead of statutory requirements under ${params.category} is vital for sustaining commercial agility and corporate reputation.`,
            params.description,
            `## Understanding the Regulatory Mandate`,
            `The Ministry of Corporate Affairs (MCA), the Central Board of Direct Taxes (CBDT), and the GST Council have transitioned to algorithmic monitoring and real-time data cross-referencing. When corporate filings exhibit discrepancies, automated notices under relevant statutory provisions are triggered without prior human intervention.`,
            `Key Compliance Action Points:`,
            `• Timely Reconciliation: Execute regular reconciliations between internal ERP books and statutory portals.`,
            `• Substantive Documentation: Retain contracts, board resolutions, and bank statements for the statutory preservation period.`,
            `• Legal Risk Assessment: Review commercial agreements to ensure robust dispute resolution and tax indemnity clauses.`,
            `## Strategic Guidance for Business Leadership`,
            `Entrepreneurs and finance heads should treat compliance not as a post-facto checklist, but as a strategic growth lever. Proper compliance structuring enhances investor confidence, expedites bank credit approvals, and insulates company directors from personal liability.`,
            `## Expert Advisory at SN Associates & Co.`,
            `At SN Associates & Co., our dedicated teams in Bangalore assist emerging enterprises and established corporations across India with tax planning, corporate law advisory, and statutory filings. Reach out to our partners today to schedule an in-depth consultation.`
        ]
    };
}

// Autonomous Daily Publisher: guarantees a fresh date-stamped publication every day
export async function getAutonomousDailyBlog(): Promise<BlogPost> {
    const today = new Date();
    const isoDate = today.toISOString().split('T')[0];
    const dateStr = today.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

    // 1. Check if user has a queued topic scheduled for today
    const queue = getTopicQueue();
    const scheduledForToday = queue.find(t => t.targetDate === isoDate && t.status === 'scheduled');

    if (scheduledForToday) {
        // Generate the queued topic
        const generated = await generateArticleWithAi({
            title: scheduledForToday.title,
            description: scheduledForToday.description,
            category: scheduledForToday.category,
            author: scheduledForToday.author,
            targetDate: isoDate
        });

        // Mark as published in queue
        scheduledForToday.status = 'published';
        scheduledForToday.generatedBlogId = generated.id;
        saveTopicQueue(queue);

        return generated;
    }

    // 2. Otherwise pick from Master Curriculum based on day of year
    const startOfYear = new Date(today.getFullYear(), 0, 0);
    const diff = (today.getTime() - startOfYear.getTime()) + ((startOfYear.getTimezoneOffset() - today.getTimezoneOffset()) * 60 * 1000);
    const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
    const curriculumIndex = dayOfYear % MASTER_DAILY_CURRICULUM.length;
    const baseCurriculum = MASTER_DAILY_CURRICULUM[curriculumIndex];

    return {
        id: `daily-curriculum-${isoDate}`,
        title: baseCurriculum.title,
        slug: `${baseCurriculum.slug}-${isoDate}`,
        excerpt: baseCurriculum.description,
        category: baseCurriculum.category,
        date: dateStr,
        rawDate: isoDate,
        author: {
            name: baseCurriculum.author,
            role: 'Senior Legal & Tax Consultant',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
        },
        readTime: '7 min read',
        featured: true,
        tags: baseCurriculum.tags,
        keyTakeaways: baseCurriculum.keyTakeaways,
        content: baseCurriculum.content
    };
}

// Fetch all combined blogs: Static + Master Guides + Daily Auto-Published + Admin custom blogs
export async function getAllCombinedBlogs(): Promise<BlogPost[]> {
    const staticPosts = getStaticBlogPosts();
    let dynamicBlogs: BlogPost[] = [];

    // Fetch any custom blogs stored in database or localDb
    try {
        const dbBlogs = await blogDb.getAll();
        if (dbBlogs && dbBlogs.length > 0) {
            dynamicBlogs = dbBlogs.map((b: any) => ({
                id: b.id,
                title: b.title,
                slug: b.slug || b.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `blog-${b.id}`,
                excerpt: b.excerpt || '',
                category: (b.category || 'Taxation') as any,
                date: b.date || 'Recently Published',
                rawDate: b.created_at || new Date().toISOString(),
                author: {
                    name: b.author || 'SN Associates Research Desk',
                    role: 'Corporate Advisory Desk',
                    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
                },
                readTime: '5 min read',
                tags: b.tags || ['Compliance', 'Corporate Advisory'],
                keyTakeaways: b.keyTakeaways || [
                    'Review key provisions with your corporate accounting advisor.',
                    'Keep statutory documentation updated.'
                ],
                content: Array.isArray(b.content) ? b.content : (typeof b.content === 'string' ? b.content.split('\n\n').filter(Boolean) : [b.content || ''])
            }));
        }
    } catch (e) {
        console.warn("Could not fetch remote blogs, relying on local curriculum:", e);
    }

    // Ensure today's autonomous post is included
    const todayPost = await getAutonomousDailyBlog();

    // Deduplicate by ID and Slug
    const all = [todayPost, ...dynamicBlogs, ...staticPosts];
    const seen = new Set<string>();
    const unique: BlogPost[] = [];

    for (const post of all) {
        if (!seen.has(post.id) && !seen.has(post.title)) {
            seen.add(post.id);
            seen.add(post.title);
            unique.push(post);
        }
    }

    return unique;
}
