'use client';

import React from 'react';
import { Stethoscope, Building2, Briefcase, Star, ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/src/shared/configs';
import { DoctorItem } from '@/src/entities/doctor/model';

interface DoctorResultCardProps {
  item: DoctorItem;
}

export default function DoctorResultCard({ item }: DoctorResultCardProps) {
  const t = useTranslations('Catalog');

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-border bg-card p-4 shadow-xs transition-all hover:shadow-md hover:border-brand-green/30">
      <div>
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green border border-brand-green/20">
            <Stethoscope className="size-5 text-brand-green" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-bold text-foreground text-base leading-snug line-clamp-1">
              {item.name}
            </h3>
            <p className="mt-0.5 text-xs text-text-muted line-clamp-1">{item.specialty}</p>
          </div>
        </div>

        <div className="mt-2.5">
          <span className="inline-flex items-center rounded-full bg-brand-green/10 px-2.5 py-0.5 text-xs font-semibold text-brand-green border border-brand-green/20">
            {item.specialty}
          </span>
        </div>

        <div className="mt-3 flex flex-col gap-1.5 text-xs text-text-muted">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1">
              <Briefcase className="size-3.5 shrink-0 text-brand-green" />
              {item.experience}
            </span>
            <span className="inline-flex items-center gap-1">
              <Star className="size-3.5 shrink-0 fill-amber-400 text-amber-400" />
              <span className="font-medium text-foreground">{item.rating}</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Building2 className="size-3.5 shrink-0 text-brand-green" />
            <span className="font-medium text-foreground truncate">{item.clinic}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between pt-1">
        <div className="inline-flex flex-col justify-center rounded-lg bg-brand-green/10 border border-brand-green/25 px-3 py-1">
          <span className="block text-[9px] font-bold uppercase tracking-wider text-text-muted leading-tight">
            {t('priceLabel') || 'ЦІНА'}
          </span>
          <span className="text-lg font-extrabold text-brand-green tracking-tight leading-tight">
            {item.price} ₴
          </span>
        </div>

        <Link
          href="/doctor-appointment"
          className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-xs hover:bg-brand-green/10 hover:border-brand-green/30 transition-colors cursor-pointer"
        >
          <span>{t('book') || 'Записатися'}</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </article>
  );
}
