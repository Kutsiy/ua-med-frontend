export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterItemConfig {
  key: string;
  label: string;
  type: string;
  options: FilterOption[];
  minKey?: string;
  maxKey?: string;
  min?: number;
  max?: number;
}

export interface SortOption {
  value: string;
  label: string;
}

export interface SearchConfig {
  key: string;
  placeholder: string;
}

export interface FilterConfig {
  search: SearchConfig;
  sorts: SortOption[];
  filters: FilterItemConfig[];
}
