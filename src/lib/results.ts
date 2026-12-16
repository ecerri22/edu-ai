import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { defaultLang, useTranslations, type Lang } from '../i18n/ui';
import { formatMonth } from './format';

/** Results in one language, in the order they are due (then by `order`). */
export async function getResults(lang: Lang = defaultLang, filter?: (entry: CollectionEntry<'results'>) => boolean) {
  const results = await getCollection('results', (entry) => entry.data.lang === lang && (!filter || filter(entry)));
  return results.sort((a, b) => a.data.dueMonth - b.data.dueMonth || a.data.order - b.data.order);
}

/** The calendar month of project month `month` (1 = start month), or null while the start date is a placeholder. */
export function projectMonthToDate(start: Date | string, month: number): Date | null {
  if (typeof start === 'string') return null;
  return new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + month - 1, 1));
}

/**
 * "Available May 2027" once the result is published (`available` set),
 * otherwise "Due March 2027" if the project start date is known,
 * otherwise "Due: Month 4".
 */
export async function resultAvailability(entry: CollectionEntry<'results'>, lang: Lang = defaultLang): Promise<string> {
  const t = useTranslations(lang);
  const { available, dueMonth } = entry.data;
  if (available) return `${t('results.available')} ${formatMonth(available, lang)}`;
  const start = (await getEntry('project', 'edu-ai'))!.data.start;
  const due = projectMonthToDate(start, dueMonth);
  return due
    ? `${t('results.due')} ${formatMonth(due, lang)}`
    : `${t('results.due')}: ${t('results.month', { month: dueMonth })}`;
}
