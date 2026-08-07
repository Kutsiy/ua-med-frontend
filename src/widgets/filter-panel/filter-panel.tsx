/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search as SearchIcon, CheckCircle2, Circle } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface FilterPanelProps {
  config: any;
  state: Record<string, any>;
  update: (key: string, value: any) => void;
}

const INITIAL_VISIBLE_COUNT = 6;

export default function FilterPanel({ config, state, update }: FilterPanelProps) {
  const t = useTranslations('Catalog');

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});
  const [searchQueries, setSearchQueries] = useState<Record<string, string>>({});
  const [expandedLists, setExpandedLists] = useState<Record<string, boolean>>({});

  const toggleSection = (id: string, defaultOpen: boolean) => {
    setOpenSections((prev) => ({ ...prev, [id]: !(prev[id] ?? defaultOpen) }));
  };

  const handleSearchChange = (id: string, query: string) => {
    setSearchQueries((prev) => ({ ...prev, [id]: query }));
  };

  const toggleExpandList = (id: string) => {
    setExpandedLists((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (!config.filters) return null;

  return (
    <div className="divide-y divide-border/50">
      {config.filters.map((f: any, idx: number) => {
        const filterKey = f.key || f.id;
        const defaultOpen = idx < 2;
        const isOpen = openSections[filterKey] ?? defaultOpen;
        const searchQuery = searchQueries[filterKey] || '';
        const isListExpanded = expandedLists[filterKey] || false;

        const isSelectActive =
          (f.type === 'select' || f.type === 'searchable-select' || f.type === 'radio' || f.type === 'pills') &&
          state[filterKey] &&
          state[filterKey] !== 'all';
        const isRangeActive =
          (f.type === 'slider-range' || f.type === 'range') && (state[f.minKey] || state[f.maxKey]);
        const hasActiveFilter = isSelectActive || isRangeActive;

        const filteredOptions =
          f.options?.filter((opt: any) =>
            searchQuery ? opt.label.toLowerCase().includes(searchQuery.toLowerCase()) : true,
          ) || [];

        const isPillsType =
          f.type === 'pills' || ['distance', 'rating', 'reviews'].includes(filterKey);
        const isSearchable =
          f.type === 'searchable-select' ||
          (filteredOptions.length > 6 && ['chain', 'district'].includes(filterKey));

        const hasMoreOptions = filteredOptions.length > INITIAL_VISIBLE_COUNT;
        const visibleOptions =
          isListExpanded || searchQuery || isPillsType
            ? filteredOptions
            : filteredOptions.slice(0, INITIAL_VISIBLE_COUNT);

        return (
          <div key={filterKey} className="py-3 first:pt-0 last:pb-0">
            <button
              type="button"
              onClick={() => toggleSection(filterKey, defaultOpen)}
              className="flex w-full items-center justify-between py-1 text-left group cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                  {f.label}
                </span>
                {hasActiveFilter && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                    <span className="size-1.5 rounded-full bg-primary" />
                  </span>
                )}
              </div>
              <ChevronDown
                className={`size-4 text-text-muted transition-transform duration-200 ${isOpen ? 'rotate-180 text-primary' : ''}`}
              />
            </button>

            {isOpen && (
              <div className="mt-2.5 space-y-2">
                {isSearchable && (
                  <div className="relative mb-2">
                    <SearchIcon className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-text-muted pointer-events-none" />
                    <input
                      type="text"
                      placeholder="Пошук..."
                      value={searchQuery}
                      onChange={(e) => handleSearchChange(filterKey, e.target.value)}
                      className="h-8 w-full rounded-lg border border-border bg-card/60 pl-8 pr-2.5 text-xs text-foreground placeholder:text-text-muted outline-none focus:border-primary transition-colors"
                    />
                  </div>
                )}

                {isPillsType ? (
                  <div className="grid grid-cols-2 gap-1.5 pt-1">
                    {filteredOptions.map((opt: any) => {
                      const active = (state[filterKey] || 'all') === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => update(filterKey, opt.value)}
                          className={`rounded-xl border px-3 py-2 text-center text-xs font-semibold transition-all cursor-pointer ${
                            active
                              ? 'border-primary bg-primary/10 text-primary shadow-2xs'
                              : 'border-border bg-card text-foreground hover:bg-accent/60'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-0.5">
                    {visibleOptions.map((opt: any) => {
                      const active = (state[filterKey] || 'all') === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => update(filterKey, opt.value)}
                          className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                            active
                              ? 'font-bold text-primary bg-primary/10'
                              : 'text-foreground hover:bg-accent/60'
                          }`}
                        >
                          {active ? (
                            <CheckCircle2 className="size-4 shrink-0 text-primary" />
                          ) : (
                            <Circle className="size-4 shrink-0 text-text-muted/60" />
                          )}
                          <span className="truncate">{opt.label}</span>
                        </button>
                      );
                    })}

                    {hasMoreOptions && !searchQuery && (
                      <button
                        type="button"
                        onClick={() => toggleExpandList(filterKey)}
                        className="inline-flex items-center gap-1 mt-1 px-2 py-1 text-[11px] font-semibold text-primary hover:underline cursor-pointer"
                      >
                        {isListExpanded ? (
                          <>
                            <ChevronUp className="size-3" />
                            Згорнути
                          </>
                        ) : (
                          <>
                            <ChevronDown className="size-3" />
                            Показати ще (+{filteredOptions.length - INITIAL_VISIBLE_COUNT})
                          </>
                        )}
                      </button>
                    )}
                  </div>
                )}

                {(f.type === 'slider-range' || f.type === 'range') && (
                  <div className="space-y-2.5 pt-0.5">
                    <div className="flex items-center justify-between text-xs font-bold text-foreground">
                      <span>{state[f.minKey] || f.min || 0} ₴</span>
                      <span className="text-text-muted">—</span>
                      <span>{state[f.maxKey] || f.max || 1000} ₴</span>
                    </div>

                    <div className="relative pt-1">
                      <input
                        type="range"
                        min={f.min || 0}
                        max={f.max || 1000}
                        value={state[f.maxKey] || f.max || 1000}
                        onChange={(e) => update(f.maxKey, e.target.value)}
                        className="w-full h-1.5 bg-accent rounded-lg appearance-none cursor-pointer accent-primary"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
