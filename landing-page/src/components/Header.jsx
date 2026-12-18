import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, Phone } from 'lucide-react';
import logo from '../assets/logo.jpg';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Loans', path: '/loans' },
  { name: 'EMI Calculator', path: '/calculator' },
  { name: 'How It Works', path: '/how-it-works' },
  { name: 'About Us', path: '/about' },
  { name: 'FAQs', path: '/faqs' },
  { name: 'Contact', path: '/contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const useLightText = false;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-panel shadow-lg py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[var(--color-gold-500)] shadow-md group-hover:scale-105 transition-transform">
            <img
              src={logo}
              alt="Miraj Khan Finance Pvt. Ltd."
              className="w-full h-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <span
              className={`font-display font-bold text-base sm:text-lg tracking-wide block transition-colors ${
                useLightText ? 'text-white' : 'text-[var(--color-text-primary)]'
              }`}
            >
              MIRAJ KHAN
            </span>
            <span
              className={`text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase block transition-colors ${
                useLightText ? 'text-[#e8edb8]' : 'text-[var(--color-gold-500)]'
              }`}
            >
              Finance Pvt. Ltd.
            </span>
          </div>
        </Link>

        {/* Desktop Navigation (7 Menus) */}
        <nav
          className={`hidden lg:flex items-center gap-1 px-2 py-1 rounded-full transition-all ${
            useLightText
              ? 'bg-white/10 backdrop-blur-md border border-white/15'
              : ''
          }`}
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative px-3.5 py-2 text-sm font-medium transition-colors rounded-full ${
                  isActive
                    ? useLightText
                      ? 'text-[#e8edb8] font-semibold'
                      : 'text-[var(--color-gold-500)] font-semibold'
                    : useLightText
                    ? 'text-white/85 hover:text-white'
                    : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/5 border border-[var(--color-border-subtle)] -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:9734192044"
            className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${
              useLightText
                ? 'text-white/90 hover:text-[#e8edb8]'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-gold-400)]'
            }`}
          >
            <Phone
              className={`w-3.5 h-3.5 ${
                useLightText ? 'text-[#e8edb8]' : 'text-[var(--color-gold-400)]'
              }`}
            />
            9734192044
          </a>
          <Link
            to="/apply"
            className="btn-gold px-5 py-2.5 text-sm inline-flex items-center gap-2"
          >
            Register / Login
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-xl glass-panel text-[var(--color-text-primary)] hover:text-[var(--color-gold-500)] transition-colors"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-panel border-t border-[var(--color-border-subtle)] mt-2 mx-4 rounded-2xl overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-1">
              {navLinks.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[var(--color-gold-500)]/15 text-[var(--color-gold-400)] border border-[var(--color-border-subtle)]'
                        : 'text-[var(--color-text-secondary)] hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
              <Link
                to="/apply"
                className="btn-gold mt-3 py-3 text-center text-sm inline-flex items-center justify-center gap-2"
              >
                Apply for Instant Loan
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
