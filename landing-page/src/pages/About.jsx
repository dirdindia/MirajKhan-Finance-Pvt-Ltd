import { motion } from 'framer-motion';
import { Shield, Target, Users } from 'lucide-react';
import logo from '../assets/logo.jpg';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-5"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-gold-400)]">
            About Miraj Khan Finance Pvt. Ltd.
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[var(--color-text-primary)] leading-tight">
            Built on <span className="text-gold-gradient">Trust, Finance & Growth</span>
          </h1>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            Miraj Khan Finance Pvt. Ltd. is a modern digital-first lending
            company committed to making credit accessible, fast, and
            transparent for salaried professionals, families, and small
            businesses across India.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 pt-4">
            {[
              { icon: Shield, title: '100% Transparent', sub: 'Zero hidden charges' },
              { icon: Target, title: '15-Min Approval', sub: 'Fast digital underwriting' },
              { icon: Users, title: '50,000+ Clients', sub: 'Trusted nationwide' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="glass-panel p-4 rounded-2xl space-y-1"
                >
                  <Icon className="w-5 h-5 text-[var(--color-gold-400)] mb-2" />
                  <p className="font-display font-bold text-[var(--color-text-primary)] text-sm">
                    {item.title}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {item.sub}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative"
        >
          <div className="glass-panel rounded-3xl p-4 border border-[var(--color-border-strong)]">
            <img
              src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1000&q=80"
              alt="Miraj Khan Finance Team"
              className="rounded-2xl w-full h-80 object-cover"
            />
            <div className="mt-4 flex items-center gap-4 p-3 rounded-2xl bg-slate-100/80">
              <img
                src={logo}
                alt="Logo"
                className="w-12 h-12 rounded-full border border-[var(--color-gold-500)]"
              />
              <div>
                <p className="font-display font-bold text-[var(--color-text-primary)]">
                  Miraj Khan Finance Pvt. Ltd.
                </p>
                <p className="text-xs text-[var(--color-gold-400)]">
                  Empowering Financial Freedom
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
