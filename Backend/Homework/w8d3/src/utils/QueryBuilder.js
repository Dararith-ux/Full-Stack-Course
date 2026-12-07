export function check(condition, message, status = 400) {
  if (!condition) throw Object.assign(new Error(message), { status });
}

export function pageOptions(query) {
  const page = Number(query.page ?? 1);
  const limit = Number(query.limit ?? 20);
  check(Number.isSafeInteger(page) && page > 0, 'page must be a positive integer');
  check(Number.isSafeInteger(limit) && limit > 0, 'limit must be a positive integer');
  return { page, limit: Math.min(limit, 100) };
}

export function pagination(page, limit, total) {
  const totalPages = Math.ceil(total / limit);
  return { page, currentPage: page, limit, total, totalPages, hasNextPage: page < totalPages, hasPrevPage: page > 1 };
}

export function fieldMap(value, model, sorting = false) {
  check(typeof value === 'string', 'Expected comma-separated field names');
  const entries = value.split(',').map(token => {
    const descending = sorting && token.startsWith('-');
    const key = descending ? token.slice(1) : token;
    check(model.schema.path(key) || model.schema.nested[key] === true ||
      (model.modelName === 'Product' && ['discount', 'onSale'].includes(key)), 'Unknown field: ' + key);
    return [key, descending ? -1 : 1];
  });
  return Object.fromEntries(entries);
}

export function productFilters(query) {
  const filters = { status: query.status ?? 'active' };
  check(['active','draft','out_of_stock','discontinued'].includes(filters.status), 'Invalid status');
  const match = { ...filters };
  for (const key of ['category','brand','tags','search']) {
    if (query[key] === undefined) continue;
    check(typeof query[key] === 'string' && query[key].trim(), 'Invalid ' + key);
    filters[key] = query[key].trim();
    if (key === 'search') match.$text = { $search: filters.search };
    else if (key === 'tags') match.tags = { $in: filters.tags.toLowerCase().split(',').map(tag => tag.trim()) };
    else match[key] = key === 'category' ? filters[key].toLowerCase() : filters[key];
  }
  for (const key of ['minPrice','maxPrice','minRating']) {
    if (query[key] === undefined) continue;
    const n = Number(query[key]);
    check(typeof query[key] === 'string' && query[key].trim() && Number.isFinite(n) && n >= 0, 'Invalid ' + key);
    filters[key] = n;
    if (key === 'minRating') match['rating.average'] = { $gte: n };
    else (match.price ??= {})[key === 'minPrice' ? '$gte' : '$lte'] = n;
  }
  for (const key of ['featured','onSale','inStock']) {
    if (query[key] === undefined) continue;
    check(['true','false'].includes(query[key]), 'Invalid ' + key);
    filters[key] = query[key] === 'true';
    if (key === 'featured') match.featured = filters.featured;
    if (key === 'inStock') match.stock = filters.inStock ? { $gt: 0 } : 0;
    if (key === 'onSale') match.$expr = { [filters.onSale ? '$gt' : '$lte']: [{ $ifNull: ['$comparePrice', 0] }, '$price'] };
  }
  return { filters, match };
}

export function bodyFields(body, allowed) {
  check(body && typeof body === 'object' && !Array.isArray(body), 'Expected a JSON object');
  for (const key of Object.keys(body)) check(allowed.includes(key), 'Unknown or read-only field: ' + key);
  return body;
}
