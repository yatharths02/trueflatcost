const DEFAULT_SITE_URL = 'https://trueflatcost.in';

export function getSiteUrl(configuredUrl?: string): string {
  const value = configuredUrl?.trim();
  if (!value) return DEFAULT_SITE_URL;

  const candidate = /^[a-z][a-z\d+.-]*:\/\//i.test(value) ? value : `https://${value}`;

  try {
    const url = new URL(candidate);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      throw new Error();
    }
    return url.toString().replace(/\/$/, '');
  } catch {
    throw new Error('NEXT_PUBLIC_SITE_URL must be a valid HTTP(S) URL or hostname.');
  }
}
