import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Images } from 'lucide-react';
import { works, workTypes, typeLabel, workCover, workPhotos } from '../data/works';

// Галерея однієї роботи: на весь екран, по одному фото, свайп + стрілки + крапки.
// Кнопка «Назад» на телефоні закриває галерею, а не сайт.
function Gallery({ work, onClose }) {
  const photos = workPhotos(work);
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  activeRef.current = active;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.history.pushState({ ...(window.history.state || {}), luxGallery: true }, '');
    const onPop = () => onClose(false);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose(true);
      if (e.key === 'ArrowRight') go(activeRef.current + 1);
      if (e.key === 'ArrowLeft') go(activeRef.current - 1);
    };
    window.addEventListener('popstate', onPop);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setActive(Math.round(el.scrollLeft / el.clientWidth));
  };

  function go(idx) {
    const el = trackRef.current;
    if (!el) return;
    const i = Math.max(0, Math.min(photos.length - 1, idx));
    el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
  }

  return (
    <div className="fixed inset-0 z-[100] bg-[#0A0A0A] flex flex-col" role="dialog" aria-modal="true" aria-label={`${typeLabel[work.type]}, ${work.address}`}>
      <div className="flex items-start justify-between gap-4 px-4 md:px-8 pt-4 pb-3">
        <div className="min-w-0">
          <span className="text-[#FFD60A] text-xs font-semibold uppercase tracking-wider">{typeLabel[work.type]}</span>
          <h3 className="text-white text-base md:text-xl leading-snug">{work.address}</h3>
        </div>
        <button type="button" onClick={() => onClose(true)} aria-label="Закрити"
          className="shrink-0 w-11 h-11 rounded-full border border-white/20 text-white flex items-center justify-center hover:border-[#FFD60A] hover:text-[#FFD60A] transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="relative flex-1 min-h-0">
        <div ref={trackRef} onScroll={onScroll}
          className="h-full flex overflow-x-auto snap-x snap-mandatory hide-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {photos.map((src, idx) => (
            <div key={src} className="w-full h-full shrink-0 snap-center flex items-center justify-center px-2 md:px-20">
              <img src={src} alt={`${work.title} — фото ${idx + 1}`} loading={idx === 0 ? 'eager' : 'lazy'}
                className="max-h-full max-w-full object-contain rounded" />
            </div>
          ))}
        </div>
        {photos.length > 1 && (
          <>
            <button type="button" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Попереднє фото"
              className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 border border-white/20 text-white items-center justify-center disabled:opacity-0 hover:border-[#FFD60A] hover:text-[#FFD60A] transition">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button type="button" onClick={() => go(active + 1)} disabled={active === photos.length - 1} aria-label="Наступне фото"
              className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 border border-white/20 text-white items-center justify-center disabled:opacity-0 hover:border-[#FFD60A] hover:text-[#FFD60A] transition">
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}
      </div>

      <div className="px-4 pt-4 pb-6 flex flex-col items-center gap-4">
        {photos.length > 1 && (
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => go(active - 1)} disabled={active === 0} aria-label="Попереднє фото"
              className="md:hidden w-10 h-10 rounded-full border border-white/20 text-white flex items-center justify-center disabled:opacity-30">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              {photos.map((_, idx) => (
                <button key={idx} type="button" onClick={() => go(idx)} aria-label={`Фото ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${idx === active ? 'w-6 bg-[#FFD60A]' : 'w-2 bg-white/30'}`} />
              ))}
            </div>
            <button type="button" onClick={() => go(active + 1)} disabled={active === photos.length - 1} aria-label="Наступне фото"
              className="md:hidden w-10 h-10 rounded-full border border-white/20 text-white flex items-center justify-center disabled:opacity-30">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
        <Link to="/estimate" onClick={() => { document.body.style.overflow = ''; }}
          className="w-full max-w-sm text-center bg-[#FFD60A] hover:bg-[#ffe14d] text-[#1A1A1A] font-semibold uppercase tracking-wide text-sm py-4 px-6 rounded-sm transition-colors">
          Хочу схожу — порахувати
        </Link>
      </div>
    </div>
  );
}

// Блок «Наші роботи»: перемикачі за типом, картки, галерея по натиску.
// limit — скільки карток показати до кнопки «Показати всі» (на головній); без limit — усі.
export default function Works({ limit, showHeading = true }) {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(!limit);
  const [open, setOpen] = useState(null);

  const list = filter === 'all' ? works : works.filter((w) => w.type === filter);
  const visible = expanded ? list : list.slice(0, limit);

  const openWork = (w) => setOpen(w);

  const close = useCallback((viaButton) => {
    setOpen(null);
    // Закрили хрестиком чи Esc — прибираємо зайвий крок з історії браузера
    if (viaButton && window.history.state && window.history.state.luxGallery) window.history.back();
  }, []);

  const chips = [{ id: 'all', label: 'Усі' }, ...workTypes];

  return (
    <section id="works" className="py-12 md:py-16 bg-[#1A1A1A] border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        {showHeading && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-8 md:mb-10"
          >
            <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mb-4">
              Наші <span className="text-[#FFD60A]">роботи</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Меблі, які ми зробили й встановили. Натисніть на роботу, щоб переглянути всі фото.
            </p>
          </motion.div>
        )}

        <div className="flex gap-2 overflow-x-auto hide-scrollbar md:justify-center mb-6 md:mb-8 -mx-4 px-4"
          style={{ scrollbarWidth: 'none' }}>
          {chips.map((c) => {
            const count = c.id === 'all' ? works.length : works.filter((w) => w.type === c.id).length;
            const on = filter === c.id;
            return (
              <button key={c.id} type="button" onClick={() => { setFilter(c.id); setExpanded(!limit); }}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                  on ? 'bg-[#FFD60A] border-[#FFD60A] text-[#1A1A1A]' : 'border-white/20 text-gray-300 hover:border-white/50'
                }`}>
                {c.label} <span className={on ? 'text-[#1A1A1A]/60' : 'text-gray-500'}>{count}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 md:gap-4 max-w-5xl mx-auto">
          {visible.map((w) => (
            <button key={w.id} type="button" onClick={() => openWork(w)}
              className="group text-left bg-[#111111] rounded-lg overflow-hidden border border-white/5 hover:border-[#FFD60A]/40 transition-colors">
              <div className="relative aspect-square overflow-hidden bg-black">
                <img src={workCover(w)} alt={w.title} loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute bottom-2 right-2 flex items-center gap-1 px-2 py-1 rounded bg-black/70 text-white text-xs">
                  <Images className="w-3.5 h-3.5" />{w.photos}
                </span>
              </div>
              <div className="px-3 py-2 md:px-4 md:py-3">
                <span className="block text-[#FFD60A] text-[11px] md:text-xs font-semibold uppercase tracking-wider">{typeLabel[w.type]}</span>
                <span className="block text-white text-sm md:text-base leading-snug mt-0.5">{w.address}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
          {!expanded && list.length > visible.length && (
            <button type="button" onClick={() => setExpanded(true)}
              className="w-full sm:w-auto border border-white/30 hover:border-[#FFD60A] hover:text-[#FFD60A] text-white font-medium py-4 px-8 rounded-sm transition-colors">
              Показати всі роботи ({list.length})
            </button>
          )}
          <Link to="/estimate"
            className="w-full sm:w-auto text-center bg-[#FFD60A] hover:bg-[#ffe14d] text-[#1A1A1A] font-semibold uppercase tracking-wide text-sm py-4 px-8 rounded-sm transition-colors">
            Хочу схожу — порахувати
          </Link>
        </div>
      </div>

      {open && <Gallery work={open} onClose={close} />}
    </section>
  );
}
