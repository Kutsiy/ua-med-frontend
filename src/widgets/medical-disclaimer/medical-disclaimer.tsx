'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { AlertTriangle } from 'lucide-react';

export function MedicalDisclaimer() {
  const t = useTranslations('MedicineDetails.disclaimer');

  return (
    <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-amber-950 dark:text-amber-200">
      <div className="flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
        <div className="text-xs space-y-1">
          <h4 className="font-bold">{t('title')}</h4>
          <p className="leading-relaxed opacity-90">
            {t('text')}
          </p>
        </div>
      </div>
    </div>
  );
}

export default MedicalDisclaimer;
