import { deepFreeze } from '../../domain/guide/freeze';
import { EN_CONTENT } from './en';
import { ES_CONTENT } from './es';
import { IT_CONTENT } from './it';
import { PT_CONTENT } from './pt';
import { requireLocale } from './locales';
import type { LocaleCode } from './locales';
import type { GuideContent } from './types';

// Intentional: OpenSpec command identifiers, CLI syntax, file paths, and the
// Markdown spec sample remain in English across all catalogs because they are
// executable/technical tokens, not localizable prose.
export const CATALOGS: Readonly<Record<LocaleCode, GuideContent>> = deepFreeze({
  en: EN_CONTENT,
  es: ES_CONTENT,
  it: IT_CONTENT,
  pt: PT_CONTENT,
});

export function translate(locale: string): GuideContent {
  return CATALOGS[requireLocale(locale).code];
}
