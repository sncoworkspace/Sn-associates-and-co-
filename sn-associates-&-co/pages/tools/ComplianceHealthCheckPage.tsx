import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../../components/SEOHead';
import { 
  ShieldCheck, AlertTriangle, CheckCircle2, ArrowRight, RefreshCw, 
  Share2, MessageCircle, Linkedin, Twitter, Copy, Check, FileText, 
  HelpCircle, ChevronRight, Award, AlertCircle
} from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Question {
  id: string;
  title: string;
  subtitle: string;
  options: { label: string; desc: string; score: number; risk?: string }[];
}

const QUESTIONS: Question[] = [
  {
    id: 'entity',
    title: '1. What is your legal entity structure?',
    subtitle: 'Statutory compliance obligations vary significantly by corporate vehicle.',
    options: [
      { label: 'Private Limited Company (Pvt Ltd)', desc: 'Full Companies Act 2013, statutory audit, and annual ROC filings mandatory.', score: 20 },
      { label: 'Limited Liability Partnership (LLP)', desc: 'Statutory audit only required if turnover >₹40L or capital >₹25L.', score: 20 },
      { label: 'One Person Company (OPC)', desc: 'Single-member corporate entity with simplified annual meeting rules.', score: 20 },
      { label: 'Registered Partnership / Sole Proprietorship', desc: 'Lower regulatory burden but unlimited personal liability for owners.', score: 15 }
    ]
  },
  {
    id: 'turnover',
    title: '2. What is your estimated annual gross turnover?',
    subtitle: 'Determines mandatory tax audit, GST e-invoicing, and transfer pricing thresholds.',
    options: [
      { label: 'Under ₹20 Lakhs (Early Stage)', desc: 'Below mandatory GST registration threshold for services.', score: 20 },
      { label: '₹20 Lakhs to ₹1 Crore (Growing)', desc: 'Mandatory GST registration; periodic monthly/quarterly filings required.', score: 20 },
      { label: '₹1 Crore to ₹10 Crore (Scale-Up)', desc: 'Section 44AB tax audit and strict TDS/TCS reporting applicable.', score: 20 },
      { label: 'Above ₹10 Crore (Enterprise)', desc: 'Mandatory e-invoicing on IRP, statutory internal audits, and CARO reporting.', score: 20 }
    ]
  },
  {
    id: 'gst',
    title: '3. How is your GST Input Tax Credit (ITC) reconciled?',
    subtitle: 'Rule 37A and automated DRC-01C notices enforce zero-tolerance for mismatched credits.',
    options: [
      { label: 'Monthly 3-way matching with GSTR-2B before filing 3B', desc: 'Optimal. Zero risk of automated DRC-01C notices or blocked credits.', score: 20 },
      { label: 'Quarterly or annual reconciliations by external accountant', desc: 'Moderate risk. Delays can lead to Rule 37A reversals and interest penalties.', score: 10, risk: 'Moderate risk of Rule 37A credit reversal and Section 50 interest.' },
      { label: 'Claims based on internal purchase invoices without 2B check', desc: 'High risk. Triggers automated DRC-01C notices and scrutiny proceedings.', score: 0, risk: 'High risk of automatic DRC-01C mismatch intimations and electronic ledger suspension.' },
      { label: 'Not registered for GST / Nil returns filed', desc: 'No active credit matching exposure.', score: 20 }
    ]
  },
  {
    id: 'msme',
    title: '4. How do you manage vendor payments under MSME Section 43B(h)?',
    subtitle: 'Unpaid Micro & Small supplier invoices beyond 45 days are disallowed as tax deductions.',
    options: [
      { label: 'All Micro & Small vendors paid within 15–45 days with written contracts', desc: '100% compliant. All business expenses fully deductible in current financial year.', score: 20 },
      { label: 'Payments occasionally delayed beyond 45 days due to cash flow', desc: 'Moderate risk. Delayed unpaid amounts on March 31 will be added back to taxable profits.', score: 5, risk: 'Exposure to Section 43B(h) profit add-backs and compound penal interest under MSMED Act.' },
      { label: 'We do not collect Udyam certificates or track vendor MSME status', desc: 'Severe vulnerability. High risk of surprise tax disallowance during assessment.', score: 0, risk: 'Severe vulnerability. Inability to identify Micro/Small suppliers risks significant tax disallowance.' }
    ]
  },
  {
    id: 'roc',
    title: '5. Are your Annual ROC Filings & Income Tax Returns up to date?',
    subtitle: 'Delays in Form AOC-4 and MGT-7 attract statutory penalties of ₹100 per day with no upper cap.',
    options: [
      { label: 'All annual filings, Director KYC (DIR-3), and ITR submitted on time', desc: 'Flawless standing with MCA and Income Tax Department.', score: 20 },
      { label: 'Filed with minor delays and payment of standard late fees', desc: 'Compliant but incurring unnecessary statutory late charges.', score: 10, risk: 'Incurring recurring MCA late filing fees of ₹100/day.' },
      { label: 'Previous year ROC filings or ITR currently pending or overdue', desc: 'Critical risk. Leads to director disqualification (DIN deactivation) and company strike-off.', score: 0, risk: 'Critical alert: Overdue ROC filings risk Section 164 director disqualification and bank account freezing.' }
    ]
  }
];

