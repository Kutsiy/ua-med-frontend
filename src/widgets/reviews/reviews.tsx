'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Star, MessageSquare, ThumbsUp, CheckCircle, Plus, X } from 'lucide-react';
import { MedicineReview } from '@/src/entities/medicine';

interface ReviewsProps {
  rating?: number;
  count?: number;
}

const INITIAL_REVIEWS: MedicineReview[] = [
  {
    id: 'r1',
    author: 'Оксана М.',
    date: '28 липня 2026',
    rating: 5,
    comment:
      'Чудово допомагає при зубному болю! Починає діяти хвилин через 15. Завжди тримаю в домашній аптечці.',
    verifiedPurchase: true,
    likes: 12,
  },
  {
    id: 'r2',
    author: 'Василь К.',
    date: '14 липня 2026',
    rating: 5,
    comment:
      'Найкращий засіб при високій температурі та болю у м’язах при грипі. Збиває швидко і тримає довго.',
    verifiedPurchase: true,
    likes: 8,
  },
  {
    id: 'r3',
    author: 'Олена Д.',
    date: '02 червня 2026',
    rating: 4,
    comment: 'Добре діє, але обов’язково пийте після їди, бо може злегка подразнювати шлунок.',
    verifiedPurchase: false,
    likes: 4,
  },
];

export function Reviews({ rating = 4.9, count = 128 }: ReviewsProps) {
  const t = useTranslations('MedicineDetails.reviews');
  const [reviewsList, setReviewsList] = useState<MedicineReview[]>(INITIAL_REVIEWS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');

  const handleLike = (id: string) => {
    setReviewsList((prev) =>
      prev.map((r) => (r.id === id ? { ...r, likes: (r.likes || 0) + 1 } : r)),
    );
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newComment) return;

    const newRev: MedicineReview = {
      id: `r-${Date.now()}`,
      author: newAuthor,
      date: 'Сьогодні',
      rating: newRating,
      comment: newComment,
      verifiedPurchase: true,
      likes: 0,
    };

    setReviewsList([newRev, ...reviewsList]);
    setNewAuthor('');
    setNewComment('');
    setIsModalOpen(false);
  };

  return (
    <section className="mt-12 rounded-2xl border border-border bg-card p-6 shadow-xs">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border pb-5">
        <div>
          <div className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-brand-green" />
            <h2 className="text-xl font-extrabold text-foreground tracking-tight">
              {t('title', { count })}
            </h2>
          </div>
          <p className="mt-1 text-xs text-text-muted">
            {t('subtitle')}
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-brand-green px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-green/90 transition-all cursor-pointer shadow-xs"
        >
          <Plus className="h-4 w-4" />
          {t('addBtn')}
        </button>
      </div>

      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center border-b border-border pb-6">
        <div className="flex flex-col items-center justify-center rounded-2xl bg-brand-green/10 border border-brand-green/20 p-6 sm:w-48">
          <span className="text-4xl font-black text-brand-green tracking-tight">{rating}</span>
          <div className="mt-1 flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="mt-1 text-xs text-text-muted">{t('basedOn', { count })}</span>
        </div>

        <div className="flex-1 space-y-1.5 text-xs">
          {[
            { stars: 5, pct: '88%' },
            { stars: 4, pct: '9%' },
            { stars: 3, pct: '2%' },
            { stars: 2, pct: '1%' },
            { stars: 1, pct: '0%' },
          ].map((row) => (
            <div key={row.stars} className="flex items-center gap-3">
              <span className="w-12 text-text-muted font-medium">{row.stars} зірок</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-accent">
                <div
                  className="h-full bg-amber-400 rounded-full"
                  style={{ width: row.pct }}
                />
              </div>
              <span className="w-8 text-right font-semibold text-foreground">{row.pct}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 divide-y divide-border">
        {reviewsList.map((rev) => (
          <div key={rev.id} className="py-4 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-green/10 text-brand-green font-bold text-xs">
                  {rev.author[0]}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-foreground">{rev.author}</h4>
                  <span className="text-[10px] text-text-muted">{rev.date}</span>
                </div>
                {rev.verifiedPurchase && (
                  <span className="inline-flex items-center gap-0.5 rounded-md bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 border border-emerald-500/20">
                    <CheckCircle className="h-3 w-3" /> {t('verifiedBuyer')}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < rev.rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'fill-muted text-muted-foreground'
                    }`}
                  />
                ))}
              </div>
            </div>

            <p className="text-xs text-foreground/90 leading-relaxed">{rev.comment}</p>

            <div className="flex items-center justify-end">
              <button
                onClick={() => handleLike(rev.id)}
                className="inline-flex items-center gap-1 text-[11px] text-text-muted hover:text-foreground transition-colors cursor-pointer"
              >
                <ThumbsUp className="h-3.5 w-3.5 text-brand-green" />
                <span>{t('helpful', { count: rev.likes || 0 })}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-base font-bold text-foreground">{t('modal.title')}</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-text-muted hover:text-foreground cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddReview} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1">
                  {t('modal.nameLabel')}
                </label>
                <input
                  type="text"
                  required
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  placeholder={t('modal.namePlaceholder')}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground focus:border-brand-green focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1">{t('modal.ratingLabel')}</label>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setNewRating(star)}
                      className="cursor-pointer"
                    >
                      <Star
                        className={`h-6 w-6 ${
                          star <= newRating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-muted-foreground'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-text-muted mb-1">
                  {t('modal.commentLabel')}
                </label>
                <textarea
                  required
                  rows={4}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder={t('modal.commentPlaceholder')}
                  className="w-full rounded-xl border border-border bg-background px-3 py-2 text-xs text-foreground focus:border-brand-green focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl border border-border px-4 py-2 text-xs font-semibold text-foreground hover:bg-accent"
                >
                  {t('modal.cancel')}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-brand-green px-4 py-2 text-xs font-semibold text-white hover:bg-brand-green/90"
                >
                  {t('modal.submit')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default Reviews;
