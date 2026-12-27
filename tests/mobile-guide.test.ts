import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

const COMMAND_NAMING_PATH = fileURLToPath(
  new URL('../src/components/guide/CommandNaming.astro', import.meta.url),
);
const PHASE_DETAIL_PATH = fileURLToPath(
  new URL('../src/components/guide/PhaseDetail.astro', import.meta.url),
);
const STYLESHEET_PATH = fileURLToPath(new URL('../public/styles/guide.css', import.meta.url));

describe('mobile guide overflow', () => {
  it('gives the command table a keyboard-focusable accessible scroll region', () => {
    // Arrange
    const component = readFileSync(COMMAND_NAMING_PATH, 'utf8');

    // Act
    const hasRegion = component.includes('role="region"');
    const hasKeyboardFocus = component.includes('tabindex="0"');
    const hasLocalizedLabel = component.includes('aria-label={regionLabel}');

    // Assert
    expect(hasRegion).toBe(true);
    expect(hasKeyboardFocus).toBe(true);
    expect(hasLocalizedLabel).toBe(true);
  });

  it('contains mobile table scrolling and wraps phase detail code', () => {
    // Arrange
    const stylesheet = readFileSync(STYLESHEET_PATH, 'utf8');

    // Act
    const tableRegionRule = /\.table-scroll-region\s*\{[^}]*overflow-x:\s*auto/s;
    const tableRegionFitRule = /\.table-scroll-region\s*\{[^}]*max-width:\s*100%/s;
    const mobileDetailRule = /@media\s*\(max-width:\s*600px\)[\s\S]*\.detail-card\s*\{[^}]*padding:[^}]*overflow-wrap:\s*anywhere/s;
    const inlineCodeRule = /@media\s*\(max-width:\s*600px\)[\s\S]*\.detail-card\s+code\s*\{[^}]*overflow-wrap:\s*anywhere/s;

    // Assert
    expect(tableRegionRule.test(stylesheet)).toBe(true);
    expect(tableRegionFitRule.test(stylesheet)).toBe(true);
    expect(mobileDetailRule.test(stylesheet)).toBe(true);
    expect(inlineCodeRule.test(stylesheet)).toBe(true);
  });

  it('keeps the existing phase detail source structurally presentational', () => {
    // Arrange
    const component = readFileSync(PHASE_DETAIL_PATH, 'utf8');

    // Act
    const usesRawHtml = component.includes('set:html') || component.includes('innerHTML');

    // Assert
    expect(usesRawHtml).toBe(false);
  });
});
