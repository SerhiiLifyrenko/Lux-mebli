import React from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, MessageCircle, Ruler, FileSignature } from 'lucide-react';

// «Що буде після заявки» — кроки зі слів Сергія (02.12.2026): відповідь за 15–30 хв,
// замір безкоштовний після попереднього погодження бюджету, монтаж через 6 тижнів від договору.
const steps = [
  { icon: ClipboardList, title: 'Заявка — 2 хвилини', text: 'Квіз на сайті або повідомлення у Viber / Telegram.' },
  { icon: MessageCircle, title: 'Відповідь за 15–30 хвилин', text: 'Уточнюємо деталі й ваш бюджет.' },
  { icon: Ruler, title: 'Безкоштовний замір', text: 'Після того, як попередньо погодимо бюджет.' },
  { icon: FileSignature, title: 'Договір і монтаж', text: 'Ціна й дата монтажу — в договорі. Монтаж — через 6 тижнів.' },
];

export default function NextSteps() {
  return (
    <section className="py-16 md:py-24 bg-[#1A1A1A] border-t border-white/5" id="steps">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mb-10 md:mb-14 leading-tight">
          Що буде <span className="text-[#FFD60A]">після заявки</span>
        </h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="relative bg-[#111111] border border-white/10 rounded-xl p-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-9 h-9 rounded-full bg-[#FFD60A] text-[#1A1A1A] font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                <Icon className="w-6 h-6 text-[#FFD60A]" />
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-2 leading-snug">{title}</h3>
              <p className="text-gray-400">{text}</p>
            </li>
          ))}
        </ol>
        <div className="text-center">
          <Link to="/estimate" className="inline-block bg-[#FFD60A] hover:bg-[#E6C000] text-[#1A1A1A] font-medium py-4 px-8 rounded-md transition-colors">
            Розрахувати вартість
          </Link>
        </div>
      </div>
    </section>
  );
}
