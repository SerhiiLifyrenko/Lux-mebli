import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Ruler, PanelsTopLeft, RectangleHorizontal, Wrench, ArrowUpToLine, Lightbulb } from 'lucide-react';

// «Від чого залежить ціна кухні — і де заощадити» (ідея з аналізу конкурента, Сергій 02.12.2026).
// Без цін і без матеріалів, яких немає у «Фактах бізнесу». Blum — підтверджено; техніка не входить у ціну — підтверджено.
const factors = [
  { icon: Ruler, title: 'Розмір і форма', price: 'Більше метрів і складніша форма (кут, острів) — більше матеріалу й роботи.', save: 'Прибираємо зайві модулі ще на етапі проєкту.' },
  { icon: PanelsTopLeft, title: 'Фасади', price: 'Найпомітніша частина кухні й ціни: матеріал і покриття.', save: 'Підберемо фасади під ваш стиль і бюджет — порівняєте кілька варіантів.' },
  { icon: RectangleHorizontal, title: 'Стільниця', price: 'Матеріал і товщина помітно змінюють суму.', save: 'Покажемо кілька стільниць під ваш бюджет — оберете самі.' },
  { icon: Wrench, title: 'Фурнітура', price: 'Ящики, петлі, підйомники — те, чим ви користуєтесь щодня.', save: 'Тут не економимо: у кухнях — Blum на всьому. Заощаджуємо на іншому.' },
  { icon: ArrowUpToLine, title: 'Висота шаф', price: 'Шафи до стелі — більше місця, але й більше матеріалу.', save: 'Порахуємо обидва варіанти — вирішите самі.' },
  { icon: Lightbulb, title: 'Наповнення й підсвітка', price: 'Сушарки, лотки, сортування, підсвітка — кожна опція додає до суми.', save: 'Лишаємо тільки те, чим ви справді користуватиметесь.' },
];

export default function PriceFactors() {
  return (
    <section className="py-16 md:py-24 bg-[#1A1A1A] border-t border-white/5" id="price">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mb-4 leading-tight max-w-3xl">
          Від чого залежить ціна кухні — <span className="text-[#FFD60A]">і де заощадити</span>
        </h2>
        <p className="text-gray-400 text-lg mb-10 md:mb-14">Техніка не входить у ціну — врізаємо вашу.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {factors.map(({ icon: Icon, title, price, save }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="bg-[#111111] border border-white/10 rounded-xl p-5 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-3">
                <Icon className="w-7 h-7 text-[#FFD60A] shrink-0" />
                <h3 className="text-xl font-serif font-bold text-white">{title}</h3>
              </div>
              <p className="text-gray-400 mb-4">{price}</p>
              <p className="mt-auto text-gray-100 border-t border-white/10 pt-3">
                <span className="text-[#FFD60A] font-medium">Як заощадити: </span>{save}
              </p>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/estimate" className="inline-block bg-[#FFD60A] hover:bg-[#E6C000] text-[#1A1A1A] font-medium py-4 px-8 rounded-md transition-colors">
            Порахувати з моїми розмірами
          </Link>
        </div>
      </div>
    </section>
  );
}
