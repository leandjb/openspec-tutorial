import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { CATALOGS } from '../src/content/guide/catalog';
import { OPENSPEC_COMPARISON } from '../src/domain/guide/comparison';

const LOCALE_CODES = ['en', 'es', 'it', 'pt'] as const;
const TECHNICAL_TOKENS = [
  '1.17.0',
  '2.4.2',
  '/opsx:proposal',
  '/opsx:explore',
  '/opsx:apply',
  '/opsx:archive',
  '/opsx:verify',
  'openspec-apply-change',
  'openspec-explore',
  'openspec-propose',
  'openspec-archive-change',
  'openspec verify',
  'openspec preset',
  'openspec lifecycle',
  'openspec experimental',
  'openspec change list',
  '.agent',
  '.agents/skills',
  'openspec init',
  'openspec update',
] as const;

describe('localized version comparison', () => {
  it('provides complete comparison data and identical technical tokens in every locale', () => {
    // Arrange
    const catalogs = LOCALE_CODES.map((code) => CATALOGS[code]);

    // Act
    const comparisonValues = catalogs.map((catalog) => JSON.stringify(catalog.versionComparison));
    const domainValue = JSON.stringify(OPENSPEC_COMPARISON);
    const domainTokens = TECHNICAL_TOKENS.filter((token) => domainValue.includes(token));

    // Assert
    expect(comparisonValues).toHaveLength(4);
    expect(comparisonValues.every((value) => value !== 'undefined')).toBe(true);
    expect(domainTokens).toEqual([...TECHNICAL_TOKENS]);
  });

  it('renders the comparison as a presentational accessible table region', () => {
    // Arrange
    const componentPath = fileURLToPath(
      new URL('../src/components/guide/VersionComparison.astro', import.meta.url),
    );
    const component = readFileSync(componentPath, 'utf8');

    // Act
    const isTableRegion = component.includes('<table class="comparison-table">');
    const isAccessible = component.includes('role="region"')
      && component.includes('aria-label={content.regionLabel}')
      && component.includes('tabindex="0"');

    // Assert
    expect(isTableRegion).toBe(true);
    expect(isAccessible).toBe(true);
  });
});
