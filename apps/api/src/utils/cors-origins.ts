// CMS_ORIGIN remains a single exact origin for the admin write-origin guard.
// PUBLIC_SITE_ORIGIN supports comma-separated public website origins.
export function getAllowedOrigins(
  cmsOrigin = "http://localhost:5173",
  publicSiteOrigins = "http://localhost:3000"
): string[] {
  return [...new Set([cmsOrigin, ...publicSiteOrigins.split(",")]
    .map(origin => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean))];
}
