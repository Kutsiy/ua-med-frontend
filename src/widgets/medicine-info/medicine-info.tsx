'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  FileText,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  BookOpen,
  Pill,
  Info,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { MEDICINE, MedicineDetail } from '@/src/entities/medicine';

interface MedicineInfoProps {
  medicine?: MedicineDetail;
}

export function MedicineInfo({ medicine = MEDICINE }: MedicineInfoProps) {
  const t = useTranslations('MedicineDetails.info');
  const [activeTab, setActiveTab] = useState<string>('indications');
  const [showMoreSideEffects, setShowMoreSideEffects] = useState(false);

  const TABS = [
    { id: 'indications', label: t('tabs.indications'), icon: CheckCircle2 },
    { id: 'dosage', label: t('tabs.dosage'), icon: BookOpen },
    { id: 'contraindications', label: t('tabs.contraindications'), icon: ShieldAlert },
    { id: 'description', label: t('tabs.description'), icon: Info },
    { id: 'activeSubstance', label: t('tabs.activeSubstance'), icon: Pill },
    { id: 'warnings', label: t('tabs.warnings'), icon: AlertTriangle },
    { id: 'pregnancy', label: t('tabs.pregnancy'), icon: ShieldCheck },
    { id: 'sideEffects', label: t('tabs.sideEffects'), icon: AlertCircle },
    { id: 'interactions', label: t('tabs.interactions'), icon: FileText },
    { id: 'overdose', label: t('tabs.overdose'), icon: AlertTriangle },
    { id: 'storage', label: t('tabs.storage'), icon: FileText },
    { id: 'manufacturer', label: t('tabs.manufacturer'), icon: FileText },
  ];

  return (
    <section className="mt-12 rounded-2xl border border-border bg-card p-6 shadow-xs">
      <div className="flex items-center gap-2 border-b border-border pb-4">
        <FileText className="h-5 w-5 text-brand-green" />
        <h2 className="text-xl font-extrabold text-foreground tracking-tight">{t('title')}</h2>
      </div>

      <div className="mt-5 border-b border-border pb-4">
        <div className="flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-brand-green text-white shadow-md shadow-brand-green/20'
                    : 'bg-accent/60 text-foreground hover:bg-accent hover:text-brand-green'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5">
        {activeTab === 'indications' && (
          <div className="space-y-3 animate-in fade-in-50 duration-200">
            <h3 className="text-sm font-bold text-foreground">{t('headings.indications')}</h3>
            <ul className="space-y-2 text-xs text-foreground/90">
              {medicine.indications.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-green mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'dosage' && (
          <div className="space-y-4 animate-in fade-in-50 duration-200">
            <div>
              <h3 className="text-sm font-bold text-foreground mb-1">
                {t('headings.dosageRegimen')}
              </h3>
              <p className="text-xs text-foreground/90 leading-relaxed rounded-xl bg-accent/30 p-4 border border-border/50">
                {medicine.dosageRegimen || medicine.dosageAndAdministration}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-foreground mb-1">
                {t('headings.applicationMethod')}
              </h3>
              <p className="text-xs text-foreground/90 leading-relaxed rounded-xl bg-accent/30 p-4 border border-border/50">
                {medicine.applicationMethod ||
                  'Приймати внутрішньо, після їжі, запиваючи водою. Не розжовувати. При шлунковому дискомфорті приймати під час їжі.'}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'contraindications' && (
          <div className="space-y-3 animate-in fade-in-50 duration-200">
            <h3 className="text-sm font-bold text-rose-600 dark:text-rose-400">
              {t('headings.contraindications')}
            </h3>
            <ul className="space-y-2 text-xs text-foreground/90">
              {medicine.contraindications.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-rose-600 dark:text-rose-400">
                  <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'description' && (
          <div className="space-y-4 animate-in fade-in-50 duration-200">
            <div>
              <h3 className="text-sm font-bold text-foreground mb-1">
                {t('headings.generalDescription')}
              </h3>
              <p className="text-xs text-foreground/90 leading-relaxed rounded-xl bg-accent/30 p-4 border border-border/50">
                {medicine.description}
              </p>
            </div>
            {medicine.mechanismOfAction && (
              <div>
                <h3 className="text-sm font-bold text-foreground mb-1">
                  {t('headings.mechanismOfAction')}
                </h3>
                <p className="text-xs text-foreground/90 leading-relaxed rounded-xl bg-accent/30 p-4 border border-border/50">
                  {medicine.mechanismOfAction}
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'activeSubstance' && (
          <div className="space-y-3 text-xs animate-in fade-in-50 duration-200">
            <div className="rounded-xl bg-accent/30 p-4 border border-border/50 space-y-2">
              <p>
                <strong className="text-foreground">{t('labels.activeSubstance')}</strong>{' '}
                <span className="font-bold text-brand-green">{medicine.activeSubstance}</span>
              </p>
              <p>
                <strong className="text-foreground">{t('labels.atxCode')}</strong>{' '}
                {medicine.atxCode || 'M01AE01'}
              </p>
              {medicine.pharmaGroup && (
                <p>
                  <strong className="text-foreground">{t('labels.pharmaGroup')}</strong>{' '}
                  {medicine.pharmaGroup}
                </p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'warnings' && (
          <div className="space-y-3 animate-in fade-in-50 duration-200">
            <h3 className="text-sm font-bold text-amber-600 dark:text-amber-400">
              {t('headings.warnings')}
            </h3>
            <ul className="space-y-2 text-xs text-foreground/90">
              {(
                medicine.warnings || [
                  'З обережністю застосовувати у пацієнтів із захворюваннями шлунково-кишкового тракту.',
                  'Побічні ефекти можна мінімізувати шляхом прийому найменшої ефективної дози.',
                ]
              ).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'pregnancy' && (
          <div className="space-y-3 text-xs animate-in fade-in-50 duration-200">
            <div className="rounded-xl bg-accent/30 p-4 border border-border/50 space-y-2">
              <p>
                <strong className="text-foreground">{t('labels.pregnancy')}</strong>{' '}
                {medicine.pregnancy ||
                  'Прийом у III триместрі вагітності протипоказаний. У I-II триместрі — лише за призначенням лікаря.'}
              </p>
              <p>
                <strong className="text-foreground">{t('labels.breastfeeding')}</strong>{' '}
                {medicine.breastfeeding ||
                  'Ібупрофен проникає у грудне молоко у незначній кількості. Короткочасний прийом зазвичай не потребує припинення годування.'}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'sideEffects' && (
          <div className="space-y-3 text-xs animate-in fade-in-50 duration-200">
            <h3 className="text-sm font-bold text-foreground">{t('headings.sideEffects')}</h3>
            <div className="space-y-2 leading-relaxed">
              {medicine.sideEffects.map((se, idx) => (
                <p key={idx}>{se}</p>
              ))}
              {showMoreSideEffects && (
                <div className="pt-2 text-text-muted space-y-1">
                  <p>• З боку імунної системи: гіперчутливість, кропив’янка, набряк Квінке.</p>
                  <p>• З боку нервової системи: головний біль, запаморочення, сонливість.</p>
                  <p>• З боку серцево-судинної системи: підвищення артеріального тиску, набряки.</p>
                </div>
              )}
            </div>
            <button
              onClick={() => setShowMoreSideEffects(!showMoreSideEffects)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-green hover:underline cursor-pointer pt-1"
            >
              <span>{showMoreSideEffects ? t('showLess') : t('showMore')}</span>
            </button>
          </div>
        )}

        {activeTab === 'interactions' && (
          <div className="space-y-3 animate-in fade-in-50 duration-200">
            <h3 className="text-sm font-bold text-foreground">{t('headings.interactions')}</h3>
            <ul className="space-y-1.5 text-xs text-foreground/90 list-disc pl-4">
              {(
                medicine.drugInteractions || [
                  'іншими НПЗЗ та ацетилсаліциловою кислотою (підвищений ризик кровотеч);',
                  'антикоагулянтами (варфарин);',
                  'діуретиками та антигіпертензивними засобами (зниження ефекту);',
                  'літієм та метотрексатом (підвищення концентрації).',
                ]
              ).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'overdose' && (
          <div className="space-y-3 text-xs animate-in fade-in-50 duration-200">
            <h3 className="text-sm font-bold text-foreground">{t('headings.overdose')}</h3>
            <p className="leading-relaxed rounded-xl bg-accent/30 p-4 border border-border/50 whitespace-pre-line">
              {medicine.overdose ||
                'Симптоми: нудота, блювання, біль у животі, запаморочення, сонливість. У тяжких випадках — пригнічення дихання, ниркова недостатність.\nЛікування: негайно звернутися до лікаря. Симптоматична терапія.'}
            </p>
          </div>
        )}

        {activeTab === 'storage' && (
          <div className="space-y-3 text-xs animate-in fade-in-50 duration-200">
            <div className="rounded-xl bg-accent/30 p-4 border border-border/50 space-y-2">
              <p>
                <strong className="text-foreground">{t('labels.storageTemp')}</strong>{' '}
                {medicine.storageTemp}
              </p>
              <p>
                <strong className="text-foreground">{t('labels.shelfLife')}</strong>{' '}
                {medicine.shelfLife || '3 роки з дати виробництва.'}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'manufacturer' && (
          <div className="space-y-3 text-xs animate-in fade-in-50 duration-200">
            <div className="rounded-xl bg-accent/30 p-4 border border-border/50 space-y-2">
              <p>
                <strong className="text-foreground">{t('labels.manufacturer')}</strong>{' '}
                {medicine.manufacturer}
              </p>
              <p>
                <strong className="text-foreground">{t('labels.country')}</strong>{' '}
                {medicine.country}
              </p>
              <p>
                <strong className="text-foreground">{t('labels.registration')}</strong>{' '}
                {medicine.registrationNumber}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default MedicineInfo;
