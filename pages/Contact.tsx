import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

// -----------------------------------------------------------------------------
// INSTRUCTIONS FOR GOOGLE SHEETS:
// 1. Ensure your Google Apps Script "doPost(e)" function parses JSON:
//
//    function doPost(e) {
//      var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
//      var data = JSON.parse(e.postData.contents);
//      var timestamp = new Date();
//      sheet.appendRow([timestamp, data.name, data.email, data.phone, data.service, data.message]);
//      return ContentService.createTextOutput(JSON.stringify({"result":"success"}))
//        .setMimeType(ContentService.MimeType.JSON);
//    }
//
// 2. Deploy as Web App -> Execute as 'Me' -> Who has access: 'Anyone'.
// -----------------------------------------------------------------------------
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzxOJfHZ5vaORuZ1wgss2xpwl_VA41BEX37yyUNHeG4xcRR8EtjfkCLua7CN_Oh7ie0iQ/exec"; 

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const googleMapsApiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '') as string;
  const mapSrc = googleMapsApiKey
    ? `https://www.google.com/maps/embed/v1/place?key=${googleMapsApiKey}&q=SN+Associates+and+Co%2C+Electronic+City+Main+Road%2C+Bettadasanapura%2C+Bangalore`
    : `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.761899146197!2d77.64332997576595!3d12.85869408744634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15cd25555555%3A0x6e2dfeb816e8cae1!2sSN%20Associates%20and%20Co!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Construct a JSON payload matching your request
    const payload = {
      name: formData.get('name'), // Maps to 'first name'
      email: formData.get('email'),
      phone: formData.get('phone'),
      service: formData.get('service'), // Maps to 'Service Interested In'
      message: formData.get('message'),
      selected: formData.get('service'), // Maps to 'selected' (redundant but requested)
      timestamp: new Date().toISOString()
    };

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: JSON.stringify(payload),
        // mode: 'no-cors' is required for Google Apps Script Web Apps when calling from client-side
        // to avoid CORS errors in the browser console. The response is opaque (status 0).
        mode: 'no-cors', 
        headers: {
          'Content-Type': 'text/plain;charset=utf-8', // Use text/plain to avoid preflight OPTIONS check issues
        }
      });

      // Since mode is no-cors, we assume success if no network error occurred.
      setFormStatus('success');
      form.reset();
      setTimeout(() => setFormStatus('idle'), 5000);
    } catch (error) {
      console.error("Error submitting form", error);
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl mb-4">
            Contact Our Experts
          </h1>
          <p className="text-xl text-slate-600">
            Have questions? Get in touch with our team of professionals for expert advice on tax, legal, and compliance matters.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Contact Info & Map */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 space-y-6">
              <h2 className="text-2xl font-bold text-slate-900">Get In Touch</h2>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">Call Us</h3>
                    <p className="text-slate-600">+91 7406581456</p>
                    <p className="text-slate-600">+91 7406545609</p>
                    <p className="text-slate-600">+91 7338594768</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">Visit Us</h3>
                    <p className="text-slate-600">#1, 1st Floor, Electronic City Main Road, Bettadasanapura, Bangalore-560100</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">Email Us</h3>
                    <p className="text-slate-600">snco.workspace@gmail.com</p>
                    <p className="text-slate-600">audit.snassociates@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-200 h-80 relative overflow-hidden group">
               <iframe 
                 width="100%" 
                 height="100%" 
                 frameBorder="0" 
                 scrolling="no" 
                 marginHeight={0} 
                 marginWidth={0} 
                 src={mapSrc}
                 title="SN Associates Office Map"
                 aria-label="Map showing office location"
                 className="rounded-lg"
                 loading="lazy"
               ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h2>
            
            {formStatus === 'success' && (
              <div className="mb-6 bg-green-50 border border-green-200 text-green-700 p-4 rounded-lg flex items-center gap-2 animate-fadeIn">
                <CheckCircle size={20} />
                <span>Thank you! We have received your message and will contact you shortly.</span>
              </div>
            )}

            {formStatus === 'error' && (
              <div className="mb-6 bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg flex items-center gap-2 animate-fadeIn">
                <AlertCircle size={20} />
                <span>Something went wrong. Please check your connection or call us directly.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="John Doe"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="+91 7406581456"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-2">Service Interested In</label>
                <select 
                  id="service" 
                  name="service"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition bg-white"
                >
                  <option value="">Select a Service</option>
                  <option value="GST Registration/Filing">GST Registration/Filing</option>
                  <option value="Income Tax Filing">Income Tax Filing</option>
                  <option value="Company Incorporation">Company Incorporation</option>
                  <option value="Legal Services">Legal Services</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                <textarea 
                  id="message" 
                  name="message"
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={formStatus === 'submitting'}
                className="w-full bg-blue-700 hover:bg-blue-800 disabled:bg-slate-400 text-white font-bold py-4 rounded-lg transition shadow-md flex justify-center items-center gap-2"
              >
                {formStatus === 'submitting' ? (
                  <>Sending... <Loader2 size={18} className="animate-spin" /></>
                ) : (
                  <>Send Message <Send size={18} /></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;