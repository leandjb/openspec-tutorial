import { describe, expect, it } from 'vitest';

import { CATALOGS } from '../src/content/guide/catalog';
import { EN_CONTENT } from '../src/content/guide/en';
import { LOCALES } from '../src/content/guide/locales';
import { CLI_COMMANDS, INVENTORY, PHASES, ROUTES } from '../src/domain/guide';
import type { RichTextFragment } from '../src/content/guide/types';

function collectFragments(value: unknown, fragments: RichTextFragment[] = []): RichTextFragment[] {
  if (Array.isArray(value)) {
    for (const item of value) {
      collectFragments(item, fragments);
    }

    return fragments;
  }

  if (value !== null && typeof value === 'object') {
    const record = value as Record<string, unknown>;

    if (typeof record.kind === 'string' && typeof record.value === 'string') {
      fragments.push(record as RichTextFragment);
    }

    for (const nested of Object.values(record)) {
      collectFragments(nested, fragments);
    }
  }

  return fragments;
}

function collectStrings(value: unknown, strings: string[] = []): string[] {
  if (typeof value === 'string') {
    strings.push(value);

    return strings;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      collectStrings(item, strings);
    }

    return strings;
  }

  if (value !== null && typeof value === 'object') {
    for (const nested of Object.values(value as Record<string, unknown>)) {
      collectStrings(nested, strings);
    }
  }

  return strings;
}

describe('localized guide semantic equivalence', () => {
  it('keeps code and command/path tokens identical wherever English uses them', () => {
    // Arrange
    const locales = LOCALES.filter((locale) => !locale.isDefault).map((locale) => locale.code);
    const canonicalTokens = [
      ...PHASES.map((phase) => phase.command.canonical).filter((value): value is string => value !== null),
      ...Object.values(CLI_COMMANDS),
      ...INVENTORY.map((entry) => entry.path),
      '/opsx:*',
      'openspec/',
      'specs/',
      'changes/archive/',
      'config.yaml',
      'proposal.md',
      'design.md',
      'tasks.md',
      'specs/**',
    ];
    const englishText = collectStrings(EN_CONTENT).join('\n');
    const tokensUsedInEnglish = canonicalTokens.filter((token) => englishText.includes(token));

    // Act
    const missing = locales.flatMap((code) => {
      const text = collectStrings(CATALOGS[code]).join('\n');

      return tokensUsedInEnglish.filter((token) => !text.includes(token)).map((token) => `${code}:${token}`);
    });

    // Assert
    expect(missing).toEqual([]);
  });

  it('preserves code-fragment values across locales', () => {
    // Arrange
    const locales = LOCALES.filter((locale) => !locale.isDefault).map((locale) => locale.code);
    const englishCodeFragments = collectFragments(EN_CONTENT)
      .filter((fragment) => fragment.kind === 'code')
      .map((fragment) => fragment.value)
      .sort();

    // Act
    const mismatches = locales.flatMap((code) => {
      const localizedCodeFragments = collectFragments(CATALOGS[code])
        .filter((fragment) => fragment.kind === 'code')
        .map((fragment) => fragment.value)
        .sort();

      return englishCodeFragments.filter((value) => !localizedCodeFragments.includes(value)).map((value) => `${code}:${value}`);
    });

    // Assert
    expect(mismatches).toEqual([]);
  });

  it('keeps phase, route, and inventory identifiers aligned with locale-neutral domain data', () => {
    // Arrange
    const locales = LOCALES.map((locale) => locale.code);

    // Act
    const mismatches = locales.flatMap((code) => {
      const content = CATALOGS[code];
      const issues: string[] = [];

      if (Object.keys(content.detail.phases).sort().join('|') !== PHASES.map((phase) => phase.id).sort().join('|')) {
        issues.push(`${code}:phases`);
      }

      if (Object.keys(content.routes.items).sort().join('|') !== ROUTES.map((route) => route.id).sort().join('|')) {
        issues.push(`${code}:routes`);
      }

      if (
        Object.keys(content.inventory.entries).sort().join('|') !==
        INVENTORY.map((entry) => entry.id).sort().join('|')
      ) {
        issues.push(`${code}:inventory`);
      }

      return issues;
    });

    // Assert
    expect(mismatches).toEqual([]);
  });

  it('does not leave non-default locale prose identical to English for key visible sections', () => {
    // Arrange
    const locales = LOCALES.filter((locale) => !locale.isDefault).map((locale) => locale.code);

    // Act
    const identical = locales.filter((code) => {
      const content = CATALOGS[code];

      return (
        content.header.eyebrow === EN_CONTENT.header.eyebrow ||
        content.flow.title === EN_CONTENT.flow.title ||
        content.cheatsheet.title === EN_CONTENT.cheatsheet.title
      );
    });

    // Assert
    expect(identical).toEqual([]);
  });
});
