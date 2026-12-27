import { describe, expect, it } from 'vitest';

import { EN_CONTENT } from '../src/content/guide/en';
import type { RichTextFragment } from '../src/content/guide/types';
import { INVENTORY, PHASES, ROUTES, TREES } from '../src/domain/guide';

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

describe('English guide content sections', () => {
  it('exposes a heading for every required guide section', () => {
    // Arrange
    const content = EN_CONTENT;

    // Act
    const headings = {
      header: content.header.titleLines.map((line) => line.text).join(' '),
      profileSelector: content.profiles.label,
      phaseFlow: content.flow.title,
      phaseDetail: content.detail.doesLabel,
      fileTree: content.tree.title,
      completeFlows: content.routes.title,
      fileInventory: content.inventory.title,
      specificationGuide: content.specs.title,
      cheatsheet: content.cheatsheet.title,
    };

    // Assert
    expect(Object.values(headings).every((heading) => heading.trim().length > 0)).toBe(true);
  });

  it('identifies OpenSpec 1.17.0 as the documented version', () => {
    // Arrange
    const content = EN_CONTENT;

    // Act
    const versionLabel = content.versionLabel;

    // Assert
    expect(versionLabel).toBe('OpenSpec 1.17.0');
  });
});

describe('corrected OpenSpec content', () => {
  it('describes exploration as read-only with confirmed artifact capture', () => {
    // Arrange
    const content = EN_CONTENT;

    // Act
    const explore = content.detail.phases.explore;
    const statements = [explore.description, ...explore.does, ...explore.doesNot].flatMap((block) =>
      collectStrings(block),
    );

    // Assert
    expect(statements.join(' ')).toMatch(/read-only/i);
    expect(statements.join(' ')).toMatch(/confirm/i);
  });

  it('describes implementation with Astro and TypeScript instead of React TSX', () => {
    // Arrange
    const content = EN_CONTENT;

    // Act
    const renderedText = collectStrings(content).join('\n');

    // Assert
    expect(renderedText).not.toContain('.tsx');
    expect(renderedText).toContain('.astro');
  });
});

describe('safe content representation', () => {
  it('represents rich text as typed fragments without raw HTML nodes', () => {
    // Arrange
    const content = EN_CONTENT;

    // Act
    const fragments = collectFragments(content);

    // Assert
    expect(fragments.length).toBeGreaterThan(0);
    expect(fragments.every((fragment) => ['text', 'emphasis', 'code'].includes(fragment.kind))).toBe(true);
  });
});

describe('content coverage of locale-neutral data', () => {
  it('provides prose for every phase the domain defines', () => {
    // Arrange
    const content = EN_CONTENT;

    // Act
    const documentedPhaseIds = Object.keys(content.detail.phases);

    // Assert
    expect(documentedPhaseIds.sort()).toEqual(PHASES.map((phase) => phase.id).sort());
  });

  it('provides a non-empty behaviour list for every phase', () => {
    // Arrange
    const content = EN_CONTENT;

    // Act
    const phaseContents = Object.values(content.detail.phases);

    // Assert
    expect(
      phaseContents.every(
        (phaseContent) => phaseContent.does.length > 0 && phaseContent.doesNot.length > 0,
      ),
    ).toBe(true);
  });

  it('provides prose for every tree label key the domain references', () => {
    // Arrange
    const content = EN_CONTENT;

    // Act
    const labelKeys = Object.values(TREES)
      .flat()
      .flatMap((entry) => [entry.commentKey, entry.emptyLabelKey])
      .filter((key): key is string => key !== undefined);

    // Assert
    expect(labelKeys.length).toBeGreaterThan(0);
    expect(
      labelKeys.every(
        (key) =>
          typeof content.tree.comments[key] === 'string' || typeof content.tree.emptyLabels[key] === 'string',
      ),
    ).toBe(true);
  });

  it('provides prose for every canonical route the domain defines', () => {
    // Arrange
    const content = EN_CONTENT;

    // Act
    const documentedRouteIds = Object.keys(content.routes.items);

    // Assert
    expect(documentedRouteIds.sort()).toEqual(ROUTES.map((route) => route.id).sort());
  });

  it('provides a purpose for every inventory entry the domain defines', () => {
    // Arrange
    const content = EN_CONTENT;

    // Act
    const documentedEntryIds = Object.keys(content.inventory.entries);

    // Assert
    expect(documentedEntryIds.sort()).toEqual(INVENTORY.map((entry) => entry.id).sort());
  });
});
