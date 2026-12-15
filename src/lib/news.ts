import { getCollection } from 'astro:content';
import { defaultLang, type Lang } from '../i18n/ui';
import { dateValue } from './format';

/** News in one language, newest first. Entries with a [placeholder] date come last. */
export async function getNews(lang: Lang = defaultLang) {
  const news = await getCollection('news', ({ data }) => data.lang === lang);
  return news.sort((a, b) => dateValue(b.data.date) - dateValue(a.data.date));
}

/** Articles per page on the Press listing. */
export const NEWS_PAGE_SIZE = 12;
