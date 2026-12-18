import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import CurtainReveal from '../components/CurtainReveal';
import {
  User,
  Briefcase,
  Wallet,
  Home as HomeIcon,
  Car,
  GraduationCap,
  ArrowRight,
  Check,
} from 'lucide-react';

const products = [
  {
    title: 'Instant Personal Loan',
    limit: '₹25,000 – ₹10,00,000',
    rate: '10.50% p.a. onwards',
    tenure: '6 – 48 Months',
    icon: User,
    features: ['Zero collateral', '15-min approval', 'Minimal documentation'],
  },
  {
    title: 'MSME & Business Loan',
    limit: '₹1,00,000 – ₹25,00,000',
    rate: '11.25% p.a. onwards',
    tenure: '12 – 60 Months',
    icon: Briefcase,
    features: ['Working capital boost', 'GST-based fast track', 'Flexible repayment'],
  },
  {
    title: 'Salary Advance Loan',
    limit: '₹10,000 – ₹3,00,000',
    rate: '9.99% p.a. onwards',
    tenure: '3 – 12 Months',
    icon: Wallet,
    features: ['Same-day credit', 'No prepayment penalty', 'Digital e-Sign'],
  },
  {
    title: 'Home Renovation Loan',
    limit: '₹50,000 – ₹15,00,000',
    rate: '10.25% p.a. onwards',
    tenure: '12 – 60 Months',
    icon: HomeIcon,
    features: ['Upgrade your home', 'Low processing fee', 'Quick verification'],
  },
  {
    title: 'Two-Wheeler & Auto Loan',
    limit: '₹30,000 – ₹12,00,000',
    rate: '10.75% p.a. onwards',
    tenure: '12 – 48 Months',
    icon: Car,
    features: ['Up to 90% on-road funding', 'Instant dealer payout', 'Easy EMIs'],
  },
  {
    title: 'Education & Skill Loan',
    limit: '₹50,000 – ₹10,00,000',
    rate: '9.99% p.a. onwards',
    tenure: '12 – 60 Months',
    icon: GraduationCap,
    features: ['Courses & upskilling', 'Moratorium options', 'Parent co-applicant'],
  },
];

export default function Loans() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-gold-400)]">
          Our Loan Portfolio
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[var(--color-text-primary)]">
          Flexible Credit for Every Stage of Life
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          Choose the loan that fits your goals with transparent rates and zero
          hidden fees.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((item, idx) => {
          const Icon = item.icon;
          const dirs = ['top', 'bottom', 'left', 'right'];
          return (
            <CurtainReveal
              key={item.title}
              direction={dirs[idx % 4]}
              delay={(idx % 3) * 0.1}
              className="rounded-3xl"
            >
              <div className="glass-panel rounded-3xl p-7 flex flex-col justify-between hover:border-[var(--color-border-strong)] transition-colors h-full">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[var(--color-gold-500)]/15 border border-[var(--color-border-subtle)] flex items-center justify-center text-[var(--color-gold-400)] mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h2 className="font-display text-xl font-bold text-[var(--color-text-primary)] mb-2">
                  {item.title}
                </h2>
                <p className="text-sm font-semibold text-emerald-400 mb-4">
                  {item.limit}
                </p>

                <div className="grid grid-cols-2 gap-3 mb-5 p-3 rounded-2xl bg-slate-100/80 text-xs">
                  <div>
                    <span className="text-[var(--color-text-muted)] block">
                      Interest Rate
                    </span>
                    <span className="font-semibold text-[var(--color-text-primary)]">{item.rate}</span>
                  </div>
                  <div>
                    <span className="text-[var(--color-text-muted)] block">
                      Tenure
                    </span>
                    <span className="font-semibold text-[var(--color-text-primary)]">
                      {item.tenure}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 mb-6 text-sm text-[var(--color-text-secondary)]">
                  {item.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[var(--color-gold-400)] shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/apply"
                className="btn-gold py-3 text-center text-sm inline-flex items-center justify-center gap-2"
              >
                Apply Now <ArrowRight className="w-4 h-4" />
              </Link>
              </div>
            </CurtainReveal>
          );
        })}
      </div>
    </div>
  );
}
