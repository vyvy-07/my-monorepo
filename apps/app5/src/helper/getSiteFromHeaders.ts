import { fetchListWebsite } from '../services/listWebsite';

export async function getSiteFromHeaders(headers: Headers) {
  const hostHeader = headers.get('host') || '';
  if (hostHeader.includes('localhost')) return null;

  const host = hostHeader.split(':')[0];
  const listWebsite = await fetchListWebsite();
  const site = listWebsite?.[host];

  if (!site) {
    console.warn(`⚠️ Site not found for host: ${host}`);
    return null;
  }
  return {
    host,
    ...site,
  };
}
