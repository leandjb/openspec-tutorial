import { deepFreeze } from '../../domain/guide/freeze';

export type LocaleCode = 'en' | 'es' | 'it' | 'pt';

export interface LocaleDefinition {
  readonly code: LocaleCode;
  readonly label: string;
  readonly htmlLang: string;
  readonly routePrefix: string;
  readonly isDefault: boolean;
}

export const LOCALES: readonly LocaleDefinition[] = deepFreeze([
  { code: 'en', label: 'English', htmlLang: 'en', routePrefix: '', isDefault: true },
  { code: 'es', label: 'Español', htmlLang: 'es', routePrefix: 'es', isDefault: false },
  { code: 'it', label: 'Italiano', htmlLang: 'it', routePrefix: 'it', isDefault: false },
  { code: 'pt', label: 'Português', htmlLang: 'pt', routePrefix: 'pt', isDefault: false },
]);

export const DEFAULT_LOCALE: LocaleDefinition = LOCALES.find((locale) => locale.isDefault)!;

export function requireLocale(code: string): LocaleDefinition {
  const locale = LOCALES.find((candidate) => candidate.code === code);

  if (locale === undefined) {
    throw new RangeError(`Unsupported locale "${code}".`);
  }

  return locale;
}
