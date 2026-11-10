import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { 
  Building2, MapPin, Phone, Mail, Clock, CheckCircle2, 
  ArrowRight, Award, ShieldCheck, ChevronDown, ChevronUp, 
  Users, FileText, Sparkles, Star, Globe, Cpu, Laptop
} from 'lucide-react';

export const WhitefieldCaPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const whitefieldPillars = [
    {
      title: 'Global Capability Centres (GCC) Advisory',
      desc: 'Corporate structuring, transfer pricing documentation (Form 3CEB), CARO compliance, and international tax planning for GCCs and multinational software hubs across ITPL & EPIP Zone.',
      icon: Globe,
      badge: 'GCC & MNC Focus'
    },
    {
      title: 'STPI, SEZ & 0% Export LUT Filings',
      desc: 'Seamless zero-rated GST export filings under Letter of Undertaking (LUT), STPI monthly APR/SER filings, and software export compliance for IT exporters.',
      icon: Cpu,
      badge: 'Software Exporters'
    },
    {
      title: 'Statutory Corporate Audit & Tax Audits',
      desc: 'Comprehensive annual statutory audits under the Companies Act 2013 and Section 44AB tax audits conducted with rigorous precision for tech enterprises.',
      icon: FileText,
      badge: 'Statutory Audits'
    },
    {
      title: 'Cross-Border Withholding (Form 15CA/CB)',
      desc: 'Foreign remittance certification, DTAA double taxation treaty benefits, and foreign vendor contract review for Whitefield software firms making global payments.',
      icon: ShieldCheck,
      badge: 'International Tax'
    }
  ];

  const nearbyHubs = [
    { name: 'International Tech Park Bangalore (ITPL)', focus: 'Enterprise IT giants, GCCs, and hardware research hubs' },
    { name: 'EPIP Industrial Zone', focus: 'Export-oriented units (EOUs), biotechnology, and precision engineering' },
    { name: 'Outer Ring Road (ORR) - Marathahalli Corridor', focus: 'SaaS platforms, multinational delivery centres, and cloud providers' },
    { name: 'Kadugodi & Hoodi Commercial Hubs', focus: 'Emerging tech ventures, co-working incubators, and corporate regional offices' }
  ];

  const faqs = [
    {
      q: 'Do you offer on-site Chartered Accountant consultations in Whitefield?',
      a: 'Yes. Our senior corporate audit partners regularly conduct on-site audits, executive board advisory meetings, and financial reviews at client facilities across ITPL, EPIP Zone, and Outer Ring Road tech parks. Clients also have 24/7 access to our digital portal.'
    },
    {
      q: 'How do you handle GST refund claims for IT software exporters in Whitefield?',
      a: 'Software exports from India are classified as zero-rated supplies under Section 16 of the IGST Act. We manage complete Letter of Undertaking (LUT) renewals, inverted duty refund documentation, and Form GST RFD-01 filing with zero processing delays.'
    },
    {
      q: 'What transfer pricing services do you provide for foreign subsidiaries in Whitefield?',
      a: 'We prepare exhaustive Transfer Pricing documentation under Section 92D of the Income Tax Act, benchmark intercompany international transactions using statutory databases, and issue Form 3CEB accountant reports signed by certified Chartered Accountants.'
    },
    {
      q: 'How fast can a new tech company be incorporated in Whitefield?',
      a: 'Through the MCA SPICe+ integrated system, we complete Private Limited company incorporation, PAN, TAN, EPFO, ESIC, professional tax, and corporate bank account opening within 5 to 7 business days.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      <SEOHead
        title="Top Chartered Accountant (CA) & Legal Advisory in Whitefield Bangalore | SN Associates & Co"
        description="Expert CA and corporate legal consultants for IT enterprises, GCCs, and tech startups in Whitefield, Outer Ring Road, and ITPL Bangalore."
        canonicalUrl="/locations/whitefield"
        keywords={[
          'Chartered Accountant Whitefield Bangalore',
          'CA Firm in ITPL Whitefield',
          'Corporate Legal Advisory Whitefield',
          'GCC Transfer Pricing Bangalore',
          'GST Software Export LUT Whitefield',
          'Company Registration Whitefield'
        ]}
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white pt-28 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-6">
            <MapPin size={14} /> Whitefield & Outer Ring Road Practice
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight max-w-4xl mb-6">
            Chartered Accountants & Legal Consultants in <span className="text-blue-400">Whitefield, Bangalore</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed mb-8">
            Specialized Chartered Accountancy, corporate tax audit, Transfer Pricing (Form 3CEB), and statutory legal advisory for Global Capability Centres (GCCs), IT enterprises, and tech startups in ITPL, EPIP, and Whitefield.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/book-consultation"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2 text-sm"
            >
              <Phone size={18} /> Schedule Whitefield Consultation
            </Link>
            <a
              href="https://wa.me/917406581456?text=Hi%20SN%20Associates,%20we%20need%20CA%20and%20corporate%20advisory%20in%20Whitefield"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold transition-all flex items-center gap-2 text-sm"
            >
              <Users size={18} /> Connect with Senior Partner
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 text-sm">
            <div className="flex items-center gap-3">
              <Globe className="text-emerald-400 shrink-0" size={20} />
              <span>GCC & MNC Specialization</span>
            </div>
            <div className="flex items-center gap-3">
              <FileText className="text-blue-400 shrink-0" size={20} />
              <span>Form 3CEB & Transfer Pricing</span>
            </div>
            <div className="flex items-center gap-3">
              <Award className="text-amber-400 shrink-0" size={20} />
              <span>0% Export LUT & STPI Compliance</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-indigo-400 shrink-0" size={20} />
              <span>MCA & Statutory Audit Cell</span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Practice Pillars */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
            Specialized Advisory for Whitefield Tech Ecosystem
          </h2>
          <p className="text-slate-600">
            Tailored financial leadership and corporate legal compliance for export-driven and enterprise organizations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whitefieldPillars.map((item, idx) => {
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
                    Consult Advisory Team <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tech Parks Covered */}
      <section className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-blue-400 font-bold text-xs uppercase tracking-widest">Local Footprint</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2 mb-4">Serving Key Corridors in East Bangalore</h2>
            <p className="text-slate-300 text-sm md:text-base">
              Providing strategic Chartered Accountancy and direct tax advisory across East Bangalore major industrial and technology hubs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {nearbyHubs.map((hub, i) => (
              <div key={i} className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6">
                <Building2 className="text-blue-400 mb-3" size={24} />
                <h3 className="text-lg font-bold text-white mb-2">{hub.name}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{hub.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl font-black text-slate-900 mb-3">Why Whitefield Enterprises Choose Us</h2>
          <p className="text-slate-600 text-sm">Strategic financial governance with zero compliance friction.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-2xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-3">Cross-Border DTAA Expertise</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Expert withholding tax analysis under Double Taxation Avoidance Agreements (DTAA) for USA, UK, EU, Singapore, and Japan client billing.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-3">Transfer Pricing Benchmark</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Defensible Transfer Pricing economic analyses, intercompany Master File/Local File documentation, and dispute prevention under Section 92E.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-3">Dedicated Retainer Pod</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every enterprise is assigned a dedicated Chartered Accountant relationship manager for fast turnaround on monthly MIS, payroll, and GST filings.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-slate-900 mb-2">Frequently Asked Questions</h2>
          <p className="text-slate-600 text-sm">Common questions regarding corporate accounting and tax services in Whitefield.</p>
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
          <h2 className="text-3xl md:text-4xl font-black mb-4">Partner with Leading Chartered Accountants in Whitefield</h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-8 text-sm md:text-base">
            Book an appointment with our corporate legal advocates and CA team to structure your company with total statutory confidence.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/book-consultation"
              className="px-8 py-4 bg-white text-blue-900 rounded-2xl font-bold hover:bg-blue-50 transition-all text-sm"
            >
              Book Corporate Consultation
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

export default WhitefieldCaPage;
