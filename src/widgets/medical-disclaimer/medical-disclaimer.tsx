'use client';

import React from 'react';
import { AlertTriangle } from 'lucide-react';

export function MedicalDisclaimer() {
  return (
    <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-amber-950 dark:text-amber-200">
      <div className="flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
        <div className="text-xs space-y-1">
          <h4 className="font-bold">Самолікування може бути шкідливим для вашого здоров’я</h4>
          <p className="leading-relaxed opacity-90">
            Інформація про препарат надана виключно з ознайомчою метою. Перед застосуванням лікарського засобу обов’язково проконсультуйтеся з лікарем та ознайомтеся з офіційною інструкцією.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MedicalDisclaimer;
