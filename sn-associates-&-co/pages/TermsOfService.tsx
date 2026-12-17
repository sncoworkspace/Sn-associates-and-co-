import React from 'react';
import { Scale, FileCheck, AlertTriangle } from 'lucide-react';

const TermsOfService: React.FC = () => {
    return (
        <div className="bg-slate-50 min-h-screen py-20 px-4">
            <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">

                {/* Header */}
                <div className="bg-slate-900 text-white p-10 md:p-16 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 bg-blue-600/20 text-blue-400 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6 border border-blue-500/20">
                            <Scale size={14} /> Legal Documentation
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Terms and Conditions</h1>
                        <p className="text-slate-400 text-lg">Last Updated: {new Date().toLocaleDateString()}</p>
                    </div>
                </div>

                {/* Content */}
                <div className="p-10 md:p-16 space-y-12 text-slate-600 leading-relaxed text-lg">

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                            <FileCheck className="text-blue-600" size={24} />
                            1. Introduction
                        </h2>
                        <p>
                            Welcome to snassociatesandco.com. These terms and conditions outline the rules and regulations for the use of SN Associates & Co's website, located at https://snassociatesandco.com.
                        </p>
                        <p className="mt-4">
                            By accessing this website, we assume you accept these terms and conditions. Do not continue to use snassociatesandco.com if you do not agree to all of the terms and conditions stated on this page.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Terminology</h2>
                        <p className="mb-4">
                            The following terminology applies to these Terms and Conditions, Privacy Statement and Disclaimer Notice and all Agreements: "Client", "You" and "Your" refers to you, the person using this website and compliant with the Company's terms and conditions. "The Company", "Ourselves", "We", "Our" and "Us" refers to SN Associates & Co. "Party", "Parties", or "Us" refers to both the Client and ourselves.
                        </p>
                        <p>
                            All terms refer to the offer, acceptance and consideration of payment necessary to undertake the process of our assistance to the Client for the purpose of meeting the Client's needs in respect of the Company's stated services, in accordance with and subject to the prevailing law of India.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Cookies</h2>
                        <p>
                            We employ the use of cookies. By accessing snassociatesandco.com, you agree to use cookies in agreement with the SN Associates & Co Privacy Policy. Cookies are used by our website to enable certain functionality and make it easier for people visiting our website. Some affiliate or advertising partners may also use cookies.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                            <Scale className="text-blue-600" size={24} />
                            4. License
                        </h2>
                        <p className="mb-4">
                            Unless otherwise stated, SN Associates & Co and/or its licensors own the intellectual property rights for all material on snassociatesandco.com. All intellectual property rights are reserved. You may access this website for your own personal use subject to restrictions set in these terms and conditions.
                        </p>
                        <ul className="list-disc pl-6 space-y-2 marker:text-blue-500">
                            <li>You must not republish material from snassociatesandco.com.</li>
                            <li>You must not sell, rent, or sub-license material from snassociatesandco.com.</li>
                            <li>You must not reproduce, duplicate, or copy material from snassociatesandco.com.</li>
                            <li>You must not redistribute content from snassociatesandco.com.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">5. User Comments</h2>
                        <p>
                            Parts of this website may offer an opportunity for users to post and exchange opinions and information. SN Associates & Co does not filter, edit, publish, or review comments before they appear on the website. Comments reflect the views and opinions of the person who posts them and do not necessarily reflect the views of SN Associates & Co.
                        </p>
                        <ul className="list-disc pl-6 space-y-2 marker:text-blue-500 mt-4">
                            <li>You are entitled to post comments and have all necessary licenses and consents to do so.</li>
                            <li>Comments must not invade any intellectual property right of any third party.</li>
                            <li>Comments must not contain defamatory, offensive, indecent, or unlawful material.</li>
                            <li>Comments must not be used to solicit or promote unlawful activity.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                            <AlertTriangle className="text-amber-500" size={24} />
                            6. Limitation of Liability
                        </h2>
                        <p>
                            To the extent permitted by applicable laws, SN Associates & Co shall not be liable for user comments or for any liability, damages, or expenses caused or suffered as a result of use of this website. We reserve the right to monitor and remove comments that may be inappropriate, offensive, or in breach of these terms.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Governing Law and Contact</h2>
                        <p>
                            These terms shall be governed by the laws of India. If you have any questions about these Terms and Conditions, please contact us:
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

export default TermsOfService;
