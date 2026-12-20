'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { Sliders } from 'lucide-react';
import { MEDICINE, MedicineDetail } from '@/src/entities/medicine';

interface CharacteristicsProps {
  medicine?: MedicineDetail;
}

export function Characteristics({ medicine = MEDICINE }: CharacteristicsProps) {
  const t = useTranslations('MedicineDetails.characteristics');

  const items = [
    { label: t('labels.tradeName'), value: medicine.tradeName || medicine.name },
    { label: t('labels.manufacturer'), value: medicine.manufacturer },
    { label: t('labels.country'), value: medicine.country },
    { label: t('labels.atxCode'), value: medicine.atxCode || 'M01AE01' },
    { label: t('labels.dosage'), value: medicine.dosage },
    { label: t('labels.form'), value: medicine.form },
    { label: t('labels.package'), value: medicine.packageQuantity || '24 шт.' },
    { label: t('labels.prescription'), value: medicine.prescriptionRequired ? t('prescriptionYes') : t('prescriptionNo') },
    { label: t('labels.barcode'), value: medicine.barcode || '5054563 09874 5' },
  ];

  return (
    <section className="mt-12 rounded-2xl border border-border bg-card p-6 shadow-xs">
      <div className="flex items-center gap-2 border-b border-border pb-4 mb-4">
        <Sliders className="h-5 w-5 text-brand-green" />
        <h2 className="text-xl font-extrabold text-foreground tracking-tight">
          {t('title')}
        </h2>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="divide-y divide-border/60 text-xs">
          {items.map((item, idx) => (
            <div
              key={idx}
              className={`flex items-center justify-between p-3.5 sm:px-6 ${
                idx % 2 === 0 ? 'bg-accent/20' : 'bg-card'
              }`}
            >
              <span className="font-medium text-text-muted">{item.label}</span>
              <span className="font-bold text-foreground text-right">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Characteristics;
