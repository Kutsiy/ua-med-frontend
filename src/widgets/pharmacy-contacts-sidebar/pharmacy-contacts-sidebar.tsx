'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { MapPin, Phone, Pill } from 'lucide-react';
import { Link } from '@/src/shared/configs';

interface PharmacyContactsSidebarProps {
  phone: string;
  address: string;
}

export function PharmacyContactsSidebar({ phone, address }: PharmacyContactsSidebarProps) {
  const t = useTranslations('PharmacyDetails.contacts');

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-xs">
      <h3 className="text-sm font-bold text-foreground">{t('title')}</h3>
      <ul className="mt-3 space-y-3 text-sm">
        <li className="inline-flex items-start gap-2 text-text-muted">
          <Phone className="mt-0.5 h-4 w-4 text-brand-green shrink-0" />
          <a
            href={`tel:${phone.replace(/[^\d+]/g, '')}`}
            className="hover:text-brand-green transition-colors"
          >
            {phone}
          </a>
        </li>
        <li className="inline-flex items-start gap-2 text-text-muted">
          <MapPin className="mt-0.5 h-4 w-4 text-brand-green shrink-0" />
          <span>{address}</span>
        </li>
      </ul>
      <Link
        href="/catalog"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-green py-3 text-base font-bold text-white shadow-md shadow-brand-green/20 hover:bg-brand-green/90 transition-all cursor-pointer"
      >
        <Pill className="h-5 w-5 shrink-0" />
        <span>{t('reserveButton')}</span>
      </Link>
    </div>
  );
}

export default PharmacyContactsSidebar;
