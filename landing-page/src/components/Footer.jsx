import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ShieldCheck, ArrowUpRight } from 'lucide-react';
import logo from '../assets/logo.jpg';

export default function Footer() {
  return (
    <footer
      className="relative border-t border-slate-200 text-[var(--color-text-secondary)] overflow-hidden"
      style={{
        backgroundColor: '#f1f5f9',
        backgroundImage:
          'radial-gradient(rgba(79, 70, 229, 0.14) 1px, transparent 1px)',
        backgroundSize: '22px 22px',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="Miraj Khan Finance Pvt. Ltd."
                className="w-12 h-12 rounded-full border-2 border-indigo-600 object-cover shadow-sm"
              />
              <div>
                <h3 className="font-display font-bold text-[var(--color-text-primary)] text-lg">
                  MIRAJ KHAN
                </h3>
                <p className="text-xs tracking-[0.18em] text-indigo-600 font-semibold uppercase">
                  Finance Pvt. Ltd.
                </p>
              </div>
            </div>
            <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
              Trust • Finance • Growth. Fast, transparent, and paperless digital
              loans designed to empower individuals and businesses across India.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              256-Bit Bank-Grade Security
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-[var(--color-text-primary)] mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'Loan Products', to: '/loans' },
                { label: 'EMI Calculator', to: '/calculator' },
                { label: 'How It Works', to: '/how-it-works' },
                { label: 'About Us', to: '/about' },
                { label: 'FAQs', to: '/faqs' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-indigo-600 transition-colors inline-flex items-center gap-1 font-medium"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Loan Offerings */}
          <div>
            <h4 className="font-display font-bold text-[var(--color-text-primary)] mb-4">
              Loan Solutions
            </h4>
            <ul className="space-y-2.5 text-sm text-[var(--color-text-muted)]">
              <li>Instant Personal Loan</li>
              <li>MSME & Business Loan</li>
              <li>Salary Advance Loan</li>
              <li>Home Renovation Loan</li>
              <li>Two-Wheeler & Auto Loan</li>
              <li>Education & Skill Loan</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-bold text-[var(--color-text-primary)] mb-4">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:mirajkhankingkhan@gmail.com"
                  className="flex items-start gap-2.5 hover:text-indigo-600 transition-colors break-all font-medium"
                >
                  <Mail className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>mirajkhankingkhan@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:9734192044"
                  className="flex items-center gap-2.5 hover:text-indigo-600 transition-colors font-medium"
                >
                  <Phone className="w-4 h-4 text-indigo-600 shrink-0" />
                  <span>+91 9734192044</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[var(--color-text-muted)]">
                <MapPin className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <span>Digital Lending Desk, India (Mon–Sat, 9 AM – 8 PM)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-300/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--color-text-muted)]">
          <p>
            © {new Date().getFullYear()} Miraj Khan Finance Pvt. Ltd. All rights
            reserved.
          </p>
          <p className="font-medium text-indigo-700">
            Built with Trust • Finance • Growth
          </p>
        </div>
      </div>
    </footer>
  );
}
