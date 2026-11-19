import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
    fbq: (...args: any[]) => void;
  }
}

// Analytics Configuration
export const GTM_ID = ''; // Set to GTM container ID (e.g., 'GTM-XXXXXXX') if using Google Tag Manager
export const GA4_ID = 'G-DM6K805EKR'; // Google Analytics 4 Measurement ID
export const ADS_ID = 'AW-17851081020'; // Google Ads Conversion Tracking ID
export const META_PIXEL_ID = ''; // Meta Pixel ID (optional)

// Helper: Safely push an event to Google tag / dataLayer
export const trackEvent = (eventName: string, params: Record<string, any> = {}) => {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
};

// Helper: Track Google Ads Conversion
export const trackConversion = (conversionLabel: string, value: number = 1.0, currency: string = 'INR') => {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', {
      send_to: `${ADS_ID}/${conversionLabel}`,
      value: value,
      currency: currency
    });
  }
};

// Helper: Track Phone Call Click explicitly
export const trackPhoneCall = (phoneNumber: string) => {
  trackEvent('phone_call_click', {
    event_category: 'Engagement',
    event_label: phoneNumber,
    phone_number: phoneNumber,
    page_location: typeof window !== 'undefined' ? window.location.href : '',
    page_path: typeof window !== 'undefined' ? window.location.pathname : ''
  });
  trackEvent('conversion', {
    send_to: `${ADS_ID}/phone_call`,
    event_category: 'Leads'
  });
};

// Helper: Track WhatsApp Click explicitly
export const trackWhatsAppClick = (context: string = 'General Inquiry') => {
  trackEvent('whatsapp_click', {
    event_category: 'Engagement',
    event_label: context,
    page_location: typeof window !== 'undefined' ? window.location.href : '',
    page_path: typeof window !== 'undefined' ? window.location.pathname : ''
  });
  trackEvent('conversion', {
    send_to: `${ADS_ID}/whatsapp_click`,
    event_category: 'Leads'
  });
};

// Helper: Track Form Submission explicitly
export const trackFormSubmit = (formName: string, additionalData: Record<string, any> = {}) => {
  trackEvent('form_submission', {
    event_category: 'Lead Generation',
    event_label: formName,
    form_name: formName,
    ...additionalData,
    page_location: typeof window !== 'undefined' ? window.location.href : '',
    page_path: typeof window !== 'undefined' ? window.location.pathname : ''
  });
  trackEvent('generate_lead', {
    event_category: 'Leads',
    event_label: formName
  });
  trackEvent('conversion', {
    send_to: `${ADS_ID}/lead_submission`,
    value: 1.0,
    currency: 'INR'
  });
};

const Analytics: React.FC = () => {
  const location = useLocation();

  // 1. Initialize Tag Scripts if not already initialized in static HTML
  useEffect(() => {
    const loadScript = (id: string, src: string, innerHTML?: string) => {
      if (document.getElementById(id)) return;
      const script = document.createElement('script');
      script.id = id;
      script.async = true;
      if (src) script.src = src;
      if (innerHTML) script.innerHTML = innerHTML;
      document.head.appendChild(script);
    };

    // Google Tag (gtag.js) Initialization for GA4 and Google Ads
    if (GA4_ID || ADS_ID) {
      window.dataLayer = window.dataLayer || [];
      if (!window.gtag) {
        window.gtag = function () {
          window.dataLayer.push(arguments);
        };
        window.gtag('js', new Date());
      }

      const mainId = GA4_ID || ADS_ID;
      loadScript('google-tag', `https://www.googletagmanager.com/gtag/js?id=${mainId}`);

      if (GA4_ID) {
        window.gtag('config', GA4_ID, {
          page_path: location.pathname,
          page_location: window.location.href
        });
      }

      if (ADS_ID) {
        window.gtag('config', ADS_ID);
      }
    }

    // Google Tag Manager (GTM)
    if (GTM_ID) {
      loadScript(
        'gtm-script',
        '',
        `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`
      );

      if (!document.getElementById('gtm-noscript')) {
        const noscript = document.createElement('noscript');
        noscript.id = 'gtm-noscript';
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.googletagmanager.com/ns.html?id=${GTM_ID}`;
        iframe.height = '0';
        iframe.width = '0';
        iframe.style.display = 'none';
        iframe.style.visibility = 'hidden';
        noscript.appendChild(iframe);
        document.body.prepend(noscript);
      }
    }

    // Meta (Facebook) Pixel
    if (META_PIXEL_ID) {
      loadScript(
        'meta-pixel',
        '',
        `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`
      );
    }
  }, []);

  // 2. Track Route Change / Page Views for Single-Page Application (SPA)
  useEffect(() => {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      if (GA4_ID) {
        window.gtag('config', GA4_ID, {
          page_path: location.pathname,
          page_location: window.location.href,
          page_title: document.title
        });
      }
      window.gtag('event', 'page_view', {
        page_path: location.pathname,
        page_location: window.location.href,
        page_title: document.title
      });
    }
  }, [location]);

  // 3. Global Click Delegation for Telephone and WhatsApp Links
  useEffect(() => {
    const handleGlobalClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const link = target.closest('a') as HTMLAnchorElement | null;
      if (!link || !link.href) return;

      // Telephone Click Detection (e.g. href="tel:+917406581456")
      if (link.href.startsWith('tel:')) {
        const phone = link.href.replace('tel:', '').trim();
        trackPhoneCall(phone);
      }

      // WhatsApp Click Detection (e.g. wa.me or api.whatsapp.com)
      if (link.href.includes('wa.me') || link.href.includes('whatsapp.com')) {
        const urlParams = new URLSearchParams(link.search);
        const textParam = urlParams.get('text') || 'WhatsApp Click';
        trackWhatsAppClick(textParam.slice(0, 80));
      }
    };

    // Global Form Submission Delegation
    const handleGlobalSubmit = (event: SubmitEvent) => {
      const form = event.target as HTMLFormElement | null;
      if (!form) return;

      const formId = form.id || form.getAttribute('name') || 'consultation_form';
      trackFormSubmit(formId, {
        form_action: form.action || location.pathname
      });
    };

    document.addEventListener('click', handleGlobalClick, { capture: true });
    document.addEventListener('submit', handleGlobalSubmit, { capture: true });

    return () => {
      document.removeEventListener('click', handleGlobalClick, { capture: true });
      document.removeEventListener('submit', handleGlobalSubmit, { capture: true });
    };
  }, [location.pathname]);

  return null;
};

export default Analytics;
