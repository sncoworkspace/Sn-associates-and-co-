import React from 'react';
import { AlertTriangle, Building2, FileCheck } from 'lucide-react';

const Disclaimer: React.FC = () => {
    return (
        <div className="bg-slate-50 min-h-screen py-20 px-4">
            <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
                <div className="bg-slate-900 text-white p-10 md:p-16 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-300 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6 border border-amber-500/20">
                            <AlertTriangle size={14} /> Important Notice
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Disclaimer</h1>
                        <p className="text-slate-400 text-lg">Last Updated: {new Date().toLocaleDateString()}</p>
                    </div>
                </div>

                <div className="p-10 md:p-16 space-y-12 text-slate-600 leading-relaxed text-lg">
                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                            <Building2 className="text-blue-600" size={24} />
                            Independent Consultancy
                        </h2>
                        <p>
                            SN Associates & Co is an independent, private consultancy firm. We are not a government agency, government department, or official government portal.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                            <FileCheck className="text-blue-600" size={24} />
                            Professional Assistance
                        </h2>
                        <p>
                            Our services provide professional assistance, filing support, and expert guidance for GST, ITR, Trademark, Audit compliance, and related tax, legal, and business services.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">Government Fees</h2>
                        <p>
                            All government-mandated registration fees, statutory fees, filing fees, penalties, and official charges are separate from our professional service charges unless expressly stated otherwise in writing.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">Contact Us</h2>
                        <p>
                            For questions about this disclaimer, contact SN Associates & Co at:
                        </p>
                        <ul className="mt-4 space-y-2 font-bold text-slate-900">
                            <li>By email: snco.workspace@gmail.com</li>
                            <li>By phone: +91 7406581456</li>
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Disclaimer;
