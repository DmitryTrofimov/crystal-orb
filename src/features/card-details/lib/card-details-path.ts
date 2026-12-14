export function cardDetailsPath(setCode: string, collectorNumber: string): string {
  const code = setCode.trim().toLowerCase();
  const number = collectorNumber.trim();
  return `/collection/${encodeURIComponent(code)}/${encodeURIComponent(number)}`;
}