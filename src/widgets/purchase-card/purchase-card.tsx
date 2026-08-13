'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ShoppingBag, MapPin, CheckCircle2, Truck, Plus, Minus, Check } from 'lucide-react';
import { MedicineDetail } from '@/src/entities/medicine';

interface PurchaseCardProps {
  medicine: MedicineDetail;
}

export function PurchaseCard({ medicine }: PurchaseCardProps) {
  const t = useTranslations('MedicineDetails.purchase');
  const [selectedDosage, setSelectedDosage] = useState(
    medicine.dosagesAvailable?.[2] || medicine.dosage || '400 мг №24',
  );
  const [quantity, setQuantity] = useState(1);
  const [reserved, setReserved] = useState(false);

  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  const totalPrice = (medicine.minPrice * quantity).toFixed(0);

  const actualPharmaciesCount = medicine.pharmacyPrices?.length || medicine.pharmaciesCount || 0;

  const handleReserve = () => {
    setReserved(true);
    setTimeout(() => setReserved(false), 3000);
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-md shadow-brand-green/5">
      <div className="flex items-baseline justify-between border-b border-border pb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            {t('priceFrom')}
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-brand-green tracking-tight">
              {totalPrice} ₴
            </span>
            {medicine.maxPrice > medicine.minPrice && (
              <span className="text-xs text-text-muted">
                {t('priceTo', { price: medicine.maxPrice * quantity })}
              </span>
            )}
          </div>
        </div>
        <div className="rounded-lg bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-600 border border-emerald-500/20">
          {t('inStock')}
        </div>
      </div>

      {medicine.dosagesAvailable && medicine.dosagesAvailable.length > 0 && (
        <div className="mt-4">
          <label className="block text-xs font-semibold text-text-muted mb-2">
            {t('dosageForm')}
          </label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {medicine.dosagesAvailable.map((dos) => {
              const active = selectedDosage === dos;
              return (
                <button
                  key={dos}
                  onClick={() => setSelectedDosage(dos)}
                  className={`rounded-xl border px-3 py-2 text-center text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'border-brand-green bg-brand-green/10 text-brand-green font-bold shadow-xs'
                      : 'border-border bg-card text-foreground hover:bg-accent'
                  }`}
                >
                  {dos}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-text-muted">{t('quantityLabel')}</span>
          <div className="flex items-center gap-2 rounded-xl border border-border bg-accent/40 p-1">
            <button
              onClick={decreaseQuantity}
              disabled={quantity <= 1}
              aria-label="Зменшити"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-card text-foreground disabled:opacity-40 hover:bg-accent transition-colors cursor-pointer"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-8 text-center text-sm font-bold text-foreground">{quantity}</span>
            <button
              onClick={increaseQuantity}
              aria-label="Збільшити"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-card text-foreground hover:bg-accent transition-colors cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <button
          onClick={handleReserve}
          className={`flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold transition-all cursor-pointer shadow-md ${
            reserved
              ? 'bg-emerald-600 text-white shadow-emerald-600/20'
              : 'bg-brand-green text-white hover:bg-brand-green/90 shadow-brand-green/20'
          }`}
        >
          {reserved ? (
            <>
              <Check className="h-5 w-5" />
              {t('reservedBtn')}
            </>
          ) : (
            <>
              <ShoppingBag className="h-5 w-5" />
              {t('reserveBtn')}
            </>
          )}
        </button>
      </div>

      <div className="mt-5 space-y-2.5 border-t border-border pt-4 text-xs text-text-muted">
        <div className="flex items-center gap-2.5">
          <MapPin className="h-4 w-4 shrink-0 text-brand-green" />
          <span>{t('pharmaciesFound', { count: actualPharmaciesCount })}</span>
        </div>
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
          <span>{t('freePickup')}</span>
        </div>
        <div className="flex items-center gap-2.5">
          <Truck className="h-4 w-4 shrink-0 text-brand-green" />
          <span>{t('courierDelivery')}</span>
        </div>
      </div>
    </div>
  );
}

export default PurchaseCard;
