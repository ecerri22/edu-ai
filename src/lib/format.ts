import { defaultLang, type Lang } from '../i18n/ui';

/** Format a content date. [Placeholder] strings are returned unchanged. */
export function formatDate(value: Date | string, lang: Lang = defaultLang): string {
  if (typeof value === 'string') return value;
  return value.toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** Month and year only, for result availability. */
export function formatMonth(value: Date | string, lang: Lang = defaultLang): string {
  if (typeof value === 'string') return value;
  return value.toLocaleDateString(lang, { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

/** Sort key for newest-first lists. Placeholder dates sort last. */
export function dateValue(value: Date | string): number {
  return typeof value === 'string' ? 0 : value.getTime();
}
