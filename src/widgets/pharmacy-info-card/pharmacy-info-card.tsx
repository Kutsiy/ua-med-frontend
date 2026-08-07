'use client';

import React from 'react';
import { Clock, MapPin, Star } from 'lucide-react';
import { PharmacyDetail } from '@/src/entities/pharmacy';

interface PharmacyInfoCardProps {
  pharmacy: PharmacyDetail;
}

export function PharmacyInfoCard({ pharmacy }: PharmacyInfoCardProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-600 border border-emerald-500/20">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {pharmacy.statusText}
          </span>
          <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
            <MapPin className="h-4 w-4 text-brand-green shrink-0" /> {pharmacy.address}
          </p>
          <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-text-muted">
            <Clock className="h-4 w-4 text-brand-green shrink-0" /> {pharmacy.todayHours}
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-accent/60 px-3 py-2 border border-border/50">
          <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
          <div>
            <p className="text-sm font-bold text-foreground leading-tight">{pharmacy.rating}</p>
            <p className="text-xs text-text-muted leading-tight">{pharmacy.reviewsCount} відгуків</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PharmacyInfoCard;
