import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { 
  FileText, Shield, Scale, ArrowRight, ShieldCheck, 
  HelpCircle, Clock, ChevronDown, ChevronUp, Phone, MessageSquare,
  Award, Sparkles, Layers, Lock, AlertTriangle, FileCheck
} from 'lucide-react';

export const VentureLegalPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const legalPillars = [
    {
      title: 'Term Sheet Review & Adversarial Clause Analysis',
      desc: 'Line-by-line legal scrutiny of angel and VC term sheets, assessing valuation mechanics, governance vetoes, board composition, and founder vesting covenants.',
      icon: Scale,
      badge: 'Term Sheet Advisory'
    },
    {
      title: 'Shareholders (SHA) & Share Subscription (SSA) Agreements',
      desc: 'Robust drafting and negotiation of definitive investment contracts covering Liquidation Preference (1x non-participating), Anti-Dilution, ROFR, Tag-Along, and Drag-Along rights.',
      icon: FileText,
      badge: 'Definitive Agreements'
    },
    {
      title: 'iSAFE & Convertible Note Structuring',
      desc: 'Execution of India SAFE (Simple Agreement for Future Equity) and Compulsorily Convertible Debentures (CCD/CCPS) under Companies Act 2013 and RBI FEMA cross-border guidelines.',
      icon: Lock,
      badge: 'Convertible Instruments'
    },
    {
      title: 'CapTable Modeling & ESOP Pool Carveouts',
      desc: 'Simulating fully-diluted cap table waterfalls through Series A/B, unallocated ESOP pool structuring, and safeguarding founder voting majority.',
      icon: Layers,
      badge: 'Equity Architecture'
    }
  ];

  const criticalClauses = [
    { name: 'Liquidation Preference', risk: 'High', desc: 'Ensuring non-participating standard 1x preference so founders are not penalized during modest acquisition exits.' },
    { name: 'Anti-Dilution Protection', risk: 'High', desc: 'Negotiating broad-based weighted average formulas rather than aggressive full-ratchet penalties in down-rounds.' },
    { name: 'Reserved Matters & Veto Rights', risk: 'Medium', desc: 'Restricting investor affirmative voting rights to fundamental corporate alterations without stalling daily operations.' },
    { name: 'Founder Reverse Vesting', risk: 'Medium', desc: 'Establishing fair 4-year vesting with 1-year cliffs and accelerated single/double-trigger vesting upon change of control.' },
    { name: 'Right of First Refusal (ROFR) & Tag', risk: 'Standard', desc: 'Balancing investor exit rights while ensuring founders cannot be forced out through hostile drag-along actions.' }
  ];

  const faqs = [
    {
      q: 'Why should founders never sign a VC Term Sheet without independent legal review?',
      a: 'While term sheets are commonly labeled "non-binding", key clauses such as Exclusivity, Confidentiality, and Governing Law are legally binding. Furthermore, the commercial parameters agreed to in the term sheet directly dictate the legally binding terms of the definitive Shareholders Agreement (SHA). Negotiating protections upfront is crucial.'
    },
    {
      q: 'How does an iSAFE (India SAFE) note operate in Indian company law?',
      a: 'Under Indian company law, convertible instruments are structured primarily as Compulsorily Convertible Preference Shares (CCPS) or Compulsorily Convertible Debentures (CCDs) that automatically convert into equity upon a qualified priced funding round or maturity, deferring valuation disputes.'
    },
    {
      q: 'What is the standard turnaround time for reviewing and redlining an SHA or SSA?',
      a: 'We provide an initial redline draft and comprehensive clause analysis memo within 48 to 72 hours, followed by multi-party negotiation calls with investor legal counsel until deal closing.'
    },
    {
      q: 'Do you also handle post-funding MCA and RBI FEMA filings?',
      a: 'Yes. Our corporate secretarial and CA team files Form PAS-3 (Return of Allotment), updates statutory registers, issues share certificates, and files Form FC-GPR on the RBI FIRMS portal for foreign direct investment (FDI).'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      <SEOHead
        title="Startup Term Sheet, SHA, SSA & SAFE Note Drafting & Review | SN Associates & Co"
        description="Corporate advocates specializing in founder-friendly fundraising agreements: Term Sheets, Shareholders Agreements (SHA), Share Subscription Agreements (SSA), and iSAFE notes."
        canonicalUrl="/venture-legal/term-sheet-sha-ssa-safe-note-drafting-review"
        keywords={[
          'Term Sheet Review Lawyer Bangalore',
          'Shareholders Agreement SHA Drafting',
          'Share Subscription Agreement SSA',
          'iSAFE Note Drafting India',
          'Startup Legal Counsel Bangalore',
          'Venture Capital Contracts Lawyer'
        ]}
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white pt-28 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-6">
            <Scale size={14} /> Venture Capital & Startup Legal Advisory
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight max-w-4xl mb-6">
            Startup Investment Agreements: <span className="text-blue-400">Term Sheet, SHA, SSA & SAFE Notes</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed mb-8">
            Protect your equity, founder control, and economic upside during Angel, Seed, and Series A funding rounds. Expert legal drafting and redlining of Term Sheets, SHAs, SSAs, and iSAFE notes by corporate lawyers in Bangalore.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/book-consultation"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2 text-sm"
            >
              <Phone size={18} /> Schedule Deal Redline Call
            </Link>
            <a
              href="https://wa.me/917406581456?text=Hi%20SN%20Associates,%20we%20have%20an%20investment%20term%20sheet%20or%20SHA%20that%20needs%20urgent%20legal%20review"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold transition-all flex items-center gap-2 text-sm"
            >
              <MessageSquare size={18} /> Fast-Track 24H Review
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 text-sm">
            <div className="flex items-center gap-3">
              <Scale className="text-emerald-400 shrink-0" size={20} />
              <span>Founder-Friendly Redlining</span>
            </div>
            <div className="flex items-center gap-3">
              <Lock className="text-blue-400 shrink-0" size={20} />
              <span>1x Non-Participating Liq-Pref</span>
            </div>
            <div className="flex items-center gap-3">
              <Award className="text-amber-400 shrink-0" size={20} />
              <span>iSAFE & CCPS Structuring</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-indigo-400 shrink-0" size={20} />
              <span>RBI FEMA FC-GPR Compliance</span>
            </div>
          </div>
        </div>
      </section>

      {/* Advisory Pillars */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
            Specialized Investment Agreement Solutions
          </h2>
          <p className="text-slate-600">
            Guiding founders through every phase of institutional and angel fundraising contracts.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {legalPillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                    <Icon size={24} />
                  </div>
                  <span className="inline-block px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-lg mb-3">
                    {item.badge}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <Link to="/book-consultation" className="text-blue-600 font-bold text-xs uppercase tracking-wider flex items-center gap-1 hover:text-blue-700">
                    Review Contract <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Critical Clauses Grid */}
      <section className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-blue-400 font-bold text-xs uppercase tracking-widest">Deal Mechanics</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2 mb-4">High-Impact SHA Clauses We Protect</h2>
            <p className="text-slate-300 text-sm md:text-base">
              A standard investor draft is crafted to maximize investor protection. We rebalance every covenant to protect founder ownership and strategic freedom.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {criticalClauses.map((c, i) => (
              <div key={i} className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-white">{c.name}</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-500/20 text-amber-300">
                    {c.risk} Impact
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Negotiation Process */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl font-black text-slate-900 mb-3">The Deal Closing Workflow</h2>
          <p className="text-slate-600 text-sm">From initial redlining to final shareholder signature and share allotment.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Issue Memo', desc: 'Clear summary of commercial risks, veto traps, and redline recommendations.' },
            { step: '02', title: 'Mark-Up Draft', desc: 'Direct clause-by-clause Word redline track changes delivered to investor counsel.' },
            { step: '03', title: 'Negotiation Calls', desc: 'Live representation during investor lawyer negotiation sessions.' },
            { step: '04', title: 'MCA & RBI Allotment', desc: 'Board resolutions, EGM filings, Form PAS-3 allotment, and FC-GPR filing.' }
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
          <p className="text-slate-600 text-sm">Answers to critical questions regarding startup venture legal agreements.</p>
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
          <h2 className="text-3xl md:text-4xl font-black mb-4">Protect Your Company in Your Next Funding Round</h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-8 text-sm md:text-base">
            Consult with experienced venture corporate advocates who know market-standard terms and safeguard founder interests.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/book-consultation"
              className="px-8 py-4 bg-white text-blue-900 rounded-2xl font-bold hover:bg-blue-50 transition-all text-sm"
            >
              Book an Agreement Review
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

export default VentureLegalPage;
