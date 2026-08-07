'use client';

import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { PharmacyScheduleItem } from '@/src/entities/pharmacy';

interface PharmacyScheduleSidebarProps {
  schedule: PharmacyScheduleItem[];
}

export function PharmacyScheduleSidebar({ schedule }: PharmacyScheduleSidebarProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-xs">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between cursor-pointer"
      >
        <h3 className="text-sm font-semibold text-foreground">Графік роботи</h3>
        <ChevronDown
          className={`h-4 w-4 text-text-muted transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <ul className={`mt-3 space-y-2 text-sm ${open ? 'block' : 'hidden'}`}>
        {schedule.map((s) => (
          <li
            key={s.day}
            className={`flex justify-between rounded-md px-2 py-1.5 ${
              s.isToday
                ? 'bg-brand-green/10 font-medium text-foreground border border-brand-green/20'
                : 'text-text-muted'
            }`}
          >
            <span>{s.day}</span>
            <span>{s.hours}</span>
          </li>
        ))}
      </ul>

      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-3 text-left w-full text-sm text-text-muted cursor-pointer group"
        >
          Пн–Пт: 08:00–22:00 ·{' '}
          <span className="inline-flex items-center gap-1 font-medium text-brand-green group-hover:underline">
            Детальніше <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>
      )}
    </div>
  );
}

export default PharmacyScheduleSidebar;
