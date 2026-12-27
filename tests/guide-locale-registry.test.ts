import { describe, expect, it } from 'vitest';

import { CATALOGS, translate } from '../src/content/guide/catalog';
import { EN_CONTENT } from '../src/content/guide/en';
import { DEFAULT_LOCALE, LOCALES, requireLocale } from '../src/content/guide/locales';
import type { LocaleCode } from '../src/content/guide/locales';
import type { GuideContent } from '../src/content/guide/types';

const SAMPLE_LINES_PATH = 'specs.main.sample.lines';

function catalogEntries(): readonly (readonly [LocaleCode, GuideContent])[] {
  return Object.entries(CATALOGS) as [LocaleCode, GuideContent][];
}

function collectKeys(value: unknown, path: string, keys: string[]): void {
  if (Array.isArray(value)) {
    for (const item of value) {
      collectKeys(item, `${path}[]`, keys);
    }

    return;
  }

  if (value !== null && typeof value === 'object') {
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
      const next = path === '' ? key : `${path}.${key}`;

      keys.push(next);
      collectKeys(nested, next, keys);
    }
  }
}

function keyStructure(value: unknown): string[] {
  const keys: string[] = [];

  collectKeys(value, '', keys);

  return [...new Set(keys)].sort();
}

interface FragmentLike {
  readonly kind: string;
  readonly value: string;
}

function isFragmentLike(item: unknown): item is FragmentLike {
  return (
    item !== null &&
    typeof item === 'object' &&
    typeof (item as Record<string, unknown>).kind === 'string' &&
    typeof (item as Record<string, unknown>).value === 'string'
  );
}

function isFragmentArray(value: readonly unknown[]): boolean {
  return value.length > 0 && value.every(isFragmentLike);
}

function collectEmptyFields(value: unknown, path: string, issues: string[]): void {
  if (typeof value === 'string') {
    if (value.trim().length === 0) {
      issues.push(path);
    }

    return;
  }

  if (Array.isArray(value)) {
    if (value.length === 0) {
      issues.push(path);

      return;
    }

    if (isFragmentArray(value)) {
      const fragments = value.filter(isFragmentLike);

      if (fragments.every((fragment) => fragment.value.trim().length === 0)) {
        issues.push(path);
      }

      return;
    }

    for (const [index, item] of value.entries()) {
      collectEmptyFields(item, `${path}[${index}]`, issues);
    }

    return;
  }

  if (value !== null && typeof value === 'object') {
    for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
      const next = path === '' ? key : `${path}.${key}`;

      if (next === SAMPLE_LINES_PATH) {
        continue;
      }

      collectEmptyFields(nested, next, issues);
    }
  }
}

describe('locale registry', () => {
  it('declares the four supported locales in a stable order', () => {
    // Arrange
    const expectedCodes = ['en', 'es', 'it', 'pt'];

    // Act
    const codes = LOCALES.map((locale) => locale.code);

    // Assert
    expect(codes).toEqual(expectedCodes);
  });

  it('declares exactly one default locale', () => {
    // Arrange
    const locales = LOCALES;

    // Act
    const defaultCodes = locales.filter((locale) => locale.isDefault).map((locale) => locale.code);

    // Assert
    expect(defaultCodes).toEqual(['en']);
  });

  it('exposes the English locale as the default locale', () => {
    // Arrange
    const defaultLocale = DEFAULT_LOCALE;

    // Act
    const code = defaultLocale.code;

    // Assert
    expect(code).toBe('en');
  });

  it('derives the route prefix of every locale from its code', () => {
    // Arrange
    const locales = LOCALES;

    // Act
    const prefixes = locales.map((locale) => ({
      code: locale.code,
      routePrefix: locale.routePrefix,
      isDefault: locale.isDefault,
    }));

    // Assert
    expect(prefixes).toEqual([
      { code: 'en', routePrefix: '', isDefault: true },
      { code: 'es', routePrefix: 'es', isDefault: false },
      { code: 'it', routePrefix: 'it', isDefault: false },
      { code: 'pt', routePrefix: 'pt', isDefault: false },
    ]);
  });

  it('exposes a non-empty native label for every locale', () => {
    // Arrange
    const locales = LOCALES;

    // Act
    const emptyLabels = locales.filter((locale) => locale.label.trim().length === 0).map((locale) => locale.code);

    // Assert
    expect(emptyLabels).toEqual([]);
  });

  it('declares a unique BCP 47 html lang for every locale', () => {
    // Arrange
    const locales = LOCALES;

    // Act
    const htmlLangs = locales.map((locale) => locale.htmlLang);

    // Assert
    expect(new Set(htmlLangs).size).toBe(locales.length);
    expect(htmlLangs.filter((tag) => !/^[a-z]{2}(-[A-Za-z]{2})?$/.test(tag))).toEqual([]);
  });

  it('resolves a supported locale code to its registry entry', () => {
    // Arrange
    const code = 'es';

    // Act
    const locale = requireLocale(code);

    // Assert
    expect(locale.code).toBe('es');
    expect(locale.htmlLang).toBe('es');
    expect(locale.isDefault).toBe(false);
  });

  it('rejects an unsupported locale instead of falling back', () => {
    // Arrange
    const unsupportedCode = 'de';

    // Act
    const resolve = (): unknown => requireLocale(unsupportedCode);

    // Assert
    expect(resolve).toThrow(RangeError);
  });
});

describe('English catalog contract', () => {
  it('returns the English catalog for the default locale', () => {
    // Arrange
    const locale = DEFAULT_LOCALE;

    // Act
    const content = translate(locale.code);

    // Assert
    expect(content).toBe(EN_CONTENT);
  });

  it('rejects an unsupported locale instead of returning a fallback catalog', () => {
    // Arrange
    const unsupportedCode = 'de';

    // Act
    const resolve = (): unknown => translate(unsupportedCode);

    // Assert
    expect(resolve).toThrow(RangeError);
  });

  it('keeps the key structure of every translated catalog identical to English', () => {
    // Arrange
    const expectedStructure = keyStructure(EN_CONTENT);

    // Act
    const divergentLocales = catalogEntries()
      .filter(([, content]) => keyStructure(content).join('|') !== expectedStructure.join('|'))
      .map(([code]) => code);

    // Assert
    expect(divergentLocales).toEqual([]);
  });

  it('rejects blank fields, empty arrays, and content-free rich text in every catalog', () => {
    // Arrange
    const entries = catalogEntries();

    // Act
    const offenders = entries.flatMap(([code, content]) => {
      const issues: string[] = [];

      collectEmptyFields(content, '', issues);

      return issues.map((path) => `${code}:${path}`);
    });

    // Assert
    expect(offenders).toEqual([]);
  });

  it('aligns the html lang of every catalog with its registry entry', () => {
    // Arrange
    const entries = catalogEntries();

    // Act
    const mismatchedLocales = entries
      .filter(([code, content]) => requireLocale(code).htmlLang !== content.meta.htmlLang)
      .map(([code]) => code);

    // Assert
    expect(mismatchedLocales).toEqual([]);
  });

  it('exposes an accessible label for the language switcher in every catalog', () => {
    // Arrange
    const entries = catalogEntries();

    // Act
    const emptyLabels = entries
      .filter(([, content]) => content.localeSwitcher.label.trim().length === 0)
      .map(([code]) => code);

    // Assert
    expect(emptyLabels).toEqual([]);
  });
});
