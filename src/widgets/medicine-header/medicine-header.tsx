'use client';

import React, { useState } from 'react';
import { Link } from '@/src/shared/configs';
import { useTranslations } from 'next-intl';
import { ChevronRight, Star, Share2, Heart, ShieldCheck, FileText, Home } from 'lucide-react';
import { MedicineDetail } from '@/src/entities/medicine';

interface MedicineHeaderProps {
  medicine: MedicineDetail;
}

export function MedicineHeader({ medicine }: MedicineHeaderProps) {
  const t = useTranslations('MedicineDetails');
  const [copied, setCopied] = useState(false);
  const [favorite, setFavorite] = useState(false);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <header className="relative border-b border-border bg-secondary/30 py-6">
      <div className="pointer-events-none absolute h-[500px] top-[-380px] w-full bg-radial from-primary/85 to-primary/20 rounded-full z-0 blur-2xl"></div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-2">
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-1.5 text-xs text-text-muted bg-card/60 border border-border/60 backdrop-blur-sm rounded-full px-3.5 py-1.5"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
            >
              <Home className="h-3.5 w-3.5" />
              {t('breadcrumbs.home')}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-text-muted/60" />
            <Link href="/catalog" className="hover:text-foreground transition-colors">
              {t('breadcrumbs.catalog')}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-text-muted/60" />
            <span className="font-medium text-foreground truncate max-w-[200px] sm:max-w-none">
              {medicine.name}
            </span>
          </nav>
        </div>

        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-brand-green/10 px-2.5 py-0.5 text-xs font-semibold text-brand-green border border-brand-green/20">
                {medicine.category}
              </span>
              {medicine.prescriptionRequired ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-600 border border-amber-500/20">
                  <FileText className="h-3 w-3" />
                  {t('prescription.required')}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 border border-emerald-500/20">
                  <ShieldCheck className="h-3 w-3" />
                  {t('prescription.overCounter')}
                </span>
              )}
            </div>

            <h1 className="mt-1.5 text-2xl font-extrabold text-foreground sm:text-3xl tracking-tight">
              {medicine.name}
            </h1>

            <p className="mt-1 text-xs text-text-muted sm:text-sm">
              {t('activeSubstance')}{' '}
              <span className="font-semibold text-foreground">{medicine.activeSubstance}</span>
              {' • '}
              {t('manufacturer')}{' '}
              <span className="font-medium text-foreground">
                {medicine.manufacturer} ({medicine.country})
              </span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-xl bg-accent px-3 py-1.5 text-xs">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="font-bold text-foreground">{medicine.rating}</span>
              <span className="text-text-muted">
                {t('reviewsCount', { count: medicine.reviewsCount })}
              </span>
            </div>

            <button
              onClick={() => setFavorite(!favorite)}
              aria-label={t('favorite')}
              className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-all cursor-pointer ${
                favorite
                  ? 'border-rose-500/30 bg-rose-500/10 text-rose-500'
                  : 'border-border bg-card text-text-muted hover:border-foreground hover:text-foreground'
              }`}
            >
              <Heart className={`h-4.5 w-4.5 ${favorite ? 'fill-rose-500' : ''}`} />
            </button>

            <button
              onClick={handleShare}
              aria-label={t('share')}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-text-muted hover:border-foreground hover:text-foreground transition-all cursor-pointer"
            >
              <Share2 className="h-4.5 w-4.5" />
              {copied && (
                <span className="absolute -bottom-8 right-0 rounded-md bg-foreground px-2 py-1 text-[10px] font-semibold text-background shadow-md whitespace-nowrap">
                  {t('copied')}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default MedicineHeader;
