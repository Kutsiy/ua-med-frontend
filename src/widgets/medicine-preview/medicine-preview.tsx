'use client';

import { useTranslations } from 'next-intl';
import { SectionHeader } from '@/src/shared/ui';
import MedicineResultCard from '@/src/widgets/medicine-result-card/medicine-result-card';
import { MEDICINES } from '@/src/entities/medicine';

export function MedicinePreview() {
  const t = useTranslations('MedicinePreview');

  return (
    <section id="medicines" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <SectionHeader
        title={t('title')}
        subtitle={t('subtitle')}
        linkLabel={t('allMedicines')}
        linkHref="/catalog"
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {MEDICINES.slice(0, 4).map((item) => (
          <MedicineResultCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
