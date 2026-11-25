export const CATALOGUE_PAGE_SIZE = 12;
export function cataloguePageHref(basePath: string, page: number) {
  return page === 1 ? basePath : `${basePath}?page=${page}`;
}
export function cataloguePage(
  value: string | string[] | undefined,
  total: number,
) {
  if (value === undefined) return 1;
  if (Array.isArray(value) || !/^[1-9]\d*$/.test(value)) return null;
  const page = Number(value);
  return page <= Math.max(1, Math.ceil(total / CATALOGUE_PAGE_SIZE))
    ? page
    : null;
}
