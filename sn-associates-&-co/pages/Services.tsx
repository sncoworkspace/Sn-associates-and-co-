import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search, Filter, ArrowRight, CheckCircle2, Star, ShieldCheck, Clock,
  Phone, MessageCircle, Building2, Scale, Percent, FileText, Award, Repeat,
  Receipt, Users, BadgeCheck, Edit3, TrendingUp, X, ChevronRight, ChevronLeft,
  Sparkles, ExternalLink, ArrowUpDown, Check, HelpCircle, Calendar
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { MARKETPLACE_SERVICES, SERVICE_CATEGORIES, MarketplaceService } from '../data/serviceMarketplaceData';
import { emailService } from '../services/emailService';
import { formDb, authDb } from '../services/localDb';
import { trackFormSubmit, trackWhatsAppClick } from '../components/Analytics';
import toast from 'react-hot-toast';

const categoryIconMap: Record<string, React.ElementType> = {
  'Repeat': Repeat,
  'Award': Award,
  'Percent': Percent,
  'ShieldCheck': ShieldCheck,
  'FileText': FileText,
  'Building2': Building2,
  'Receipt': Receipt,
  'CheckCircle2': CheckCircle2,
  'FileSpreadsheet': FileText,
  'Users': Users,
  'BadgeCheck': BadgeCheck,
  'Scale': Scale,
  'Edit3': Edit3,
  'TrendingUp': TrendingUp
};

interface ServiceCardProps {
  service: MarketplaceService;
  onOpenDetails: (svc: MarketplaceService) => void;
}

const ServiceCard = React.memo<ServiceCardProps>(({ service, onOpenDetails }) => {
  return (
    <div
      onClick={() => onOpenDetails(service)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenDetails(service);
        }
      }}
      className="bg-white rounded-2xl border border-slate-200/90 hover:border-blue-400 hover:shadow-md transition-all duration-200 flex flex-col justify-start p-5 group cursor-pointer text-left"
    >
      {/* Title */}
      <h3 className="font-heading font-bold text-slate-900 group-hover:text-blue-600 transition-colors text-sm sm:text-[15px] leading-snug mb-2.5">
        {service.name}
      </h3>

      {/* Description */}
      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-4">
        {service.description}
      </p>
    </div>
  );
});

ServiceCard.displayName = 'ServiceCard';

const INITIAL_VISIBLE_COUNT = 24;

const CONSULTATION_TIME_SLOTS = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
  '05:00 PM', '05:30 PM', '06:00 PM'
];

const getDefaultBusinessDate = () => {
  const d = new Date();
  if (d.getDay() === 0) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().split('T')[0];
};

