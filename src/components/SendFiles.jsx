import React, { useState } from 'react';
import { Upload, MessageCircle, Send } from 'lucide-react';
import { contacts } from '../data/contacts';
import { track } from '../lib/pixel';

// Кнопка «Надіслати свій проєкт, заміри або фото приміщення» (Сергій 02.12.2026).
// Форма сайту (Web3Forms) файли не приймає, тому файли — у Viber / Telegram: кнопка відкриває вибір месенджера.
export default function SendFiles({ className = '' }) {
  const [open, setOpen] = useState(false);
  const go = (name) => track('Contact', { content_name: `send_files_${name}` });
  const btn = 'inline-flex items-center justify-center gap-2 border border-[#FFD60A] text-[#FFD60A] hover:bg-[#FFD60A] hover:text-[#1A1A1A] font-medium py-3 px-3 rounded-md transition-colors text-sm text-center leading-tight';

  return (
    <div className={`rounded-2xl border border-white/10 bg-[#1A1A1A] p-5 md:p-6 ${className}`}>
      <p className="text-lg md:text-xl font-serif font-bold text-white mb-1">Вже є проєкт, заміри чи фото приміщення?</p>
      <p className="text-gray-300 mb-4">Надішліть у Viber або Telegram — порахую за ними й підкажу безкоштовно.</p>
      {open ? (
        <div className="grid grid-cols-2 gap-2 sm:max-w-sm">
          <a href={contacts.viberHref} onClick={() => go('viber')} className={btn}>
            <MessageCircle className="w-4 h-4 shrink-0" />Надіслати у Viber
          </a>
          <a href={contacts.telegramHref} onClick={() => go('telegram')} target="_blank" rel="noopener noreferrer" className={btn}>
            <Send className="w-4 h-4 shrink-0" />Надіслати в Telegram
          </a>
        </div>
      ) : (
        <button type="button" onClick={() => setOpen(true)}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FFD60A] hover:bg-[#E6C000] text-[#1A1A1A] font-medium py-3.5 px-6 rounded-md transition-colors">
          <Upload className="w-5 h-5" />Надіслати проєкт, заміри або фото
        </button>
      )}
    </div>
  );
}
