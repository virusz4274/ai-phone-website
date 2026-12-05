const exampleDomains = /(?:^|\.)(?:example|invalid|localhost|test)$|(?:^|\.)example\.(?:com|net|org)$/i;

function publicUrl(value: string | undefined, allowEmail = false) {
  if (!value?.trim()) return undefined;

  try {
    const url = new URL(value.trim());
    if (url.protocol === 'https:' && !url.username && !url.password) {
      return exampleDomains.test(url.hostname) ? undefined : url.href;
    }
    if (allowEmail && url.protocol === 'mailto:') {
      const address = decodeURIComponent(url.pathname);
      const match = /^[^\s@]+@([^\s@]+\.[^\s@]+)$/.exec(address);
      return match && !exampleDomains.test(match[1]) ? url.href : undefined;
    }
  } catch {
    return undefined;
  }

  return undefined;
}

const siteUrl = publicUrl(import.meta.env.PUBLIC_SITE_URL);
const parsedSite = siteUrl ? new URL(siteUrl) : undefined;
const siteOrigin = parsedSite && parsedSite.href === `${parsedSite.origin}/` ? parsedSite.origin : undefined;
const supportUrl = publicUrl(import.meta.env.PUBLIC_SUPPORT_URL, true);
const pilotUrl = publicUrl(import.meta.env.PUBLIC_PILOT_URL, true);
const dashboardUrl = publicUrl(import.meta.env.PUBLIC_DASHBOARD_URL);

if (import.meta.env.MODE === 'release') {
  const required = {
    PUBLIC_SITE_URL: siteOrigin,
    PUBLIC_SUPPORT_URL: supportUrl,
    PUBLIC_PILOT_URL: pilotUrl,
  };
  const invalid = Object.entries(required).filter(([, value]) => !value).map(([setting]) => setting);
  if (import.meta.env.PUBLIC_DASHBOARD_URL?.trim() && !dashboardUrl) {
    invalid.push('PUBLIC_DASHBOARD_URL');
  }
  if (invalid.length) {
    throw new Error(`Configure the public website settings for release: ${invalid.join(', ')}.`);
  }
}

export const site = {
  publicOrigin: siteOrigin,
  readyForIndexing: Boolean(siteOrigin && supportUrl && pilotUrl),
  dashboardUrl,
  support: {
    url: supportUrl,
    example: 'support@ai-phone.example',
  },
  pilot: {
    url: pilotUrl,
    example: 'pilot@ai-phone.example',
  },
};
