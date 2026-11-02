import React, { useState, useMemo } from 'react';
import { Calculator, ExternalLink } from 'lucide-react';

export const IncomeTaxCalculatorEmbed: React.FC = () => {
  const [income, setIncome] = useState<number>(1200000);

  const calculateNewRegime = (inc: number) => {
    // Standard deduction ₹75,000 for salaried
    const taxable = Math.max(0, inc - 75000);
    if (taxable <= 300000) return 0;
    if (inc <= 700000) return 0; // Section 87A rebate

    let tax = 0;
    if (taxable > 1500000) tax += (taxable - 1500000) * 0.30 + 150000;
    else if (taxable > 1200000) tax += (taxable - 1200000) * 0.20 + 90000;
    else if (taxable > 1000000) tax += (taxable - 1000000) * 0.15 + 60000;
    else if (taxable > 700000) tax += (taxable - 700000) * 0.10 + 30000;
    else if (taxable > 300000) tax += (taxable - 300000) * 0.05;

    // 4% Health & Education Cess
    return Math.round(tax * 1.04);
  };

  const calculateOldRegime = (inc: number) => {
    const standardDeduction = 50000;
    const assumedDeductions = 150000; // 80C assumption
    const taxable = Math.max(0, inc - standardDeduction - assumedDeductions);
    if (taxable <= 250000) return 0;
    if (taxable <= 500000) return 0; // Section 87A rebate

    let tax = 0;
    if (taxable > 1000000) tax += (taxable - 1000000) * 0.30 + 112500;
    else if (taxable > 500000) tax += (taxable - 500000) * 0.20 + 12500;
    else if (taxable > 250000) tax += (taxable - 250000) * 0.05;

    return Math.round(tax * 1.04);
  };

  const newTax = useMemo(() => calculateNewRegime(income), [income]);
  const oldTax = useMemo(() => calculateOldRegime(income), [income]);
  const savings = Math.abs(oldTax - newTax);
  const bestRegime = newTax <= oldTax ? 'New Tax Regime' : 'Old Tax Regime';

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm max-w-md mx-auto font-sans text-slate-900">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
            <Calculator size={18} />
          </div>
          <div>
            <h3 className="font-extrabold text-sm text-slate-900">Income Tax Calculator AY 2025-26</h3>
            <p className="text-[10px] text-slate-400">New vs Old Tax Regime Comparison</p>
          </div>
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div>
          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
            Annual Gross Income (₹)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">₹</span>
            <input
              type="number"
              value={income || ''}
              onChange={e => setIncome(Number(e.target.value))}
              className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="1200000"
            />
          </div>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className={`p-3.5 rounded-xl border text-center ${newTax <= oldTax ? 'bg-emerald-50 border-emerald-300 ring-1 ring-emerald-400' : 'bg-slate-50 border-slate-200'}`}>
          <div className="text-[10px] font-bold uppercase text-emerald-800">New Regime (Default)</div>
          <div className="text-lg font-black text-slate-900 my-1">₹{newTax.toLocaleString('en-IN')}</div>
          <div className="text-[10px] text-slate-500">Standard Ded. ₹75,000</div>
        </div>

        <div className={`p-3.5 rounded-xl border text-center ${oldTax < newTax ? 'bg-emerald-50 border-emerald-300 ring-1 ring-emerald-400' : 'bg-slate-50 border-slate-200'}`}>
          <div className="text-[10px] font-bold uppercase text-slate-600">Old Regime</div>
          <div className="text-lg font-black text-slate-900 my-1">₹{oldTax.toLocaleString('en-IN')}</div>
          <div className="text-[10px] text-slate-500">Includes 80C Deductions</div>
        </div>
      </div>

      <div className="bg-blue-50/70 p-3 rounded-xl border border-blue-200/60 mb-4 text-center">
        <p className="text-xs text-blue-900 font-bold">
          Recommendation: Opt for <span className="underline">{bestRegime}</span> to save approximately <span className="text-emerald-700">₹{savings.toLocaleString('en-IN')}</span> in taxes.
        </p>
      </div>

      <a
        href="https://snassociatesandco.com/tools/income-tax-calculator"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm"
      >
        <span>View Full Detailed Slabs & Deductions</span>
        <ExternalLink size={13} />
      </a>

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

export default IncomeTaxCalculatorEmbed;
