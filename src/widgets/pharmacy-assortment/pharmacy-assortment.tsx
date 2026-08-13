'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Pill, ArrowRight, Search, CheckCircle2 } from 'lucide-react';
import { Link } from '@/src/shared/configs';
import { PharmacyAssortmentItem } from '@/src/entities/pharmacy';

interface PharmacyAssortmentProps {
  assortment: PharmacyAssortmentItem[];
}

export function PharmacyAssortment({ assortment }: PharmacyAssortmentProps) {
  const t = useTranslations('PharmacyDetails.assortment');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAssortment = assortment.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.form.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm shadow-brand-green/5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border/60 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green border border-brand-green/20">
            <Pill className="size-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold tracking-tight text-foreground">{t('title')}</h2>
            <p className="text-xs text-text-muted">
              {t('foundCount', { count: filteredAssortment.length })}
            </p>
          </div>
        </div>

        <div className="relative min-w-[240px] sm:w-64">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-muted pointer-events-none" />
          <input
            type="text"
            placeholder={t('searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-9 w-full rounded-xl border border-border bg-accent/30 pl-9 pr-3 text-xs text-foreground placeholder:text-text-muted outline-none focus:border-brand-green focus:bg-card transition-all"
          />
        </div>
      </div>

      <div className="mt-4 space-y-2.5">
        {filteredAssortment.length > 0 ? (
          filteredAssortment.map((m) => (
            <div
              key={m.id || m.name}
              className="group flex flex-col gap-3 rounded-xl border border-border/80 bg-card/60 p-3.5 transition-all duration-200 hover:border-brand-green/40 hover:bg-card hover:shadow-md hover:shadow-brand-green/5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green border border-brand-green/20 group-hover:scale-105 group-hover:bg-brand-green/20 group-hover:border-brand-green/40 transition-all duration-200">
                  <Pill className="size-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate text-sm font-bold text-foreground transition-colors">
                      {m.name}
                    </h3>
                    <span className="hidden items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 border border-emerald-500/20 sm:inline-flex">
                      <CheckCircle2 className="size-3" /> {t('inStock')}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-text-muted">{m.form}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-border/40 pt-2 sm:border-t-0 sm:pt-0 shrink-0">
                <div className="inline-flex flex-col justify-center rounded-xl bg-brand-green/10 border border-brand-green/20 px-3 py-1 text-right">
                  <span className="block text-[9px] font-extrabold uppercase tracking-wider text-text-muted leading-tight">
                    ЦІНА
                  </span>
                  <span className="text-base font-black text-brand-green tracking-tight leading-tight">
                    {m.price} ₴
                  </span>
                </div>

                <Link
                  href={m.medicineId ? `/medicine/${m.medicineId}` : '/medicine-details'}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-4 py-2 text-xs font-bold text-foreground shadow-2xs hover:border-brand-green hover:bg-brand-green/10 hover:text-brand-green transition-all cursor-pointer"
                >
                  <span>{t('details')}</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="py-8 text-center text-xs text-text-muted">{t('nothingFound')}</div>
        )}
      </div>
    </div>
  );
}

export default PharmacyAssortment;
