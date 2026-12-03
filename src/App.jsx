import React, { useEffect, useLayoutEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { track } from './lib/pixel';
import Home from './pages/Home';
import Estimate from './pages/Estimate';
import Portfolio from './pages/Portfolio';
import Header from './components/Header';
import MobileContactBar from './components/MobileContactBar';
import { Phone, Send, MessageCircle, Instagram, MapPin } from 'lucide-react';
import { contacts } from './data/contacts';

// PageView для Meta Pixel при першому відкритті та кожному переході між сторінками
function PixelPageView() {
  const { pathname } = useLocation();
  useEffect(() => {
    track('PageView');
  }, [pathname]);
  return null;
}

// Кожен перехід між сторінками — з самого верху (було: квіз відкривався внизу після «Хочу схожу — порахувати»).
// Знімаємо блокування прокрутки від галереї й прокручуємо одразу та ще раз після відмальовки (iOS Safari).
function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    document.body.style.overflow = '';
    window.scrollTo(0, 0);
    const raf = requestAnimationFrame(() => window.scrollTo(0, 0));
    const t = setTimeout(() => window.scrollTo(0, 0), 120);
    return () => { cancelAnimationFrame(raf); clearTimeout(t); };
  }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <PixelPageView />
      <ScrollToTop />
      <div className="min-h-screen bg-[#1A1A1A] text-white flex flex-col pb-16 md:pb-0">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/estimate" element={<Estimate />} />
          <Route path="/portfolio" element={<Portfolio />} />
        </Routes>

        {/* Footer */}
        <footer className="footer bg-black border-t border-white/10 py-10 mt-auto">
          <div className="container mx-auto px-4 md:px-6 flex flex-col items-center text-center text-gray-400">
              <h2 className="text-2xl font-serif text-white mb-6">Lux Kitchen на замовлення</h2>
              <div className="flex flex-col md:flex-row flex-wrap items-center justify-center gap-4 md:gap-8 text-sm mb-6">
                <a href={contacts.phoneHref} className="flex items-center gap-2 text-white hover:text-[#FFD60A] transition-colors text-base font-medium">
                  <Phone className="w-4 h-4 text-[#FFD60A]" />{contacts.phoneDisplay}
                </a>
                <a href={contacts.viberHref} className="flex items-center gap-2 hover:text-[#FFD60A] transition-colors">
                  <MessageCircle className="w-4 h-4" />Написати у Viber
                </a>
                <a href={contacts.telegramHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#FFD60A] transition-colors">
                  <Send className="w-4 h-4" />Написати в Telegram
                </a>
                <a href={contacts.instagramHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-[#FFD60A] transition-colors">
                  <Instagram className="w-4 h-4" />{contacts.instagramHandle}
                </a>
              </div>
              <p className="flex items-center gap-2 text-sm mb-2"><MapPin className="w-4 h-4" />{contacts.area}</p>
              <a href={contacts.officeMapHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm mb-2 hover:text-[#FFD60A]"><MapPin className="w-4 h-4" />Офіс: {contacts.officeAddress}</a>
              <p className="text-xs text-gray-500">© 2026 Lux Kitchen</p>
          </div>
        </footer>
        <MobileContactBar />
      </div>
    </Router>
  );
}

export default App;
