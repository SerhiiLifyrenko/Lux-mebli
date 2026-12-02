import React from 'react';
import { motion } from 'framer-motion';
import { Receipt, CalendarCheck, Layers, FileCheck2, MapPin, Navigation } from 'lucide-react';
import { track } from '../lib/pixel';
import { contacts } from '../data/contacts';

// «Що записуємо в договорі» — Сергій 02.12.2026: ціна, дата, матеріали, затверджений проєкт. Офіс — Торговиця 1В (Сергій 02.12).
const items = [
  { icon: Receipt, title: 'Ціна', text: 'Фіксована — без доплат після підписання.' },
  { icon: CalendarCheck, title: 'Дата монтажу', text: '6 тижнів від договору — конкретна дата в договорі.' },
  { icon: Layers, title: 'Матеріали', text: 'Що саме йде у ваші меблі — записано, без підмін.' },
  { icon: FileCheck2, title: 'Затверджений проєкт', text: 'Робимо рівно те, що ви погодили.' },
];

export default function Contract() {
  return (
    <section className="py-8 md:py-14 bg-[#1A1A1A] border-t border-white/5" id="contract">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mb-6 md:mb-10 leading-tight max-w-3xl">
          Що записуємо в договорі — <span className="text-[#FFD60A]">до того, як ви платите</span>
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 mb-8">
          {items.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-[#111111] border border-white/10 rounded-xl p-4 md:p-6"
            >
              <Icon className="w-8 h-8 text-[#FFD60A] mb-3" />
              <h3 className="text-lg md:text-xl font-serif font-bold text-white mb-1.5">{title}</h3>
              <p className="text-gray-400 text-sm md:text-base">{text}</p>
            </motion.div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-xl border border-white/10 bg-[#111111] px-5 py-4">
          <a href={contacts.officeMapHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-200 hover:text-[#FFD60A] transition-colors">
            <MapPin className="w-6 h-6 text-[#FFD60A] shrink-0" />
            <span>Офіс: {contacts.officeAddress} <span className="text-[#FFD60A] whitespace-nowrap">· на карті →</span></span>
          </a>
          <a href={contacts.officeRouteHref} target="_blank" rel="noopener noreferrer"
            onClick={() => track('Contact', { content_name: 'office_route' })}
            className="inline-flex items-center justify-center gap-2 text-center bg-[#FFD60A] hover:bg-[#E6C000] text-[#1A1A1A] font-medium py-3 px-6 rounded-md transition-colors">
            <Navigation className="w-5 h-5" />Побудувати маршрут
          </a>
        </div>
      </div>
    </section>
  );
}
