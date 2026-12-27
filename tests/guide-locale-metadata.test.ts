import { describe, expect, it } from 'vitest';

import { CATALOGS } from '../src/content/guide/catalog';
import { LOCALES } from '../src/content/guide/locales';
import { getLocalizedRoutes } from '../src/lib/localized-routes';
import { SITE_URL } from '../src/lib/url';

describe('localized guide metadata', () => {
  it('builds canonical URLs from the configured site and repository base', () => {
    // Arrange
    const routes = getLocalizedRoutes();

    // Act
    const canonicals = routes.map((route) => ({
      code: route.locale.code,
      canonical: route.metadata.canonical,
    }));

    // Assert
    expect(canonicals).toEqual([
      { code: 'en', canonical: `${SITE_URL}/openspec-tutorial/` },
      { code: 'es', canonical: `${SITE_URL}/openspec-tutorial/es/` },
      { code: 'it', canonical: `${SITE_URL}/openspec-tutorial/it/` },
      { code: 'pt', canonical: `${SITE_URL}/openspec-tutorial/pt/` },
    ]);
  });

  it('declares hreflang alternates for every supported locale on each route', () => {
    // Arrange
    const routes = getLocalizedRoutes();

    // Act
    const alternates = routes.map((route) => ({
      code: route.locale.code,
      hrefLangs: route.metadata.alternates.map((alternate) => alternate.hrefLang),
    }));

    // Assert
    expect(alternates).toEqual(
      LOCALES.map((locale) => ({
        code: locale.code,
        hrefLangs: ['en', 'es', 'it', 'pt', 'x-default'],
      })),
    );
  });

  it('uses the localized route as the canonical and x-default points to English', () => {
    // Arrange
    const routes = getLocalizedRoutes();

    // Act
    const details = routes.map((route) => {
      const current = route.metadata.alternates.find((alternate) => alternate.hrefLang === route.locale.htmlLang);
      const xDefault = route.metadata.alternates.find((alternate) => alternate.hrefLang === 'x-default');

      return {
        code: route.locale.code,
        currentHref: current?.href,
        canonical: route.metadata.canonical,
        xDefaultHref: xDefault?.href,
      };
    });

    // Assert
    expect(details).toEqual(
      LOCALES.map((locale) => ({
        code: locale.code,
        currentHref: `${SITE_URL}/openspec-tutorial/${locale.routePrefix === '' ? '' : `${locale.routePrefix}/`}`,
        canonical: `${SITE_URL}/openspec-tutorial/${locale.routePrefix === '' ? '' : `${locale.routePrefix}/`}`,
        xDefaultHref: `${SITE_URL}/openspec-tutorial/`,
      })),
    );
  });

  it('keeps html lang and meta content aligned with each localized catalog', () => {
    // Arrange
    const routes = getLocalizedRoutes();

    // Act
    const mismatches = routes.filter((route) => {
      const content = CATALOGS[route.locale.code];

      return (
        route.metadata.htmlLang !== content.meta.htmlLang ||
        route.metadata.title !== content.meta.documentTitle ||
        route.metadata.description !== content.meta.description
      );
    });

    // Assert
    expect(mismatches).toEqual([]);
  });
});
