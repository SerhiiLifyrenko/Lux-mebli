import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileCheck, Wrench, Plug } from 'lucide-react';

// Блок «Власник» (замість згенерованої «Команди», 01.12.2026).
// Фото — справжнє, від Сергія. Тексти — лише підтверджені факти з «02 Факти бізнесу».
const points = [
  {
    icon: FileCheck,
    text: "Ціну й дату монтажу фіксуємо в договорі — і я відповідаю, щоб вони не змінились.",
  },
  {
    icon: Wrench,
    text: "У кухнях — фурнітура Blum на всьому: ящики, петлі, підйомники.",
  },
  {
    icon: Plug,
    text: "Поки йде ремонт — підкажу, куди вивести розетки, воду й витяжку під майбутню кухню.",
  },
];

export default function Team() {
  return (
    <section className="py-8 md:py-12 bg-[#111111] relative border-t border-white/5" id="team">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="container mx-auto px-4 md:px-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center max-w-5xl mx-auto">
          <div className="w-full max-w-sm md:max-w-md mx-auto">
            <div className="aspect-[3/4] overflow-hidden rounded-xl border border-white/10">
              <img
                loading="lazy"
                src="/owner/serhii-v2.webp"
                srcSet="/owner/serhii-v2-600.webp 600w, /owner/serhii-v2.webp 1200w"
                sizes="(min-width: 768px) 448px, 90vw"
                alt="Сергій — власник Lux Kitchen"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div>
            <h2 className="text-3xl md:text-5xl font-bold font-serif text-white mb-3">
              За кожне замовлення відповідаю <span className="text-[#FFD60A]">особисто</span>
            </h2>
            <p className="text-[#FFD60A] font-medium mb-8 text-sm uppercase tracking-wider">
              Сергій · власник Lux Kitchen
            </p>

            <ul className="space-y-5 mb-10">
              {points.map(({ icon: Icon, text }, idx) => (
                <li key={idx} className="flex gap-4">
                  <Icon className="w-6 h-6 text-[#FFD60A] shrink-0 mt-0.5" />
                  <p className="text-gray-300 text-lg leading-relaxed">{text}</p>
                </li>
              ))}
            </ul>

            <Link
              to="/estimate"
              className="inline-block text-center bg-[#FFD60A] hover:bg-[#E6C000] text-[#1A1A1A] font-medium py-4 px-8 rounded-md transition-colors"
            >
              Порахувати вартість
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
