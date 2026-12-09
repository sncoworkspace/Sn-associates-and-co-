import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  MapPin, ShieldCheck, CheckCircle2, Clock, Calendar, ArrowRight,
  Phone, MessageCircle, Building2, HelpCircle, ChevronRight
} from 'lucide-react';
import {
  getProgrammaticRoute,
  SEO_LOCATIONS,
  SEO_SERVICES
} from '../../data/programmaticSeoData.js';
import { formDb, authDb } from '../../services/localDb';
import { emailService } from '../../services/emailService';
import { trackFormSubmit, trackWhatsAppClick } from '../../components/Analytics';
import NotFound from '../NotFound';
import toast from 'react-hot-toast';

const TIME_SLOTS = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
  '05:00 PM', '05:30 PM', '06:00 PM'
];

const getDefaultDate = () => {
  const d = new Date();
  if (d.getDay() === 0) d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
};

interface ServiceLocationPageProps {
  serviceKey: string;
}

const ServiceLocationPage: React.FC<ServiceLocationPageProps> = ({ serviceKey }) => {
  const { locationSlug } = useParams<{ locationSlug: string }>();
  const routeData = useMemo(
    () => (locationSlug ? getProgrammaticRoute(serviceKey, locationSlug) : null),
    [serviceKey, locationSlug]
  );

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState(getDefaultDate);
  const [time, setTime] = useState('10:30 AM');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!routeData) {
    return <NotFound />;
  }

  const { service, location, title, description, canonical, h1, features } = routeData;

  const faqs = [
    {
      q: `How can I apply for ${service.name} in ${location.name}, ${location.state}?`,
      a: `You can share your details and choose a convenient date & time slot right on this page. Our Chartered Accountant & Legal team handles 100% online document verification and government filing for ${location.name} (${location.roc}).`
    },
    {
      q: `What is the typical turnaround time in ${location.name}?`,
      a: `Standard processing for ${service.name} in ${location.name} is ${service.turnaround}, subject to government portal verification and document readiness.`
    },
    {
      q: `Do you support businesses in ${location.industries} across ${location.state}?`,
      a: `Yes. Since 2015, SN Associates & Co has advised ${location.industries} across ${location.name} and ${location.state}, including ${location.ptNote} and central MCA/GST/Income Tax filings.`
    },
    {
      q: `Can I consult with a CA partner before submitting documents?`,
      a: `Yes — book a free 15-minute discovery call using the form on this page or message us directly on WhatsApp (+91 7406581456).`
    }
  ];

  const relatedLocations = SEO_LOCATIONS.filter(
    (l) => l.slug !== location.slug && (l.state === location.state || l.type === 'Metro Hub')
  ).slice(0, 8);

  const otherServices = SEO_SERVICES.filter((s) => s.key !== service.key);

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${service.name} in ${location.name}`,
    description,
    url: canonical,
    provider: {
      '@type': 'AccountingService',
      name: 'SN Associates & Co',
      url: 'https://snassociatesandco.com',
      telephone: '+91-7406581456'
    },
    areaServed: {
      '@type': location.type === 'State' ? 'AdministrativeArea' : 'City',
      name: `${location.name}, ${location.state}`
    }
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      toast.error('Please enter your name and phone / WhatsApp number');
      return;
    }

    setSubmitting(true);
    try {
      await formDb.submitBooking({
        name: name.trim(),
        email: email.trim() || 'not-provided@snassociatesandco.com',
        phone: phone.trim(),
        date,
        time,
        notes: `[Location Service Lead] ${service.name} - ${location.name}, ${location.state}`,
        user_id: authDb.getCurrentUser()?.id || null
      }).catch((err) => console.warn('Location booking DB save skipped:', err));

      await emailService.sendNotification(`${service.name} (${location.name})`, {
        service: `${service.name} - ${location.name}, ${location.state}`,
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        date,
        time,
        notes: `Requested via ${canonical}`
      });

      trackFormSubmit('location_service_lead', {
        service_name: service.name,
        location_name: location.name,
        preferred_date: date,
        preferred_time: time
      });

      setSubmitted(true);
      toast.success(`Slot requested for ${service.name} in ${location.name}!`);
    } catch (err) {
      console.error(err);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappText = encodeURIComponent(
    `Hi SN Associates & Co, I need assistance with *${service.name}* in *${location.name}, ${location.state}*.\n` +
    (name ? `• Name: ${name}\n` : '') +
    (phone ? `• Phone: ${phone}\n` : '') +
    `• Preferred Date: ${date}\n• Preferred Time: ${time}`
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:url" content={canonical} />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      {/* Hero Header */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white py-14 md:py-20 border-b border-slate-800">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-blue-300 mb-4">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight size={12} />
            <span className="text-slate-300">{service.shortName}</span>
            <ChevronRight size={12} />
            <span className="text-white font-semibold">{location.name}</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-bold uppercase tracking-wider mb-4">
            <MapPin size={13} className="text-cyan-300" />
            <span>{location.name}, {location.state} • {location.roc}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading leading-tight mb-4 text-white">
            {h1}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed mb-6">
            {description}
          </p>

          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-slate-100">
              <Clock size={14} className="text-cyan-300" />
              Turnaround: {service.turnaround}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-slate-100">
              <ShieldCheck size={14} className="text-emerald-400" />
              100% Online CA & Legal Filing
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-slate-100">
              <Building2 size={14} className="text-amber-300" />
              {location.ptNote}
            </span>
          </div>
        </div>
      </section>

      {/* Main Content & Consultation Lead Form */}
      <section className="container mx-auto px-4 max-w-6xl py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900 font-heading mb-4">
                {service.name} for {location.name} Individuals, Startups & MSMEs
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                Whether you operate in <strong>{location.industries}</strong> or are filing personal/corporate statutory returns in <strong>{location.name}, {location.state}</strong>, SN Associates & Co provides end-to-end Chartered Accountant and Legal representation. All filings are handled remotely with complete accuracy under <strong>{location.roc}</strong> and central tax portals.
              </p>

              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
                Key Inclusions & Deliverables
              </h3>
              <ul className="space-y-3">
                {features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* FAQs */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-2">
                <HelpCircle size={14} />
                <span>Frequently Asked Questions</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading mb-6">
                {service.shortName} FAQs for {location.name}
              </h2>
              <div className="space-y-4">
                {faqs.map((f, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <h3 className="font-bold text-slate-900 text-sm mb-1.5">{f.q}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Internal Linking for SEO Crawlability */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                  Other Services in {location.name}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {otherServices.map((s) => (
                    <Link
                      key={s.key}
                      to={`${s.pathPrefix}/${location.slug}`}
                      className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-xs font-semibold text-slate-700 hover:text-blue-700 transition-colors"
                    >
                      {s.shortName} in {location.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                  {service.shortName} in Nearby & Major Cities
                </h3>
                <div className="flex flex-wrap gap-2">
                  {relatedLocations.map((loc) => (
                    <Link
                      key={loc.slug}
                      to={`${service.pathPrefix}/${loc.slug}`}
                      className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-blue-50 border border-slate-200 text-xs font-medium text-slate-700 hover:text-blue-700 transition-colors"
                    >
                      {loc.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Sticky Consultation Form */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl">
              {submitted ? (
                <div className="text-center py-4 space-y-4">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={28} />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">Consultation Requested!</h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Thank you! Our Senior CA team will connect with you on <strong>{date} at {time}</strong> regarding{' '}
                    <strong>{service.name} ({location.name})</strong>.
                  </p>
                  <a
                    href={`https://wa.me/917406581456?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick(`Location Lead: ${service.name} - ${location.name}`)}
                    className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
                  >
                    <MessageCircle size={16} />
                    <span>Send Details on WhatsApp</span>
                  </a>
                </div>
              ) : (
                <>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 mb-3">
                    Free 15-Min Discovery Call
                  </span>
                  <h2 className="text-xl font-bold text-slate-900 font-heading mb-1">
                    Book Convenient Date & Time
                  </h2>
                  <p className="text-xs text-slate-600 mb-5">
                    Get expert CA assistance for <strong>{service.name}</strong> in <strong>{location.name}</strong>.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-3.5">
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name *"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-3 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900 placeholder-slate-400"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone / WhatsApp Number (+91) *"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-3 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900 placeholder-slate-400"
                    />
                    <input
                      type="email"
                      placeholder="Email Address (for Thank You & Checklist)"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-3 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900 placeholder-slate-400"
                    />

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="loc-date" className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                          Preferred Date *
                        </label>
                        <div className="relative">
                          <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                          <input
                            id="loc-date"
                            type="date"
                            required
                            min={new Date().toISOString().split('T')[0]}
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full pl-9 pr-2.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="loc-time" className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                          Preferred Time *
                        </label>
                        <div className="relative">
                          <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                          <select
                            id="loc-time"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            className="w-full pl-9 pr-2.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900"
                          >
                            {TIME_SLOTS.map((slot) => (
                              <option key={slot} value={slot}>{slot}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 transition-all disabled:opacity-50"
                    >
                      {submitting ? 'Submitting...' : `Confirm Slot for ${location.name}`}
                      <ArrowRight size={14} />
                    </button>
                  </form>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                    <a
                      href="tel:+917406581456"
                      className="flex items-center gap-1.5 font-semibold text-slate-700 hover:text-blue-600"
                    >
                      <Phone size={14} className="text-blue-600" />
                      <span>+91 7406581456</span>
                    </a>
                    <a
                      href={`https://wa.me/917406581456?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      <MessageCircle size={14} />
                      <span>WhatsApp Chat</span>
                    </a>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceLocationPage;
