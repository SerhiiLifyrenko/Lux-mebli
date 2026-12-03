import React, { useState } from 'react';
import { Phone, MessageCircle, Send } from 'lucide-react';
import { contacts } from '../data/contacts';
import { track } from '../lib/pixel';

// Кнопка «Замовити консультацію» (Сергій 02.12.2026): натиск відкриває вибір — дзвінок, Viber, Telegram.
export default function ConsultButton({ className = '' }) {
  const [open, setOpen] = useState(false);
  const opt = 'inline-flex flex-col items-center justify-center gap-1 border border-[#FFD60A] text-[#FFD60A] hover:bg-[#FFD60A] hover:text-[#1A1A1A] font-medium py-3 px-3 rounded-md transition-colors text-sm';

  return (
    <div className={`flex justify-center ${className}`}>
      {open ? (
        <div className="w-full max-w-sm">
        <p className="text-center text-white font-medium mb-3">Напишіть або подзвоніть — відповідаю сам за 15–30 хвилин</p>
        <div className="grid grid-cols-3 gap-2 w-full max-w-sm">
          <a href={contacts.phoneHref} onClick={() => track('Contact', { content_name: 'consult_phone' })} className={opt}>
            <Phone className="w-5 h-5" />Дзвінок
          </a>
          <a href={contacts.viberHref} onClick={() => track('Contact', { content_name: 'consult_viber' })} className={opt}>
            <MessageCircle className="w-5 h-5" />Viber
          </a>
          <a href={contacts.telegramHref} onClick={() => track('Contact', { content_name: 'consult_telegram' })}
            target="_blank" rel="noopener noreferrer" className={opt}>
            <Send className="w-5 h-5" />Telegram
          </a>
        </div>
        </div>
      ) : (
        <button type="button" onClick={() => setOpen(true)}
          className="bg-[#FFD60A] hover:bg-[#E6C000] text-[#1A1A1A] font-medium py-4 px-8 rounded-md transition-colors">
          Замовити консультацію
        </button>
      )}
    </div>
  );
}
