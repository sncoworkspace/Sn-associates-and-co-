import React from 'react';
import { Shield, Lock, Eye, FileText } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
    return (
        <div className="bg-slate-50 min-h-screen py-20 px-4">
            <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">

                {/* Header */}
                <div className="bg-slate-900 text-white p-10 md:p-16 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 bg-blue-600/20 text-blue-400 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6 border border-blue-500/20">
                            <Shield size={14} /> Legal Documentation
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold font-serif mb-4">Privacy Policy</h1>
                        <p className="text-slate-400 text-lg">Last Updated: {new Date().toLocaleDateString()}</p>
                    </div>
                </div>

                {/* Content */}
                <div className="p-10 md:p-16 space-y-12 text-slate-600 leading-relaxed text-lg">

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">Introduction</h2>
                        <p>
                            Welcome to SN Associates & Co. We value your privacy and are committed to protecting your personal information. This Privacy Policy outlines how we collect, use, disclose, and protect your information when you visit our website and engage with our services.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                            <Eye className="text-blue-600" size={24} />
                            1. Information We Collect
                        </h2>
                        <p className="mb-4">
                            We collect various types of information to provide and improve our services:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 marker:text-blue-500">
                            <li><strong>Personal Information:</strong> When you create an account, request a consultation, or contact us, we may collect details such as your name, email address, phone number, and business address.</li>
                            <li><strong>Payment Information:</strong> We may collect payment information through our secure payment processing partners. We do not store your payment information.</li>
                            <li><strong>Browsing Data:</strong> We collect data about your interactions with our website, including IP addresses, browser types, pages visited, and timestamps.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                            <Lock className="text-blue-600" size={24} />
                            2. How We Use Your Information
                        </h2>
                        <p className="mb-4">
                            We may use the information we collect for various purposes, including:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 marker:text-blue-500">
                            <li>To process your service requests and manage your account.</li>
                            <li>To communicate with you about your projects, promotions, and our services.</li>
                            <li>To improve our website and enhance user experience.</li>
                            <li>To comply with legal obligations and protect our rights.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                            <FileText className="text-blue-600" size={24} />
                            3. Sharing Your Information
                        </h2>
                        <p className="mb-4">
                            We do not sell or rent your personal information to third parties. We may share your information with:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 marker:text-blue-500">
                            <li><strong>Service Providers:</strong> We may employ third-party companies to facilitate our services, such as payment processing and marketing. These parties have access to your personal information only to perform specific tasks on our behalf and are obligated to protect your information.</li>
                            <li><strong>Legal Requirements:</strong> We may disclose your information if required by law or to respond to legal requests.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Data Security</h2>
                        <p>
                            We take the security of your personal information seriously. We implement various security measures, including encryption and secure server hosting, to protect your data from unauthorized access. However, no method of transmission over the internet or electronic storage is 100% secure.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Your Rights</h2>
                        <p className="mb-4">
                            You have the right to:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 marker:text-blue-500">
                            <li>Access and update your personal information.</li>
                            <li>Request deletion of your personal information.</li>
                            <li>Opt out of marketing communications.</li>
                        </ul>
                        <p className="mt-4">
                            To exercise these rights, please contact us at snco.workspace@gmail.com.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Cookies and Tracking Technologies</h2>
                        <p>
                            Our website uses cookies and similar technologies to enhance user experience. Cookies are small files stored on your device that help us understand how you use our site. You can manage cookie preferences through your browser settings.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Changes to This Privacy Policy</h2>
                        <p>
                            We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on our website. We encourage you to review this policy periodically for any updates.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Contact Us</h2>
                        <p>
                            If you have any questions about this Privacy Policy, please contact us:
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

export default PrivacyPolicy;
