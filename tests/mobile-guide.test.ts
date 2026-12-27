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

describe('guide viewport overflow', () => {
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

  it('contains table scrolling within its region', () => {
    // Arrange
    const stylesheet = readFileSync(STYLESHEET_PATH, 'utf8');

    // Act
    const tableRegionRule = /\.table-scroll-region\s*\{[^}]*overflow-x:\s*auto/s;
    const tableRegionFitRule = /\.table-scroll-region\s*\{[^}]*max-width:\s*100%/s;

    // Assert
    expect(tableRegionRule.test(stylesheet)).toBe(true);
    expect(tableRegionFitRule.test(stylesheet)).toBe(true);
  });

  it('wraps phase details and inline code at every viewport width', () => {
    // Arrange
    const stylesheet = readFileSync(STYLESHEET_PATH, 'utf8');

    // Act
    const viewportIndependentStyles = stylesheet.split('@media (max-width: 600px)')[0];
    const detailCardRule =
      viewportIndependentStyles.match(/\.detail-card\s*\{([^}]*)\}/)?.[1] ?? '';
    const inlineCodeRule =
      viewportIndependentStyles.match(/\.detail-card\s+code\s*\{([^}]*)\}/)?.[1] ?? '';

    // Assert
    expect(detailCardRule).toMatch(/overflow-wrap:\s*anywhere/);
    expect(inlineCodeRule).toMatch(/overflow-wrap:\s*anywhere/);
  });

  it('lets the detail grid and both cards shrink within the viewport', () => {
    // Arrange
    const stylesheet = readFileSync(STYLESHEET_PATH, 'utf8');

    // Act
    const detailGridRule = stylesheet.match(/\.detail\s*\{([^}]*)\}/)?.[1] ?? '';
    const detailCardRule = stylesheet.match(/\.detail-card\s*\{([^}]*)\}/)?.[1] ?? '';
    const treeCardRule = stylesheet.match(/\.tree-card\s*\{([^}]*)\}/)?.[1] ?? '';

    // Assert
    expect(detailGridRule).toMatch(/grid-template-columns:\s*minmax\(0,\s*1\.4fr\)\s+minmax\(0,\s*1fr\)/);
    expect(detailCardRule).toMatch(/min-width:\s*0/);
    expect(treeCardRule).toMatch(/min-width:\s*0/);
  });

  it('confines long file-tree entries to the tree content scroll region', () => {
    // Arrange
    const stylesheet = readFileSync(STYLESHEET_PATH, 'utf8');

    // Act
    const treeBodyRule = stylesheet.match(/\.tree-body\s*\{([^}]*)\}/)?.[1] ?? '';
    const treeEntryRule = stylesheet.match(/\.tree-entry\s*\{([^}]*)\}/)?.[1] ?? '';

    // Assert
    expect(treeBodyRule).toMatch(/min-width:\s*0/);
    expect(treeBodyRule).toMatch(/max-width:\s*100%/);
    expect(treeBodyRule).toMatch(/overflow-x:\s*auto/);
    expect(treeEntryRule).toMatch(/white-space:\s*nowrap/);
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
