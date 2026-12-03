import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, Send } from 'lucide-react';
import { contacts } from '../data/contacts';
import { track } from '../lib/pixel';

// «Просто про меблі на замовлення: як є насправді» — стереотипи клієнта й відповідь.
// Заголовок і тексти погоджені Сергієм 02.12.2026. Лише підтверджені факти (див. «Факти бізнесу»).
// Фото — обкладинки справжніх робіт з public/works/<id>/cover.webp.
// cta: { to } — кнопка на сторінку сайту; cta: 'messengers' — дві кнопки Viber і Telegram.
const myths = [
  {
    photo: 'kitchen-3',
    myth: 'На замовлення — це завжди дорого',
    answer: 'Рахуємо під ваш бюджет і показуємо, де заощадити без шкоди для якості.',
    cta: { to: '/estimate', label: 'Порахувати під мій бюджет' },
  },
  {
    photo: 'kitchen-4',
    myth: 'Майстри затягують строки місяцями',
    answer: '6 тижнів від договору до монтажу. Дата монтажу — в договорі.',
    cta: { to: '/estimate', label: 'Дізнатись вартість і строк' },
  },
  {
    photo: 'kitchen-2',
    myth: 'Замір платний, а потім нав’язують',
    answer: 'Замір безкоштовний. Їдемо після того, як погодимо орієнтовний бюджет, — без сюрпризів на місці.',
    cta: { to: '/estimate', label: 'Погодити бюджет' },
  },
  {
    photo: 'kitchen-1',
    myth: 'Через рік ящики провисають, петлі розбовтуються',
    answer: 'У кухнях уся фурнітура Blum: ящики, петлі, підйомники.',
    cta: { to: '/estimate', label: 'Порахувати кухню з Blum' },
  },
  {
    photo: 'living-2',
    myth: 'Залишиш заявку — і днями дзвонять менеджери',
    answer: 'Відповідаю сам за 15–30 хвилин: уточню деталі й порахую.',
    cta: 'messengers',
  },
  {
    photo: 'wardrobe-3',
    myth: 'На замовлення роблять лише кухні',
    answer: 'А ще шафи-купе, передпокої, дитячі, вітальні й спальні. Дивіться наші роботи.',
    cta: { to: '/portfolio', label: 'Подивитися роботи' },
  },
];

const btn = 'inline-flex items-center justify-center gap-2 bg-[#FFD60A] hover:bg-[#E6C000] text-[#1A1A1A] font-medium py-3 px-5 rounded-md transition-colors text-center';

function Cta({ cta }) {
  if (cta === 'messengers') {
    return (
      <div className="grid grid-cols-2 gap-2 text-sm leading-tight">
        <a href={contacts.viberHref} onClick={() => track('Contact', { content_name: 'viber' })} className={btn}>
          <MessageCircle className="w-4 h-4 shrink-0" />Написати у Viber
        </a>
        <a href={contacts.telegramHref} onClick={() => track('Contact', { content_name: 'telegram' })}
          target="_blank" rel="noopener noreferrer" className={btn}>
          <Send className="w-4 h-4 shrink-0" />Написати в Telegram
        </a>
      </div>
    );
  }
  return <Link to={cta.to} className={btn}>{cta.label}</Link>;
}

export default function Myths() {
  return (
    <section className="py-8 md:py-14 bg-[#111111] border-t border-white/5" id="myths">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mb-6 md:mb-10 max-w-3xl leading-tight">
          Просто про меблі на замовлення: <span className="text-[#FFD60A]">як є насправді</span>
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {myths.map(({ photo, myth, answer, cta }, i) => (
            <motion.div
              key={myth}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="bg-[#1A1A1A] border border-white/10 rounded-xl overflow-hidden flex flex-col"
            >
              <img src={`/works/${photo}/cover.webp`} alt="" loading="lazy"
                className="w-full aspect-[16/10] object-cover" />
              <div className="p-5 flex flex-col flex-1">
                <p className="text-gray-400 line-through decoration-red-500 decoration-2 text-lg font-serif leading-snug mb-3">
                  «{myth}»
                </p>
                <p className="text-gray-100 text-lg leading-snug mb-5">{answer}</p>
                <div className="mt-auto"><Cta cta={cta} /></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
