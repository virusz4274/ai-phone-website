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
const supportUrl = publicUrl(import.meta.env.PUBLIC_SUPPORT_URL, true);
const pilotUrl = publicUrl(import.meta.env.PUBLIC_PILOT_URL, true);

export const site = {
  publicOrigin: siteUrl ? new URL(siteUrl).origin : undefined,
  readyForIndexing: Boolean(siteUrl && supportUrl && pilotUrl),
  dashboardUrl: publicUrl(import.meta.env.PUBLIC_DASHBOARD_URL),
  support: {
    url: supportUrl,
    example: 'support@ai-phone.example',
  },
  pilot: {
    url: pilotUrl,
    example: 'pilot@ai-phone.example',
  },
};
