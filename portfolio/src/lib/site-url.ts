/**
 * Canonical site origin, without a trailing slash.
 * Order: NEXT_PUBLIC_SITE_URL (custom domain) -> Vercel production URL -> localhost.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelHost) {
    return `https://${vercelHost}`;
  }

  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();
