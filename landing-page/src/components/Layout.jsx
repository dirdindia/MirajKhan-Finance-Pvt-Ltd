import { Outlet, useLocation } from 'react-router-dom';
import { PhoneCall, MessageCircle } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[var(--color-text-primary)]">
      <Header />
      <main className={`flex-1 ${isHome ? '' : 'pt-20'}`}>
        <Outlet />
      </main>
      <Footer />

      {/* Floating Quick Actions: WhatsApp + Call */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        <a
          href="https://wa.me/919734192044?text=Hi%20Miraj%20Khan%20Finance%2C%20I%20want%20to%20apply%20for%20a%20loan."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="px-4 py-3 rounded-full bg-[#25D366] text-white font-bold text-xs shadow-xl flex items-center gap-2 hover:scale-105 transition-transform"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
        <a
          href="tel:9734192044"
          aria-label="Call Miraj Khan Finance"
          className="btn-gold p-3.5 rounded-full shadow-2xl flex items-center gap-2 group"
        >
          <PhoneCall className="w-5 h-5" />
          <span className="hidden sm:inline text-xs font-bold pr-1">
            9734192044
          </span>
        </a>
      </div>
    </div>
  );
}
