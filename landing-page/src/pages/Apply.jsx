import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  UserPlus,
  ArrowRight,
  CheckCircle2,
  Copy,
  Check,
  Lock,
} from 'lucide-react';

export default function Apply() {
  const navigate = useNavigate();
  const [registered, setRegistered] = useState(null);
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const userId = `MKF-${Math.floor(100000 + Math.random() * 900000)}`;
    const userRecord = {
      ...form,
      userId,
      loan: null,
      createdAt: new Date().toLocaleDateString('en-IN'),
    };
    localStorage.setItem('mkf_user', JSON.stringify(userRecord));
    setRegistered(userRecord);
  };

  const copyCredentials = () => {
    if (!registered) return;
    navigator.clipboard.writeText(
      `User ID: ${registered.userId}\nPassword: ${registered.password}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center mb-8 space-y-2">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-700">
          Step 1 • Create Your Account
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)]">
          Register for Instant Loan
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Sign up to get your User ID. Login to the User Panel to apply for a
          loan, upload KYC documents, and track EMIs.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel rounded-3xl p-6 sm:p-9"
      >
        {registered ? (
          <div className="text-center py-4 space-y-6">
            <CheckCircle2 className="w-16 h-16 text-teal-600 mx-auto" />
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-bold text-[var(--color-text-primary)]">
                Account Created Successfully!
              </h2>
              <p className="text-xs text-[var(--color-text-secondary)]">
                Save your User ID & Password, then login to apply for your loan.
              </p>
            </div>

            <div className="bg-teal-50/80 border border-teal-200 rounded-2xl p-5 text-left space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-[var(--color-text-muted)]">User ID</span>
                <span className="font-display font-bold text-teal-800">
                  {registered.userId}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[var(--color-text-muted)]">Password</span>
                <span className="font-display font-bold text-[var(--color-text-primary)]">
                  {registered.password}
                </span>
              </div>
              <button
                type="button"
                onClick={copyCredentials}
                className="w-full py-2.5 rounded-xl bg-white border border-teal-200 text-xs font-semibold text-teal-800 inline-flex items-center justify-center gap-2 hover:bg-teal-50 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-teal-600" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" /> Copy ID &amp; Password
                  </>
                )}
              </button>
            </div>

            <button
              onClick={() => navigate('/portal')}
              className="w-full btn-gold py-3.5 text-sm inline-flex items-center justify-center gap-2"
            >
              Login to User Panel &amp; Apply Loan{' '}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                Full Name (as per PAN) *
              </label>
              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                type="text"
                required
                placeholder="e.g. Rahul Sharma"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-[var(--color-text-primary)] focus:outline-none focus:border-teal-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                Mobile Number *
              </label>
              <input
                name="mobile"
                value={form.mobile}
                onChange={handleChange}
                type="tel"
                required
                placeholder="10-digit mobile number"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-[var(--color-text-primary)] focus:outline-none focus:border-teal-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                Email Address *
              </label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-[var(--color-text-primary)] focus:outline-none focus:border-teal-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                Create Password *
              </label>
              <input
                name="password"
                value={form.password}
                onChange={handleChange}
                type="password"
                required
                minLength={6}
                placeholder="Minimum 6 characters"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-[var(--color-text-primary)] focus:outline-none focus:border-teal-600"
              />
            </div>

            <button
              type="submit"
              className="w-full btn-gold py-4 text-sm inline-flex items-center justify-center gap-2 mt-2"
            >
              <UserPlus className="w-4 h-4" /> Register &amp; Generate User ID
            </button>

            <p className="text-center text-xs text-[var(--color-text-muted)] pt-2">
              Already registered?{' '}
              <Link
                to="/portal"
                className="text-teal-700 font-semibold hover:underline inline-flex items-center gap-1"
              >
                <Lock className="w-3 h-3" /> Login to User Panel
              </Link>
            </p>
          </form>
        )}
      </motion.div>
    </div>
  );
}
