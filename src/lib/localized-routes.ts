import { CATALOGS } from '../content/guide/catalog';
import { DEFAULT_LOCALE, LOCALES } from '../content/guide/locales';
import type { LocaleDefinition } from '../content/guide/locales';
import { SITE_URL, withBase } from './url';

export interface LocaleSwitcherItem {
  readonly locale: LocaleDefinition;
  readonly href: string;
  readonly current: boolean;
}

export interface LocalizedRouteMetadata {
  readonly htmlLang: string;
  readonly title: string;
  readonly description: string;
  readonly canonical: string;
  readonly alternates: readonly { readonly hrefLang: string; readonly href: string }[];
}

export interface LocalizedRoute {
  readonly locale: LocaleDefinition;
  readonly path: string;
  readonly metadata: LocalizedRouteMetadata;
  readonly languageSwitcher: readonly LocaleSwitcherItem[];
}

function localePath(locale: LocaleDefinition): string {
  return locale.isDefault ? '/' : `/${locale.routePrefix}/`;
}

function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

function buildMetadata(locale: LocaleDefinition): LocalizedRouteMetadata {
  const content = CATALOGS[locale.code];
  const path = withBase(localePath(locale));
  const canonical = absoluteUrl(path);

  return {
    htmlLang: content.meta.htmlLang,
    title: content.meta.documentTitle,
    description: content.meta.description,
    canonical,
    alternates: [
      ...LOCALES.map((candidate) => ({
        hrefLang: candidate.htmlLang,
        href: absoluteUrl(withBase(localePath(candidate))),
      })),
      { hrefLang: 'x-default', href: absoluteUrl(withBase(localePath(DEFAULT_LOCALE))) },
    ],
  };
}

function buildRoute(locale: LocaleDefinition): LocalizedRoute {
  return {
    locale,
    path: withBase(localePath(locale)),
    metadata: buildMetadata(locale),
    languageSwitcher: LOCALES.map((candidate) => ({
      locale: candidate,
      href: withBase(localePath(candidate)),
      current: candidate.code === locale.code,
    })),
  };
}

export function getLocalizedRoutes(): readonly LocalizedRoute[] {
  return LOCALES.map(buildRoute);
}

export function getLocalizedRoute(localeCode: string): LocalizedRoute {
  const route = getLocalizedRoutes().find((candidate) => candidate.locale.code === localeCode);

  if (route === undefined) {
    throw new RangeError(`Unsupported locale "${localeCode}".`);
  }

  return route;
}
