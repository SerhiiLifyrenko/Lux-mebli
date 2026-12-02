import React from 'react';
import { Link } from 'react-router-dom';

// 4 аргументи (раніше — внизу першого екрана; Сергій 02.12 поміняв місцями з блоком «Що записуємо в договорі»).
// Лише підтверджені факти (див. «Факти бізнесу»).
const facts = [
  ['0 грн', 'доплат після підписання — ціна фіксована в договорі'],
  ['6 тижнів', 'від договору до монтажу, дата — в договорі'],
  ['Blum', 'уся фурнітура: ящики, петлі, підйомники'],
  ['Lux Kitchen', 'офіційний договір і оплата на рахунок'],
];

export default function KeyFacts() {
  return (
    <section className="py-14 md:py-20 bg-[#1A1A1A] border-t border-white/5" id="facts">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-10">
          {facts.map(([value, label]) => (
            <div key={value} className="flex flex-col items-center text-center">
              <span className="text-2xl md:text-3xl font-bold text-[#FFD60A] mb-2 font-serif">{value}</span>
              <span className="text-sm md:text-base text-gray-400 max-w-[14rem]">{label}</span>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Link to="/estimate" className="inline-block bg-[#FFD60A] hover:bg-[#E6C000] text-[#1A1A1A] font-medium py-4 px-8 rounded-md transition-colors">
            Розрахувати вартість
          </Link>
        </div>
      </div>
    </section>
  );
}
