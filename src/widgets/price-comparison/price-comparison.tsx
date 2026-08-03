'use client';

import React, { useState, useMemo } from 'react';
import { MapPin, Phone, Clock, Search, ArrowUpDown, Check, Building2 } from 'lucide-react';
import { MEDICINE, MedicineDetail, PharmacyPrice } from '@/src/entities/medicine';

interface PriceComparisonProps {
  medicine?: MedicineDetail;
}

export function PriceComparison({ medicine = MEDICINE }: PriceComparisonProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'price' | 'distance'>('price');
  const [reservedIds, setReservedIds] = useState<string[]>([]);

  const prices: PharmacyPrice[] = medicine.pharmacyPrices || MEDICINE.pharmacyPrices || [];

  const filteredPrices = useMemo(() => {
    return prices
      .filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.address.toLowerCase().includes(searchTerm.toLowerCase()),
      )
      .sort((a, b) => {
        if (sortBy === 'price') return a.price - b.price;
        return parseFloat(a.distance) - parseFloat(b.distance);
      });
  }, [prices, searchTerm, sortBy]);

  const handleReservePharmacy = (id: string) => {
    setReservedIds((prev) => [...prev, id]);
  };

  return (
    <section className="mt-12 rounded-2xl border border-border bg-card p-6 shadow-xs">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-5">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="h-5 w-5 text-brand-green" />
            <h2 className="text-xl font-extrabold text-foreground tracking-tight">
              Наявність та ціни в аптеках
            </h2>
          </div>
          <p className="mt-1 text-xs text-text-muted">
            Порівняйте ціни у {prices.length} перевірених аптеках Одеси для «{medicine.name}»
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Пошук аптеки або вулиці..."
              className="h-10 rounded-xl border border-border bg-background pl-9 pr-4 text-xs text-foreground placeholder:text-text-muted focus:border-brand-green focus:outline-none transition-colors w-56"
            />
          </div>

          <button
            onClick={() => setSortBy(sortBy === 'price' ? 'distance' : 'price')}
            className="flex h-10 items-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-semibold text-foreground hover:bg-accent transition-colors cursor-pointer"
          >
            <ArrowUpDown className="h-3.5 w-3.5 text-brand-green" />
            <span>{sortBy === 'price' ? 'За ціною' : 'За відстанню'}</span>
          </button>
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
                  <span className="text-lg font-extrabold text-brand-green">{pharmacy.price} ₴</span>
                  <span className="block text-[10px] text-emerald-600 font-medium">
                    Є в наявності ({pharmacy.stockCount || 5}+ шт)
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
                      Заброньовано
                    </>
                  ) : (
                    'Забронювати'
                  )}
                </button>
              </div>
            </div>
          );
        })}

        {filteredPrices.length === 0 && (
          <div className="py-8 text-center text-xs text-text-muted">
            Аптек за вашим запитом не знайдено.
          </div>
        )}
      </div>
    </section>
  );
}

export default PriceComparison;
