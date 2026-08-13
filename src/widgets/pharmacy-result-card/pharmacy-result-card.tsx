'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { MapPin, Navigation, Clock, Star, ArrowRight, ShoppingBag, Truck } from 'lucide-react';
import { PharmacyItem } from '@/src/feature/pharmacy-search/model/get-pharmacies';
import { Link } from '@/src/shared/configs';

interface PharmacyResultCardProps {
  item: PharmacyItem;
}

export function PharmacyResultCard({ item }: PharmacyResultCardProps) {
  const t = useTranslations('Catalog');

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-border bg-card p-4 shadow-xs transition-all hover:shadow-md hover:border-brand-green/30">
      <div>
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green font-bold text-base border border-brand-green/20">
            {item.initialLetter}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-bold text-foreground text-base leading-snug truncate">
              {item.name}
            </h3>
            <p className="mt-0.5 text-xs text-text-muted truncate">{item.chain}</p>
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-green/10 px-2.5 py-0.5 text-xs font-semibold text-brand-green border border-brand-green/20">
            {item.district}
          </span>
          <div className="flex items-center gap-1 text-xs">
            <Star className="size-3.5 fill-amber-400 text-amber-400" />
            <span className="font-bold text-foreground">{item.rating}</span>
            <span className="text-text-muted">{t('reviewsCount', { count: item.reviews })}</span>
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-1.5 text-xs text-text-muted">
          <div className="flex items-center gap-1.5">
            <MapPin className="size-3.5 shrink-0 text-brand-green" />
            <span className="truncate">{item.address}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5">
              <Navigation className="size-3.5 shrink-0 text-text-muted" />
              {item.distance}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5 shrink-0 text-text-muted" />
              {item.hours}
            </span>
          </div>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center gap-1.5 text-[11px]">
          {item.isOpen ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-semibold text-emerald-600 border border-emerald-500/20">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              {t('pharmacyCard.open')}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-0.5 font-medium text-text-muted border border-border">
              <span className="size-1.5 rounded-full bg-text-muted" />
              {t('pharmacyCard.closed')}
            </span>
          )}

          {item.hasDelivery && (
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-green/10 px-2 py-0.5 font-medium text-brand-green border border-brand-green/20">
              <Truck className="size-3" />
              {t('pharmacyCard.delivery')}
            </span>
          )}

          {item.hasBooking && (
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-green/10 px-2 py-0.5 font-medium text-brand-green border border-brand-green/20">
              <ShoppingBag className="size-3" />
              {t('pharmacyCard.booking')}
            </span>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-3">
        <div className="inline-flex flex-col justify-center rounded-lg bg-brand-green/10 border border-brand-green/25 px-2.5 py-1">
          <span className="block text-[9px] font-bold uppercase tracking-wider text-text-muted leading-tight">
            {t('pharmacyCard.itemsCount')}
          </span>
          <span className="text-sm font-extrabold text-brand-green tracking-tight leading-tight">
            {item.medicinesCount.toLocaleString()}+
          </span>
        </div>

        <Link
          href={`/pharmacy/${item.id}`}
          className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-xs hover:bg-brand-green/10 hover:border-brand-green/30 transition-colors cursor-pointer"
        >
          <span>{t('pharmacyCard.view')}</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </article>
  );
}

export default PharmacyResultCard;
