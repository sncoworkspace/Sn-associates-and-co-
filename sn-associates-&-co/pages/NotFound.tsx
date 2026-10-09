import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { 
  Home, 
  Briefcase, 
  Calculator, 
  BookOpen, 
  ArrowRight, 
  HelpCircle,
  FileQuestion,
  PhoneCall
} from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-[80vh] bg-slate-50 flex items-center justify-center py-16 px-4">
      <Helmet>
        <title>404 - Page Not Found | SN Associates & Co</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="max-w-3xl w-full text-center">
        {/* Decorative Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-full text-blue-700 text-xs font-bold uppercase tracking-widest mb-6">
          <FileQuestion size={16} />
          <span>Error 404 • Resource Not Located</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight mb-4 font-serif">
          Page Not Found
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto mb-10 leading-relaxed">
          The requested compliance portal or page might have been restructured, removed, or is temporarily unavailable.
        </p>

        {/* Primary Action Button */}
        <div className="flex flex-wrap justify-center gap-4 mb-14">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-black text-white font-bold px-8 py-4 rounded-2xl shadow-xl transition active:scale-95 text-sm"
          >
            <Home size={18} />
            <span>Return to Homepage</span>
          </Link>
          <Link
            to="/book-consultation"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-blue-600/20 transition active:scale-95 text-sm"
          >
            <PhoneCall size={18} />
            <span>Book Consultation</span>
          </Link>
        </div>

        {/* Quick Navigation Directory */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm text-left">
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
            <HelpCircle size={16} className="text-blue-600" />
            <span>Recommended Compliance & Service Portals</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <Link
              to="/services"
              className="p-4 rounded-2xl border border-slate-100 hover:border-blue-300 hover:bg-blue-50/40 transition group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-3">
                  <Briefcase size={20} />
                </div>
                <h3 className="font-bold text-slate-900 text-sm mb-1 group-hover:text-blue-700 transition">
                  Corporate Services
                </h3>
                <p className="text-xs text-slate-500">
                  GST, Income Tax, Audits & Company Registrations.
                </p>
              </div>
              <span className="mt-4 text-xs font-bold text-blue-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Explore <ArrowRight size={12} />
              </span>
            </Link>

            <Link
              to="/tools/gst-calculator"
              className="p-4 rounded-2xl border border-slate-100 hover:border-emerald-300 hover:bg-emerald-50/40 transition group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3">
                  <Calculator size={20} />
                </div>
                <h3 className="font-bold text-slate-900 text-sm mb-1 group-hover:text-emerald-700 transition">
                  Financial Calculators
                </h3>
                <p className="text-xs text-slate-500">
                  Interactive GST, ITR & Incorporation Estimators.
                </p>
              </div>
              <span className="mt-4 text-xs font-bold text-emerald-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Calculate <ArrowRight size={12} />
              </span>
            </Link>

            <Link
              to="/resources"
              className="p-4 rounded-2xl border border-slate-100 hover:border-purple-300 hover:bg-purple-50/40 transition group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center mb-3">
                  <BookOpen size={20} />
                </div>
                <h3 className="font-bold text-slate-900 text-sm mb-1 group-hover:text-purple-700 transition">
                  Knowledge Hub
                </h3>
                <p className="text-xs text-slate-500">
                  Compliance handbooks, e-books & official guides.
                </p>
              </div>
              <span className="mt-4 text-xs font-bold text-purple-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Access <ArrowRight size={12} />
              </span>
            </Link>
          </div>
        </div>

        {/* Support Help Footer */}
        <p className="mt-8 text-xs text-slate-400">
          Need immediate advisory assistance? Call our corporate desk at <a href="tel:+917406581456" className="text-blue-600 font-bold hover:underline">+91 7406581456</a> or write to <a href="mailto:snco.workspace@gmail.com" className="text-blue-600 font-bold hover:underline">snco.workspace@gmail.com</a>.
        </p>
      </div>
    </div>
  );
};

export default NotFound;
