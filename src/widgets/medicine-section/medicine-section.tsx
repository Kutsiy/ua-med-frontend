'use client';

import React from 'react';

interface MedicineSectionProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function MedicineSection({ title, subtitle, children }: MedicineSectionProps) {
  return (
    <section className="mt-12">
      <div className="mb-4">
        <h2 className="text-xl font-extrabold text-foreground tracking-tight">{title}</h2>
        {subtitle && <p className="mt-0.5 text-xs text-text-muted">{subtitle}</p>}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {children}
      </div>
    </section>
  );
}

export default MedicineSection;
