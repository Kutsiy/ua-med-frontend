/* eslint-disable @typescript-eslint/no-explicit-any */
export function buildSchema(config: any) {
  const schema: Record<string, string> = { q: 'string', sort: 'string' };
  if (config.filters) {
    config.filters.forEach((f: any) => {
      if (f.type === 'select') {
        schema[f.id] = 'string';
      } else if (f.type === 'range') {
        schema[f.minKey] = 'number';
        schema[f.maxKey] = 'number';
      } else if (f.type === 'boolean') {
        schema[f.key] = 'boolean';
      }
    });
  }
  return schema;
}
