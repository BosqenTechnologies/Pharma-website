import type { Apparatus } from '@/content/apparatus';

export function searchApparatus(items: readonly Apparatus[], query: string, category?: string): Apparatus[] {
  const term = query.trim().toLowerCase();
  return items.filter(item => {
    const text = [item.name, item.id, item.category, item.summary, ...item.topics].join(' ').toLowerCase();
    return (!category || item.category === category) && text.includes(term);
  });
}

export function getCataloguePage<T>(items: readonly T[], requestedPage: number, pageSize: number) {
  if (!Number.isInteger(pageSize) || pageSize < 1) throw new RangeError('Page size must be a positive integer.');
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const page = Math.min(pageCount, Math.max(1, Number.isFinite(requestedPage) ? Math.floor(requestedPage) : 1));
  return { page, pageCount, items: items.slice((page - 1) * pageSize, page * pageSize) };
}
