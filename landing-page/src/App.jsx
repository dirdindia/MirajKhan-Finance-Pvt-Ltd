import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Layout from './components/Layout';
import logo from './assets/logo.jpg';
import Home from './pages/Home';
import Loans from './pages/Loans';
import Calculator from './pages/Calculator';
import HowItWorks from './pages/HowItWorks';
import About from './pages/About';
import FAQs from './pages/FAQs';
import Contact from './pages/Contact';
import Apply from './pages/Apply';
import Portal from './pages/Portal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
            className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center gap-5"
          >
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
                className="w-28 h-28 rounded-full border-4 border-indigo-100 border-t-indigo-600"
              />
              <img
                src={logo}
                alt="Miraj Khan Finance Pvt. Ltd."
                className="w-20 h-20 rounded-full object-cover absolute shadow-md"
              />
            </div>

            <div className="text-center space-y-1">
              <h2 className="font-display font-bold text-xl tracking-wider text-slate-900">
                MIRAJ KHAN FINANCE
              </h2>
              <p className="text-xs font-semibold tracking-[0.25em] text-indigo-600 uppercase">
                Trust • Finance • Growth
              </p>
            </div>

            <div className="w-48 h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.9, ease: 'easeInOut' }}
                className="h-full bg-indigo-600 rounded-full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home preloaderDone={!loading} />} />
          <Route path="loans" element={<Loans />} />
          <Route path="calculator" element={<Calculator />} />
          <Route path="how-it-works" element={<HowItWorks />} />
          <Route path="about" element={<About />} />
          <Route path="faqs" element={<FAQs />} />
          <Route path="contact" element={<Contact />} />
          <Route path="apply" element={<Apply />} />
          <Route path="portal" element={<Portal />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </>
  );
}
