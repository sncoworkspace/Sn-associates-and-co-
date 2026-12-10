import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { 
  Building2, MapPin, Phone, Mail, Clock, CheckCircle2, 
  ArrowRight, Award, ShieldCheck, ChevronDown, ChevronUp, 
  Users, FileText, Sparkles, Star, Navigation, Laptop, Landmark
} from 'lucide-react';

export const ElectronicCityCaPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const headquartersPillars = [
    {
      title: 'Full-Service Corporate Headquarters Practice',
      desc: 'Our flagship office is located right in Electronic City Phase 1 on Bettadasanapura Main Road, providing in-person consultations, executive board reviews, and direct corporate secretarial support.',
      icon: Building2,
      badge: 'Corporate Headquarters'
    },
    {
      title: 'Fast SPICe+ Company & LLP Incorporation',
      desc: 'Form your Private Limited Company, One Person Company (OPC), or LLP within 7 business days with complete PAN, TAN, digital signature certificates (DSC), and statutory registers.',
      icon: Landmark,
      badge: 'Company Incorporation'
    },
    {
      title: 'Monthly GST Retainership & Tax Filing',
      desc: 'End-to-end management of monthly GSTR-1, GSTR-3B filings, automated supplier ITC reconciliation via GSTR-2B, and notice representation before GST authority circles.',
      icon: FileText,
      badge: 'Tax & GST Retainers'
    },
    {
      title: 'Virtual CFO & Strategic Advisory',
      desc: 'Providing fast-growing tech companies with executive financial stewardship: monthly MIS reporting, budgeting, investor reporting dashboards, and cash flow governance.',
      icon: Award,
      badge: 'Virtual CFO'
    }
  ];

  const localZones = [
    { zone: 'Electronic City Phase 1', desc: 'Wipro, Infosys, and major IT/ITeS campuses and multinational tech centres.' },
    { zone: 'Electronic City Phase 2', desc: 'Tech parks, hardware innovators, electronics manufacturing, and software hubs.' },
    { zone: 'Bettadasanapura & Doddathoguru', desc: 'Direct neighborhood around our physical office with high concentration of growing businesses.' },
    { zone: 'Begur Road, Singasandra & Hosa Road', desc: 'E-commerce vendors, commercial establishments, service startups, and logistics providers.' }
  ];

  const faqs = [
    {
      q: 'Where exactly is the SN Associates & Co office located in Electronic City?',
      a: 'Our registered headquarters is located at #1, 1st Floor, Electronic City Main Road, Bettadasanapura, Electronic City Phase 1, Bangalore, Karnataka - 560100. We are conveniently situated near major tech campuses and accessible from Hosur Road, Begur Road, and Neeladri Road.'
    },
    {
      q: 'Can I visit your office in Electronic City for an in-person consultation?',
      a: 'Absolutely. While our digital portal supports online document processing and video consultations, clients are always welcome to schedule in-person strategic meetings with our Managing Partner and senior Chartered Accountants at our Electronic City office.'
    },
    {
      q: 'What industries do you serve around Electronic City?',
      a: 'We serve software developers, IT exporters, hardware startups, biotechnology labs, electronics manufacturers, e-commerce retailers, healthcare practices, and educational institutions throughout South Bangalore.'
    },
    {
      q: 'How does your firm help tech startups in Electronic City with fundraising legalities?',
      a: 'Our venture legal and CA advisory cell prepares clean CapTables, conducts founder due diligence, drafts founder-friendly Term Sheets, Shareholders Agreements (SHA), and convertible SAFE notes, ensuring statutory MCA compliance during investment rounds.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      <SEOHead
        title="Chartered Accountants (CA) & Corporate Lawyers in Electronic City Bangalore | SN Associates & Co"
        description="Headquarters practice in Electronic City Phase 1 & 2. Comprehensive CA services, startup company registration, GST filing, and corporate legal contracts."
        canonicalUrl="/locations/electronic-city"
        keywords={[
          'Chartered Accountant Electronic City Bangalore',
          'CA Firm in Electronic City Phase 1',
          'Company Registration Electronic City',
          'GST Filing Consultant Electronic City',
          'Corporate Lawyer Electronic City Bangalore',
          'Bettadasanapura CA Office'
        ]}
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-slate-900 via-blue-950 to-slate-900 text-white pt-28 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-6">
            <Building2 size={14} /> Corporate Headquarters • Electronic City Phase 1
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight max-w-4xl mb-6">
            Chartered Accountants & Legal Advisory Headquarters in <span className="text-blue-400">Electronic City</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed mb-8">
            Headquartered in Electronic City Phase 1, SN Associates & Co delivers premier Chartered Accountancy, corporate tax filing, MCA company incorporation, and legal contract advisory to 500+ technology and corporate clients.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/book-consultation"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold shadow-lg shadow-blue-500/25 transition-all flex items-center gap-2 text-sm"
            >
              <Phone size={18} /> Schedule In-Person Meeting
            </Link>
            <a
              href="https://wa.me/917406581456?text=Hi%20SN%20Associates,%20I%20would%20like%20to%20visit%20your%20Electronic%20City%20office%20for%20a%20consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold transition-all flex items-center gap-2 text-sm"
            >
              <Navigation size={18} /> Get Office Directions
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/10 text-sm">
            <div className="flex items-center gap-3">
              <Building2 className="text-emerald-400 shrink-0" size={20} />
              <span>Registered Corporate Office</span>
            </div>
            <div className="flex items-center gap-3">
              <Landmark className="text-blue-400 shrink-0" size={20} />
              <span>7-Day SPICe+ Incorporations</span>
            </div>
            <div className="flex items-center gap-3">
              <Award className="text-amber-400 shrink-0" size={20} />
              <span>Full-Stack Virtual CFO</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-indigo-400 shrink-0" size={20} />
              <span>500+ Corporate Clients</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">
            Comprehensive Corporate Financial & Legal Solutions
          </h2>
          <p className="text-slate-600">
            One-stop professional consultancy for technology firms, commercial businesses, and entrepreneurs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {headquartersPillars.map((item, idx) => {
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
                    Schedule Visit <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Local Footprint Section */}
      <section className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-blue-400 font-bold text-xs uppercase tracking-widest">Neighborhood Service Corridors</span>
            <h2 className="text-3xl md:text-4xl font-black mt-2 mb-4">Centrally Located in South Bangalore</h2>
            <p className="text-slate-300 text-sm md:text-base">
              Providing direct on-site support and same-day consultations across Electronic City and surrounding commercial areas.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {localZones.map((z, i) => (
              <div key={i} className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6">
                <MapPin className="text-blue-400 mb-3" size={24} />
                <h3 className="text-lg font-bold text-white mb-2">{z.zone}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{z.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Physical Office Card & Contact */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-12 shadow-sm">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-blue-600 font-bold text-xs uppercase tracking-wider">Office Details</span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mt-1 mb-4">Visit Our Electronic City Headquarters</h2>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                We are open Monday through Saturday from 9:30 AM to 6:30 PM. Walk-ins and scheduled appointments are both welcomed.
              </p>
              
              <div className="space-y-3 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-blue-600 shrink-0 mt-1" />
                  <span>#1, 1st Floor, Electronic City Main Road, Bettadasanapura, Electronic City Phase 1, Bangalore, Karnataka - 560100</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-blue-600 shrink-0" />
                  <span>+91 7406581456</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-blue-600 shrink-0" />
                  <span>snco.workspace@gmail.com</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200">
              <h3 className="font-bold text-slate-900 mb-3">Service Guarantees</h3>
              <ul className="space-y-2 text-xs md:text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                  <span>Transparent fixed-fee professional engagement</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                  <span>Dedicated Chartered Accountant and Relationship Manager</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                  <span>100% digital client document vault and tracking</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                  <span>Zero-delay statutory compliance guarantee</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-slate-900 mb-2">Frequently Asked Questions</h2>
          <p className="text-slate-600 text-sm">Key information about our Electronic City headquarters practice.</p>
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
          <h2 className="text-3xl md:text-4xl font-black mb-4">Connect with Electronic City Corporate CA Team</h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-8 text-sm md:text-base">
            Discuss your company registration, GST compliance, or Virtual CFO requirements with our partners today.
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

export default ElectronicCityCaPage;
