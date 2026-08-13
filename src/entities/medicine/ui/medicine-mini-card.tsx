'use client';

import React from 'react';
import { Link } from '@/src/shared/configs';
import { useTranslations } from 'next-intl';
import { Pill, Star, ArrowRight } from 'lucide-react';
import { MedicineMiniItem } from '../model/details-types';

interface MedicineMiniCardProps {
  item: MedicineMiniItem;
}

export function MedicineMiniCard({ item }: MedicineMiniCardProps) {
  const t = useTranslations('MedicineDetails.miniCard');

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-green/30 hover:shadow-lg hover:shadow-brand-green/5">
      <div>
        <div className="flex items-center justify-between gap-2">
          {item.category ? (
            <span className="rounded-md bg-accent px-2 py-0.5 text-[11px] font-semibold text-text-muted">
              {item.category}
            </span>
          ) : (
            <span />
          )}
          {item.badge && (
            <span className="rounded-md bg-brand-green/10 px-2 py-0.5 text-[11px] font-semibold text-brand-green border border-brand-green/20">
              {item.badge}
            </span>
          )}
        </div>

        <div className="relative my-3 flex h-32 w-full items-center justify-center overflow-hidden rounded-xl bg-accent/40 group-hover:bg-accent/60 transition-colors">
          {item.image ? (
            <img
              src={item.image}
              alt={item.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green">
              <Pill className="h-6 w-6" />
            </div>
          )}
        </div>

        <h4 className="text-sm font-bold text-foreground line-clamp-2 leading-tight group-hover:text-brand-green transition-colors">
          {item.name}
        </h4>
        <p className="mt-1 text-xs text-text-muted line-clamp-1">{item.form}</p>

        {item.rating && (
          <div className="mt-2 flex items-center gap-1 text-xs text-text-muted">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-foreground">{item.rating}</span>
            {item.reviewsCount !== undefined && (
              <span className="text-[11px]">({item.reviewsCount})</span>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-3">
        <div>
          {item.oldPrice && (
            <span className="block text-[11px] text-text-muted line-through">
              {item.oldPrice} ₴
            </span>
          )}
          <span className="text-base font-extrabold text-brand-green leading-tight">
            {item.price} ₴
          </span>
        </div>

        <Link
          href={`/medicine/${item.id || 'detail'}`}
          className="inline-flex items-center gap-1 rounded-xl border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:border-brand-green hover:bg-brand-green/10 hover:text-brand-green transition-all"
        >
          <span>{t('details')}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}

export default MedicineMiniCard;
