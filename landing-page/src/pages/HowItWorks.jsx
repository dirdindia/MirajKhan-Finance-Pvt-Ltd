import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileCheck2, Cpu, Banknote, ArrowRight } from 'lucide-react';

const steps = [
  {
    step: '01',
    title: '2-Minute Digital KYC',
    desc: 'Enter your basic details, PAN, and Aadhaar. No physical paperwork or branch visits required.',
    icon: FileCheck2,
  },
  {
    step: '02',
    title: 'Instant Credit Assessment',
    desc: 'Our smart underwriting engine evaluates your profile in seconds and shows your exact loan limit.',
    icon: Cpu,
  },
  {
    step: '03',
    title: 'Direct Bank Disbursal',
    desc: 'e-Sign your agreement and receive funds directly in your bank account within 15 minutes.',
    icon: Banknote,
  },
];

export default function HowItWorks() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-gold-400)]">
          Simple 3-Step Process
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[var(--color-text-primary)]">
          From Application to Bank Account in 15 Minutes
        </h1>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {steps.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="glass-panel rounded-3xl p-8 relative overflow-hidden"
            >
              <span className="font-display text-6xl font-extrabold text-[var(--color-text-primary)]/5 absolute top-4 right-6">
                {s.step}
              </span>
              <div className="w-14 h-14 rounded-2xl bg-[var(--color-gold-500)]/15 border border-[var(--color-border-subtle)] flex items-center justify-center text-[var(--color-gold-400)] mb-6">
                <Icon className="w-7 h-7" />
              </div>
              <h2 className="font-display text-xl font-bold text-[var(--color-text-primary)] mb-3">
                {s.title}
              </h2>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                {s.desc}
              </p>
            </motion.div>
          );
        })}
      </div>

      <div className="text-center">
        <Link
          to="/apply"
          className="btn-gold px-8 py-4 text-sm sm:text-base inline-flex items-center gap-2"
        >
          Start Your 2-Minute Application <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
