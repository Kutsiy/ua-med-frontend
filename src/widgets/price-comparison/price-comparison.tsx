'use client';

import React, { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import {
  MapPin,
  Phone,
  Clock,
  Search,
  ArrowUpDown,
  Check,
  Building2,
  Clock3,
  ChevronDown,
} from 'lucide-react';
import { MEDICINE, MedicineDetail, PharmacyPrice } from '@/src/entities/medicine';

interface PriceComparisonProps {
  medicine?: MedicineDetail;
}

type SortOption =
  'price_asc' | 'price_desc' | 'distance_asc' | 'stock_desc' | 'is_24h' | 'name_asc';

export function PriceComparison({ medicine = MEDICINE }: PriceComparisonProps) {
  const t = useTranslations('MedicineDetails.priceComparison');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('price_asc');
  const [only24h, setOnly24h] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [reservedIds, setReservedIds] = useState<string[]>([]);

  const prices: PharmacyPrice[] = useMemo(
    () => medicine.pharmacyPrices || MEDICINE.pharmacyPrices || [],
    [medicine.pharmacyPrices],
  );

  const SORT_LABELS: Record<SortOption, string> = {
    price_asc: t('sortOptions.price_asc'),
    price_desc: t('sortOptions.price_desc'),
    distance_asc: t('sortOptions.distance_asc'),
    stock_desc: t('sortOptions.stock_desc'),
    is_24h: t('sortOptions.is_24h'),
    name_asc: t('sortOptions.name_asc'),
  };

  const filteredPrices = useMemo(() => {
    return prices
      .filter((p) => {
        const matchesSearch =
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.address.toLowerCase().includes(searchTerm.toLowerCase());
        const matches24h = only24h ? p.is24h : true;
        return matchesSearch && matches24h;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'price_asc':
            return a.price - b.price;
          case 'price_desc':
            return b.price - a.price;
          case 'distance_asc':
            return parseFloat(a.distance) - parseFloat(b.distance);
          case 'stock_desc':
            return (b.stockCount || 0) - (a.stockCount || 0);
          case 'is_24h':
            return (b.is24h ? 1 : 0) - (a.is24h ? 1 : 0);
          case 'name_asc':
            return a.name.localeCompare(b.name);
          default:
            return 0;
        }
      });
  }, [prices, searchTerm, sortBy, only24h]);

  const handleReservePharmacy = (id: string) => {
    setReservedIds((prev) => [...prev, id]);
  };

  return (
    <section className="mt-12 rounded-2xl border border-border bg-card p-6 shadow-xs">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-5">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-brand-green" />
            <h2 className="text-xl font-extrabold text-foreground tracking-tight">{t('title')}</h2>
          </div>
          <p className="mt-1 text-xs text-text-muted">
            {t('subtitle', { count: prices.length, name: medicine.name })}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="h-10 rounded-xl border border-border bg-background pl-9 pr-4 text-xs text-foreground placeholder:text-text-muted focus:border-brand-green focus:outline-none transition-colors w-52 sm:w-60"
            />
          </div>

          <button
            onClick={() => setOnly24h(!only24h)}
            className={`flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-all cursor-pointer ${
              only24h
                ? 'border-indigo-500/40 bg-indigo-500/10 text-indigo-500'
                : 'border-border bg-background text-text-muted hover:text-foreground'
            }`}
          >
            <Clock3 className="h-3.5 w-3.5" />
            <span>{t('filter24h')}</span>
          </button>

          <div className="relative">
            <button
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="flex h-10 items-center gap-2 rounded-xl border border-border bg-background px-3 text-xs font-semibold text-foreground hover:bg-accent transition-all cursor-pointer shadow-xs"
            >
              <ArrowUpDown className="h-4 w-4 text-brand-green shrink-0" />
              <span>{SORT_LABELS[sortBy]}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-text-muted transition-transform duration-200 ${isSortOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {isSortOpen && (
              <>
                <div className="fixed inset-0 z-20" onClick={() => setIsSortOpen(false)} />
                <div className="absolute right-0 top-12 z-30 w-60 rounded-xl border border-border bg-card p-1.5 shadow-xl backdrop-blur-md space-y-0.5 animate-in fade-in-50 zoom-in-95 duration-150">
                  {(Object.keys(SORT_LABELS) as SortOption[]).map((key) => (
                    <button
                      key={key}
                      onClick={() => {
                        setSortBy(key);
                        setIsSortOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        sortBy === key
                          ? 'bg-brand-green/10 text-brand-green font-bold'
                          : 'text-foreground hover:bg-accent'
                      }`}
                    >
                      <span>{SORT_LABELS[key]}</span>
                      {sortBy === key && <Check className="h-3.5 w-3.5 text-brand-green" />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 divide-y divide-border">
        {filteredPrices.map((pharmacy) => {
          const isReserved = reservedIds.includes(pharmacy.id);
          return (
            <div
              key={pharmacy.id}
              className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center hover:bg-accent/20 px-2 rounded-xl transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-foreground text-sm">{pharmacy.name}</span>
                  {pharmacy.is24h && (
                    <span className="rounded-md bg-indigo-500/10 px-2 py-0.5 text-[10px] font-bold text-indigo-500 border border-indigo-500/20">
                      24/7
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-muted">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-brand-green" />
                    {pharmacy.address} ({pharmacy.distance})
                  </span>

                  {pharmacy.workingHours && (
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-text-muted" />
                      {pharmacy.workingHours}
                    </span>
                  )}

                  {pharmacy.phone && (
                    <span className="inline-flex items-center gap-1">
                      <Phone className="h-3.5 w-3.5 text-text-muted" />
                      {pharmacy.phone}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <div className="text-right">
                  {pharmacy.oldPrice && (
                    <span className="block text-[11px] text-text-muted line-through">
                      {pharmacy.oldPrice} ₴
                    </span>
                  )}
                  <span className="text-lg font-extrabold text-brand-green">
                    {pharmacy.price} ₴
                  </span>
                  <span className="block text-[10px] text-emerald-600 font-medium">
                    {t('inStockCount', { count: pharmacy.stockCount || 5 })}
                  </span>
                </div>

                <button
                  onClick={() => handleReservePharmacy(pharmacy.id)}
                  disabled={isReserved}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                    isReserved
                      ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/30'
                      : 'bg-brand-green text-white hover:bg-brand-green/90 shadow-xs'
                  }`}
                >
                  {isReserved ? (
                    <>
                      <Check className="h-4 w-4" />
                      {t('reserved')}
                    </>
                  ) : (
                    t('reserve')
                  )}
                </button>
              </div>
            </div>
          );
        })}

        {filteredPrices.length === 0 && (
          <div className="py-8 text-center text-xs text-text-muted">{t('nothingFound')}</div>
        )}
      </div>
    </section>
  );
}

export default PriceComparison;
