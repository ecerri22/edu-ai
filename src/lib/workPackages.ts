import { getCollection } from 'astro:content';

/** All work packages in numeric order (WP1, WP2, … WP10). */
export async function getWorkPackages() {
  const wps = await getCollection('workPackages');
  return wps.sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }));
}
