'use client';

import React, { useState, useMemo } from 'react';
import { Search, HeartPulse, ShieldPlus, Pill } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/src/shared/ui';
import PageHeader from '@/src/widgets/catalog-page-header/catalog-page-header';
import ArticleCard, { ArticleItem } from './article-card';

const CATEGORIES = [
  { key: 'Усі', icon: HeartPulse },
  { key: 'Симптоми', icon: ShieldPlus },
  { key: 'Перша допомога', icon: HeartPulse },
  { key: 'Вибір ліків', icon: Pill },
];

const ARTICLES: ArticleItem[] = [
  {
    category: 'Симптоми',
    title: 'Висока температура у дитини: коли звертатися до лікаря',
    excerpt:
      'Дізнайтеся, при яких температурах і супутніх симптомах потрібна термінова медична допомога.',
    readTime: '5 хв',
  },
  {
    category: 'Перша допомога',
    title: 'Опіки: перша допомога та чого робити не можна',
    excerpt: 'Правильні дії при опіках різного ступеня, щоб запобігти ускладненням.',
    readTime: '7 хв',
  },
  {
    category: 'Вибір ліків',
    title: 'Парацетамол чи ібупрофен: що обрати',
    excerpt: 'Порівняння двох найпопулярніших знеболювальних та жарознижувальних.',
    readTime: '6 хв',
  },
  {
    category: 'Симптоми',
    title: 'Головний біль: причини та коли хвилюватись',
    excerpt: 'Основні види головного болю та тривожні ознаки, що потребують уваги.',
    readTime: '8 хв',
  },
  {
    category: 'Перша допомога',
    title: 'Зупинка кровотечі: покрокова інструкція',
    excerpt: 'Як правильно зупинити носову та зовнішню кровотечу до приїзду лікаря.',
    readTime: '4 хв',
  },
  {
    category: 'Вибір ліків',
    title: 'Антибіотики: коли вони справді потрібні',
    excerpt: 'Чому антибіотики не діють на віруси та як їх приймати безпечно.',
    readTime: '9 хв',
  },
  {
    category: 'Симптоми',
    title: 'Кашель: сухий чи вологий — як лічити',
    excerpt: 'Різниця між видами кашлю та підхід до лікування кожного з них.',
    readTime: '6 хв',
  },
  {
    category: 'Перша допомога',
    title: 'Укус бджоли: перші дії',
    excerpt: 'Що робити при укусі та як розпізнати алергічну реакцію.',
    readTime: '3 хв',
  },
];

const FEATURED = ARTICLES[0];

export function HealthGuidePage() {
  const t = useTranslations('HealthGuide');
  const [cat, setCat] = useState<string>('Усі');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filtered = useMemo(() => {
    let list =
      cat === 'Усі'
        ? ARTICLES.slice(1)
        : ARTICLES.filter((a) => a.category === cat && a.title !== FEATURED.title);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      );
    }
    return list;
  }, [cat, searchQuery]);

  return (
    <div>
      <PageHeader
        title={t('title')}
        subtitle={t('subtitle')}
        crumbs={[{ label: t('crumbs.guide') }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="h-12 w-full rounded-xl border border-border bg-card pl-11 pr-3 text-sm outline-none focus:border-primary"
          />
        </div>

        <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-border bg-gradient-to-tr from-accent to-card p-5 sm:flex-row sm:items-center">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <HeartPulse className="h-7 w-7" />
          </span>
          <div className="flex-1">
            <span className="inline-flex rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary-deep">
              {t('recommended')}
            </span>
            <h2 className="mt-1 text-lg font-semibold text-foreground">{FEATURED.title}</h2>
            <p className="text-sm text-text-muted">{FEATURED.excerpt}</p>
          </div>
          <Button className="gap-1.5 cursor-pointer">{t('readBtn')}</Button>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map(({ key, icon: Icon }) => {
            const active = cat === key;
            return (
              <button
                key={key}
                onClick={() => setCat(key)}
                className={
                  'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors cursor-pointer ' +
                  (active
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-card text-foreground hover:bg-accent')
                }
              >
                <Icon className="h-4 w-4" /> {key}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => (
            <ArticleCard key={a.title} article={a} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="rounded-xl border border-dashed border-border p-10 text-center text-sm text-text-muted">
            {t('emptyState')}
          </div>
        )}
      </div>
    </div>
  );
}

export default HealthGuidePage;