const Services: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [services] = useState<MarketplaceService[]>(MARKETPLACE_SERVICES);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const deferredSearchQuery = React.useDeferredValue(searchQuery);
  const [sortBy, setSortBy] = useState<string>('popular');
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_VISIBLE_COUNT);
  const [selectedService, setSelectedService] = useState<MarketplaceService | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  
  // Quick Inquiry & Convenient Consultation Slot inside modal
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryDate, setInquiryDate] = useState(getDefaultBusinessDate);
  const [inquiryTime, setInquiryTime] = useState('10:30 AM');
  const [inquiryNotes, setInquiryNotes] = useState('');
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<{
    serviceName: string;
    name: string;
    phone: string;
    email: string;
    date: string;
    time: string;
    notes: string;
  } | null>(null);

  const categoryScrollRef = useRef<HTMLDivElement>(null);

  // Sync route path to category
  useEffect(() => {
    const path = location.pathname.toLowerCase();
    if (path.includes('/services/tax')) {
      setActiveCategory('income-tax');
    } else if (path.includes('/services/gst')) {
      setActiveCategory('gst-services');
    } else if (path.includes('/services/audit')) {
      setActiveCategory('audit');
    }
  }, [location.pathname]);

  // Reset pagination when category, search query or sort order changes
  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  }, [activeCategory, deferredSearchQuery, sortBy]);

  // Pre-calculate category counts once to avoid 14 array scans on every render
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (let i = 0; i < services.length; i++) {
      const slug = services[i].categorySlug;
      counts[slug] = (counts[slug] || 0) + 1;
    }
    return counts;
  }, [services]);

  const scrollCategory = (direction: 'left' | 'right') => {
    if (categoryScrollRef.current) {
      const scrollAmount = direction === 'left' ? -250 : 250;
      categoryScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Filter & Sort using deferred search query
  const filteredAndSortedServices = useMemo(() => {
    let result = services.filter((svc) => {
      // Category filter
      if (activeCategory !== 'all' && svc.categorySlug !== activeCategory) {
        return false;
      }
      // Search filter
      if (deferredSearchQuery.trim()) {
        const query = deferredSearchQuery.toLowerCase();
        const matchTitle = svc.name.toLowerCase().includes(query);
        const matchDesc = svc.description.toLowerCase().includes(query);
        const matchCat = svc.category.toLowerCase().includes(query);
        if (!matchTitle && !matchDesc && !matchCat) return false;
      }
      return true;
    });

    // Sorting
    if (sortBy === 'popular') {
      result = [...result].sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
    } else if (sortBy === 'rating') {
      result = [...result].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'alpha') {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [services, activeCategory, deferredSearchQuery, sortBy]);

  // Visible subset for instant 60 FPS rendering
  const visibleServices = useMemo(() => {
    // If a specific category is chosen and has <= 24 items, show all immediately
    if (activeCategory !== 'all') {
      return filteredAndSortedServices;
    }
    return filteredAndSortedServices.slice(0, visibleCount);
  }, [filteredAndSortedServices, activeCategory, visibleCount]);

  const handleOpenDetails = React.useCallback((svc: MarketplaceService) => {
    setSelectedService(svc);
    setSubmittedLead(null);
    setInquiryDate(getDefaultBusinessDate());
    setInquiryTime('10:30 AM');
    setIsModalOpen(true);
  }, []);

  const handleQuickInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) return;
    if (!inquiryName.trim() || !inquiryPhone.trim()) {
      toast.error('Please enter your name and phone / WhatsApp number');
      return;
    }
    if (!inquiryDate || !inquiryTime) {
      toast.error('Please select a convenient date and time');
      return;
    }

    setInquirySubmitting(true);
    const cleanName = inquiryName.trim();
    const cleanPhone = inquiryPhone.trim();
    const cleanEmail = inquiryEmail.trim();
    const cleanNotes = inquiryNotes.trim();

    try {
      // 1. Save Lead & Preferred Slot to Database
      await formDb.submitBooking({
        name: cleanName,
        email: cleanEmail || 'not-provided@snassociatesandco.com',
        phone: cleanPhone,
        date: inquiryDate,
        time: inquiryTime,
        notes: `[Service Lead] Service: ${selectedService.name}. Notes: ${cleanNotes || 'Requested callback via Service Marketplace'}`,
        user_id: authDb.getCurrentUser()?.id || null
      }).catch((dbErr) => {
        console.warn('Database booking save skipped/fallback:', dbErr);
      });

      // 2. Send Email Notification to Admin (including info@snassociatesandco.com) & Client
      if (emailService && typeof emailService.sendNotification === 'function') {
        await emailService.sendNotification('Service Consultation Request', {
          service: selectedService.name,
          category: selectedService.category,
          name: cleanName,
          phone: cleanPhone,
          email: cleanEmail || undefined,
          date: inquiryDate,
          time: inquiryTime,
          notes: cleanNotes || `Requested callback for ${selectedService.name}`,
          page: 'Service Marketplace'
        });
      }

      // 3. Fire GA4 & Google Ads Conversion Tracking
      trackFormSubmit('service_consultation_request', {
        service_name: selectedService.name,
        preferred_date: inquiryDate,
        preferred_time: inquiryTime
      });

      setSubmittedLead({
        serviceName: selectedService.name,
        name: cleanName,
        phone: cleanPhone,
        email: cleanEmail,
        date: inquiryDate,
        time: inquiryTime,
        notes: cleanNotes
      });

      toast.success(`Slot requested for ${selectedService.name} on ${inquiryDate} at ${inquiryTime}!`);
      setInquiryName('');
      setInquiryPhone('');
      setInquiryEmail('');
      setInquiryNotes('');
    } catch (err) {
      console.error(err);
      toast.success('Inquiry received! You can also confirm directly on WhatsApp below.');
    } finally {
      setInquirySubmitting(false);
    }
  };

  const getSubmittedWhatsAppLink = (lead: NonNullable<typeof submittedLead>) => {
    const text = encodeURIComponent(
      `Hi SN Associates & Co, I just booked a callback for *${lead.serviceName}*.\n` +
      `• Name: ${lead.name}\n` +
      `• Phone: ${lead.phone}\n` +
      (lead.email ? `• Email: ${lead.email}\n` : '') +
      `• Preferred Date: ${lead.date}\n` +
      `• Preferred Time: ${lead.time}` +
      (lead.notes ? `\n• Notes: ${lead.notes}` : '')
    );
    return `https://wa.me/917406581456?text=${text}`;
  };

  const getWhatsAppLink = (svc: MarketplaceService) => {
    const text = encodeURIComponent(
      `Hi SN Associates & Co, I am interested in your service "${svc.name}". Please share statutory requirements and process details.`
    );
    return `https://wa.me/917406581456?text=${text}`;
  };

  const getRouteSEO = () => {
    const path = location.pathname.toLowerCase();
    if (path.includes('/services/tax')) {
      return {
        title: 'Tax Advisory & Planning Services | SN Associates & Co',
        description: 'Strategic corporate and individual direct tax planning, advance tax management, and dispute representation in Bangalore.',
        canonical: 'https://snassociatesandco.com/services/tax'
      };
    }
    if (path.includes('/services/audit')) {
      return {
        title: 'Statutory, Tax & Internal Audit Services | SN Associates & Co',
        description: 'Independent statutory audits, internal risk audits, and tax audit reporting under Section 44AB by experienced Chartered Accountants.',
        canonical: 'https://snassociatesandco.com/services/audit'
      };
    }
    if (path.includes('/services/gst')) {
      return {
        title: 'GST Advisory, Filing & Litigation Support | SN Associates & Co',
        description: 'End-to-end GST solutions: monthly GSTR-1 & GSTR-3B filings, input tax credit reconciliation, and response to DRC-01 notices.',
        canonical: 'https://snassociatesandco.com/services/gst'
      };
    }
    return {
      title: 'Corporate, Tax & Compliance Services | SN Associates & Co',
      description: 'Explore 126+ certified professional services in Bangalore: Company Incorporation, GST Registration, ITR Filing, Trademark, Audits, Compliances with dedicated Chartered Accountant support.',
      canonical: 'https://snassociatesandco.com/services'
    };
  };

  const seoData = getRouteSEO();

  return (
    <div className="min-h-screen bg-slate-50/60 pb-20">
      <Helmet>
        <title>{seoData.title}</title>
        <meta name="description" content={seoData.description} />
        <link rel="canonical" href={seoData.canonical} />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={seoData.title} />
        <meta property="og:description" content={seoData.description} />
        <meta property="og:url" content={seoData.canonical} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoData.title} />
        <meta name="twitter:description" content={seoData.description} />
        <meta name="twitter:url" content={seoData.canonical} />
      </Helmet>

      {/* Header Banner Section */}
      <section className="bg-gradient-to-b from-white via-slate-50 to-slate-100/80 pt-10 pb-8 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold tracking-wider uppercase mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Service Marketplace</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-heading mb-4">
            126+ professional services
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed font-normal">
            Find and request the exact professional services your business needs. Expert CA guidance with complete statutory compliance.
          </p>

          {/* Search & Sort Bar */}
          <div className="mt-8 max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                id="service-search-input"
                name="serviceSearch"
                aria-label="Search statutory and tax services"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search GST, ITR, Company Registration, Trademark..."
                className="w-full pl-11 pr-10 py-3.5 bg-white border border-slate-200 rounded-xl shadow-sm text-slate-900 placeholder-slate-400 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search input"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="w-full sm:w-56 relative">
              <div className="flex items-center bg-white border border-slate-200 rounded-xl px-3.5 py-3 shadow-sm">
                <ArrowUpDown className="w-4 h-4 text-slate-500 mr-2 shrink-0" />
                <select
                  id="service-sort-select"
                  name="serviceSort"
                  aria-label="Sort services by relevance"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-transparent text-sm font-medium text-slate-700 focus:outline-none cursor-pointer"
                >
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="alpha">Alphabetical (A-Z)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Categories Pill Navigation */}
          <div className="mt-7 relative max-w-7xl mx-auto">
            <button
              onClick={() => scrollCategory('left')}
              className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white shadow-md border border-slate-200 items-center justify-center text-slate-600 hover:text-blue-600 hover:bg-slate-50 transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div
              ref={categoryScrollRef}
              className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none scroll-smooth px-1"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {/* All Services Tab */}
              <button
                onClick={() => setActiveCategory('all')}
                className={`shrink-0 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm ${
                  activeCategory === 'all'
                    ? 'bg-blue-600 text-white shadow-blue-500/20'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                All Services
                <span
                  className={`ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] ${
                    activeCategory === 'all' ? 'bg-blue-700 text-blue-100' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {services.length}
                </span>
              </button>

              {/* Specific Categories */}
              {SERVICE_CATEGORIES.map((cat) => {
                const count = categoryCounts[cat.slug] || 0;
                const isActive = activeCategory === cat.slug;
                const IconComponent = categoryIconMap[cat.icon] || Building2;

                return (
                  <button
                    key={cat.slug}
                    onClick={() => setActiveCategory(cat.slug)}
                    className={`shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm whitespace-nowrap ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-blue-500/20'
                        : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    <IconComponent className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-blue-600'}`} />
                    <span>{cat.name}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                        isActive ? 'bg-blue-700 text-blue-100' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => scrollCategory('right')}
              className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white shadow-md border border-slate-200 items-center justify-center text-slate-600 hover:text-blue-600 hover:bg-slate-50 transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Main Services Grid Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Counter and Active Filters Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 gap-3 border-b border-slate-200/80 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-slate-800 font-bold text-base sm:text-lg">
              Showing <span className="text-blue-600">{filteredAndSortedServices.length}</span> services
            </span>
            {activeCategory !== 'all' && (
              <span className="inline-flex items-center gap-1 text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full font-medium">
                Category: {SERVICE_CATEGORIES.find((c) => c.slug === activeCategory)?.name}
                <button onClick={() => setActiveCategory('all')} className="hover:text-blue-900 ml-1">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {searchQuery && (
              <span className="inline-flex items-center gap-1 text-xs bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full font-medium">
                Search: "{searchQuery}"
                <button onClick={() => setSearchQuery('')} className="hover:text-amber-900 ml-1">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>

          <div className="text-xs text-slate-500 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Govt. Certified Chartered Accountants & Legal Cell</span>
          </div>
        </div>

        {/* 4-Column Responsive Grid */}
        <h2 className="sr-only">Available Professional Services</h2>
        {filteredAndSortedServices.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto my-12 shadow-sm">
            <HelpCircle className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900 mb-2">No matching services found</h3>
            <p className="text-sm text-slate-600 mb-6">
              We couldn't find any services matching your criteria. Try adjusting your search keywords or category filter.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {visibleServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onOpenDetails={handleOpenDetails}
                />
              ))}
            </div>

            {/* Progressive Loading / Pagination Bar */}
            {visibleServices.length < filteredAndSortedServices.length && (
              <div className="mt-12 text-center flex flex-col items-center justify-center gap-3">
                <p className="text-xs text-slate-600 font-medium">
                  Showing <span className="font-bold text-slate-900">{visibleServices.length}</span> of <span className="font-bold text-slate-900">{filteredAndSortedServices.length}</span> verified services
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => Math.min(prev + 24, filteredAndSortedServices.length))}
                    className="px-6 py-3 bg-white hover:bg-slate-50 text-blue-600 border-2 border-blue-600 font-bold text-xs sm:text-sm rounded-xl transition-all shadow-sm hover:shadow active:scale-95 flex items-center gap-2"
                  >
                    <span>Load More Services (+24)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleCount(filteredAndSortedServices.length)}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md shadow-blue-600/20 active:scale-95"
                  >
                    Show All {filteredAndSortedServices.length} Services
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </section>

      {/* Service Detail & Quick Inquiry Modal */}
      {isModalOpen && selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 relative p-6 sm:p-8">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header Details */}
            <div className="pr-8">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 inline-block mb-3">
                {selectedService.category}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-heading leading-snug">
                {selectedService.name}
              </h2>
              <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-slate-600">
                <div className="flex items-center gap-1 text-amber-500 font-semibold">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{selectedService.rating} rating</span>
                  <span className="text-slate-400 font-normal">({selectedService.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center gap-1 text-slate-600">
                  <Clock className="w-3.5 h-3.5 text-blue-600" />
                  <span>Timeline: {selectedService.turnaround}</span>
                </div>
                <div className="flex items-center gap-1 text-slate-600">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>100% Verified CA & Legal Team</span>
                </div>
              </div>
            </div>

            {/* Consultation & Action Banner */}
            <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs text-slate-500 font-medium">Service Delivery & Guidance</span>
                <div className="text-lg font-bold text-slate-900 font-heading">
                  Dedicated Chartered Accountant
                </div>
                <span className="text-xs text-slate-600 font-medium">100% Online Filing & Complete Documentation Support</span>
              </div>

              <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
                <a
                  href={getWhatsAppLink(selectedService)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <Link
                  to={`/book-consultation?service=${encodeURIComponent(selectedService.name)}`}
                  className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>Book Call</span>
                </Link>
              </div>
            </div>

            {/* Description */}
            <div className="mt-6">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">
                Service Overview
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedService.description}
              </p>
            </div>

            {/* What's Included */}
            <div className="mt-6">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                Key Inclusions & Deliverables
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Complete document preparation & validation</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Government portal filing by Certified CA</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Dedicated compliance officer tracking</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Official Certificate / Challan / Acknowledgment</span>
                </div>
              </div>
            </div>

            {/* Fast Request / Callback Form with Convenient Date & Time */}
            <div className="mt-8 pt-6 border-t border-slate-200">
              {submittedLead ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-1">
                    Consultation Request Received!
                  </h3>
                  <p className="text-xs text-slate-600 mb-4 max-w-md mx-auto">
                    We have sent your details for <strong className="text-slate-900">{submittedLead.serviceName}</strong> on{' '}
                    <strong className="text-slate-900">{submittedLead.date} at {submittedLead.time}</strong> to our CA team.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={getSubmittedWhatsAppLink(submittedLead)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick(`Service Lead: ${submittedLead.serviceName}`)}
                      className="w-full sm:w-auto px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Details on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="w-full sm:w-auto px-5 py-2.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-semibold transition-colors"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="text-sm font-bold text-slate-900 mb-1">
                    Book Convenient Date & Time for {selectedService.name}
                  </h3>
                  <p className="text-xs text-slate-600 mb-4">
                    Fill in your details and choose your preferred date & time slot. Our Senior CA team will reach out via call or WhatsApp.
                  </p>

                  <form id="service-lead-form" onSubmit={handleQuickInquiry} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name *"
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      className="px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone / WhatsApp (+91) *"
                      value={inquiryPhone}
                      onChange={(e) => setInquiryPhone(e.target.value)}
                      className="px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900"
                    />
                    <input
                      type="email"
                      placeholder="Email Address (Optional)"
                      value={inquiryEmail}
                      onChange={(e) => setInquiryEmail(e.target.value)}
                      className="px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900"
                    />

                    {/* Convenient Date Picker */}
                    <div className="relative">
                      <label htmlFor="service-inquiry-date" className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1 ml-1">
                        Preferred Date *
                      </label>
                      <div className="relative">
                        <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="service-inquiry-date"
                          type="date"
                          required
                          min={new Date().toISOString().split('T')[0]}
                          value={inquiryDate}
                          onChange={(e) => setInquiryDate(e.target.value)}
                          className="w-full pl-9 pr-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900"
                        />
                      </div>
                    </div>

                    {/* Convenient Time Picker */}
                    <div className="relative">
                      <label htmlFor="service-inquiry-time" className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1 ml-1">
                        Preferred Time *
                      </label>
                      <div className="relative">
                        <Clock className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          id="service-inquiry-time"
                          required
                          value={inquiryTime}
                          onChange={(e) => setInquiryTime(e.target.value)}
                          className="w-full pl-9 pr-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900"
                        >
                          {CONSULTATION_TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Brief Query / Notes */}
                    <div className="relative">
                      <label htmlFor="service-inquiry-notes" className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1 ml-1">
                        Notes (Optional)
                      </label>
                      <input
                        id="service-inquiry-notes"
                        type="text"
                        placeholder="Any specific question?"
                        value={inquiryNotes}
                        onChange={(e) => setInquiryNotes(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-slate-900"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={inquirySubmitting}
                      className="sm:col-span-3 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50 shadow-sm shadow-blue-500/20 mt-1"
                    >
                      {inquirySubmitting ? (
                        <span className="animate-pulse">Booking Your Slot...</span>
                      ) : (
                        <>
                          <span>Confirm Slot for {selectedService.name}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Enterprise Consultation Support Footer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-blue-800/40">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-300 bg-blue-500/20 px-3 py-1 rounded-full border border-blue-400/30 inline-block mb-3">
              Need Multi-Entity or Custom Advisory?
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading mb-2">
              Speak directly with our Senior CA Partners
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Serving startups, private limited companies, firms, and high-net-worth individuals across Bangalore and Pan-India since 2015.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href="tel:+917406581456"
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
            >
              <Phone className="w-4 h-4 text-blue-300" />
              <span>+91 7406581456</span>
            </a>
            <Link
              to="/book-consultation"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
