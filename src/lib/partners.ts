import { getCollection } from 'astro:content';
import partnersFile from '../content/partners.json';

/** Position of each partner in partners.json (getCollection sorts by id, not file order). */
const position = new Map(partnersFile.map((p, i) => [p.id, i]));

/** All partners, coordinator first, then in the order of partners.json. */
export async function getPartners() {
  const partners = await getCollection('partners');
  return partners.sort(
    (a, b) =>
      Number(b.data.isCoordinator) - Number(a.data.isCoordinator) ||
      (position.get(a.id) ?? 0) - (position.get(b.id) ?? 0),
  );
}

/** "example.org" from "https://www.example.org/en/". Falls back to the raw value. */
export function displayHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}
