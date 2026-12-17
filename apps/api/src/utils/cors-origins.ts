// Parse explicit HTTP(S) origins only. Never allow wildcard or opaque origins.
export function parseOrigins(value: string): string[] {
  return [...new Set(value.split(',').map(origin => origin.trim().replace(/\/+$/, '')).filter(origin => {
    try { const url = new URL(origin); return (url.protocol === 'http:' || url.protocol === 'https:') && url.origin === origin; }
    catch { return false; }
  }))];
}
export function getCmsOrigins(cmsOrigin = 'http://localhost:5173'): string[] {
  return parseOrigins(cmsOrigin);
}
export function getAllowedOrigins(cmsOrigin = 'http://localhost:5173', publicSiteOrigins = 'http://localhost:3000'): string[] {
  return [...new Set([...getCmsOrigins(cmsOrigin), ...parseOrigins(publicSiteOrigins)])];
}
export function isAdminOriginAllowed(origin: string | undefined, cmsOrigin?: string): boolean {
  return typeof origin === 'string' && getCmsOrigins(cmsOrigin).includes(origin);
}
