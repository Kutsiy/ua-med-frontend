/* eslint-disable @typescript-eslint/no-explicit-any */
export function countActive(config: any, state: Record<string, any>): number {
  let count = 0;
  if (state.q && state.q.trim()) count++;

  if (config.filters) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    config.filters.forEach((f: any) => {
      const val = state[f.id];
      if ((f.type === 'select' || f.type === 'searchable-select') && val && val !== 'all') {
        count++;
      } else if (f.type === 'slider-range' || f.type === 'range') {
        if (state[f.minKey] !== undefined && state[f.minKey] !== '') count++;
        if (state[f.maxKey] !== undefined && state[f.maxKey] !== '') count++;
      } else if (f.type === 'boolean' && state[f.key] === true) {
        count++;
      }
    });
  }

  return count;
}
