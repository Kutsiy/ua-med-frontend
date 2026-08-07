'use client';

import React from 'react';
import { Navigation } from 'lucide-react';
import { MapView } from '@/src/shared/ui/map-view';
import { PharmacyDetail } from '@/src/entities/pharmacy';

interface PharmacyMapCardProps {
  pharmacy: PharmacyDetail;
}

export function PharmacyMapCard({ pharmacy }: PharmacyMapCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-xs">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-foreground">Розташування на карті</h2>
        <a
          href={pharmacy.routeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-sm font-medium text-brand-green hover:underline cursor-pointer"
        >
          <Navigation className="h-4 w-4" /> Прокласти маршрут
        </a>
      </div>
      <div className="mt-3 h-64 overflow-hidden rounded-lg border border-border sm:h-80">
        <MapView position={pharmacy.coordinates} name={pharmacy.name} />
      </div>
    </div>
  );
}

export default PharmacyMapCard;
