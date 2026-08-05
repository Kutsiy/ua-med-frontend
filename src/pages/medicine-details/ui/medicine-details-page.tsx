'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { Skeleton } from '@/src/shared/ui/skeleton/skeleton';
import {
  MedicineHeader,
  MedicineGallery,
  PurchaseCard,
  PriceComparison,
  MedicineInfo,
  Characteristics,
  Reviews,
  MedicineFaq,
  MedicalDisclaimer,
  MedicineSection,
} from '@/src/widgets';
import {
  ANALOGUES,
  SUBSTITUTES,
  RELATED,
  POPULAR,
  MedicineMiniCard,
  getMedicineDetailById,
} from '@/src/entities/medicine';

interface MedicineDetailsPageProps {
  id?: string;
}

export function MedicineDetailsPage({ id }: MedicineDetailsPageProps) {
  const t = useTranslations('MedicineDetails.sections');
  const [loading, setLoading] = useState(true);

  const medicine = useMemo(() => getMedicineDetailById(id), [id]);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Skeleton className="h-6 w-64" />
        <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
          <Skeleton className="aspect-square w-full rounded-2xl" />
          <div className="space-y-4">
            <Skeleton className="h-40 w-full rounded-2xl" />
            <Skeleton className="h-24 w-full rounded-2xl" />
          </div>
        </div>
        <div className="mt-8 space-y-3">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="pb-12">
      <MedicineHeader medicine={medicine} />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
          <div>
            <MedicineGallery images={medicine.images} />
          </div>
          <aside className="space-y-4 lg:sticky lg:top-20 lg:h-fit">
            <PurchaseCard medicine={medicine} />
            <MedicalDisclaimer />
          </aside>
        </div>

        <PriceComparison medicine={medicine} />

        <MedicineInfo medicine={medicine} />

        <Characteristics medicine={medicine} />

        <MedicineSection
          title={t('analogues.title')}
          subtitle={t('analogues.subtitle')}
        >
          {ANALOGUES.map((a) => (
            <MedicineMiniCard key={a.name} item={a} />
          ))}
        </MedicineSection>

        <MedicineSection
          title={t('substitutes.title')}
          subtitle={t('substitutes.subtitle', { substance: medicine.activeSubstance.split(' ')[0] || 'Ібупрофен' })}
        >
          {SUBSTITUTES.map((a) => (
            <MedicineMiniCard key={a.name} item={a} />
          ))}
        </MedicineSection>

        <MedicineSection
          title={t('related.title')}
          subtitle={t('related.subtitle')}
        >
          {RELATED.map((a) => (
            <MedicineMiniCard key={a.name} item={a} />
          ))}
        </MedicineSection>

        <Reviews rating={medicine.rating} count={medicine.reviewsCount} />

        <MedicineFaq />

        <MedicineSection
          title={t('popular.title')}
          subtitle={t('popular.subtitle')}
        >
          {POPULAR.map((a) => (
            <MedicineMiniCard key={a.name} item={a} />
          ))}
        </MedicineSection>
      </div>
    </div>
  );
}

export default MedicineDetailsPage;
