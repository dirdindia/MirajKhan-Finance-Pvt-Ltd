import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calculator as CalcIcon, ArrowRight } from 'lucide-react';

export default function Calculator() {
  const [amount, setAmount] = useState(250000);
  const [rate, setRate] = useState(11.5);
  const [months, setMonths] = useState(24);

  const { emi, totalInterest, totalPayable, principalPct } = useMemo(() => {
    const r = rate / 12 / 100;
    const n = months;
    const emiVal =
      r === 0
        ? amount / n
        : (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = emiVal * n;
    const interest = total - amount;
    const pct = Math.round((amount / total) * 100);
    return {
      emi: Math.round(emiVal),
      totalInterest: Math.round(interest),
      totalPayable: Math.round(total),
      principalPct: pct,
    };
  }, [amount, rate, months]);

  const formatINR = (val) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-semibold text-[var(--color-gold-400)]">
          <CalcIcon className="w-4 h-4" /> Smart EMI Planner
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[var(--color-text-primary)]">
          Loan EMI Calculator
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          Adjust loan amount, interest rate, and tenure to plan your monthly
          repayment.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid lg:grid-cols-12 gap-8 glass-panel rounded-3xl p-6 sm:p-10"
      >
        {/* Sliders */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-semibold text-[var(--color-text-primary)]">
                Loan Amount
              </label>
              <span className="font-display font-bold text-[var(--color-gold-400)]">
                {formatINR(amount)}
              </span>
            </div>
            <input
              type="range"
              min={10000}
              max={2500000}
              step={10000}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full accent-[#d4af37] cursor-pointer"
            />
            <div className="flex justify-between text-xs text-[var(--color-text-muted)] mt-1">
              <span>₹10,000</span>
              <span>₹25,00,000</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-semibold text-[var(--color-text-primary)]">
                Interest Rate (p.a.)
              </label>
              <span className="font-display font-bold text-[var(--color-gold-400)]">
                {rate}%
              </span>
            </div>
            <input
              type="range"
              min={8.5}
              max={24}
              step={0.25}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full accent-[#d4af37] cursor-pointer"
            />
            <div className="flex justify-between text-xs text-[var(--color-text-muted)] mt-1">
              <span>8.5%</span>
              <span>24%</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-semibold text-[var(--color-text-primary)]">
                Loan Tenure
              </label>
              <span className="font-display font-bold text-[var(--color-gold-400)]">
                {months} Months
              </span>
            </div>
            <input
              type="range"
              min={3}
              max={60}
              step={3}
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
              className="w-full accent-[#d4af37] cursor-pointer"
            />
            <div className="flex justify-between text-xs text-[var(--color-text-muted)] mt-1">
              <span>3 Months</span>
              <span>60 Months</span>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-6 sm:p-8 border border-[var(--color-border-subtle)] flex flex-col justify-between space-y-6">
          <div>
            <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)] mb-1">
              Estimated Monthly EMI
            </p>
            <p className="font-display text-4xl font-extrabold text-gold-gradient">
              {formatINR(emi)}
            </p>
          </div>

          {/* Visual Ratio Bar */}
          <div>
            <div className="h-3 w-full rounded-full bg-white/10 overflow-hidden flex">
              <div
                style={{ width: `${principalPct}%` }}
                className="bg-emerald-400 h-full transition-all duration-300"
              />
              <div
                style={{ width: `${100 - principalPct}%` }}
                className="bg-[var(--color-gold-500)] h-full transition-all duration-300"
              />
            </div>
            <div className="flex justify-between text-xs mt-2 text-[var(--color-text-muted)]">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                Principal ({principalPct}%)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-gold-500)]" />
                Interest ({100 - principalPct}%)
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
              <span className="font-semibold text-[var(--color-gold-400)]">
                {formatINR(totalInterest)}
              </span>
            </div>
            <div className="flex justify-between text-base font-bold pt-2 border-t border-slate-200">
              <span className="text-[var(--color-text-primary)]">Total Payable</span>
              <span className="text-[var(--color-text-primary)]">{formatINR(totalPayable)}</span>
            </div>
          </div>

          <Link
            to="/apply"
            className="btn-gold py-3.5 text-center text-sm inline-flex items-center justify-center gap-2"
          >
            Apply with This Plan <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
