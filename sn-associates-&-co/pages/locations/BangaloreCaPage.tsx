import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { 
  Building2, MapPin, Phone, Mail, Clock, CheckCircle2, 
  ArrowRight, Award, ShieldCheck, ChevronDown, ChevronUp, 
  ExternalLink, Users, FileText, Sparkles, Star
} from 'lucide-react';

export const BangaloreCaPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const bangaloreFaqs = [
    {
      q: 'Where is SN Associates & Co. located in Bangalore?',
      a: 'Our Bangalore corporate headquarters is located at #1, 1st Floor, Electronic City Main Road, Bettadasanapura, Electronic City Phase 1, Bangalore, Karnataka - 560100. We serve clients across Electronic City, Koramangala, HSR Layout, Whitefield, Indiranagar, and greater Karnataka.'
    },
    {
      q: 'How does your firm assist Bangalore tech startups and IT companies?',
      a: 'We specialize in tech startup corporate structuring, including online SPICe+ Private Limited incorporation, DPIIT recognition for Section 80-IAC 3-year tax holidays, 0% GST export of services under Letter of Undertaking (LUT), STPI/SEZ regulatory filings, and cross-border FEMA compliance.'
    },
    {
      q: 'Which Registrar of Companies (ROC) jurisdiction governs companies registered in Bangalore?',
      a: 'All companies registered in Bangalore fall under the jurisdiction of the Registrar of Companies (ROC) Karnataka, located at E-Wing, 2nd Floor, Kendriya Sadan, Koramangala, Bangalore - 560034. Our corporate secretarial team liaises directly with ROC Karnataka for name approvals, charge registrations, and annual statutory filings.'
    },
    {
      q: 'Can consultations be conducted completely online without visiting your Bangalore office?',
      a: 'Yes. Over 80% of our startup and corporate clients work with us through our secure digital client portal, video conferences, and digital signature-based MCA/GST submissions. In-person strategic meetings at our Electronic City office can also be scheduled anytime.'
    },
    {
      q: 'What are the charges for Chartered Accountant services in Bangalore?',
      a: 'We operate on transparent, predictable, fixed-scope pricing. From Day-1 company incorporation and monthly GST retainers to full-scale Virtual CFO services, you receive an itemized commercial proposal before engagement with zero hidden fees.'
    }
  ];

  const techCorridors = [
    {
      name: 'Electronic City & South Bangalore',
      focus: 'IT/ITeS Exporters, Electronics & Manufacturing',
      desc: 'Specialized corporate consulting for hardware and software exporters, STPI reporting, LUT zero-rated billing, and industrial factory compliance.',
      badge: 'Headquarters Location'
    },
    {
      name: 'Koramangala & HSR Layout',
      focus: 'Early-Stage Startups & Venture Capital',
      desc: 'Incorporation, CapTable modeling, DPIIT startup tax holidays, ESOP plan design, and seed round due diligence for founder-led ventures.',
      badge: 'Startup Capital'
    },
    {
      name: 'Whitefield & Outer Ring Road (ORR)',
      focus: 'Global Capability Centres (GCC) & Enterprises',
      desc: 'Statutory audits, Transfer Pricing documentation (Form 3CEB), CARO compliance, and cross-border DTAA withholding tax advisory.',
      badge: 'Enterprise Hub'
    },
    {
      name: 'Indiranagar & Central Business District (CBD)',
      focus: 'D2C Brands, FinTech & Professional Agencies',
      desc: 'Multichannel e-commerce GST reconciliation, trademark brand portfolio protection, and Virtual CFO monthly governance.',
      badge: 'Commercial Hub'
    }
  ];

  const bangaloreSchema = {
    '@context': 'https://schema.org',
    '@type': 'AccountingService',
    'name': 'SN Associates & Co - Chartered Accountants in Bangalore',
    'image': 'https://snassociatesandco.com/new-logo.jpeg',
    '@id': 'https://snassociatesandco.com/ca-firm-in-bangalore',
    'url': 'https://snassociatesandco.com/ca-firm-in-bangalore',
    'telephone': '+91 7406581456',
    'priceRange': '₹₹',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': '#1, 1st Floor, Electronic City Main Road, Bettadasanapura',
      'addressLocality': 'Electronic City, Bangalore',
      'addressRegion': 'Karnataka',
      'postalCode': '560100',
      'addressCountry': 'IN'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 12.8452,
      'longitude': 77.6602
    },
    'openingHoursSpecification': {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      'opens': '09:30',
      'closes': '19:00'
    },
    'areaServed': [
      'Bangalore', 'Electronic City', 'Koramangala', 'HSR Layout', 
      'Whitefield', 'Indiranagar', 'Bettadasanapura', 'Karnataka'
    ]
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      <SEOHead
        title="Top Chartered Accountant (CA) Firm in Bangalore | SN Associates & Co"
        description="Leading Chartered Accountants and Corporate Lawyers in Bangalore. Expert company registration, GST filing, tax audit, DPIIT startup advisory, and Virtual CFO services."
        canonicalUrl="/ca-firm-in-bangalore"
        keywords={[
          'Chartered Accountant in Bangalore',
          'Best CA Firm in Bangalore',
          'CA in Electronic City Bangalore',
          'Company Registration Bangalore',
          'GST Consultant Bangalore',
          'Startup CA Koramangala HSR'
        ]}
        schemaData={bangaloreSchema}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white pt-28 pb-20 px-6 relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-6">
            <MapPin size={14} className="text-amber-400" /> Electronic City, Bangalore Corporate Headquarters
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight mb-6 leading-tight">
            Chartered Accountants & Legal Advisors in <span className="text-blue-400">Bangalore</span>
          </h1>
          <p className="text-slate-300 text-base sm:text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed mb-8">
            Strategic tax planning, online company incorporation, GST advisory, and corporate governance for high-growth tech startups, GCCs, and Indian enterprises.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/book-consultation"
              className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-600/30 transition flex items-center gap-2"
            >
              <span>Schedule Bangalore CA Consultation</span>
              <ArrowRight size={15} />
            </Link>
            <a
              href="tel:+917406581456"
              className="px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition flex items-center gap-2"
            >
              <Phone size={15} /> Call: +91 74065 81456
            </a>
          </div>
        </div>
      </section>

      {/* Trust & Proof Bar */}
      <section className="max-w-6xl mx-auto px-6 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-200/80 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-black text-slate-900">500+</div>
            <div className="text-xs text-slate-500 font-medium mt-1">Bangalore Businesses Advised</div>
          </div>
          <div>
            <div className="text-3xl font-black text-blue-600">₹50 Cr+</div>
            <div className="text-xs text-slate-500 font-medium mt-1">Tax Disputes & Claims Resolved</div>
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900">100%</div>
            <div className="text-xs text-slate-500 font-medium mt-1">Digital & Paperless Filing</div>
          </div>
          <div>
            <div className="text-3xl font-black text-amber-500 flex items-center justify-center gap-1">
              4.9 <Star size={18} fill="currentColor" />
            </div>
            <div className="text-xs text-slate-500 font-medium mt-1">Client Satisfaction Rating</div>
          </div>
        </div>
      </section>

      {/* Tech Corridor Grid */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-4">
            Specialized Corporate Advisory Across Bangalore Tech Hubs
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            From the software corridors of Electronic City to the venture capital ecosystem of Koramangala and HSR Layout, we tailor our accounting and legal frameworks to your sector.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {techCorridors.map((hub, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-400 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider">
                    {hub.badge}
                  </span>
                  <MapPin size={18} className="text-slate-400" />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-1">{hub.name}</h3>
                <p className="text-xs font-bold text-blue-600 mb-3">{hub.focus}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{hub.desc}</p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <Link
                  to="/book-consultation"
                  className="text-xs font-bold text-blue-600 hover:text-blue-800 transition flex items-center gap-1"
                >
                  <span>Connect with Local Partner</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Regulatory Jurisdiction Details Box */}
      <section className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider mb-4">
                <ShieldCheck size={14} /> Karnataka Statutory Navigation
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-4 leading-snug">
                Direct Liaison with Bangalore Regulatory Authorities
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed mb-6 font-light">
                Navigating local statutory bodies in Karnataka requires precise compliance knowledge. Our partners interact directly with relevant regulatory authorities on behalf of our clients:
              </p>
              <ul className="space-y-3 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>ROC Karnataka</strong>: E-Wing, 2nd Floor, Kendriya Sadan, Koramangala, Bangalore.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Commercial Tax Dept</strong>: Vanijya Therige Karyalaya, Gandhinagar (State GST).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Income Tax Dept</strong>: Aayakar Bhavan, Queen’s Road, Bangalore (Principal CCIT).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Startup Karnataka</strong>: Karnataka Innovation & Technology Society (KITS / Elevate).</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-800/90 rounded-3xl p-6 sm:p-8 border border-slate-700 shadow-2xl">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Building2 size={18} className="text-blue-400" /> Bangalore Office Details
              </h3>
              <div className="space-y-4 text-xs sm:text-sm text-slate-300">
                <div>
                  <div className="font-bold text-white uppercase text-[10px] tracking-wider text-slate-400">Address</div>
                  <div className="mt-1">
                    #1, 1st Floor, Electronic City Main Road, Bettadasanapura, Electronic City Phase 1, Bangalore, Karnataka - 560100
                  </div>
                </div>
                <div>
                  <div className="font-bold text-white uppercase text-[10px] tracking-wider text-slate-400">Direct Consultation Lines</div>
                  <div className="mt-1 font-mono text-blue-300 font-bold">+91 74065 81456 | +91 97426 73703</div>
                </div>
                <div>
                  <div className="font-bold text-white uppercase text-[10px] tracking-wider text-slate-400">Office Working Hours</div>
                  <div className="mt-1">Monday – Saturday: 9:30 AM to 7:00 PM IST</div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-slate-700 flex items-center justify-between">
                <a
                  href="https://maps.google.com/?q=Electronic+City+Bangalore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1.5"
                >
                  <MapPin size={14} /> Open in Google Maps
                </a>
                <Link
                  to="/book-consultation"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase transition"
                >
                  Book Meeting
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bangalore Specific FAQ Section */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-3">
            Frequently Asked Questions: Bangalore CA & Legal Advisory
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm">
            Everything you need to know about working with SN Associates & Co in Karnataka.
          </p>
        </div>

        <div className="space-y-4">
          {bangaloreFaqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs transition"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 hover:text-blue-600 transition"
              >
                <span>{faq.q}</span>
                {openFaq === index ? <ChevronUp size={18} className="text-blue-600 shrink-0" /> : <ChevronDown size={18} className="text-slate-400 shrink-0" />}
              </button>
              {openFaq === index && (
                <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Footer */}
      <section className="max-w-5xl mx-auto px-6 pb-10">
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-8 sm:p-12 text-white text-center shadow-2xl">
          <h2 className="text-2xl sm:text-3xl font-black mb-3">
            Partner with Bangalore’s Foremost Corporate & Tax Advisory Firm
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto mb-8 font-light leading-relaxed">
            Protect your enterprise against penalty exposures, minimize statutory taxes, and unlock government startup benefits with senior chartered accountants.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/book-consultation"
              className="px-8 py-4 bg-white hover:bg-blue-50 text-blue-900 font-extrabold text-xs uppercase tracking-wider rounded-xl transition shadow-lg"
            >
              Book an Expedited Consultation
            </Link>
            <Link
              to="/tools/compliance-health-check"
              className="px-8 py-4 bg-blue-700/60 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition border border-white/20"
            >
              Run Free 60-Sec Compliance Audit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BangaloreCaPage;
