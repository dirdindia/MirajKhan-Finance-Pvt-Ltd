import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calculator as CalcIcon, TrendingUp, ArrowRight } from 'lucide-react';

export default function Calculator() {
  const [activeTab, setActiveTab] = useState('emi'); // 'emi' | 'compound'

  // EMI Calculator State
  const [amount, setAmount] = useState(100000);
  const [rateMode, setRateMode] = useState('pa'); // 'pa' | 'pm'
  const [rateInput, setRateInput] = useState(10); // 10% p.a. or 1% p.m.
  const [tenureMode, setTenureMode] = useState('months'); // 'months' | 'years'
  const [tenureInput, setTenureInput] = useState(12);

  // Compound Interest Calculator State
  const [ciPrincipal, setCiPrincipal] = useState(100000);
  const [ciRateMode, setCiRateMode] = useState('pa'); // 'pa' | 'pm'
  const [ciRate, setCiRate] = useState(12);
  const [ciTimeMode, setCiTimeMode] = useState('years'); // 'years' | 'months'
  const [ciTime, setCiTime] = useState(3);
  const [ciFreq, setCiFreq] = useState(12); // 12=Monthly, 4=Quarterly, 2=Half-Yearly, 1=Yearly

  const emiStats = useMemo(() => {
    const annualRate = rateMode === 'pa' ? rateInput : rateInput * 12;
    const r = annualRate / 12 / 100;
    const n = tenureMode === 'months' ? tenureInput : tenureInput * 12;

    const emiExact =
      r === 0
        ? amount / n
        : (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = emiExact * n;
    const interest = total - amount;
    const pct = Math.round((amount / total) * 100);

    return {
      emi: Math.round(emiExact),
      totalInterest: Math.round(interest),
      totalPayable: Math.round(total),
      principalPct: pct,
      monthsCount: n,
      annualRate: annualRate.toFixed(2),
    };
  }, [amount, rateMode, rateInput, tenureMode, tenureInput]);

  const ciStats = useMemo(() => {
    const annualRate = ciRateMode === 'pa' ? ciRate : ciRate * 12;
    const years = ciTimeMode === 'years' ? ciTime : ciTime / 12;
    const r = annualRate / 100;
    const maturity =
      ciPrincipal * Math.pow(1 + r / ciFreq, ciFreq * years);
    const interest = maturity - ciPrincipal;
    const principalPct = Math.round((ciPrincipal / maturity) * 100);

    return {
      maturity: Math.round(maturity),
      interest: Math.round(interest),
      principalPct,
      annualRate: annualRate.toFixed(2),
    };
  }, [ciPrincipal, ciRateMode, ciRate, ciTimeMode, ciTime, ciFreq]);

  const formatINR = (val) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-xs font-bold text-teal-800">
          <CalcIcon className="w-4 h-4 text-teal-700" /> Smart Financial
          Calculators
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[var(--color-text-primary)]">
          EMI &amp; Compound Interest
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Switch between Reducing-Balance Loan EMI (Per Annum / Per Month) and
          Compound Interest growth.
        </p>

        {/* Mode Switcher */}
        <div className="inline-flex p-1.5 rounded-full bg-slate-100 border border-slate-200 mt-4">
          <button
            onClick={() => setActiveTab('emi')}
            className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'emi'
                ? 'bg-teal-700 text-white shadow'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Loan EMI Calculator
          </button>
          <button
            onClick={() => setActiveTab('compound')}
            className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all inline-flex items-center gap-1.5 ${
              activeTab === 'compound'
                ? 'bg-teal-700 text-white shadow'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <TrendingUp className="w-4 h-4" /> Compound Interest
          </button>
        </div>
      </div>

      {activeTab === 'emi' ? (
        <motion.div
          key="emi"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid lg:grid-cols-12 gap-8 glass-panel rounded-3xl p-6 sm:p-10"
        >
          {/* Sliders */}
          <div className="lg:col-span-7 space-y-7">
            {/* Loan Amount */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-semibold text-[var(--color-text-primary)]">
                  Loan Amount (₹)
                </label>
                <input
                  type="number"
                  min={1000}
                  max={10000000}
                  value={amount}
                  onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
                  className="w-36 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-right font-display font-bold text-teal-700 focus:outline-none focus:border-teal-600"
                />
              </div>
              <input
                type="range"
                min={10000}
                max={2500000}
                step={10000}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full accent-teal-700 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-[var(--color-text-muted)] mt-1">
                <span>₹10,000</span>
                <span>₹25,00,000</span>
              </div>
            </div>

            {/* Interest Rate with p.a. / p.m. Toggle */}
            <div>
              <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <label className="text-sm font-semibold text-[var(--color-text-primary)]">
                    Interest Rate
                  </label>
                  <div className="inline-flex rounded-full bg-slate-100 p-0.5 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => {
                        setRateMode('pa');
                        setRateInput(10);
                      }}
                      className={`px-2.5 py-1 rounded-full ${
                        rateMode === 'pa'
                          ? 'bg-teal-700 text-white'
                          : 'text-slate-600'
                      }`}
                    >
                      Per Annum
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRateMode('pm');
                        setRateInput(1);
                      }}
                      className={`px-2.5 py-1 rounded-full ${
                        rateMode === 'pm'
                          ? 'bg-teal-700 text-white'
                          : 'text-slate-600'
                      }`}
                    >
                      Per Month
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min={0.1}
                    max={100}
                    step={0.1}
                    value={rateInput}
                    onChange={(e) =>
                      setRateInput(Math.max(0, Number(e.target.value)))
                    }
                    className="w-20 px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-right font-display font-bold text-teal-700 focus:outline-none focus:border-teal-600"
                  />
                  <span className="text-xs font-bold text-teal-700">
                    % {rateMode === 'pa' ? 'p.a.' : 'p.m.'}
                  </span>
                </div>
              </div>
              <input
                type="range"
                min={rateMode === 'pa' ? 8.5 : 0.5}
                max={24}
                step={rateMode === 'pa' ? 0.25 : 0.25}
                value={rateInput}
                onChange={(e) => setRateInput(Number(e.target.value))}
                className="w-full accent-teal-700 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-[var(--color-text-muted)] mt-1">
                <span>{rateMode === 'pa' ? '8.5% p.a.' : '0.5% p.m.'}</span>
                <span>
                  Effective: {emiStats.annualRate}% p.a. (Reducing Balance)
                </span>
                <span>{rateMode === 'pa' ? '24% p.a.' : '24% p.m.'}</span>
              </div>
            </div>

            {/* Tenure with Months / Years Toggle */}
            <div>
              <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <label className="text-sm font-semibold text-[var(--color-text-primary)]">
                    Loan Tenure
                  </label>
                  <div className="inline-flex rounded-full bg-slate-100 p-0.5 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => {
                        setTenureMode('months');
                        setTenureInput(12);
                      }}
                      className={`px-2.5 py-1 rounded-full ${
                        tenureMode === 'months'
                          ? 'bg-teal-700 text-white'
                          : 'text-slate-600'
                      }`}
                    >
                      Months
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTenureMode('years');
                        setTenureInput(2);
                      }}
                      className={`px-2.5 py-1 rounded-full ${
                        tenureMode === 'years'
                          ? 'bg-teal-700 text-white'
                          : 'text-slate-600'
                      }`}
                    >
                      Years
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min={1}
                    max={360}
                    value={tenureInput}
                    onChange={(e) =>
                      setTenureInput(Math.max(1, Number(e.target.value)))
                    }
                    className="w-20 px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-right font-display font-bold text-teal-700 focus:outline-none focus:border-teal-600"
                  />
                  <span className="text-xs font-bold text-teal-700">
                    {tenureMode === 'months' ? 'Mos' : 'Yrs'}
                  </span>
                </div>
              </div>
              <input
                type="range"
                min={tenureMode === 'months' ? 3 : 1}
                max={tenureMode === 'months' ? 60 : 5}
                step={tenureMode === 'months' ? 3 : 1}
                value={tenureInput}
                onChange={(e) => setTenureInput(Number(e.target.value))}
                className="w-full accent-teal-700 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-[var(--color-text-muted)] mt-1">
                <span>{tenureMode === 'months' ? '3 Months' : '1 Year'}</span>
                <span>{tenureMode === 'months' ? '60 Months' : '5 Years'}</span>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-5 bg-[#FAF8F5] rounded-2xl p-6 sm:p-8 border border-slate-200 flex flex-col justify-between space-y-6">
            <div>
              <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)] mb-1">
                Estimated Monthly EMI ({emiStats.monthsCount} Mos)
              </p>
              <p className="font-display text-4xl font-extrabold text-teal-700">
                {formatINR(emiStats.emi)}
              </p>
            </div>

            <div>
              <div className="h-3 w-full rounded-full bg-slate-200 overflow-hidden flex">
                <div
                  style={{ width: `${emiStats.principalPct}%` }}
                  className="bg-teal-600 h-full transition-all duration-300"
                />
                <div
                  style={{ width: `${100 - emiStats.principalPct}%` }}
                  className="bg-amber-500 h-full transition-all duration-300"
                />
              </div>
              <div className="flex justify-between text-xs mt-2 text-[var(--color-text-muted)]">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-600" />
                  Principal ({emiStats.principalPct}%)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  Interest ({100 - emiStats.principalPct}%)
                </span>
              </div>
            </div>

            <div className="space-y-3 text-sm border-t border-slate-200 pt-4">
              <div className="flex justify-between">
                <span className="text-[var(--color-text-muted)]">Principal</span>
                <span className="font-semibold text-[var(--color-text-primary)]">
                  {formatINR(amount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-text-muted)]">
                  Total Interest
                </span>
                <span className="font-semibold text-amber-600">
                  {formatINR(emiStats.totalInterest)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold pt-2 border-t border-slate-200">
                <span className="text-[var(--color-text-primary)]">
                  Total Payable
                </span>
                <span className="text-[var(--color-text-primary)]">
                  {formatINR(emiStats.totalPayable)}
                </span>
              </div>
            </div>

            <Link
              to="/apply"
              className="btn-gold py-3.5 text-center text-sm inline-flex items-center justify-center gap-2"
            >
              Register &amp; Apply <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      ) : (
        /* Compound Interest Calculator */
        <motion.div
          key="compound"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid lg:grid-cols-12 gap-8 glass-panel rounded-3xl p-6 sm:p-10"
        >
          <div className="lg:col-span-7 space-y-7">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-semibold text-[var(--color-text-primary)]">
                  Principal Amount (₹)
                </label>
                <input
                  type="number"
                  min={1000}
                  max={10000000}
                  value={ciPrincipal}
                  onChange={(e) =>
                    setCiPrincipal(Math.max(0, Number(e.target.value)))
                  }
                  className="w-36 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-right font-display font-bold text-teal-700 focus:outline-none focus:border-teal-600"
                />
              </div>
              <input
                type="range"
                min={10000}
                max={2500000}
                step={10000}
                value={ciPrincipal}
                onChange={(e) => setCiPrincipal(Number(e.target.value))}
                className="w-full accent-teal-700 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <label className="text-sm font-semibold text-[var(--color-text-primary)]">
                    Interest Rate
                  </label>
                  <div className="inline-flex rounded-full bg-slate-100 p-0.5 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => {
                        setCiRateMode('pa');
                        setCiRate(12);
                      }}
                      className={`px-2.5 py-1 rounded-full ${
                        ciRateMode === 'pa'
                          ? 'bg-teal-700 text-white'
                          : 'text-slate-600'
                      }`}
                    >
                      Per Annum
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCiRateMode('pm');
                        setCiRate(1);
                      }}
                      className={`px-2.5 py-1 rounded-full ${
                        ciRateMode === 'pm'
                          ? 'bg-teal-700 text-white'
                          : 'text-slate-600'
                      }`}
                    >
                      Per Month
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min={0.1}
                    max={100}
                    step={0.1}
                    value={ciRate}
                    onChange={(e) =>
                      setCiRate(Math.max(0, Number(e.target.value)))
                    }
                    className="w-20 px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-right font-display font-bold text-teal-700 focus:outline-none focus:border-teal-600"
                  />
                  <span className="text-xs font-bold text-teal-700">
                    % {ciRateMode === 'pa' ? 'p.a.' : 'p.m.'}
                  </span>
                </div>
              </div>
              <input
                type="range"
                min={ciRateMode === 'pa' ? 5 : 0.5}
                max={24}
                step={ciRateMode === 'pa' ? 0.5 : 0.25}
                value={ciRate}
                onChange={(e) => setCiRate(Number(e.target.value))}
                className="w-full accent-teal-700 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <label className="text-sm font-semibold text-[var(--color-text-primary)]">
                    Time Period
                  </label>
                  <div className="inline-flex rounded-full bg-slate-100 p-0.5 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => {
                        setCiTimeMode('years');
                        setCiTime(3);
                      }}
                      className={`px-2.5 py-1 rounded-full ${
                        ciTimeMode === 'years'
                          ? 'bg-teal-700 text-white'
                          : 'text-slate-600'
                      }`}
                    >
                      Years
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCiTimeMode('months');
                        setCiTime(12);
                      }}
                      className={`px-2.5 py-1 rounded-full ${
                        ciTimeMode === 'months'
                          ? 'bg-teal-700 text-white'
                          : 'text-slate-600'
                      }`}
                    >
                      Months
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    min={1}
                    max={360}
                    value={ciTime}
                    onChange={(e) =>
                      setCiTime(Math.max(1, Number(e.target.value)))
                    }
                    className="w-20 px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 text-right font-display font-bold text-teal-700 focus:outline-none focus:border-teal-600"
                  />
                  <span className="text-xs font-bold text-teal-700">
                    {ciTimeMode === 'years' ? 'Yrs' : 'Mos'}
                  </span>
                </div>
              </div>
              <input
                type="range"
                min={ciTimeMode === 'years' ? 1 : 3}
                max={ciTimeMode === 'years' ? 15 : 60}
                step={ciTimeMode === 'years' ? 1 : 3}
                value={ciTime}
                onChange={(e) => setCiTime(Number(e.target.value))}
                className="w-full accent-teal-700 cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[var(--color-text-primary)] mb-2">
                Compounding Frequency
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { label: 'Monthly', val: 12 },
                  { label: 'Quarterly', val: 4 },
                  { label: 'Half-Yearly', val: 2 },
                  { label: 'Yearly', val: 1 },
                ].map((f) => (
                  <button
                    key={f.label}
                    type="button"
                    onClick={() => setCiFreq(f.val)}
                    className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                      ciFreq === f.val
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FAF8F5] rounded-2xl p-6 sm:p-8 border border-slate-200 flex flex-col justify-between space-y-6">
            <div>
              <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)] mb-1">
                Total Maturity Amount
              </p>
              <p className="font-display text-4xl font-extrabold text-teal-700">
                {formatINR(ciStats.maturity)}
              </p>
            </div>

            <div className="space-y-3 text-sm border-t border-slate-200 pt-4">
              <div className="flex justify-between">
                <span className="text-[var(--color-text-muted)]">
                  Principal Amount
                </span>
                <span className="font-semibold text-[var(--color-text-primary)]">
                  {formatINR(ciPrincipal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-text-muted)]">
                  Compound Interest
                </span>
                <span className="font-semibold text-amber-600">
                  {formatINR(ciStats.interest)}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold pt-2 border-t border-slate-200">
                <span className="text-[var(--color-text-primary)]">
                  Total Value
                </span>
                <span className="text-[var(--color-text-primary)]">
                  {formatINR(ciStats.maturity)}
                </span>
              </div>
            </div>

            <Link
              to="/apply"
              className="btn-gold py-3.5 text-center text-sm inline-flex items-center justify-center gap-2"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  );
}
