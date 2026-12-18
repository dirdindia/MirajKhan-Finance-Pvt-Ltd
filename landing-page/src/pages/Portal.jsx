import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Lock,
  CheckCircle2,
  CreditCard,
  Clock,
  LogOut,
  ArrowRight,
  Upload,
  FileText,
} from 'lucide-react';

export default function Portal() {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loggedUser, setLoggedUser] = useState(null);
  const [emiPaid, setEmiPaid] = useState(false);

  const [loanForm, setLoanForm] = useState({
    loanType: 'Instant Personal Loan',
    amount: '200000',
    tenure: '24',
    pan: '',
    aadhaar: '',
    monthlyIncome: '45000',
    bankName: '',
    panFile: '',
    aadhaarFile: '',
  });

  const handleLogin = (e) => {
    e.preventDefault();
    const saved = localStorage.getItem('mkf_user');
    if (!saved) {
      setError('No account found. Please register first.');
      return;
    }
    const parsed = JSON.parse(saved);
    if (
      (parsed.userId === userId.trim() || parsed.email === userId.trim()) &&
      parsed.password === password
    ) {
      setLoggedUser(parsed);
      setError('');
    } else {
      setError('Invalid User ID or Password. Please try again.');
    }
  };

  const handleLoanSubmit = (e) => {
    e.preventDefault();
    const amt = Number(loanForm.amount) || 100000;
    const n = Number(loanForm.tenure) || 24;
    const r = 11.5 / 12 / 100;
    const emi = Math.round(
      (amt * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    );

    const updatedUser = {
      ...loggedUser,
      loan: {
        ...loanForm,
        emi,
        status: 'Under Verification (15-Min Fast Track)',
        appliedAt: new Date().toLocaleDateString('en-IN'),
      },
    };
    localStorage.setItem('mkf_user', JSON.stringify(updatedUser));
    setLoggedUser(updatedUser);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {!loggedUser ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto glass-panel rounded-3xl p-8 space-y-6"
        >
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="font-display text-2xl font-bold text-[var(--color-text-primary)]">
              User Panel Login
            </h1>
            <p className="text-xs text-[var(--color-text-muted)]">
              Login with your User ID &amp; Password to apply for a loan, upload
              documents, and track EMIs.
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                User ID or Email
              </label>
              <input
                type="text"
                required
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="e.g. MKF-123456"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-[var(--color-text-primary)] focus:outline-none focus:border-teal-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-[var(--color-text-primary)] focus:outline-none focus:border-teal-600"
              />
            </div>
            <button
              type="submit"
              className="w-full btn-gold py-3.5 text-sm inline-flex items-center justify-center gap-2"
            >
              Login to User Panel <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center text-xs text-[var(--color-text-muted)]">
            New user?{' '}
            <Link
              to="/apply"
              className="text-teal-700 font-semibold hover:underline"
            >
              Register / Create Account
            </Link>
          </p>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* User Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 glass-panel rounded-3xl p-6">
            <div>
              <p className="text-xs text-[var(--color-text-muted)]">
                Welcome, {loggedUser.fullName} ({loggedUser.mobile})
              </p>
              <h1 className="font-display text-2xl font-bold text-[var(--color-text-primary)]">
                User ID: {loggedUser.userId}
              </h1>
            </div>
            <button
              onClick={() => setLoggedUser(null)}
              className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>

          {!loggedUser.loan ? (
            /* Apply Loan + Upload Documents Form inside User Panel */
            <form
              onSubmit={handleLoanSubmit}
              className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6"
            >
              <div className="border-b border-slate-200 pb-3">
                <h2 className="font-display text-xl font-bold text-[var(--color-text-primary)]">
                  Apply for Loan &amp; Upload KYC Documents
                </h2>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Fill your loan details and upload PAN &amp; Aadhaar for 15-min
                  approval.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                    Loan Product
                  </label>
                  <select
                    value={loanForm.loanType}
                    onChange={(e) =>
                      setLoanForm({ ...loanForm, loanType: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-[var(--color-text-primary)]"
                  >
                    <option>Instant Personal Loan</option>
                    <option>MSME &amp; Business Loan</option>
                    <option>Salary Advance Loan</option>
                    <option>Home Renovation Loan</option>
                    <option>Two-Wheeler &amp; Auto Loan</option>
                    <option>Education &amp; Skill Loan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                    Required Amount (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    min={10000}
                    max={2500000}
                    value={loanForm.amount}
                    onChange={(e) =>
                      setLoanForm({ ...loanForm, amount: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-[var(--color-text-primary)]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                    Tenure (Months)
                  </label>
                  <select
                    value={loanForm.tenure}
                    onChange={(e) =>
                      setLoanForm({ ...loanForm, tenure: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-[var(--color-text-primary)]"
                  >
                    <option value="6">6 Months</option>
                    <option value="12">12 Months</option>
                    <option value="24">24 Months</option>
                    <option value="36">36 Months</option>
                    <option value="48">48 Months</option>
                    <option value="60">60 Months</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                    Bank Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. HDFC Bank / SBI"
                    value={loanForm.bankName}
                    onChange={(e) =>
                      setLoanForm({ ...loanForm, bankName: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-[var(--color-text-primary)]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                    PAN Number *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="ABCDE1234F"
                    value={loanForm.pan}
                    onChange={(e) =>
                      setLoanForm({ ...loanForm, pan: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 uppercase text-[var(--color-text-primary)]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                    Aadhaar Number *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="12-digit Aadhaar"
                    value={loanForm.aadhaar}
                    onChange={(e) =>
                      setLoanForm({ ...loanForm, aadhaar: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-[var(--color-text-primary)]"
                  />
                </div>

                {/* Document Upload */}
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                    Upload PAN Card (PDF/JPG) *
                  </label>
                  <label className="flex items-center gap-2 px-4 py-3 rounded-xl bg-teal-50/70 border border-dashed border-teal-400 text-xs font-semibold text-teal-800 cursor-pointer">
                    <Upload className="w-4 h-4" />
                    <span>{loanForm.panFile || 'Choose PAN File'}</span>
                    <input
                      type="file"
                      required
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                      onChange={(e) =>
                        setLoanForm({
                          ...loanForm,
                          panFile: e.target.files?.[0]?.name || '',
                        })
                      }
                    />
                  </label>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--color-text-secondary)] mb-1">
                    Upload Aadhaar Card (PDF/JPG) *
                  </label>
                  <label className="flex items-center gap-2 px-4 py-3 rounded-xl bg-teal-50/70 border border-dashed border-teal-400 text-xs font-semibold text-teal-800 cursor-pointer">
                    <Upload className="w-4 h-4" />
                    <span>{loanForm.aadhaarFile || 'Choose Aadhaar File'}</span>
                    <input
                      type="file"
                      required
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                      onChange={(e) =>
                        setLoanForm({
                          ...loanForm,
                          aadhaarFile: e.target.files?.[0]?.name || '',
                        })
                      }
                    />
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full btn-gold py-4 text-sm inline-flex items-center justify-center gap-2"
              >
                Submit Loan Application <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            /* Loan Status & EMI Dashboard */
            <>
              <div className="grid sm:grid-cols-3 gap-6">
                <div className="glass-panel rounded-2xl p-6 space-y-1">
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Loan Status
                  </p>
                  <p className="font-display font-bold text-teal-700 flex items-center gap-1.5">
                    <Clock className="w-4 h-4" /> {loggedUser.loan.status}
                  </p>
                </div>
                <div className="glass-panel rounded-2xl p-6 space-y-1">
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Loan Amount ({loggedUser.loan.tenure} Mos)
                  </p>
                  <p className="font-display text-2xl font-bold text-[var(--color-text-primary)]">
                    ₹{Number(loggedUser.loan.amount).toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="glass-panel rounded-2xl p-6 space-y-1">
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Monthly EMI
                  </p>
                  <p className="font-display text-2xl font-bold text-amber-600">
                    ₹{loggedUser.loan.emi.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-5 flex flex-wrap items-center gap-4 text-xs text-[var(--color-text-secondary)]">
                <span className="font-semibold flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-teal-700" /> Uploaded Docs:
                </span>
                <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
                  PAN: {loggedUser.loan.panFile || 'Verified'}
                </span>
                <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
                  Aadhaar: {loggedUser.loan.aadhaarFile || 'Verified'}
                </span>
              </div>

              <div className="glass-panel rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <h2 className="font-display text-xl font-bold text-[var(--color-text-primary)]">
                    Next EMI Payment
                  </h2>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    {emiPaid
                      ? 'Your current month EMI has been paid. Thank you!'
                      : `Pay ₹${loggedUser.loan.emi.toLocaleString('en-IN')} via UPI / NetBanking.`}
                  </p>
                </div>
                {emiPaid ? (
                  <span className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-teal-50 text-teal-700 font-bold text-sm border border-teal-200">
                    <CheckCircle2 className="w-5 h-5" /> EMI Paid
                  </span>
                ) : (
                  <button
                    onClick={() => setEmiPaid(true)}
                    className="btn-gold px-7 py-3.5 text-sm inline-flex items-center gap-2 shrink-0"
                  >
                    <CreditCard className="w-4 h-4" /> Pay EMI Now
                  </button>
                )}
              </div>
            </>
          )}
        </motion.div>
      )}
    </div>
  );
}
