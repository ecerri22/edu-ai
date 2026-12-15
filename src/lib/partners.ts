import { getCollection } from 'astro:content';

/** All partners, coordinator first, then in the order of partners.json. */
export async function getPartners() {
  const partners = await getCollection('partners');
  return partners.sort((a, b) => Number(b.data.isCoordinator) - Number(a.data.isCoordinator));
}

/** "example.org" from "https://www.example.org/en/". Falls back to the raw value. */
export function displayHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}