export const ComplianceHealthCheckPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [selectedOptions, setSelectedOptions] = useState<Record<string, any>>({});
  const [showResults, setShowResults] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    const question = QUESTIONS[currentStep];
    const option = question.options[optionIndex];

    setAnswers(prev => ({ ...prev, [questionId]: option.score }));
    setSelectedOptions(prev => ({ ...prev, [questionId]: option }));

    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const score = useMemo(() => {
    return (Object.values(answers) as number[]).reduce((acc, curr) => acc + curr, 0);
  }, [answers]);

  const scoreDetails = useMemo(() => {
    if (score >= 90) {
      return {
        rating: 'Exemplary (Audit Ready)',
        color: 'text-emerald-600',
        bg: 'bg-emerald-50 border-emerald-200',
        badge: 'Low Statutory Risk',
        desc: 'Your business exhibits robust corporate hygiene and statutory compliance discipline. Ongoing monthly audits are recommended to maintain your flawless standing.'
      };
    }
    if (score >= 70) {
      return {
        rating: 'Moderate Notice Exposure',
        color: 'text-amber-600',
        bg: 'bg-amber-50 border-amber-200',
        badge: 'Moderate Vulnerability',
        desc: 'Your core registrations are functional, but gaps in vendor payment aging or GST credit matching expose your company to automated DRC notices and disallowances.'
      };
    }
    return {
      rating: 'High Statutory Vulnerability',
      color: 'text-red-600',
      bg: 'bg-red-50 border-red-200',
      badge: 'Immediate Action Required',
      desc: 'Critical compliance red flags detected. Overdue filings or non-reconciled ledgers risk heavy daily penalties, DIN deactivation, and bank account freezes.'
    };
  }, [score]);

  const identifiedRisks = useMemo(() => {
    return Object.values(selectedOptions)
      .map((opt: any) => opt.risk)
      .filter(Boolean);
  }, [selectedOptions]);

  const shareText = `I just tested my business statutory health on SN Associates & Co: Scored ${score}/100 (${scoreDetails.rating}). Check your company compliance risk in 60 seconds: https://snassociatesandco.com/tools/compliance-health-check`;

  const copyShareLink = () => {
    navigator.clipboard.writeText('https://snassociatesandco.com/tools/compliance-health-check');
    setCopiedLink(true);
    toast.success('Diagnostic link copied to clipboard!');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setSelectedOptions({});
    setShowResults(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      <SEOHead
        title="Free Startup & MSME Statutory Compliance Health Check | SN Associates & Co"
        description="Evaluate your company's corporate tax, GST, MSME 43B(h), and ROC annual compliance health in 60 seconds. Instant statutory score and risk diagnostic by Chartered Accountants."
        canonicalUrl="/tools/compliance-health-check"
        keywords={[
          'Compliance Health Check India',
          'Startup Statutory Audit Tool',
          'MSME Section 43B(h) Risk Checker',
          'GST DRC-01C Compliance Score',
          'ROC Filing Penalty Check'
        ]}
      />

      {/* Header Banner */}
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 text-white pt-28 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-6">
            <ShieldCheck size={14} className="text-amber-400" /> Free 60-Second Diagnostic
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4 leading-tight">
            Startup & MSME <span className="text-blue-400">Compliance Health Check</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Answer 5 quick questions to audit your enterprise against latest CBDT, GSTN, and MCA regulatory enforcement directives.
          </p>
        </div>
      </section>

      {/* Main Interactive Tool Body */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 -mt-10 relative z-10">
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-200">
          {!showResults ? (
            <div>
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  <span>Question {currentStep + 1} of {QUESTIONS.length}</span>
                  <span>{Math.round(((currentStep + 1) / QUESTIONS.length) * 100)}% Completed</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                    style={{ width: `${((currentStep + 1) / QUESTIONS.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Current Question */}
              <div className="mb-8">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-2 leading-tight">
                  {QUESTIONS[currentStep].title}
                </h2>
                <p className="text-slate-500 text-xs sm:text-sm">
                  {QUESTIONS[currentStep].subtitle}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-3.5 mb-8">
                {QUESTIONS[currentStep].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(QUESTIONS[currentStep].id, idx)}
                    className="w-full text-left p-4 sm:p-5 rounded-2xl border-2 border-slate-200/80 hover:border-blue-600 hover:bg-blue-50/40 transition-all flex items-start justify-between gap-4 group cursor-pointer"
                  >
                    <div>
                      <div className="font-extrabold text-sm sm:text-base text-slate-900 group-hover:text-blue-600 transition-colors">
                        {option.label}
                      </div>
                      <div className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {option.desc}
                      </div>
                    </div>
                    <div className="w-6 h-6 rounded-full border-2 border-slate-300 group-hover:border-blue-600 group-hover:bg-blue-600 flex items-center justify-center shrink-0 mt-0.5 transition-all">
                      <ChevronRight size={14} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </button>
                ))}
              </div>

              {currentStep > 0 && (
                <button
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="text-xs font-bold text-slate-500 hover:text-slate-900 transition flex items-center gap-1"
                >
                  ← Back to Previous Question
                </button>
              )}
            </div>
          ) : (
            /* Score Results Dashboard */
            <div className="animate-in fade-in duration-300">
              <div className="text-center pb-8 border-b border-slate-100">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider mb-4">
                  <Award size={14} className="text-blue-600" /> Statutory Diagnostic Report
                </div>
                <div className="flex items-center justify-center gap-3 my-2">
                  <span className="text-6xl sm:text-7xl font-black text-slate-900 tracking-tight">{score}</span>
                  <span className="text-2xl font-bold text-slate-400">/ 100</span>
                </div>
                <div className={`inline-block px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider my-2 ${scoreDetails.bg} ${scoreDetails.color}`}>
                  {scoreDetails.badge}
                </div>
                <h3 className={`text-xl sm:text-2xl font-black mt-2 ${scoreDetails.color}`}>
                  {scoreDetails.rating}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto mt-2 leading-relaxed">
                  {scoreDetails.desc}
                </p>
              </div>

              {/* Identified Red Flags Box */}
              {identifiedRisks.length > 0 ? (
                <div className="my-8 p-5 sm:p-6 rounded-2xl bg-red-50/60 border border-red-200">
                  <h4 className="text-xs font-black uppercase tracking-wider text-red-900 mb-3 flex items-center gap-2">
                    <AlertTriangle size={16} className="text-red-600 shrink-0" />
                    <span>Identified Statutory Exposure Areas ({identifiedRisks.length})</span>
                  </h4>
                  <ul className="space-y-2">
                    {identifiedRisks.map((risk, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-xs text-red-950 font-medium">
                        <AlertCircle size={14} className="text-red-500 shrink-0 mt-0.5" />
                        <span>{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="my-8 p-5 sm:p-6 rounded-2xl bg-emerald-50/60 border border-emerald-200 flex items-center gap-3">
                  <CheckCircle2 size={24} className="text-emerald-600 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-emerald-950">Zero Critical Vulnerabilities Detected</h4>
                    <p className="text-xs text-emerald-800 mt-0.5">Your reported workflows adhere to standard statutory guidelines.</p>
                  </div>
                </div>
              )}

              {/* Consultation Lead Capture Card */}
              <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl mb-8">
                <div>
                  <h4 className="text-lg font-black text-white mb-1">
                    Book a Confidential 15-Minute Review
                  </h4>
                  <p className="text-xs text-blue-200 leading-relaxed max-w-md">
                    Discuss your diagnostic score with a practicing Chartered Accountant at SN Associates & Co. We will formulate an immediate remedial roadmap.
                  </p>
                </div>
                <Link
                  to="/book-consultation"
                  className="px-6 py-3.5 bg-white hover:bg-blue-50 text-blue-900 font-extrabold text-xs uppercase tracking-wider rounded-xl transition shadow-lg shrink-0 flex items-center gap-2"
                >
                  <span>Book Partner Review</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              {/* Social Share & Retake Row */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <Share2 size={14} className="text-blue-600" /> Share:
                  </span>
                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white transition text-xs font-bold flex items-center gap-1"
                    title="Share on WhatsApp"
                  >
                    <MessageCircle size={14} /> WhatsApp
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://snassociatesandco.com/tools/compliance-health-check')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white transition text-xs font-bold flex items-center gap-1"
                    title="Share on LinkedIn"
                  >
                    <Linkedin size={14} /> LinkedIn
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-900 hover:text-white transition text-xs font-bold flex items-center gap-1"
                    title="Share on X"
                  >
                    <Twitter size={14} /> X
                  </a>
                  <button
                    onClick={copyShareLink}
                    className="p-2 rounded-lg bg-slate-50 text-slate-700 hover:bg-slate-100 transition text-xs font-bold flex items-center gap-1 border border-slate-200"
                    title="Copy Link"
                  >
                    {copiedLink ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                  </button>
                </div>

                <button
                  onClick={resetQuiz}
                  className="text-xs font-bold text-slate-500 hover:text-slate-900 transition flex items-center gap-1.5"
                >
                  <RefreshCw size={13} /> Retake Diagnostic
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ComplianceHealthCheckPage;
