import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { 
  Building, CheckCircle2, FileSpreadsheet, ArrowRight, ShieldCheck, 
  HelpCircle, Clock, ChevronDown, ChevronUp, Phone, MessageSquare,
  Award, Sparkles, TrendingUp, DollarSign, FileCheck, Landmark
} from 'lucide-react';

export const SidbiVentureDebtPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const documentationPillars = [
    {
      title: 'SIDBI Venture Debt & Loan Structuring',
      desc: 'Preparation of formal loan applications for SIDBI venture debt schemes, term loans, and working capital lines designed for tech-enabled growth startups.',
      icon: Landmark,
      tag: 'Growth Capital'
    },
    {
      title: 'Fund of Funds for Startups (FFS) Compliance',
      desc: 'Statutory compliance verification, DPIIT startup recognition review, and reporting documentation for startups backed by SIDBI-managed Fund of Funds (FFS) and Alternative Investment Funds (AIFs).',
      icon: TrendingUp,
      tag: 'Government Schemes'
    },
    {
      title: 'CMA Data & 5-Year Financial Projections',
      desc: 'Rigorous Credit Monitoring Arrangement (CMA) data preparation, DCF enterprise valuation models, and monthly DSCR/current ratio financial modeling acceptable to statutory lenders.',
      icon: FileSpreadsheet,
      tag: 'Financial Modeling'
    },
    {
      title: 'Statutory CA Due Diligence & Certifications',
      desc: 'Issuance of statutory Chartered Accountant Net Worth Certificates, statutory utilization audit certificates, and promoter compliance disclosures required by SIDBI underwriters.',
      icon: FileCheck,
      tag: 'CA Certification'
    }
  ];

  const eligibilityChecklist = [
    'DPIIT Startup Recognition under Startup India Initiative',
    'Minimum 12-24 months of operational track record with measurable revenue traction',
    'Prior institutional equity round (Angel, Seed, or Series A) from registered VCs/Angels',
    'Audited financial statements under Companies Act 2013 with clean auditor reports',
    'Statutory compliance clearance (GST, TDS, EPF, ESI, ROC filings up to date)',
    'Detailed Information Memorandum (IM) detailing intellectual property & moats'
  ];

  const faqs = [
    {
      q: 'What is SIDBI Venture Debt and how does it benefit startups?',
      a: 'SIDBI Venture Debt provides minimally dilutive capital to venture-backed startups to extend runway between equity funding rounds, finance Capex, or fund working capital expansion. Unlike equity investors, SIDBI does not take large equity stakes or board seats, preserving founder ownership.'
    },
    {
      q: 'What is the role of Chartered Accountants in the SIDBI loan approval process?',
      a: 'SIDBI and institutional debt underwriters require verified CMA (Credit Monitoring Arrangement) data, audited balance sheets, CA Net Worth certificates, and financial projections showing realistic Debt Service Coverage Ratios (DSCR). SN Associates & Co prepares these statutory financial packs to ensure underwriter compliance.'
    },
    {
      q: 'Can early-stage startups without tangible collateral access SIDBI debt?',
      a: 'Yes. Under the Credit Guarantee Scheme for Startups (CGSS) and CGTMSE mechanisms, SIDBI offers collateral-free credit facilities to DPIIT-recognized startups based on venture capital backing, cash flow predictability, and enterprise valuation.'
    },
    {
      q: 'How long does the SIDBI venture debt application and disbursement process take?',
      a: 'With properly prepared statutory documentation, CMA data, and clean CA certifications, the appraisal, sanction, and disbursement cycle typically takes 4 to 8 weeks.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      <SEOHead
        title="SIDBI Venture Debt & Fund of Funds Documentation | SN Associates & Co"
        description="Statutory documentation, financial due diligence, and loan application advisory for SIDBI venture debt, CGTMSE credit guarantee, and Fund of Funds for Startups (FFS)."
        canonicalUrl="/startup-loans/sidbi-venture-debt-fund-of-funds-documentation"
        keywords={[
          'SIDBI Venture Debt Documentation',
          'Fund of Funds for Startups FFS',
          'Startup Debt Advisory Bangalore',
          'CMA Data Preparation Chartered Accountant',
          'CA Net Worth Certificate Startups',
          'CGTMSE Loan Documentation'
        ]}
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white pt-28 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-6">
            <Landmark size={14} /> Venture Debt & Institutional Funding Advisory
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight max-w-4xl mb-6">
            SIDBI Venture Debt & <span className="text-blue-400">Startup Fund of Funds Documentation</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed mb-8">
            Complete statutory, legal, and financial documentation for growth startups seeking venture debt and institutional credit under SIDBI, CGTMSE, and Fund of Funds for Startups (FFS). Designed and certified by practicing Chartered Accountants in Bangalore.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/book-consultation"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2 text-sm"
            >
              <Phone size={18} /> Consult Venture Debt Specialist
            </Link>
            <a
              href="https://wa.me/917406581456?text=Hi%20SN%20Associates,%20we%20need%20CMA%20data%20and%20documentation%20for%20SIDBI%20venture%20debt"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold transition-all flex items-center gap-2 text-sm"
            >
              <MessageSquare size={18} /> Request CMA Data Review
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 text-sm">
            <div className="flex items-center gap-3">
              <FileSpreadsheet className="text-emerald-400 shrink-0" size={20} />
              <span>CMA Data & 5-Year Models</span>
            </div>
            <div className="flex items-center gap-3">
              <Landmark className="text-blue-400 shrink-0" size={20} />
              <span>SIDBI & CGTMSE Advisory</span>
            </div>
            <div className="flex items-center gap-3">
              <Award className="text-amber-400 shrink-0" size={20} />
              <span>Statutory CA Net Worth Certs</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-indigo-400 shrink-0" size={20} />
              <span>Zero-Penalty Compliance Audit</span>
            </div>
          </div>
        </div>
      </section>

      {/* Advisory Pillars */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
            End-to-End Debt & Grant Advisory Solutions
          </h2>
          <p className="text-slate-600">
            Bridging early-stage innovation and institutional statutory lending standards.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {documentationPillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                    <Icon size={24} />
                  </div>
                  <span className="inline-block px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg mb-3">
                    {item.tag}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <Link to="/book-consultation" className="text-blue-600 font-bold text-xs uppercase tracking-wider flex items-center gap-1 hover:text-blue-700">
                    Prepare Application <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Underwriting Checklist Section */}
      <section className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-blue-400 font-bold text-xs uppercase tracking-widest">Underwriting Readiness</span>
              <h2 className="text-3xl md:text-4xl font-black mt-2 mb-6">Essential Institutional Checklist for Startups</h2>
              <p className="text-slate-300 leading-relaxed mb-6 text-sm md:text-base">
                SIDBI underwriters and institutional debt providers require comprehensive verification of statutory filings, promoter creditworthiness, and future cash flow sustainability. We audit and organize every document before formal submission.
              </p>
              <Link
                to="/book-consultation"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-sm transition-all"
              >
                Request Readiness Audit <ArrowRight size={16} />
              </Link>
            </div>

            <div className="bg-slate-800/90 border border-slate-700 rounded-3xl p-8">
              <h3 className="text-lg font-bold text-white mb-4">Mandatory Submission Pack</h3>
              <ul className="space-y-3">
                {eligibilityChecklist.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs md:text-sm text-slate-200">
                    <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl font-black text-slate-900 mb-3">Venture Debt Documentation Process</h2>
          <p className="text-slate-600 text-sm">A structured 4-step path to institutional loan readiness.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Preliminary Review', desc: 'CapTable audit, DPIIT startup certification check, and prior venture round verification.' },
            { step: '02', title: 'CMA Modeling', desc: 'Detailed 5-year financial projections, cash flow sensitivity modeling, and DSCR optimization.' },
            { step: '03', title: 'Statutory Certification', desc: 'Issuance of CA net worth certificates, shareholding confirmation, and statutory compliance dossier.' },
            { step: '04', title: 'Underwriting Advisory', desc: 'Direct liaising with credit officers, answering underwriter queries, and term sheet closing.' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200">
              <span className="text-3xl font-black text-blue-600 block mb-2">{item.step}</span>
              <h3 className="text-base font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-slate-900 mb-2">Frequently Asked Questions</h2>
          <p className="text-slate-600 text-sm">Key information about venture debt and government startup funding.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left font-bold text-slate-800 text-sm md:text-base"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-5 text-xs md:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-6 mt-12">
        <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-3xl p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Accelerate Your Startup Debt Financing</h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-8 text-sm md:text-base">
            Work with senior Chartered Accountants in Bangalore who understand venture economics, valuation, and institutional credit norms.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/book-consultation"
              className="px-8 py-4 bg-white text-blue-900 rounded-2xl font-bold hover:bg-blue-50 transition-all text-sm"
            >
              Book a Financing Review
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-blue-700 text-white rounded-2xl font-bold hover:bg-blue-600 transition-all text-sm"
            >
              Contact Office
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SidbiVentureDebtPage;
