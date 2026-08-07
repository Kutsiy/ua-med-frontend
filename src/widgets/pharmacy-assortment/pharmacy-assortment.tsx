'use client';

import React from 'react';
import { Pill } from 'lucide-react';
import { Button } from '@/src/shared/ui/button';
import { Link } from '@/src/shared/configs';
import { PharmacyAssortmentItem } from '@/src/entities/pharmacy';

interface PharmacyAssortmentProps {
  assortment: PharmacyAssortmentItem[];
}

export function PharmacyAssortment({ assortment }: PharmacyAssortmentProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-xs">
      <h2 className="text-base font-semibold text-foreground">Асортимент ліків</h2>
      <div className="mt-4 space-y-2">
        {assortment.map((m) => (
          <div
            key={m.id || m.name}
            className="flex items-center justify-between gap-3 rounded-lg border border-border p-3 hover:border-brand-green/30 transition-colors"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-green/10 text-brand-green">
                <Pill className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">{m.name}</p>
                <p className="truncate text-xs text-text-muted">{m.form}</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="text-sm font-bold text-brand-green">{m.price} ₴</span>
              <Button asChild size="sm" variant="outline" className="cursor-pointer">
                <Link href={m.medicineId ? `/medicine/${m.medicineId}` : '/medicine-details'}>
                  Деталі
                </Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PharmacyAssortment;
