/* eslint-disable @typescript-eslint/no-explicit-any */
import { X, RotateCcw } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface FilterChipsProps {
  config: any;
  state: Record<string, any>;
  update: (key: string, value: any) => void;
  onClear: () => void;
}

export default function FilterChips({ config, state, update, onClear }: FilterChipsProps) {
  const t = useTranslations('Catalog');
  const chips: { key: string; label: string; onRemove: () => void }[] = [];

  if (state.q) {
    chips.push({
      key: 'q',
      label: t('searchQueryLabel', { query: state.q }),
      onRemove: () => update('q', ''),
    });
  }

  if (config.filters) {
    config.filters.forEach((f: any) => {
      const filterKey = f.key || f.id;
      if (
        f.type === 'select' ||
        f.type === 'searchable-select' ||
        f.type === 'radio' ||
        f.type === 'pills' ||
        ['chain', 'service', 'city', 'district', 'distance', 'rating', 'reviews'].includes(
          filterKey,
        )
      ) {
        const val = state[filterKey];
        if (val && val !== 'all') {
          const option = f.options?.find((o: any) => o.value === val);
          chips.push({
            key: filterKey,
            label: `${f.label}: ${option ? option.label : val}`,
            onRemove: () => update(filterKey, 'all'),
          });
        }
      } else if (f.type === 'range' || f.type === 'slider-range') {
        const min = state[f.minKey];
        const max = state[f.maxKey];
        if (min || max) {
          let label = `${f.label}: `;
          if (min && max) label += `${min} - ${max}`;
          else if (min) label += `${t('fromText')} ${min}`;
          else if (max) label += `${t('toText')} ${max}`;

          chips.push({
            key: filterKey,
            label,
            onRemove: () => {
              update(f.minKey, '');
              update(f.maxKey, '');
            },
          });
        }
      } else if (f.type === 'boolean' && state[filterKey] === true) {
        chips.push({
          key: filterKey,
          label: f.label,
          onRemove: () => update(filterKey, false),
        });
      }
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs text-text-muted">{t('activeFilters')}</span>
      {chips.map((chip) => (
        <span
          key={chip.key}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground shadow-2xs"
        >
          {chip.label}
          <button
            onClick={chip.onRemove}
            className="rounded-full p-0.5 hover:bg-accent text-text-muted hover:text-foreground cursor-pointer transition-colors"
          >
            <X className="size-3" />
          </button>
        </span>
      ))}
      <button
        type="button"
        onClick={onClear}
        className="inline-flex items-center gap-1.5 rounded-full border border-brand-green/35 bg-brand-green/15 px-3 py-1 text-xs font-semibold text-brand-green hover:bg-brand-green/25 hover:border-brand-green/50 transition-all cursor-pointer shadow-xs"
      >
        <RotateCcw className="size-3" />
        {t('resetAll')}
      </button>
    </div>
  );
}
