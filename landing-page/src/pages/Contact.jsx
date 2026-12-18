import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-gold-400)]">
          24/7 Loan Support
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[var(--color-text-primary)]">
          Contact Miraj Khan Finance
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          Have a question about eligibility, EMIs, or your active loan? Reach
          out directly.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-5">
          <a
            href="tel:9734192044"
            className="glass-panel p-6 rounded-3xl flex items-center gap-4 hover:border-[var(--color-border-strong)] transition-colors"
          >
            <div className="w-12 h-12 rounded-2xl bg-[var(--color-gold-500)]/15 flex items-center justify-center text-[var(--color-gold-400)]">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-[var(--color-text-muted)]">Call Us</p>
              <p className="font-display font-bold text-[var(--color-text-primary)] text-lg">
                +91 9734192044
              </p>
            </div>
          </a>

          <a
            href="mailto:mirajkhankingkhan@gmail.com"
            className="glass-panel p-6 rounded-3xl flex items-center gap-4 hover:border-[var(--color-border-strong)] transition-colors"
          >
            <div className="w-12 h-12 rounded-2xl bg-[var(--color-gold-500)]/15 flex items-center justify-center text-[var(--color-gold-400)]">
              <Mail className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-[var(--color-text-muted)]">Email Us</p>
              <p className="font-display font-bold text-[var(--color-text-primary)] text-base sm:text-lg truncate">
                mirajkhankingkhan@gmail.com
              </p>
            </div>
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-7 glass-panel rounded-3xl p-8"
        >
          {sent ? (
            <div className="text-center py-10 space-y-4">
              <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
              <h2 className="font-display text-2xl font-bold text-[var(--color-text-primary)]">
                Request Received!
              </h2>
              <p className="text-sm text-[var(--color-text-secondary)]">
                Our loan advisor will call you back shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-100/80 border border-slate-200 text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-gold-400)]"
                />
                <input
                  type="tel"
                  required
                  placeholder="Mobile Number"
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-100/80 border border-slate-200 text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-gold-400)]"
                />
              </div>
              <input
                type="email"
                required
                placeholder="Email Address"
                className="w-full px-4 py-3.5 rounded-xl bg-slate-100/80 border border-slate-200 text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-gold-400)]"
              />
              <textarea
                rows={4}
                required
                placeholder="How can we help you?"
                className="w-full px-4 py-3.5 rounded-xl bg-slate-100/80 border border-slate-200 text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-gold-400)]"
              />
              <button
                type="submit"
                className="btn-gold px-8 py-3.5 text-sm inline-flex items-center gap-2"
              >
                Send Message <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
