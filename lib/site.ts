// Keep one canonical origin across structured data, page metadata and discovery routes.
function canonicalOrigin(raw?: string) {
  try {
    const url = new URL(raw || '');
    if (url.protocol === 'https:' && !url.username && !url.password) return url.origin;
  } catch { /* No override. Use the approved corporate domain. */ }
  return 'https://trapiermanagement.com';
}
export const site = {
  name: 'Trapier Management',
  legalName: 'Trapier Management LLC',
  url: canonicalOrigin(process.env.NEXT_PUBLIC_SITE_URL),
  email: 'info@trapiermanagement.com',
  founder: 'Harold A. Trapier',
  founderTitle: 'Founder and CEO',
  cage: '12LN8',
  uei: 'L6BAD35CZS74',
  certification: 'SBA-certified Service-Disabled Veteran-Owned Small Business (SDVOSB)',
  // Confirmed by SAM.gov activation notice, 2026-11-27. Next annual renewal 2027-11-24.
  samStatus: 'Active',
  psc: ['DA01', 'R408', 'R499', 'U012'],
  vehicles: 'Open market. No GSA Schedule yet.',
  platforms: {
    sturgeon: 'https://sturgeongov.com',
    govcon: 'https://govconcommandcenter.com',
  },
} as const;

export const primaryCta = { label: 'Get your AI readiness score', href: '/ai-maturity-assessment' } as const;

// Used by the Morgan chat, lead emails, sitemap and metadata. NEXT_PUBLIC_SITE_URL overrides the URL per environment.
export const SITE = {
  name: site.legalName,
  shortName: site.name,
  url: site.url,
  email: site.email,
  cage: site.cage,
} as const;
