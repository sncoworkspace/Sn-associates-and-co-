import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { 
  Building2, MapPin, Phone, Mail, Clock, CheckCircle2, 
  ArrowRight, Award, ShieldCheck, ChevronDown, ChevronUp, 
  Factory, Cog, Wrench, FileSpreadsheet, PackageCheck, AlertCircle
} from 'lucide-react';

export const PeenyaIndustrialCaPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const peenyaPillars = [
    {
      title: 'Manufacturing & MSME Statutory Tax Practice',
      desc: 'On-ground chartered accountancy, Section 44AB tax audits, and annual statutory balance sheet finalization for manufacturing, precision tooling, and engineering units in Peenya Stages 1-4.',
      icon: Factory,
      badge: 'Manufacturing & MSME'
    },
    {
      title: 'Section 43B(h) MSME 45-Day Rule Compliance',
      desc: 'Comprehensive creditor reconciliation, automated 45-day payment tracking for micro and small suppliers, and audit certification to prevent disallowance under Section 43B(h).',
      icon: Clock,
      badge: 'Section 43B(h)'
    },
    {
      title: 'Inverted Duty Structure GST Refund Claims',
      desc: 'Filing and representation for GST inverted duty refunds where raw material inputs (18%/28%) exceed finished engineering product output rates (12%/18%), unlocking working capital.',
      icon: FileSpreadsheet,
      badge: 'GST Inverted Duty'
    },
    {
      title: 'Statutory Stock Audits & Asset Verification',
      desc: 'Independent bank stock audits, factory physical inventory counts, and plant & machinery depreciation schedules compliant with Schedule II of the Companies Act 2013.',
      icon: PackageCheck,
      badge: 'Stock & Asset Audits'
    }
  ];

  const peenyaZones = [
    { zone: 'Peenya Industrial Area Stage 1 & 2', focus: 'Heavy machinery, precision CNC engineering, and electrical manufacturing' },
    { zone: 'Peenya Industrial Area Stage 3 & 4', focus: 'Plastic molding, packaging, electronics assembly, and defense sub-contractors' },
    { zone: 'Jalahalli & Yeshwanthpur Industrial Belt', focus: 'Logistics hubs, auto component supply, and chemical processing facilities' },
    { zone: 'Nelamangala & Tumkur Road Corridor', focus: 'Warehousing complexes, food processing, and large manufacturing plants' }
  ];

  const faqs = [
    {
      q: 'How does Section 43B(h) impact manufacturing units in Peenya Industrial Area?',
      a: 'Under Section 43B(h) of the Income Tax Act, payments due to registered Micro and Small enterprises must be settled within 45 days (if written agreement exists) or 15 days (without agreement). Unpaid amounts are disallowed from expenditure and added back to taxable business income. We establish supplier tracking systems to protect your business deductions.'
    },
    {
      q: 'Can you help recover accumulated Input Tax Credit (ITC) under the Inverted Duty Structure?',
      a: 'Yes. Many engineering and fabrication units in Peenya purchase inputs at 18% or 28% GST while selling capital goods or specialized components at lower rates. We handle end-to-end Form GST RFD-01 refund filings to return accumulated ITC directly to your bank account.'
    },
    {
      q: 'Do you conduct bank stock audits and working capital CMA data preparation in Peenya?',
      a: 'Yes. Our Chartered Accountants conduct formal physical stock verification, inventory aging audits, and prepare verified Credit Monitoring Arrangement (CMA) data for CC/OD renewals with leading nationalized and private banks.'
    },
    {
      q: 'What factory labor law compliances are handled alongside CA services?',
      a: 'We coordinate statutory employee benefit compliance including monthly PF (EPFO) electronic challan cum returns (ECR), ESIC return filings, professional tax (PT) assessments, and factory bonus calculations under applicable labor codes.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      <SEOHead
        title="Chartered Accountants & Tax Consultants in Peenya Industrial Area | SN Associates & Co"
        description="Dedicated CA, GST, factory compliance, and corporate tax advisory for manufacturing, engineering, and MSME units in Peenya Industrial Estate Bangalore."
        canonicalUrl="/locations/peenya-industrial-area"
        keywords={[
          'Chartered Accountant Peenya Bangalore',
          'CA Firm Peenya Industrial Area',
          'Factory GST Consultant Peenya',
          'Section 43B(h) MSME Compliance Bangalore',
          'Inverted Duty GST Refund Peenya',
          'Bank Stock Audit Peenya'
        ]}
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white pt-28 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-6">
            <Factory size={14} /> Peenya Industrial Area & Manufacturing Cell
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight max-w-4xl mb-6">
            Chartered Accountants for <span className="text-blue-400">Peenya Industrial Area, Bangalore</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed mb-8">
            Specialized chartered accountancy, factory GST optimization, Section 43B(h) 45-day supplier compliance, bank stock audit, and inverted duty refund claims for MSMEs and engineering manufacturers across Peenya Stages 1-4.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/book-consultation"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2 text-sm"
            >
              <Phone size={18} /> Schedule Factory Tax Review
            </Link>
            <a
              href="https://wa.me/917406581456?text=Hi%20SN%20Associates,%20we%20need%20CA%20and%20GST%20services%20for%20our%20factory%20in%20Peenya"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold transition-all flex items-center gap-2 text-sm"
            >
              <FileSpreadsheet size={18} /> Inverted Duty GST Audit
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 text-sm">
            <div className="flex items-center gap-3">
              <Factory className="text-emerald-400 shrink-0" size={20} />
              <span>Peenya Stages 1-4 Practice</span>
            </div>
            <div className="flex items-center gap-3">
              <AlertCircle className="text-blue-400 shrink-0" size={20} />
              <span>Section 43B(h) MSME Audits</span>
            </div>
            <div className="flex items-center gap-3">
              <Award className="text-amber-400 shrink-0" size={20} />
              <span>Inverted Duty GST Refunds</span>
            </div>
            <div className="flex items-center gap-3">
              <PackageCheck className="text-indigo-400 shrink-0" size={20} />
              <span>Bank Stock & Working Capital Audits</span>
            </div>
          </div>
        </div>
      </section>

      {/* Industrial Pillars */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
            Industrial Accounting & Statutory Solutions
          </h2>
          <p className="text-slate-600">
            Engineered specifically to solve the statutory challenges of industrial manufacturers and engineering enterprises.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {peenyaPillars.map((item, idx) => {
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
                    Consult Industrial CA <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Industrial Zones */}
      <section className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-blue-400 font-bold text-xs uppercase tracking-widest">Industrial Footprint</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2 mb-4">Supporting North-West Bangalore Manufacturing</h2>
            <p className="text-slate-300 text-sm md:text-base">
              Providing active corporate legal, GST notice resolution, and factory accountancy across all industrial estates.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {peenyaZones.map((z, i) => (
              <div key={i} className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6">
                <Cog className="text-blue-400 mb-3" size={24} />
                <h3 className="text-lg font-bold text-white mb-2">{z.zone}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{z.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl font-black text-slate-900 mb-3">Key Factory Compliance Services</h2>
          <p className="text-slate-600 text-sm">Eliminate statutory risk and unlock working capital.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-2xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-3">MSME Samadhaan Filing</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Legal dispute assistance and online application filing on the MSME Samadhaan portal for delayed commercial payment recovery with compound interest.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-3">DRC-01 & GST Notice Defense</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Defense representation against GST audit notices, ITC mismatch notices under GSTR-2B vs GSTR-3B, and factory inspection inquiries.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-3">Factory Asset Depreciation</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Precise component-level depreciation calculations under the Companies Act 2013 and Section 32 of the Income Tax Act for plant, machinery, and dies.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-slate-900 mb-2">Frequently Asked Questions</h2>
          <p className="text-slate-600 text-sm">Answers to common factory accounting and statutory tax queries in Peenya.</p>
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
          <h2 className="text-3xl md:text-4xl font-black mb-4">Empower Your Manufacturing Practice</h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-8 text-sm md:text-base">
            Work with senior Chartered Accountants who understand manufacturing gross margins, GST inputs, and statutory factory compliance.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/book-consultation"
              className="px-8 py-4 bg-white text-blue-900 rounded-2xl font-bold hover:bg-blue-50 transition-all text-sm"
            >
              Book Factory Audit Review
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

export default PeenyaIndustrialCaPage;
