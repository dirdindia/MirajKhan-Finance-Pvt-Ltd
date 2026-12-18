import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CurtainReveal from '../components/CurtainReveal';
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Percent,
  CheckCircle2,
  Smartphone,
  TrendingUp,
  Clock,
  Award,
  Star,
  Sparkles,
  Lock,
  Check,
  X,
} from 'lucide-react';
import logo from '../assets/logo.jpg';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stats = [
  { label: 'Disbursed Within', target: 15, suffix: ' Mins', decimals: 0, icon: Clock },
  { label: 'Interest Starting', target: 9.99, suffix: '% p.a.', decimals: 2, icon: Percent },
  { label: 'Happy Borrowers', target: 50000, suffix: '+', decimals: 0, icon: Award },
  { label: 'Paperless KYC', target: 100, suffix: '% Digital', decimals: 0, icon: Smartphone },
];

function AnimatedCounter({ target, suffix = '', decimals = 0 }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  useEffect(() => {
    if (!inView) return;
    let start = null;
    const duration = 1400;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(target * eased);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);

  const formatted =
    decimals > 0
      ? val.toFixed(decimals)
      : Math.round(val).toLocaleString('en-IN');

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

const loanHighlights = [
  {
    title: 'Instant Personal Loan',
    amount: 'Up to ₹10 Lakhs',
    rate: '10.5% p.a.',
    desc: 'Medical, travel, wedding, or urgent cash—credited directly to your bank.',
    img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'MSME & Business Loan',
    amount: 'Up to ₹25 Lakhs',
    rate: '11.25% p.a.',
    desc: 'Fuel inventory, expand operations, or bridge working capital with zero collateral.',
    img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Salary Advance Loan',
    amount: 'Up to ₹3 Lakhs',
    rate: '9.99% p.a.',
    desc: 'Quick month-end bridge for salaried professionals with flexible 3–12 month EMIs.',
    img: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=800&q=80',
  },
];

const testimonials = [
  {
    name: 'Aarav Mehta',
    role: 'Retail Store Owner, Pune',
    quote: 'Got ₹6,50,000 MSME loan approved in 12 minutes without visiting any branch. The EMI transparency is unmatched.',
  },
  {
    name: 'Priya Nair',
    role: 'Software Engineer, Bengaluru',
    quote: 'Needed urgent funds for my sister’s wedding. Miraj Khan Finance disbursed ₹3 Lakhs straight to my account the same afternoon.',
  },
  {
    name: 'Imran Siddiqui',
    role: 'Logistics Partner, Delhi',
    quote: 'Zero hidden charges and super polite support on 9734192044. Best digital lending experience I have used.',
  },
  {
    name: 'Sneha Kulkarni',
    role: 'Boutique Founder, Mumbai',
    quote: '100% paperless KYC took just 2 minutes. I expanded my festive inventory right on time with their business loan.',
  },
  {
    name: 'Vikram Rathore',
    role: 'Restaurant Owner, Jaipur',
    quote: 'Flexible 36-month EMI made my kitchen upgrade effortless. Truly built on Trust, Finance & Growth.',
  },
  {
    name: 'Ananya Chatterjee',
    role: 'HR Manager, Kolkata',
    quote: 'Used their Salary Advance Loan at 9.99% p.a. Instant approval and zero prepayment penalty.',
  },
  {
    name: 'Rohit Verma',
    role: 'Pharmacy Owner, Lucknow',
    quote: 'Applied via the User Panel, uploaded PAN & Aadhaar, and received funds in 15 minutes flat.',
  },
  {
    name: 'Kavita Deshmukh',
    role: 'Interior Designer, Nagpur',
    quote: 'The EMI Calculator helped me plan my budget clearly before applying. No surprises at all.',
  },
  {
    name: 'Suresh Iyer',
    role: 'IT Consultant, Chennai',
    quote: 'Cleanest digital loan portal I have seen. Tracking my EMI status online is super convenient.',
  },
  {
    name: 'Farhan Qureshi',
    role: 'Auto Spare Parts, Ahmedabad',
    quote: 'Quick MSME working capital without any collateral. Miraj Khan Finance is my go-to credit partner.',
  },
];

const marqueeItems = [
  'Instant Personal Loans',
  'MSME Business Credit',
  '15-Minute Disbursal',
  'Zero Collateral',
  '100% Paperless KYC',
  'Flexible 3–60 Month EMIs',
  '256-Bit Bank Security',
];

gsap.registerPlugin(ScrollTrigger);

const heroImages = [
  'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=85', // Home Loan / Keys
  'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85', // Digital Loan Payment
  'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=85', // Business / MSME Loan
  'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=85', // Auto / Car Loan
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85', // Education / Personal Loan
];

const heroSentence = 'Smart Loans Built on Trust, Speed & Growth.';
const letterOffsets = [
  { x: -45, y: -35, rotate: -18 },
  { x: 45, y: -35, rotate: 18 },
  { x: -40, y: 40, rotate: -14 },
  { x: 40, y: 40, rotate: 14 },
  { x: 0, y: -50, rotate: 10 },
  { x: 0, y: 50, rotate: -10 },
];

export default function Home({ preloaderDone = true }) {
  const baseDelay = preloaderDone ? 0.05 : 2.05;
  const subDelay = preloaderDone ? 0.35 : 2.4;
  const cardDelay = preloaderDone ? 0.15 : 2.2;
  const [quickAmount, setQuickAmount] = useState(200000);
  const [empType, setEmpType] = useState('Salaried');
  const [monthlyInc, setMonthlyInc] = useState(50000);
  const eligibleLimit = Math.min(
    2500000,
    Math.round(monthlyInc * (empType === 'Salaried' ? 25 : 20))
  );
  const [heroIdx, setHeroIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % heroImages.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);
  const quickEmi = Math.round((quickAmount * 0.0092 * Math.pow(1.0092, 24)) / (Math.pow(1.0092, 24) - 1));
  const loansSectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax background glow
      gsap.to('.gsap-loans-bg', {
        y: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: loansSectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      // Parallax images inside each loan card
      gsap.utils.toArray('.gsap-loan-img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -12, scale: 1.15 },
          {
            yPercent: 12,
            scale: 1.15,
            ease: 'none',
            scrollTrigger: {
              trigger: img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      // Curtain Reveal on each loan card image + staggered card entrance
      gsap.fromTo(
        '.gsap-loan-curtain',
        { scaleY: 1 },
        {
          scaleY: 0,
          transformOrigin: 'top center',
          duration: 0.95,
          stagger: 0.18,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: loansSectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.gsap-loan-card',
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.15,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: loansSectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, loansSectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="overflow-hidden">
      {/* 1. Concept 3: Warm Editorial Indian Fintech Hero */}
      <section className="relative min-h-[86vh] flex items-center pt-24 pb-16 lg:pt-28 lg:pb-24 overflow-hidden bg-[#FAF8F5] text-slate-900 border-b border-amber-200/50">
        {/* Soft Warm Ambient Glows */}
        <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-teal-200/35 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[420px] h-[420px] rounded-full bg-amber-200/35 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-xs sm:text-sm font-semibold text-teal-800"
            >
              <Sparkles className="w-4 h-4 text-amber-600" />
              Next-Gen Digital Lending • 15-Min Disbursal
            </motion.div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold leading-[1.15] tracking-tight text-slate-900">
              {['Smart Loans Built on', 'Trust, Speed & Growth.'].map((line, lIdx) => (
                <span key={lIdx} className={`block whitespace-nowrap ${lIdx === 1 ? 'text-teal-700' : ''}`}>
                  {line.split(' ').map((word, wIdx) => (
                    <span key={wIdx} className="inline-block mr-[0.26em] whitespace-nowrap">
                      {word.split('').map((char, cIdx) => {
                        const off = letterOffsets[(lIdx * 11 + wIdx * 5 + cIdx) % letterOffsets.length];
                        return (
                          <motion.span
                            key={cIdx}
                            initial={{ opacity: 0, x: off.x, y: off.y, rotate: off.rotate, scale: 0.6 }}
                            animate={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
                            transition={{
                              type: 'spring',
                              stiffness: 130,
                              damping: 15,
                              delay: baseDelay + (lIdx * 8 + wIdx * 3 + cIdx) * 0.025,
                            }}
                            className="inline-block"
                          >
                            {char}
                          </motion.span>
                        );
                      })}
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-lg leading-relaxed">
              {'Get instant personal and business loans from Miraj Khan Finance Pvt. Ltd. with 100% paperless KYC, transparent EMIs, and direct bank disbursal in under 15 minutes.'
                .split(' ')
                .map((word, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      delay: subDelay + idx * 0.035,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`inline-block mr-[0.28em] ${
                      word.includes('Miraj') ||
                      word.includes('Khan') ||
                      word.includes('Finance') ||
                      word.includes('Pvt.') ||
                      word.includes('Ltd.')
                        ? 'font-bold text-slate-900'
                        : ''
                    }`}
                  >
                    {word}
                  </motion.span>
                ))}
            </p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link
                to="/apply"
                className="btn-gold px-7 py-3.5 text-sm inline-flex items-center gap-2.5"
              >
                Explore Loans &amp; Apply
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/calculator"
                className="px-6 py-3.5 rounded-full bg-white border border-slate-200 text-sm font-semibold text-slate-800 hover:border-indigo-400 transition-colors shadow-sm"
              >
                EMI Calculator
              </Link>
            </motion.div>
          </div>

          {/* Right Concept 3 Editorial Indian Entrepreneur Card */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, x: 60, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 120, damping: 16, delay: cardDelay }}
              className="relative w-full max-w-[460px]"
            >
              {/* Floating Approval Pill */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white shadow-xl border border-amber-200 absolute -top-5 -left-6 z-20"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-teal-600 animate-pulse" />
                <span className="text-xs font-bold text-slate-800">
                  ₹5,00,000 Approved in 15 Mins
                </span>
              </motion.div>

              <div className="rounded-[2rem] overflow-hidden shadow-[0_25px_60px_-15px_rgba(15,23,42,0.18)] border-4 border-white bg-white">
                <div className="relative h-[380px] overflow-hidden bg-slate-900">
                  <AnimatePresence mode="sync">
                    <motion.img
                      key={heroImages[heroIdx]}
                      src={heroImages[heroIdx]}
                      alt="Miraj Khan Finance Loan Solutions"
                      initial={{ opacity: 0, scale: 1 }}
                      animate={{ opacity: 1, scale: 1.08 }}
                      exit={{ opacity: 0, scale: 1.15 }}
                      transition={{
                        opacity: { duration: 1.0, ease: 'easeInOut' },
                        scale: { duration: 4.5, ease: 'easeOut' },
                      }}
                      className="absolute inset-0 w-full h-full object-cover object-center"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-5 left-6 right-6 text-white">
                    <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-[11px] font-bold uppercase tracking-wider">
                      100% Paperless KYC
                    </span>
                    <p className="font-display text-xl font-bold mt-2">
                      Empowering Indian Businesses &amp; Families
                    </p>
                  </div>
                </div>

                <div className="p-5 grid grid-cols-3 gap-3 text-center bg-[#FAF8F5]">
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200/70">
                    <p className="text-[11px] text-slate-500">Interest</p>
                    <p className="font-display font-bold text-teal-700 text-sm">
                      9.99% p.a.
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200/70">
                    <p className="text-[11px] text-slate-500">Max Limit</p>
                    <p className="font-display font-bold text-slate-900 text-sm">
                      ₹25 Lakhs
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200/70">
                    <p className="text-[11px] text-slate-500">Disbursal</p>
                    <p className="font-display font-bold text-amber-600 text-sm">
                      15 Mins
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Infinite Animated Marquee */}
      <section className="py-4 bg-indigo-600 text-white overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className="flex whitespace-nowrap gap-10 text-xs sm:text-sm font-semibold tracking-wider uppercase"
        >
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-3">
              <Zap className="w-4 h-4 text-amber-300" />
              {item}
            </span>
          ))}
        </motion.div>
      </section>

      {/* 3. Stats Strip */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, idx) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200/80"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-display font-bold text-xl text-[var(--color-text-primary)]">
                    <AnimatedCounter
                      target={s.target}
                      suffix={s.suffix}
                      decimals={s.decimals}
                    />
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {s.label}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3.5. 30-Second Instant Eligibility Checker + Trust Bento Badges */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <CurtainReveal direction="right" className="rounded-3xl">
            <div className="glass-panel rounded-3xl p-7 sm:p-10 grid lg:grid-cols-12 gap-8 items-center border border-teal-200/70">
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
                    30-Second Pre-Qualification
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)] mt-1">
                    Check Your Instant Loan Eligibility
                  </h2>
                </div>

                <div className="flex flex-wrap gap-3">
                  {['Salaried', 'Business'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setEmpType(t)}
                      className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                        empType === t
                          ? 'bg-teal-700 text-white shadow-md'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold mb-2">
                    <span>Monthly Income</span>
                    <span className="text-teal-700 font-display">
                      ₹{monthlyInc.toLocaleString('en-IN')} / mo
                    </span>
                  </div>
                  <input
                    type="range"
                    min={15000}
                    max={200000}
                    step={5000}
                    value={monthlyInc}
                    onChange={(e) => setMonthlyInc(Number(e.target.value))}
                    className="w-full accent-teal-700 cursor-pointer"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 bg-teal-50/80 rounded-2xl p-6 border border-teal-200 text-center space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  You Qualify For Up To
                </p>
                <p className="font-display text-4xl font-extrabold text-teal-700">
                  ₹{eligibleLimit.toLocaleString('en-IN')}
                </p>
                <Link
                  to="/apply"
                  className="btn-gold w-full py-3.5 text-sm inline-flex items-center justify-center gap-2"
                >
                  Claim This Offer <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </CurtainReveal>

          {/* Trust & Security Bento Badges */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'CIBIL-Safe Soft Check', sub: 'Zero impact on credit score', icon: ShieldCheck },
              { title: '256-Bit Bank Encryption', sub: 'ISO-grade data security', icon: Lock },
              { title: 'RBI-Aligned Practices', sub: '100% transparent terms', icon: Award },
              { title: 'Zero Prepayment Penalty', sub: 'Close your loan anytime', icon: CheckCircle2 },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="glass-panel rounded-2xl p-5 flex items-start gap-3.5 border border-slate-200/80"
                >
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-sm text-[var(--color-text-primary)]">
                      {b.title}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      {b.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive Quick EMI Preview */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <CurtainReveal direction="left" className="rounded-3xl">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel rounded-3xl p-8 sm:p-10 grid md:grid-cols-12 gap-8 items-center border border-indigo-100"
            >
            <div className="md:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                Instant EMI Estimator
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--color-text-primary)]">
                How much do you need today?
              </h2>
              <div className="pt-2">
                <div className="flex justify-between text-sm font-semibold mb-2">
                  <span>Loan Amount</span>
                  <span className="text-indigo-700 font-display text-lg">
                    ₹{quickAmount.toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  type="range"
                  min={25000}
                  max={1500000}
                  step={25000}
                  value={quickAmount}
                  onChange={(e) => setQuickAmount(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-[var(--color-text-muted)] mt-1">
                  <span>₹25,000</span>
                  <span>₹15,00,000</span>
                </div>
              </div>
            </div>
            <div className="md:col-span-5 bg-indigo-50/70 rounded-2xl p-6 border border-indigo-100 text-center space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                Estimated Monthly EMI (24 Mos)
              </p>
              <p className="font-display text-4xl font-bold text-gold-gradient">
                ₹{quickEmi.toLocaleString('en-IN')}
              </p>
              <Link
                to="/apply"
                className="btn-gold w-full py-3.5 text-sm inline-flex items-center justify-center gap-2"
              >
                Get This Loan <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
          </CurtainReveal>
        </div>
      </section>

      {/* 5. Featured Loan Products (GSAP Parallax Scrolling + Framer Motion) */}
      <section ref={loansSectionRef} className="py-16 relative overflow-hidden">
        <div className="gsap-loans-bg absolute -top-20 right-0 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="gsap-loans-bg absolute -bottom-20 left-0 w-96 h-96 bg-emerald-200/40 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600 mb-2">
                Tailored Credit Solutions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)]">
                Loans Designed for Every Ambition
              </h2>
            </div>
            <Link
              to="/loans"
              className="text-sm font-semibold text-indigo-600 hover:underline inline-flex items-center gap-1"
            >
              Explore All 6 Loan Products <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {loanHighlights.map((loan, i) => (
              <motion.div
                key={loan.title}
                whileHover={{
                  y: -12,
                  scale: 1.02,
                  transition: { type: 'spring', stiffness: 300, damping: 20 },
                }}
                className="gsap-loan-card glass-panel rounded-3xl overflow-hidden flex flex-col group relative border border-slate-200/80 hover:border-indigo-400 hover:shadow-[0_24px_50px_-12px_rgba(79,70,229,0.28)] transition-shadow duration-300"
              >
                <div className="h-52 overflow-hidden relative">
                  <div className="gsap-loan-curtain absolute inset-0 z-10 bg-indigo-600 pointer-events-none" />
                  <img
                    src={loan.img}
                    alt={loan.title}
                    className="gsap-loan-img w-full h-full object-cover"
                  />
                  <motion.span
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + i * 0.1 }}
                    className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-white/95 text-indigo-700 text-xs font-bold shadow"
                  >
                    From {loan.rate}
                  </motion.span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[var(--color-text-primary)] mb-1 group-hover:text-indigo-600 transition-colors">
                      {loan.title}
                    </h3>
                    <p className="text-xs font-bold text-emerald-600 mb-3">
                      {loan.amount}
                    </p>
                    <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                      {loan.desc}
                    </p>
                  </div>
                  <Link
                    to="/apply"
                    className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 group-hover:gap-3 transition-all"
                  >
                    Apply Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us Comparison */}
      <section className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              The Miraj Khan Advantage
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)]">
              Why Borrowers Switch to Us
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <CurtainReveal direction="right" className="rounded-3xl">
              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 space-y-4 h-full">
              <h3 className="font-display text-xl font-bold text-slate-600">
                Traditional Banks
              </h3>
              <ul className="space-y-3 text-sm text-slate-600">
                {[
                  '7–14 days approval & branch visits',
                  'Heavy physical paperwork & guarantors',
                  'Hidden processing & foreclosure fees',
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <X className="w-4 h-4 text-rose-500 shrink-0" /> {t}
                  </li>
                ))}
              </ul>
              </div>
            </CurtainReveal>

            <CurtainReveal direction="left" delay={0.12} className="rounded-3xl">
              <div className="p-8 rounded-3xl bg-indigo-50/70 border-2 border-indigo-500 space-y-4 shadow-lg h-full">
              <h3 className="font-display text-xl font-bold text-indigo-700">
                Miraj Khan Finance Pvt. Ltd.
              </h3>
              <ul className="space-y-3 text-sm text-[var(--color-text-primary)] font-medium">
                {[
                  '15-minute instant digital approval',
                  '100% paperless Aadhaar & PAN e-KYC',
                  'Transparent EMIs with zero hidden fees',
                ].map((t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" /> {t}
                  </li>
                ))}
              </ul>
              </div>
            </CurtainReveal>
          </div>
        </div>
      </section>

      {/* 7. Customer Testimonials (Curtain Reveal + 10-Card Infinite Marquee) */}
      <section className="py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-teal-700">
              Trusted Across India
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--color-text-primary)]">
              Stories of Financial Growth
            </h2>
          </div>
        </div>

        <CurtainReveal direction="bottom" className="py-2">
          <div className="flex gap-6 w-max px-4 animate-mkf-marquee">
            {[...testimonials, ...testimonials].map((item, i) => (
              <div
                key={`${item.name}-${i}`}
                className="w-[320px] sm:w-[360px] shrink-0 glass-panel rounded-3xl p-7 space-y-4 border border-slate-200/80"
              >
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  “{item.quote}”
                </p>
                <div className="pt-2 border-t border-slate-100">
                  <p className="font-display font-bold text-[var(--color-text-primary)] text-sm">
                    {item.name}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {item.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CurtainReveal>
      </section>

      {/* 8. Bottom CTA Banner */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CurtainReveal direction="right" className="rounded-3xl" curtainColor="bg-emerald-600">
            <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-indigo-600 via-violet-600 to-emerald-600 text-white shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-200 uppercase tracking-wider">
                <Lock className="w-4 h-4" /> 256-Bit Bank-Grade Encryption
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-bold">
                Need Funds Today? Get Approved in Minutes.
              </h2>
              <p className="text-sm sm:text-base text-indigo-100">
                Call our loan desk at <strong>9734192044</strong> or submit your
                digital application online.
              </p>
            </div>
            <Link
              to="/apply"
              className="px-8 py-4 rounded-full bg-white text-indigo-700 font-bold text-sm sm:text-base inline-flex items-center gap-2 shadow-lg hover:scale-105 transition-transform shrink-0"
            >
              Start Application <TrendingUp className="w-4 h-4" />
            </Link>
            </div>
          </CurtainReveal>
        </div>
      </section>
    </div>
  );
}
