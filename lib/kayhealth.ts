/**
 * Where the /kayhealth card sends visitors: the new KayHealth site.
 *
 * TODO(KH-294, decision K1): the KayHealth domain is not bought yet. Until it is,
 * leave this EMPTY. With it empty, the card shows an email link instead of a button
 * to a site that does not exist. When the domain is live, set it to the site's
 * https origin, e.g. 'https://kayhealth.in' (the real value, not a guess), and
 * deploy this change together with the site launch (decision K7).
 */
export const KAYHEALTH_SITE_URL = '';

export const KAYHEALTH_FALLBACK_EMAIL = 'admin@kaycore.com';

export interface KayhealthCta {
  href: string;
  label: string;
  /** True when the link leaves kaycore.com (the new KayHealth site). */
  external: boolean;
}

/** An https URL on a real host. Rejects empty text, other schemes and placeholder hosts. */
function isUsableSiteUrl(value: string): boolean {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return false;
    const host = url.hostname.toLowerCase();
    return host.includes('.') && !host.endsWith('.example') && !host.endsWith('.invalid') && !host.endsWith('.test');
  } catch {
    return false;
  }
}

/** The one call to action on the card. Safe when the site URL is unset or unusable. */
export function resolveKayhealthCta(siteUrl: string = KAYHEALTH_SITE_URL): KayhealthCta {
  const trimmed = siteUrl.trim();
  if (isUsableSiteUrl(trimmed)) {
    return { href: trimmed, label: 'Visit the KayHealth site', external: true };
  }
  return {
    href: `mailto:${KAYHEALTH_FALLBACK_EMAIL}?subject=${encodeURIComponent('KayHealth: founding clinic in Lucknow')}`,
    label: 'Email us about KayHealth',
    external: false,
  };
}
