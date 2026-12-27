import { describe, expect, it } from 'vitest';

import { CATALOGS, translate } from '../src/content/guide/catalog';
import { EN_CONTENT } from '../src/content/guide/en';
import { LOCALES } from '../src/content/guide/locales';

describe('localized guide catalogs', () => {
  it('provides a catalog for every supported locale', () => {
    // Arrange
    const expectedCodes = LOCALES.map((locale) => locale.code);

    // Act
    const catalogCodes = Object.keys(CATALOGS).sort();

    // Assert
    expect(catalogCodes).toEqual([...expectedCodes].sort());
  });

  it('returns a complete catalog for each non-default locale', () => {
    // Arrange
    const nonDefaultCodes = LOCALES.filter((locale) => !locale.isDefault).map((locale) => locale.code);

    // Act
    const missing = nonDefaultCodes.filter((code) => {
      try {
        return translate(code) === undefined;
      } catch {
        return true;
      }
    });

    // Assert
    expect(missing).toEqual([]);
  });

  it('uses the locale html lang in every localized catalog', () => {
    // Arrange
    const locales = LOCALES;

    // Act
    const mismatches = locales
      .map((locale) => ({ code: locale.code, expected: locale.htmlLang, actual: translate(locale.code).meta.htmlLang }))
      .filter((entry) => entry.actual !== entry.expected);

    // Assert
    expect(mismatches).toEqual([]);
  });

  it('does not reuse the English catalog object for non-default locales', () => {
    // Arrange
    const nonDefaultCodes = LOCALES.filter((locale) => !locale.isDefault).map((locale) => locale.code);

    // Act
    const reused = nonDefaultCodes.filter((code) => translate(code) === EN_CONTENT);

    // Assert
    expect(reused).toEqual([]);
  });
});
