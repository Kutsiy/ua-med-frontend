'use client';

import React from 'react';
import { Clock, ArrowRight } from 'lucide-react';
import { Link } from '@/src/shared/configs';

export interface ArticleItem {
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
}

interface ArticleCardProps {
  article: ArticleItem;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-xs transition-all hover:shadow-md hover:border-brand-green/30">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-brand-green/10 px-2.5 py-0.5 text-xs font-semibold text-brand-green border border-brand-green/20">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-text-muted">
            <Clock className="size-3.5" />
            {article.readTime}
          </span>
        </div>

        <h3 className="mt-3 font-bold text-foreground text-base leading-snug line-clamp-2">
          {article.title}
        </h3>
        <p className="mt-2 text-xs text-text-muted line-clamp-3 leading-relaxed">
          {article.excerpt}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border/50 pt-3">
        <Link
          href="#"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-deep transition-colors cursor-pointer"
        >
          <span>Читати далі</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </article>
  );
}

export default ArticleCard;
