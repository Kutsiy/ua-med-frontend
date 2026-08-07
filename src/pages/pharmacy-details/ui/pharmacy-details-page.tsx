'use client';

import React, { useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { getPharmacyDetailById } from '@/src/entities/pharmacy';
import {
  PharmacyHeader,
  PharmacyInfoCard,
  PharmacyMapCard,
  PharmacyAssortment,
  PharmacyContactsSidebar,
  PharmacyScheduleSidebar,
} from '@/src/widgets';

interface PharmacyDetailsPageProps {
  id?: string;
}

export function PharmacyDetailsPage({ id }: PharmacyDetailsPageProps) {
  const tCrumbs = useTranslations('PharmacyDetails.crumbs');
  const pharmacy = useMemo(() => getPharmacyDetailById(id), [id]);

  const crumbs = [
    { label: tCrumbs('pharmacies'), href: '/catalog?tab=pharmacies' },
    { label: pharmacy.chain.replace(/^Мережа аптек «?|»?$/g, '') || 'Подорожник' },
  ];

  return (
    <div className="pb-12">
      <PharmacyHeader
        title={pharmacy.name}
        subtitle={`${pharmacy.chain} · ${pharmacy.city}`}
        crumbs={crumbs}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <PharmacyInfoCard pharmacy={pharmacy} />
            <PharmacyMapCard pharmacy={pharmacy} />
            <PharmacyAssortment assortment={pharmacy.assortment} />
          </div>

          <aside className="space-y-4 lg:sticky lg:top-20 lg:h-fit">
            <PharmacyContactsSidebar phone={pharmacy.phone} address={pharmacy.address} />
            <PharmacyScheduleSidebar schedule={pharmacy.schedule} />
          </aside>
        </div>
      </div>
    </div>
  );
}

export default PharmacyDetailsPage;
