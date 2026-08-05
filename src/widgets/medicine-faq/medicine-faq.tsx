'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { MedicineFaqItem } from '@/src/entities/medicine';

const FAQS: MedicineFaqItem[] = [
  {
    question: 'Через скільки хвилин починає діяти Нурофен Форте?',
    answer:
      'Завдяки подвійній концентрації ібупрофену (400 мг) препарат розчиняється та починає знеболювальну дію вже через 15 хвилин після прийому, а максимальний ефект досягається через 45-60 хвилин.',
  },
  {
    question: 'Чи можна приймати Нурофен Форте на голодний шлунок?',
    answer:
      'Рекомендується приймати таблетки під час або після їди, запиваючи великою кількістю води. Це зменшує ризик подразнення слизової оболонки шлунка.',
  },
  {
    question: 'Яка максимальна добова доза для дорослих?',
    answer:
      'Максимальна добова доза ібупрофену для дорослих становить 1200 мг (тобто не більше 3 таблеток Нурофен Форте по 400 мг на добу з інтервалом не менше 4-6 годин).',
  },
  {
    question: 'Чи можна приймати препарат під час вагітності?',
    answer:
      'У І та ІІ триместрі вагітності прийом можливий виключно за призначенням лікаря. У ІІІ триместрі прийом препарату суворо протипоказаний.',
  },
];

export function MedicineFaq() {
  const t = useTranslations('MedicineDetails.faq');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="mt-12 rounded-2xl border border-border bg-card p-6 shadow-xs">
      <div className="flex items-center gap-2 border-b border-border pb-4">
        <HelpCircle className="h-5 w-5 text-brand-green" />
        <h2 className="text-xl font-extrabold text-foreground tracking-tight">
          {t('title')}
        </h2>
      </div>

      <div className="mt-4 space-y-3">
        {FAQS.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="overflow-hidden rounded-xl border border-border bg-accent/30 transition-colors"
            >
              <button
                onClick={() => toggle(idx)}
                className="flex w-full items-center justify-between p-4 text-left font-bold text-xs sm:text-sm text-foreground hover:text-brand-green transition-colors cursor-pointer"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-text-muted transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-brand-green' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-border/50 p-4 text-xs text-foreground/90 leading-relaxed bg-card/60">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default MedicineFaq;
