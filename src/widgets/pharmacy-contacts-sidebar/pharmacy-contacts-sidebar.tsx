'use client';

import React from 'react';
import { MapPin, Phone, Pill } from 'lucide-react';
import { Button } from '@/src/shared/ui/button';
import { Link } from '@/src/shared/configs';

interface PharmacyContactsSidebarProps {
  phone: string;
  address: string;
}

export function PharmacyContactsSidebar({ phone, address }: PharmacyContactsSidebarProps) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-xs">
      <h3 className="text-sm font-semibold text-foreground">Контакти</h3>
      <ul className="mt-3 space-y-3 text-sm">
        <li className="inline-flex items-start gap-2 text-text-muted">
          <Phone className="mt-0.5 h-4 w-4 text-brand-green shrink-0" />
          <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="hover:text-brand-green transition-colors">
            {phone}
          </a>
        </li>
        <li className="inline-flex items-start gap-2 text-text-muted">
          <MapPin className="mt-0.5 h-4 w-4 text-brand-green shrink-0" />
          <span>{address}</span>
        </li>
      </ul>
      <Button asChild className="mt-4 w-full gap-1.5 cursor-pointer bg-brand-green hover:bg-brand-green/90 text-white">
        <Link href="/catalog">
          <Pill className="h-4 w-4" /> Забронювати ліки
        </Link>
      </Button>
    </div>
  );
}

export default PharmacyContactsSidebar;
