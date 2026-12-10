import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { 
  Shield, CheckCircle2, Search, ArrowRight, ShieldCheck, 
  HelpCircle, Clock, ChevronDown, ChevronUp, Phone, MessageSquare,
  Award, Sparkles, Scale, FileCheck, Layers, BookOpen
} from 'lucide-react';

export const TrademarkOverviewPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const pillars = [
    {
      title: 'Nice Classification Search across 45 Classes',
      desc: 'Comprehensive phonetic, visual, and conceptual conflict search on the official Trade Marks Registry database to eliminate infringement risks prior to application filing.',
      icon: Search,
      tag: 'Pre-Filing Clearance'
    },
    {
      title: 'Same-Day TM-A Application Filing',
      desc: 'Immediate filing of Form TM-A with the IP India Registry, granting legal entitlement to use the ™ symbol alongside your brand name within 24 hours.',
      icon: Clock,
      tag: 'Instant ™ Symbol'
    },
    {
      title: 'Objection Hearing & Examination Reply',
      desc: 'Senior IP advocate drafting of formal responses to Section 9 (distinctiveness) and Section 11 (relative similarity) examination reports, including hearing representation.',
      icon: Scale,
      tag: 'Legal Representation'
    },
    {
      title: 'Brand Portfolio & 10-Year Renewals',
      desc: 'Active monitoring of the Trade Marks Journal for conflicting third-party filings, renewal docketing, and enforcement against unauthorized market counterfeiters.',
      icon: ShieldCheck,
      tag: 'Long-Term Defense'
    }
  ];

  const classHighlights = [
    { classNo: 'Class 9 & 42', name: 'Software, SaaS & Tech Platforms', desc: 'App development, cloud services, computer programs, AI algorithms, and digital tools.' },
    { classNo: 'Class 35', name: 'E-Commerce & Business Services', desc: 'Online retail marketplaces, business consulting, advertising, and marketing agencies.' },
    { classNo: 'Class 25', name: 'Apparel, Clothing & Footwear', desc: 'Fashion labels, footwear collections, headwear, and lifestyle garment merchandise.' },
    { classNo: 'Class 41', name: 'Education, Media & Training', desc: 'EdTech platforms, coaching institutes, digital academies, and entertainment productions.' },
    { classNo: 'Class 5 & 30', name: 'Pharma, Nutraceuticals & F&B', desc: 'Food items, dietary supplements, medicinal formulations, and beverages.' },
    { classNo: 'Class 36', name: 'Fintech & Financial Advisory', desc: 'Payment gateways, investment advisory, lending technology, and insurance services.' }
  ];

  const faqs = [
    {
      q: 'What is the statutory difference between ™ and ® in India?',
      a: 'The ™ symbol signifies that a trademark application has been formally submitted to the Trade Marks Registry (Form TM-A), and you are claiming common-law proprietary rights. The ® (Registered) symbol can only be legally used once the Registrar issues the official Trademark Registration Certificate after examination and journal publication.'
    },
    {
      q: 'Can startups receive government fee subsidies on trademark registration?',
      a: 'Yes. The Ministry of Commerce and Industry grants a 50% statutory fee waiver for DPIIT-recognized startups and MSMEs with valid Udyam Registration (statutory fee is ₹4,500 per class instead of ₹9,000 for standard corporate applicants).'
    },
    {
      q: 'How long does trademark registration take in India?',
      a: 'While you can use the ™ symbol immediately after filing within 24 hours, the full lifecycle to the ® certificate typically spans 6 to 10 months if no third-party opposition is filed during the mandatory 4-month Trade Marks Journal advertisement period.'
    },
    {
      q: 'What should I do if my trademark application is objected under Section 9 or 11?',
      a: 'Our corporate IP legal cell drafts an exhaustive statutory Counter-Reply within 30 days of the Examination Report, providing user affidavits, sales invoices, turnover certificates, and precedent case laws to establish distinctiveness and overcome objections.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      <SEOHead
        title="Trademark Registration & Brand Protection Services Bangalore | SN Associates & Co"
        description="Fast online trademark filing, TM search across 45 classes, logo protection, and objection hearing defense by corporate advocates in Bangalore."
        canonicalUrl="/services/trademark"
        keywords={[
          'Trademark Registration Bangalore',
          'Brand Protection Services',
          'TM Search 45 Classes',
          'Trademark Objection Advocate Bangalore',
          'Online Trademark Filing India',
          'SN Associates Trademark'
        ]}
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white pt-28 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-6">
            <Shield size={14} /> National Intellectual Property & Trademark Advisory Hub
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight max-w-4xl mb-6">
            Trademark Registration & <span className="text-blue-400">Brand IP Protection in India</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed mb-8">
            Protect your brand name, logo, slogan, and intellectual property nationwide. Fast online filing on the IP India portal, comprehensive 45-class clearance searches, and aggressive objection defense by seasoned corporate advocates.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/book-consultation"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2 text-sm"
            >
              <Phone size={18} /> Schedule Brand Consultation
            </Link>
            <a
              href="https://wa.me/917406581456?text=Hi%20SN%20Associates,%20I%20want%20to%20verify%20trademark%20availability%20for%20my%20brand"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold transition-all flex items-center gap-2 text-sm"
            >
              <MessageSquare size={18} /> Free TM Availability Search
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 text-sm">
            <div className="flex items-center gap-3">
              <Clock className="text-emerald-400 shrink-0" size={20} />
              <span>™ Symbol in 24 Hours</span>
            </div>
            <div className="flex items-center gap-3">
              <Search className="text-blue-400 shrink-0" size={20} />
              <span>45 Nice Classes Search</span>
            </div>
            <div className="flex items-center gap-3">
              <Award className="text-amber-400 shrink-0" size={20} />
              <span>50% MSME/Startup Subsidy</span>
            </div>
            <div className="flex items-center gap-3">
              <Scale className="text-indigo-400 shrink-0" size={20} />
              <span>High Court & IP Registry Counsel</span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Pillars */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
            Comprehensive Brand Protection Services
          </h2>
          <p className="text-slate-600">
            From initial clearance search to statutory registration and lifelong renewal governance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item, idx) => {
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
                    File Application <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Trademark Classification Explorer */}
      <section className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-blue-400 font-bold text-xs uppercase tracking-widest">Nice Classification System</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2 mb-4">Protecting Your Industry Vertical</h2>
            <p className="text-slate-300 text-sm md:text-base">
              Selecting the appropriate classification class is essential. Our team maps multi-class filings to secure comprehensive protection for all business lines.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {classHighlights.map((cls, i) => (
              <div key={i} className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6">
                <span className="text-blue-400 text-xs font-bold uppercase tracking-wider block mb-2">{cls.classNo}</span>
                <h3 className="text-lg font-bold text-white mb-2">{cls.name}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{cls.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step by step process */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl font-black text-slate-900 mb-3">The Registration Roadmap</h2>
          <p className="text-slate-600 text-sm">Clear statutory milestones from initial clearance to final trademark registration certificate.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Clearance Search', desc: 'Phonetic and conceptual conflict search across 45 classes to eliminate prior registration risks.' },
            { step: '02', title: 'Filing (TM-A)', desc: 'Drafting statement of user, Power of Attorney, and online portal filing for immediate ™ entitlement.' },
            { step: '03', title: 'Examination & Defense', desc: 'Responding to examiner queries, drafting legal counter-replies, and attending show cause hearings.' },
            { step: '04', title: '® Certificate', desc: 'Official publication in the Trade Marks Journal followed by the 10-year statutory registration certificate.' }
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
          <p className="text-slate-600 text-sm">Clear answers regarding brand protection and trademark law in India.</p>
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
          <h2 className="text-3xl md:text-4xl font-black mb-4">Ready to Lock Down Your Brand Equity?</h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-8 text-sm md:text-base">
            Consult with our practicing trademark advocates in Electronic City, Bangalore today for same-day TM filing and brand clearance.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/book-consultation"
              className="px-8 py-4 bg-white text-blue-900 rounded-2xl font-bold hover:bg-blue-50 transition-all text-sm"
            >
              Book an Appointment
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

export default TrademarkOverviewPage;
