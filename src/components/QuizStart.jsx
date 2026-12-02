import React from 'react';
import { useNavigate } from 'react-router-dom';
import { OBJECT_OPTIONS } from '../data/quiz';
import SendFiles from './SendFiles';

// Перше питання квізу прямо на головній (ідея з аналізу конкурента, Сергій 02.12.2026):
// дотик на варіант → /estimate з уже обраною відповіддю, квіз продовжується з 2-го кроку.
export default function QuizStart() {
  const navigate = useNavigate();
  const start = (label) => navigate('/estimate', { state: { object: [label] } });

  return (
    <section className="py-8 md:py-12 bg-[#111111] border-t border-white/5" id="quiz-start">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <p className="text-sm text-[#FFD60A] font-medium mb-2">Пройдіть тест за 2 хв</p>
        <h2 className="text-2xl md:text-4xl font-bold font-serif text-white mb-2 leading-tight">Що плануєте замовити?</h2>
        <p className="text-gray-400 mb-6">Торкніться варіанту — продовжимо розрахунок.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 md:gap-3">
          {OBJECT_OPTIONS.map(({ label, image }, i) => (
            <button
              key={label}
              type="button"
              onClick={() => start(label)}
              className={`text-left rounded-lg border border-white/10 bg-black/40 hover:border-[#FFD60A] overflow-hidden transition-colors ${i === OBJECT_OPTIONS.length - 1 ? 'col-span-2 md:col-span-1' : ''}`}
            >
              <img src={image} alt="" loading="lazy"
                className={`w-full object-cover ${i === OBJECT_OPTIONS.length - 1 ? 'aspect-[2/1] md:aspect-square' : 'aspect-square'}`} />
              <span className="block px-4 py-3 text-base text-[#FFD60A] leading-tight">{label}</span>
            </button>
          ))}
        </div>
        <SendFiles className="mt-4" />
      </div>
    </section>
  );
}
