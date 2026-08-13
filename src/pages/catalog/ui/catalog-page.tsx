'use client';

import { useMemo, useState, useEffect } from 'react';
import {
  Search,
  SlidersHorizontal,
  X,
  Inbox,
  Pill,
  Stethoscope,
  Store,
  RotateCcw,
} from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Skeleton } from '@/src/shared/ui/skeleton/skeleton';
import { cn } from '@/lib/utils';
import PageHeader from '@/src/widgets/catalog-page-header/catalog-page-header';
import FilterPanel from '@/src/widgets/filter-panel/filter-panel';
import FilterChips from '@/src/widgets/filter-chips/filter-chips';
import SortSelect from '@/src/widgets/sort-select/sort-select';
import FilterDrawer from '@/src/widgets/filter-drawer/filter-drawer';
import DoctorResultCard from '@/src/widgets/doctor-result-card/doctor-result-card';
import PharmacyResultCard from '@/src/widgets/pharmacy-result-card/pharmacy-result-card';
import MedicineResultCard from '@/src/widgets/medicine-result-card/medicine-result-card';

import { Button } from '@/src/shared';
import { DOCTOR_CONFIG, getDoctorConfig } from '@/src/feature/doctor-search/model/config';
import { getDoctors } from '@/src/feature/doctor-search/model/get-doctors';
import { PHARMACY_CONFIG, getPharmacyConfig } from '@/src/feature/pharmacy-search/model/config';
import { getPharmacies } from '@/src/feature/pharmacy-search/model/get-pharmacies';
import { getMedicineConfig, getMedicines, MEDICINE_CONFIG } from '@/src/entities/medicine';
import { applyFilters, countActive } from '@/src/shared/libs/filters';
import { buildDefaults, useFilterState } from '@/src/shared/libs/url-filters';

const DEFAULTS = {
  tab: 'medicines',
  ...buildDefaults(MEDICINE_CONFIG),
  ...buildDefaults(DOCTOR_CONFIG),
  ...buildDefaults(PHARMACY_CONFIG),
};

export function CatalogPage() {
  const t = useTranslations('Catalog');
  const { state, update, reset } = useFilterState(DEFAULTS);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const medicineConfig = useMemo(() => getMedicineConfig(t), [t]);
  const doctorConfig = useMemo(() => getDoctorConfig(t), [t]);
  const pharmacyConfig = useMemo(() => getPharmacyConfig(t), [t]);

  const medicineData = useMemo(() => getMedicines(t), [t]);
  const doctorData = useMemo(() => getDoctors(t), [t]);
  const pharmacyData = useMemo(() => getPharmacies(), []);

  const tab =
    state.tab === 'doctors' ? 'doctors' : state.tab === 'pharmacies' ? 'pharmacies' : 'medicines';
  const config =
    tab === 'doctors' ? doctorConfig : tab === 'pharmacies' ? pharmacyConfig : medicineConfig;
  const data = tab === 'doctors' ? doctorData : tab === 'pharmacies' ? pharmacyData : medicineData;

  const TABS = useMemo(
    () => [
      { value: 'medicines', label: t('tabs.medicines'), icon: Pill },
      { value: 'doctors', label: t('tabs.doctors'), icon: Stethoscope },
      { value: 'pharmacies', label: t('tabs.pharmacies'), icon: Store },
    ],
    [t],
  );

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(timer);
  }, [tab]);

  const results = useMemo(() => applyFilters(data, config, state), [data, config, state]);
  const activeCount = useMemo(() => countActive(config, state), [config, state]);

  const handleReset = () => {
    const next = { ...DEFAULTS, tab };
    reset(next);
  };

  return (
    <div>
      <PageHeader
        title={t('title')}
        subtitle={t('subtitle')}
        crumbs={[{ label: t('crumbs.catalog') }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-4 inline-flex rounded-xl border border-border bg-card p-1">
          {TABS.map((tItem) => {
            const active = tab === tItem.value;
            return (
              <button
                key={tItem.value}
                onClick={() => {
                  setLoading(true);
                  const cfg =
                    tItem.value === 'doctors'
                      ? doctorConfig
                      : tItem.value === 'pharmacies'
                        ? pharmacyConfig
                        : medicineConfig;
                  update('tab', tItem.value);
                  update('sort', cfg.sorts[0].value);
                }}
                className={cn(
                  'inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer',
                  active
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-foreground hover:bg-accent',
                )}
              >
                <tItem.icon className="h-4 w-4" /> {tItem.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />
            <input
              value={state.q}
              onChange={(e) => update('q', e.target.value)}
              placeholder={config.search.placeholder}
              className="h-12 w-full rounded-xl border border-border bg-card pl-11 pr-9 text-sm text-foreground placeholder:text-text-muted outline-none focus:border-primary transition-colors"
            />
            {state.q && (
              <button
                onClick={() => update('q', '')}
                aria-label={t('clearSearch')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-foreground cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <SortSelect
            options={config.sorts}
            value={state.sort}
            onChange={(v) => update('sort', v)}
          />
          <Button
            variant="outline"
            className="relative gap-2 lg:hidden cursor-pointer"
            onClick={() => setDrawerOpen(true)}
          >
            <SlidersHorizontal className="h-4 w-4" /> {t('filters')}
            {activeCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-semibold text-primary-foreground">
                {activeCount}
              </span>
            )}
          </Button>
        </div>

        <div className="mt-4">
          <FilterChips config={config} state={state} update={update} onClear={handleReset} />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr] items-start">
          <aside className="hidden lg:block sticky top-5 max-h-[calc(100vh-2.5rem)] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-foreground">{t('filters')}</h3>
                {activeCount > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 rounded-full border border-primary-vivid/35 bg-primary-vivid/15 px-2.5 py-1 text-xs font-semibold text-primary-vivid hover:bg-primary-vivid/25 hover:border-primary-vivid/50 transition-all cursor-pointer shadow-xs"
                  >
                    <RotateCcw className="size-3" />
                    {t('reset')}
                  </button>
                )}
              </div>
              <FilterPanel config={config} state={state} update={update} />
            </div>
          </aside>

          <div>
            <p className="mb-3 text-sm text-text-muted">
              {t('found')} <span className="font-semibold text-foreground">{results.length}</span>
            </p>

            {loading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {[...Array(6)].map((_, i) => (
                  <Skeleton key={i} className="h-44 rounded-xl" />
                ))}
              </div>
            ) : results.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card px-6 py-16 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-primary">
                  <Inbox className="h-7 w-7" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {t('nothingFoundTitle')}
                </h3>
                <p className="mt-1 max-w-sm text-sm text-text-muted">{t('nothingFoundSubtitle')}</p>
                <Button
                  variant="outline"
                  className="mt-4 gap-1.5 cursor-pointer"
                  onClick={handleReset}
                >
                  <X className="h-4 w-4" /> {t('clearFilters')}
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((item) =>
                  tab === 'doctors' ? (
                    <DoctorResultCard key={item.id} item={item} />
                  ) : tab === 'pharmacies' ? (
                    <PharmacyResultCard key={item.id} item={item} />
                  ) : (
                    <MedicineResultCard key={item.id} item={item} />
                  ),
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <FilterDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        config={config}
        state={state}
        update={update}
        onClear={handleReset}
        resultCount={results.length}
      />
    </div>
  );
}

export default CatalogPage;
