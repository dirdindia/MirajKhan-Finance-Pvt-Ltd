import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How fast can I get a loan from Miraj Khan Finance Pvt. Ltd.?',
    a: 'Once your digital KYC is completed, our automated system approves eligible applications in minutes, and funds are disbursed directly to your bank account within 15 minutes.',
  },
  {
    q: 'What documents are required to apply?',
    a: 'You only need your PAN card, Aadhaar card for e-KYC, and your last 3 months bank statement or salary slip.',
  },
  {
    q: 'Is any collateral or security deposit required?',
    a: 'No. All our personal loans, salary advance loans, and MSME business loans up to ₹25 Lakhs are 100% unsecured and require zero collateral.',
  },
  {
    q: 'Can I foreclose or prepay my loan early?',
    a: 'Yes! You can prepay or foreclose your loan anytime after 3 EMIs with minimal or zero foreclosure charges depending on your plan.',
  },
  {
    q: 'How can I contact customer support?',
    a: 'You can call us directly at 9734192044 or email us at mirajkhankingkhan@gmail.com (Mon–Sat, 9 AM to 8 PM).',
  },
];

export default function FAQs() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center mb-12 space-y-3">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-gold-400)]">
          Got Questions?
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[var(--color-text-primary)]">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="space-y-4">
        {faqs.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.q}
              className="glass-panel rounded-2xl overflow-hidden border border-[var(--color-border-subtle)]"
            >
              <button
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
              >
                <span className="font-display font-semibold text-[var(--color-text-primary)] text-base sm:text-lg">
                  {item.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[var(--color-gold-400)] shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
