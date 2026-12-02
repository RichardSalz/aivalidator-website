import hu from './hu.json';

// One file per language. English is added as en.json when the first English page exists.
const strings = { hu } as const;

export type Locale = keyof typeof strings;
export type StringKey = keyof typeof hu;

export const defaultLocale: Locale = 'hu';

export function t(key: StringKey, locale: Locale = defaultLocale): string {
  return strings[locale][key] ?? strings[defaultLocale][key] ?? key;
}

const intlLocale: Record<Locale, string> = { hu: 'hu-HU' };

export function formatDate(date: Date, locale: Locale = defaultLocale): string {
  return new Intl.DateTimeFormat(intlLocale[locale], {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
