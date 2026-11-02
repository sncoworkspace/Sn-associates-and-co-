import React, { useState, useMemo } from 'react';
import { Calculator, Copy, Check, ExternalLink } from 'lucide-react';

export const GstCalculatorEmbed: React.FC = () => {
  const [amount, setAmount] = useState<number>(10000);
  const [rate, setRate] = useState<number>(18);
  const [isInclusive, setIsInclusive] = useState<boolean>(false);
  const [isInterState, setIsInterState] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const rates = [0, 5, 12, 18, 28];

  const calc = useMemo(() => {
    const rawAmt = Math.max(0, amount || 0);
    let net = 0;
    let gst = 0;
    let gross = 0;

    if (isInclusive) {
      gross = rawAmt;
      net = gross / (1 + rate / 100);
      gst = gross - net;
    } else {
      net = rawAmt;
      gst = (net * rate) / 100;
      gross = net + gst;
    }

    const cgst = isInterState ? 0 : gst / 2;
    const sgst = isInterState ? 0 : gst / 2;
    const igst = isInterState ? gst : 0;

    return {
      net: Math.round(net * 100) / 100,
      gst: Math.round(gst * 100) / 100,
      cgst: Math.round(cgst * 100) / 100,
      sgst: Math.round(sgst * 100) / 100,
      igst: Math.round(igst * 100) / 100,
      gross: Math.round(gross * 100) / 100
    };
  }, [amount, rate, isInclusive, isInterState]);

  const copyBreakdown = () => {
    const text = `GST Calculation Breakdown:
Base Net Amount: ₹${calc.net.toLocaleString('en-IN')}
GST Rate: ${rate}% (${isInclusive ? 'Inclusive' : 'Exclusive'})
Total GST: ₹${calc.gst.toLocaleString('en-IN')}
${isInterState ? `IGST: ₹${calc.igst.toLocaleString('en-IN')}` : `CGST: ₹${calc.cgst.toLocaleString('en-IN')} | SGST: ₹${calc.sgst.toLocaleString('en-IN')}`}
Total Gross Amount: ₹${calc.gross.toLocaleString('en-IN')}
Calculated via SN Associates & Co (https://snassociatesandco.com/tools/gst-calculator)`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm max-w-md mx-auto font-sans text-slate-900">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">
            <Calculator size={18} />
          </div>
          <div>
            <h3 className="font-extrabold text-sm text-slate-900">GST Calculator 2026</h3>
            <p className="text-[10px] text-slate-400">CGST, SGST & IGST Breakdown</p>
          </div>
        </div>
        <div className="flex bg-slate-100 p-0.5 rounded-lg text-xs font-bold">
          <button
            onClick={() => setIsInclusive(false)}
            className={`px-2.5 py-1 rounded-md transition ${!isInclusive ? 'bg-white shadow-xs text-blue-600' : 'text-slate-600'}`}
          >
            Exclusive
          </button>
          <button
            onClick={() => setIsInclusive(true)}
            className={`px-2.5 py-1 rounded-md transition ${isInclusive ? 'bg-white shadow-xs text-blue-600' : 'text-slate-600'}`}
          >
            Inclusive
          </button>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
            {isInclusive ? 'Total Price (Inclusive of GST)' : 'Net Amount (Before Tax)'}
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">₹</span>
            <input
              type="number"
              value={amount || ''}
              onChange={e => setAmount(Number(e.target.value))}
              className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="10000"
            />
          </div>
        </div>

        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
            GST Slab Rate
          </label>
          <div className="grid grid-cols-5 gap-1.5">
            {rates.map(r => (
              <button
                key={r}
                onClick={() => setRate(r)}
                className={`py-1.5 rounded-lg text-xs font-bold transition ${
                  rate === r ? 'bg-blue-600 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {r}%
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <label className="text-xs text-slate-600 font-medium cursor-pointer flex items-center gap-2">
            <input
              type="checkbox"
              checked={isInterState}
              onChange={e => setIsInterState(e.target.checked)}
              className="rounded text-blue-600 focus:ring-blue-500"
            />
            <span>Inter-State Supply (IGST)</span>
          </label>
        </div>
      </div>

      {/* Output card */}
      <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-2 mb-4">
        <div className="flex justify-between text-xs text-slate-600">
          <span>Net Base Amount:</span>
          <span className="font-bold text-slate-900">₹{calc.net.toLocaleString('en-IN')}</span>
        </div>
        {isInterState ? (
          <div className="flex justify-between text-xs text-slate-600">
            <span>Integrated GST (IGST {rate}%):</span>
            <span className="font-bold text-blue-600">₹{calc.igst.toLocaleString('en-IN')}</span>
          </div>
        ) : (
          <>
            <div className="flex justify-between text-xs text-slate-600">
              <span>Central GST (CGST {rate / 2}%):</span>
              <span className="font-bold text-slate-700">₹{calc.cgst.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-600">
              <span>State GST (SGST {rate / 2}%):</span>
              <span className="font-bold text-slate-700">₹{calc.sgst.toLocaleString('en-IN')}</span>
            </div>
          </>
        )}
        <div className="flex justify-between text-xs text-slate-600 pt-1 border-t border-slate-200">
          <span>Total GST Tax:</span>
          <span className="font-bold text-blue-600">₹{calc.gst.toLocaleString('en-IN')}</span>
        </div>
        <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-1 border-t border-slate-200">
          <span>Final Gross Amount:</span>
          <span className="text-blue-700 text-base">₹{calc.gross.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <button
          onClick={copyBreakdown}
          className="flex-1 py-2 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition flex items-center justify-center gap-1.5"
        >
          {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
          <span>{copied ? 'Copied' : 'Copy Result'}</span>
        </button>
        <a
          href="https://snassociatesandco.com/tools/gst-calculator"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5"
        >
          <span>Full Tool</span>
          <ExternalLink size={13} />
        </a>
      </div>

      {/* Attribution Backlink Anchor */}
      <div className="mt-3 pt-2 text-center border-t border-slate-100">
        <p className="text-[11px] text-slate-400">
          Powered by{' '}
          <a
            href="https://snassociatesandco.com"
            target="_blank"
            rel="noopener"
            className="text-blue-600 font-bold hover:underline"
          >
            SN Associates & Co - Chartered Accountants in Bangalore
          </a>
        </p>
      </div>
    </div>
  );
};

export default GstCalculatorEmbed;
