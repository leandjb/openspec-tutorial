import { describe, expect, it } from 'vitest';

import { DEFAULT_LOCALE, LOCALES } from '../src/content/guide/locales';
import { getLocalizedRoutes } from '../src/lib/localized-routes';
import { withBase } from '../src/lib/url';

describe('localized guide routes', () => {
  it('generates one route per supported locale', () => {
    // Arrange
    const expectedCodes = LOCALES.map((locale) => locale.code).sort();

    // Act
    const codes = getLocalizedRoutes()
      .map((route) => route.locale.code)
      .sort();

    // Assert
    expect(codes).toEqual(expectedCodes);
  });

  it('keeps English at the default root path under the repository base', () => {
    // Arrange
    const defaultLocale = DEFAULT_LOCALE;

    // Act
    const route = getLocalizedRoutes().find((candidate) => candidate.locale.code === defaultLocale.code);

    // Assert
    expect(route?.path).toBe(withBase('/'));
  });

  it('generates prefixed base-aware paths for non-default locales', () => {
    // Arrange
    const nonDefaultLocales = LOCALES.filter((locale) => !locale.isDefault);

    // Act
    const paths = nonDefaultLocales.map((locale) => {
      const route = getLocalizedRoutes().find((candidate) => candidate.locale.code === locale.code);

      return { code: locale.code, path: route?.path };
    });

    // Assert
    expect(paths).toEqual([
      { code: 'es', path: withBase('/es/') },
      { code: 'it', path: withBase('/it/') },
      { code: 'pt', path: withBase('/pt/') },
    ]);
  });

  it('builds equivalent language-switch URLs for the same route', () => {
    // Arrange
    const route = getLocalizedRoutes().find((candidate) => candidate.locale.code === 'es');

    // Act
    const switcher = route?.languageSwitcher.map((item) => ({
      code: item.locale.code,
      href: item.href,
      current: item.current,
    }));

    // Assert
    expect(switcher).toEqual([
      { code: 'en', href: withBase('/'), current: false },
      { code: 'es', href: withBase('/es/'), current: true },
      { code: 'it', href: withBase('/it/'), current: false },
      { code: 'pt', href: withBase('/pt/'), current: false },
    ]);
  });
});
