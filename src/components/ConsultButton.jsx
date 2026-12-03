import React, { useState } from 'react';
import { Phone, MessageCircle, Send } from 'lucide-react';
import { contacts } from '../data/contacts';
import { track } from '../lib/pixel';

// Кнопка «Замовити консультацію» (Сергій 02.12.2026): натиск відкриває вибір — дзвінок, Viber, Telegram.
export default function ConsultButton({ className = '' }) {
  const [open, setOpen] = useState(false);
  const opt = 'inline-flex items-center justify-center gap-1.5 text-center leading-tight border border-[#FFD60A] text-[#FFD60A] hover:bg-[#FFD60A] hover:text-[#1A1A1A] font-medium py-3 px-3 rounded-md transition-colors text-sm';

  return (
    <div className={`flex justify-center ${className}`}>
      {open ? (
        <div className="grid grid-cols-2 gap-2 w-full max-w-sm">
          <a href={contacts.viberHref} onClick={() => track('Contact', { content_name: 'consult_viber' })} className={opt}>
            <MessageCircle className="w-4 h-4 shrink-0" />Написати у Viber
          </a>
          <a href={contacts.telegramHref} onClick={() => track('Contact', { content_name: 'consult_telegram' })}
            target="_blank" rel="noopener noreferrer" className={opt}>
            <Send className="w-4 h-4 shrink-0" />Написати в Telegram
          </a>
          <a href={contacts.phoneHref} onClick={() => track('Contact', { content_name: 'consult_phone' })}
            className="col-span-2 inline-flex items-center justify-center gap-2 bg-[#FFD60A] hover:bg-[#E6C000] text-[#1A1A1A] font-medium py-3 px-3 rounded-md transition-colors text-sm">
            <Phone className="w-4 h-4" />Подзвонити: {contacts.phoneDisplay}
          </a>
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
