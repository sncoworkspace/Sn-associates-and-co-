import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { 
  Shield, CheckCircle2, Lock, ArrowRight, ShieldCheck, 
  HelpCircle, Clock, ChevronDown, ChevronUp, Phone, MessageSquare,
  Award, Sparkles, FileText, Database, Server, AlertCircle
} from 'lucide-react';

export const DpdpAuditPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const dpdpPillars = [
    {
      title: 'DPDP Act 2023 Readiness & Gap Analysis Audit',
      desc: 'Comprehensive legal and technical audit across customer data ingestion pipelines, cloud storage, vendor data processing, and user lifecycle under India\'s statutory privacy framework.',
      icon: Database,
      badge: 'Statutory Audit'
    },
    {
      title: 'Consent Architecture & Notice Redesign',
      desc: 'Drafting multi-lingual, itemized, clear, and unbundled consent collection mechanisms for web and mobile interfaces compliant with Section 6 guidelines.',
      icon: Lock,
      badge: 'Consent Mechanisms'
    },
    {
      title: 'AI Training Data Governance & IP Advisory',
      desc: 'Advisory on the lawful processing of personal data for LLM model training, copyright considerations, automated decision-making liability, and synthetic data validation.',
      icon: Server,
      badge: 'AI & SaaS Governance'
    },
    {
      title: 'Data Protection Officer (DPO) & Redressal Setup',
      desc: 'Structuring institutional grievance redressal mechanisms, statutory Data Protection Officer (DPO) appointment, and 72-hour Data Protection Board breach reporting protocols.',
      icon: ShieldCheck,
      badge: 'DPO & Incident Response'
    }
  ];

  const complianceAreas = [
    { title: 'Data Fiduciary Obligations', desc: 'Implementing technical and organizational measures to ensure data accuracy, storage limitation, and purpose specification.' },
    { title: 'Cross-Border Data Transfers', desc: 'Structuring data transfer contracts and verifying white-listed country frameworks compliant with Central Government regulations.' },
    { title: 'Significant Data Fiduciary (SDF)', desc: 'Conducting periodic Data Protection Impact Assessments (DPIA) and independent privacy audits for platforms handling high data volumes.' },
    { title: 'Children & Special Category Data', desc: 'Enforcing verifiable parental consent protocols and prohibiting targeted behavioral tracking for minors under 18.' },
    { title: 'Vendor Data Processing Agreements (DPA)', desc: 'Drafting compliant bilateral DPAs for third-party cloud providers, analytics suites, and outsourced payment processors.' },
    { title: 'Penalties & Defense Representation', desc: 'Safeguarding digital businesses against statutory fines of up to ₹250 Crores for non-compliance and security breaches.' }
  ];

  const faqs = [
    {
      q: 'Which businesses are required to comply with the DPDP Act 2023?',
      a: 'The Digital Personal Data Protection (DPDP) Act applies to any entity that processes digital personal data within India, as well as foreign entities offering goods or services to individuals in India. SaaS platforms, AI developers, mobile apps, e-commerce stores, and fintech enterprises are directly governed.'
    },
    {
      q: 'What are the statutory financial penalties for non-compliance under the DPDP Act?',
      a: 'The Act empowers the Data Protection Board of India to impose severe administrative penalties of up to ₹250 Crores for failing to implement reasonable security safeguards, and up to ₹200 Crores for failing to notify a data breach or non-compliance regarding children’s data.'
    },
    {
      q: 'How does the DPDP Act impact generative AI models and SaaS platforms?',
      a: 'Under the Act, training datasets containing identifiable personal data require valid, unbundled statutory consent or verifiable legal basis. Furthermore, SaaS platforms acting as Data Fiduciaries remain strictly liable for the security practices of downstream third-party cloud and API sub-processors.'
    },
    {
      q: 'How long does a full DPDP Act compliance audit and documentation overhaul take?',
      a: 'A typical enterprise or SaaS gap assessment, consent architecture redesign, privacy policy drafting, and DPA roll-out spans 2 to 4 weeks depending on the complexity of your technology stack and data pipelines.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      <SEOHead
        title="DPDP Act 2023 & AI/SaaS Data Privacy Compliance Audit | SN Associates & Co"
        description="Comprehensive statutory audit and legal advisory for Digital Personal Data Protection (DPDP) Act 2023 compliance, AI training consent, and SaaS privacy policies."
        canonicalUrl="/corporate-compliance/dpdp-act-2023-ai-saas-privacy-compliance-audit"
        keywords={[
          'DPDP Act 2023 Audit Bangalore',
          'SaaS Privacy Compliance India',
          'AI Data Protection Consultant',
          'Data Protection Officer DPO Bangalore',
          'Privacy Policy Drafting DPDP',
          'Data Fiduciary Legal Advisory'
        ]}
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white pt-28 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-6">
            <Lock size={14} /> Data Privacy & Corporate Compliance Advisory
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight max-w-4xl mb-6">
            DPDP Act 2023 & <span className="text-blue-400">AI / SaaS Privacy Compliance Audit</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed mb-8">
            Ensure your digital product, SaaS architecture, and AI models adhere strictly to India\'s Digital Personal Data Protection Act, 2023. Prevent statutory penalties of up to ₹250 Crores with end-to-end legal and technical compliance audits.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/book-consultation"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2 text-sm"
            >
              <Phone size={18} /> Schedule Privacy Gap Assessment
            </Link>
            <a
              href="https://wa.me/917406581456?text=Hi%20SN%20Associates,%20we%20need%20a%20DPDP%20Act%202023%20compliance%20audit%20for%20our%20SaaS%20platform"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold transition-all flex items-center gap-2 text-sm"
            >
              <MessageSquare size={18} /> Request SaaS Privacy Checklist
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 text-sm">
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-emerald-400 shrink-0" size={20} />
              <span>Full-Scope DPIA Audit</span>
            </div>
            <div className="flex items-center gap-3">
              <Server className="text-blue-400 shrink-0" size={20} />
              <span>AI Training Data Lawfulness</span>
            </div>
            <div className="flex items-center gap-3">
              <Award className="text-amber-400 shrink-0" size={20} />
              <span>Zero-Penalty Legal Safeguards</span>
            </div>
            <div className="flex items-center gap-3">
              <Lock className="text-indigo-400 shrink-0" size={20} />
              <span>DPA & Privacy Notice Overhaul</span>
            </div>
          </div>
        </div>
      </section>

      {/* Audit Pillars */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
            Comprehensive Privacy & Data Protection Solutions
          </h2>
          <p className="text-slate-600">
            Bridging statutory privacy obligations with product engineering and enterprise SaaS architecture.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dpdpPillars.map((item, idx) => {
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
                    Conduct Privacy Audit <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Compliance Coverage Grid */}
      <section className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-blue-400 font-bold text-xs uppercase tracking-widest">Regulatory Scope</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2 mb-4">Key DPDP Act Compliance Modules</h2>
            <p className="text-slate-300 text-sm md:text-base">
              Addressing every legal requirement under the Digital Personal Data Protection Act to protect founders and corporate fiduciaries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {complianceAreas.map((area, i) => (
              <div key={i} className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-2">{area.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl font-black text-slate-900 mb-3">The Privacy Audit Workflow</h2>
          <p className="text-slate-600 text-sm">Systematic four-stage roadmap to full statutory compliance.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Data Flow Mapping', desc: 'Cataloging user data collection, database storage, APIs, and third-party SaaS tools.' },
            { step: '02', title: 'Gap Analysis', desc: 'Evaluating existing practices against DPDP Act obligations and identifying liability exposure.' },
            { step: '03', title: 'Policy & Consent Revamp', desc: 'Drafting compliant privacy notices, cookie policies, and in-app consent flows.' },
            { step: '04', title: 'Governance & Training', desc: 'Establishing DPO grievance redressal and conducting developer security training.' }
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
          <p className="text-slate-600 text-sm">Answers to critical questions regarding DPDP Act 2023 and AI privacy.</p>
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
          <h2 className="text-3xl md:text-4xl font-black mb-4">Protect Your Tech Enterprise from Privacy Liabilities</h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-8 text-sm md:text-base">
            Consult with our technology advocates and corporate compliance team in Bangalore for complete DPDP Act 2023 audit certification.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/book-consultation"
              className="px-8 py-4 bg-white text-blue-900 rounded-2xl font-bold hover:bg-blue-50 transition-all text-sm"
            >
              Book an Audit Consultation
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

export default DpdpAuditPage;
