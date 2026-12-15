/**
 * Interface strings (navigation, labels, footer). Editorial copy lives in
 * src/content. To add a language: add it to `languages`, copy the `en` block,
 * translate it, and add the locale to `i18n.locales` in astro.config.mjs.
 */
export const languages = { en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const nav = [
  { key: 'nav.home', href: '/' },
  { key: 'nav.about', href: '/about/' },
  { key: 'nav.methodology', href: '/methodology/' },
  { key: 'nav.activities', href: '/activities/' },
  { key: 'nav.capacity', href: '/capacity-building/' },
  { key: 'nav.results', href: '/results/' },
  { key: 'nav.partners', href: '/partners/' },
  { key: 'nav.press', href: '/press/' },
  { key: 'nav.contact', href: '/contact/' },
] as const;

export const ui = {
  en: {
    'site.name': 'EDU AI',
    'site.description':
      'EDU AI is an Erasmus+ project helping vocational schools teach with artificial intelligence, and teach about it.',
    'skip.link': 'Skip to main content',
    'header.home': 'EDU AI home',
    'header.menu': 'Menu',
    'nav.label': 'Main',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.methodology': 'Methodology',
    'nav.activities': 'Activities',
    'nav.capacity': 'Capacity building',
    'nav.results': 'Results',
    'nav.partners': 'Partners',
    'nav.press': 'Press',
    'nav.contact': 'Contact',
    'eu.emblem': 'Co-funded by the European Union',
    'slider.label': 'Highlights',
    'slider.prev': 'Previous slide',
    'slider.next': 'Next slide',
    'slider.slide': 'Slide',
    'slider.of': 'of',
    'facts.programme': 'Programme',
    'facts.duration': 'Duration',
    'facts.coordinator': 'Coordinator',
    'facts.consortium': 'Consortium',
    'facts.partnersIn': 'partners in',
    'facts.countries': 'countries',
    'facts.projectNumber': 'Project number',
    'facts.start': 'Start',
    'facts.end': 'End',
    'facts.countryList': 'Countries',
    'facts.euGrant': 'EU grant',
    'facts.workPackage': 'Work package',
    'facts.ledBy': 'Led by',
    'partners.label': 'Project partners',
    'partners.list': 'Partner organisations',
    'partners.coordinator': 'Coordinator',
    'partners.type': 'Type',
    'partners.country': 'Country',
    'partners.role': 'Role in the project',
    'partners.website': 'Website',
    'wp.label': 'Work packages',
    'wp.ledBy': 'Led by',
    'wp.activities': 'Main activities',
    'wp.delivers': 'Delivers:',
    'results.available': 'Available',
    'results.download': 'Download PDF',
    'results.filterLabel': 'Filter results by work package',
    'results.filterAll': 'All',
    'results.countOne': 'Showing 1 result',
    'results.countMany': 'Showing {count} results',
    'results.empty': 'No results from this work package yet. They will appear here when they are published.',
    'press.back': 'All news',
    'press.more': 'More news',
    'press.empty': 'No news yet. Check back soon.',
    'press.pagination': 'News pages',
    'press.prev': 'Newer news',
    'press.next': 'Older news',
    'press.pageOf': 'Page {current} of {total}',
    'press.pageTitle': 'page {current}',
    'footer.heading': 'Questions about EDU AI?',
    'footer.text': 'Write to the project team. Add your email if you would like a reply.',
    'form.name': 'Name',
    'form.email': 'Email',
    'form.message': 'Message',
    'form.submit': 'Send message',
    'form.required': '(required)',
    'contact.organisation': 'Organisation',
    'contact.person': 'Contact person',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.address': 'Address',
    'contact.website': 'Website',
    'form.subject': 'New message from the EDU AI website',
    'footer.disclaimer':
      'Funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or {authority}. Neither the European Union nor the granting authority can be held responsible for them.',
    'footer.copyright': '© EDU AI {year}, project {number}',
    'footer.privacy': 'Privacy policy',
    'footer.cookies': 'Cookie policy',
  },
} as const;

export type UiKey = keyof (typeof ui)[typeof defaultLang];

export function useTranslations(lang: Lang = defaultLang) {
  return function t(key: UiKey, vars: Record<string, string | number> = {}): string {
    const dict = ui[lang] as Record<UiKey, string>;
    let text: string = dict[key] ?? ui[defaultLang][key];
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
    return text;
  };
}

/** Prefix a path with the language, except for the default language. */
export function localizePath(path: string, lang: Lang = defaultLang): string {
  return lang === defaultLang ? path : `/${lang}${path}`;
}
