import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lightbulb, Hammer, Home, Plug, Droplets, Wind, Check, X, MessageCircle, Send } from 'lucide-react';
import { contacts } from '../data/contacts';
import { track } from '../lib/pixel';

// «На якому ви етапі?» — 3 сценарії за етапом ремонту (замість окремого «Ремонт ще йде?»),
// + «працюємо за проєктом дизайнера», «не беремося: ремонт старих меблів»,
// + «надішліть фото або план у Viber / Telegram — підкажу безкоштовно». Усе погоджено Сергієм 02.12.2026.
const stages = [
  {
    icon: Lightbulb,
    title: 'Тільки плануєте',
    text: 'Порахуємо під ваш бюджет і покажемо, де заощадити. Підкажу, що врахувати в ремонті.',
  },
  {
    icon: Hammer,
    title: 'Ремонт іде',
    badge: 'Найкращий момент',
    text: 'Поки не поклали плитку — підкажу, куди вивести під майбутню кухню:',
    points: [
      { icon: Plug, text: 'розетки — під техніку, а не за духовкою' },
      { icon: Droplets, text: 'воду й каналізацію — точно під мийку' },
      { icon: Wind, text: 'витяжку — до того, як закриють стелю' },
    ],
  },
  {
    icon: Home,
    title: 'Ремонт закінчено',
    text: 'Після погодження бюджету — безкоштовний замір: врахуємо криві стіни, труби й вашу техніку.',
  },
];

const msgBtn = 'inline-flex items-center justify-center gap-2 border border-[#FFD60A] text-[#FFD60A] hover:bg-[#FFD60A] hover:text-[#1A1A1A] font-medium py-3 px-5 rounded-md transition-colors';

export default function StageFit() {
  return (
    <section className="py-16 md:py-24 bg-[#111111] border-t border-white/5" id="renovation">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mb-10 md:mb-14 leading-tight max-w-3xl">
          На якому ви етапі? <span className="text-[#FFD60A]">Для кожного — свій план</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-5 mb-6">
          {stages.map(({ icon: Icon, title, badge, text, points }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`rounded-xl p-6 flex flex-col border ${badge ? 'border-[#FFD60A]/60 bg-[#FFD60A]/[0.06]' : 'border-white/10 bg-[#1A1A1A]'}`}
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <Icon className="w-7 h-7 text-[#FFD60A] shrink-0" />
                  <h3 className="text-xl font-serif font-bold text-white">{title}</h3>
                </div>
                {badge && <span className="text-xs font-medium bg-[#FFD60A] text-[#1A1A1A] rounded-full px-2.5 py-1 whitespace-nowrap">{badge}</span>}
              </div>
              <p className="text-gray-300">{text}</p>
              {points && (
                <ul className="mt-3 space-y-2">
                  {points.map(({ icon: P, text: t }) => (
                    <li key={t} className="flex gap-2 text-gray-300"><P className="w-5 h-5 text-[#FFD60A] shrink-0 mt-0.5" />{t}</li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-3 mb-10">
          <p className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1A1A1A] px-5 py-4 text-gray-200">
            <Check className="w-6 h-6 text-green-400 shrink-0" />Є проєкт від дизайнера — працюємо за ним.
          </p>
          <p className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#1A1A1A] px-5 py-4 text-gray-200">
            <X className="w-6 h-6 text-red-400 shrink-0" />Не беремося: ремонт старих меблів.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#1A1A1A] p-6 md:p-8 flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-8">
          <div className="flex-1">
            <p className="text-xl md:text-2xl font-serif font-bold text-white mb-1">Не хочете проходити квіз?</p>
            <p className="text-gray-300">Надішліть фото або план кімнати у Viber чи Telegram — підкажу безкоштовно.</p>
          </div>
          <div className="grid grid-cols-2 gap-2 lg:w-[320px]">
            <a href={contacts.viberHref} onClick={() => track('Contact', { content_name: 'viber' })} className={msgBtn}>
              <MessageCircle className="w-4 h-4" />Viber
            </a>
            <a href={contacts.telegramHref} onClick={() => track('Contact', { content_name: 'telegram' })}
              target="_blank" rel="noopener noreferrer" className={msgBtn}>
              <Send className="w-4 h-4" />Telegram
            </a>
          </div>
          <Link to="/estimate" className="text-center bg-[#FFD60A] hover:bg-[#E6C000] text-[#1A1A1A] font-medium py-3 px-6 rounded-md transition-colors">
            Пройти квіз — 2 хвилини
          </Link>
        </div>
      </div>
    </section>
  );
}
