import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { X, Calendar, Clock, ArrowRight, CheckCircle2, MessageCircle, Sparkles } from 'lucide-react';
import { formDb, authDb } from '../services/localDb';
import { emailService } from '../services/emailService';
import { trackFormSubmit, trackWhatsAppClick } from './Analytics';
import toast from 'react-hot-toast';

const QUICK_SERVICES = [
  'Company Registration (Pvt Ltd / LLP / OPC)',
  'GST Registration & Monthly Filing',
  'Income Tax Return (ITR) & Tax Audit',
  'Trademark & IP Registration',
  'Startup India / MSME Registration',
  'Statutory / Internal Audit',
  'Virtual CFO & Accounting',
  'Other Tax / Legal Advisory'
];

const TIME_SLOTS = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
  '05:00 PM', '05:30 PM', '06:00 PM'
];

const EXCLUDED_PATHS = ['/login', '/reset-password', '/admin', '/cart', '/checkout', '/book-consultation', '/contact', '/auth/callback'];

const getDefaultDate = () => {
  const d = new Date();
  if (d.getDay() === 0) d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
};

const LeadPopupModal: React.FC = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [service, setService] = useState(QUICK_SERVICES[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState(getDefaultDate);
  const [time, setTime] = useState('10:30 AM');
  const [submitting, setSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<{
    service: string;
    name: string;
    phone: string;
    email: string;
    date: string;
    time: string;
  } | null>(null);

  useEffect(() => {
    const handleManualOpen = () => {
      setSubmittedLead(null);
      setIsOpen(true);
    };
    window.addEventListener('open-lead-popup', handleManualOpen);
    return () => window.removeEventListener('open-lead-popup', handleManualOpen);
  }, []);

  useEffect(() => {
    const isExcluded = EXCLUDED_PATHS.some((p) => location.pathname.startsWith(p));
    if (isExcluded) return;
    if (sessionStorage.getItem('snac_lead_popup_dismissed')) return;

    const timer = window.setTimeout(() => {
      if (!sessionStorage.getItem('snac_lead_popup_dismissed')) {
        setIsOpen(true);
      }
    }, 12000);

    return () => window.clearTimeout(timer);
  }, [location.pathname]);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('snac_lead_popup_dismissed', '1');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      toast.error('Please enter your name and phone / WhatsApp number');
      return;
    }

    setSubmitting(true);
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();

    try {
      await formDb.submitBooking({
        name: cleanName,
        email: cleanEmail || 'not-provided@snassociatesandco.com',
        phone: cleanPhone,
        date,
        time,
        notes: `[Quick Popup Lead] Service: ${service}`,
        user_id: authDb.getCurrentUser()?.id || null
      }).catch((err) => console.warn('Popup DB save skipped:', err));

      if (emailService && typeof emailService.sendNotification === 'function') {
        await emailService.sendNotification('Quick Consultation Popup', {
          service,
          name: cleanName,
          phone: cleanPhone,
          email: cleanEmail || undefined,
          date,
          time,
          notes: `Submitted via Quick Callback Popup on ${location.pathname}`
        });
      }

      trackFormSubmit('quick_lead_popup', {
        service_name: service,
        preferred_date: date,
        preferred_time: time
      });

      setSubmittedLead({ service, name: cleanName, phone: cleanPhone, email: cleanEmail, date, time });
      sessionStorage.setItem('snac_lead_popup_dismissed', '1');
      toast.success('Request received! Our CA team will call you at your chosen time.');
    } catch (err) {
      console.error(err);
      toast.success('Request received! You can also message us directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-200 relative">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close popup"
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-slate-100 transition-colors z-10"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 px-6 py-6 text-white">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-[10px] font-bold uppercase tracking-wider mb-2">
            <Sparkles size={12} className="text-amber-400" />
            <span>Free 15-Min CA Consultation</span>
          </div>
          <h2 className="text-xl font-bold font-heading leading-snug text-white">
            Need Help with Tax, GST or Registration?
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            Share your details & convenient time. We&apos;ll reach out via Call or WhatsApp.
          </p>
        </div>

        {/* Body */}
        <div className="p-6">
          {submittedLead ? (
            <div className="text-center py-2 space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 size={26} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Slot Requested!</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We&apos;ve sent your request for <strong className="text-slate-900">{submittedLead.service}</strong> on{' '}
                <strong className="text-slate-900">{submittedLead.date} at {submittedLead.time}</strong>.
              </p>
              <div className="flex flex-col gap-2.5 pt-2">
                <a
                  href={`https://wa.me/917406581456?text=${encodeURIComponent(
                    `Hi SN Associates & Co, I would like a callback for *${submittedLead.service}*.\n` +
                    `• Name: ${submittedLead.name}\n` +
                    `• Phone: ${submittedLead.phone}\n` +
                    `• Preferred Date: ${submittedLead.date}\n` +
                    `• Preferred Time: ${submittedLead.time}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(`Popup Lead: ${submittedLead.service}`)}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <MessageCircle size={16} />
                  <span>Send Details on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
                >
                  Continue Browsing
                </button>
              </div>
            </div>
          ) : (
            <form id="lead-popup-form" onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label htmlFor="popup-service" className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                  Select Service *
                </label>
                <select
                  id="popup-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900"
                >
                  {QUICK_SERVICES.map((svc) => (
                    <option key={svc} value={svc}>{svc}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Your Full Name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900 placeholder-slate-400"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone / WhatsApp (+91) *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900 placeholder-slate-400"
                />
              </div>

              <input
                type="email"
                placeholder="Email Address (Optional)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900 placeholder-slate-400"
              />

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="popup-date" className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                    Convenient Date *
                  </label>
                  <div className="relative">
                    <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input
                      id="popup-date"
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
                  <label htmlFor="popup-time" className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                    Convenient Time *
                  </label>
                  <div className="relative">
                    <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <select
                      id="popup-time"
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
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-blue-600/20 transition-colors disabled:opacity-50"
              >
                {submitting ? (
                  <span className="animate-pulse">Sending Request...</span>
                ) : (
                  <>
                    <span>Request Callback</span>
                    <ArrowRight size={14} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default LeadPopupModal;
