'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Pill, ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface MedicineGalleryProps {
  images?: string[];
}

export function MedicineGallery({ images = [] }: MedicineGalleryProps) {
  const t = useTranslations('MedicineDetails.gallery');
  const [activeIdx, setActiveIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const displayImages =
    images.length > 0
      ? images
      : [
          'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop',
        ];

  const currentImage = displayImages[activeIdx] || displayImages[0];

  const nextImage = () => {
    setActiveIdx((prev) => (prev + 1) % displayImages.length);
  };

  const prevImage = () => {
    setActiveIdx((prev) => (prev - 1 + displayImages.length) % displayImages.length);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="relative group flex aspect-4/3 w-full items-center justify-center overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all">
        {currentImage ? (
          <img
            src={currentImage}
            alt="Препарат"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-text-muted">
            <Pill className="h-16 w-16 text-brand-green/40" />
            <span className="mt-2 text-xs">{t('noImage')}</span>
          </div>
        )}

        <button
          onClick={() => setIsZoomed(true)}
          aria-label={t('zoom')}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl border border-border/60 bg-card/80 backdrop-blur-md text-foreground opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-card"
        >
          <ZoomIn className="h-4 w-4" />
        </button>

        {displayImages.length > 1 && (
          <>
            <button
              onClick={prevImage}
              aria-label={t('prev')}
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card/80 backdrop-blur-md text-foreground opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-card"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={nextImage}
              aria-label={t('next')}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card/80 backdrop-blur-md text-foreground opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-card"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      {displayImages.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-1">
          {displayImages.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                activeIdx === idx
                  ? 'border-brand-green ring-2 ring-brand-green/20'
                  : 'border-border opacity-70 hover:opacity-100'
              }`}
            >
              <img src={img} alt={`Мініатюра ${idx + 1}`} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {isZoomed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <button
            onClick={() => setIsZoomed(false)}
            aria-label={t('close')}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative max-h-[85vh] max-w-[90vw]">
            <img
              src={currentImage}
              alt="Збільшений вигляд"
              className="max-h-[85vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default MedicineGallery;
