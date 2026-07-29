/* eslint-disable @typescript-eslint/no-explicit-any */
export function buildDefaults(config: any) {
  const defaults: Record<string, any> = {
    q: '',
    sort: config.sorts?.[0]?.value || '',
  };
  if (config.filters) {
    config.filters.forEach((f: any) => {
      if (f.type === 'select') {
        defaults[f.id] = 'all';
      } else if (f.type === 'range') {
        defaults[f.minKey] = '';
        defaults[f.maxKey] = '';
      } else if (f.type === 'boolean') {
        defaults[f.key] = false;
      }
    });
  }
  return defaults;
}
