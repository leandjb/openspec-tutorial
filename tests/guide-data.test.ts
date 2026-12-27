import { describe, expect, it } from 'vitest';

import { OPENSPEC_BASELINE, PHASES, TREES } from '../src/domain/guide';
import type { PhaseDefinition } from '../src/domain/guide';

describe('phase definitions', () => {
  it('exposes unique stable phase identifiers with matching content keys', () => {
    // Arrange
    const phases = PHASES;

    // Act
    const ids = phases.map((phase) => phase.id);
    const contentKeys = phases.map((phase) => phase.contentKey);

    // Assert
    expect(new Set(ids).size).toBe(ids.length);
    expect(contentKeys).toEqual(ids);
  });

  it('declares OpenSpec 1.17.0 as the baseline of every phase', () => {
    // Arrange
    const phases = PHASES;

    // Act
    const baselines = phases.map((phase) => phase.baseline);

    // Assert
    expect(OPENSPEC_BASELINE).toEqual({ tool: 'OpenSpec', version: '1.17.0' });
    expect(baselines.every((baseline) => baseline.tool === 'OpenSpec' && baseline.version === '1.17.0')).toBe(true);
  });

  it('keeps canonical command names separate from tool-specific forms', () => {
    // Arrange
    const phases = PHASES;

    // Act
    const canonicalForms = phases.map((phase) => phase.command.canonical);
    const toolForms = phases.flatMap((phase) => phase.command.toolForms.map((toolForm) => toolForm.form));

    // Assert
    expect(canonicalForms.filter((form) => form !== null).every((form) => form.startsWith('/opsx:'))).toBe(true);
    expect(toolForms.every((form) => !form.startsWith('/opsx:'))).toBe(true);
    expect(toolForms.every((form) => !canonicalForms.includes(form))).toBe(true);
  });

  it('identifies verify as a custom-profile command that a core installation does not generate', () => {
    // Arrange
    const verify = PHASES.find((phase) => phase.id === 'verify') as PhaseDefinition;

    // Act
    const command = verify.command;

    // Assert
    expect(verify.profile).toBe('custom');
    expect(command.canonical).toBe('/opsx:verify');
    expect(command.generatedInCoreInstallation).toBe(false);
  });

  it('declares phase order that matches the definition sequence', () => {
    // Arrange
    const phases = PHASES;

    // Act
    const orders = phases.map((phase) => phase.order);

    // Assert
    expect(orders).toEqual(phases.map((_, index) => index + 1));
  });

  it('resolves every phase to exactly one existing tree snapshot', () => {
    // Arrange
    const phases = PHASES;

    // Act
    const treeKeys = phases.map((phase) => phase.treeKey);

    // Assert
    expect(treeKeys.every((treeKey) => Object.hasOwn(TREES, treeKey))).toBe(true);
    expect(treeKeys.every((treeKey) => TREES[treeKey].length > 0)).toBe(true);
  });

  it('exposes the documented core phases and hides custom-only phases from them', () => {
    // Arrange
    const phases = PHASES;

    // Act
    const coreIds = phases.filter((phase) => phase.profile === 'core').map((phase) => phase.id);
    const customOnlyIds = phases.filter((phase) => phase.profile === 'custom').map((phase) => phase.id);

    // Assert
    expect(coreIds).toEqual(['init', 'explore', 'propose', 'apply', 'update-change', 'sync', 'archive']);
    expect(customOnlyIds).toEqual(['verify']);
  });

  it('describes exploration as read-only investigation with confirmed artifact capture', () => {
    // Arrange
    const explore = PHASES.find((phase) => phase.id === 'explore') as PhaseDefinition;

    // Act
    const behavior = explore.behavior;

    // Assert
    expect(behavior.writesApplicationCode).toBe(false);
    expect(behavior.writesChangeArtifacts).toBe('with-explicit-confirmation');
  });
});

describe('file-tree source data', () => {
  it('stores technical paths without React TSX implementation examples', () => {
    // Arrange
    const entries = Object.values(TREES).flat();

    // Act
    const paths = entries.map((entry) => entry.path);

    // Assert
    expect(paths.some((path) => path.endsWith('.tsx'))).toBe(false);
  });

  it('stores translation keys instead of prose or HTML in tree entries', () => {
    // Arrange
    const entries = Object.values(TREES).flat();

    // Act
    const labels = entries.flatMap((entry) =>
      [entry.commentKey, entry.emptyLabelKey].filter((key): key is string => key !== undefined),
    );
    const paths = entries.map((entry) => entry.path);

    // Assert
    expect(labels.every((key) => key.length > 0 && !key.includes(' ') && !key.includes('<'))).toBe(true);
    expect(paths.every((path) => !path.includes('<') && !path.includes('>'))).toBe(true);
  });

  it('freezes exported source definitions', () => {
    // Arrange
    const phases = PHASES;
    const trees = TREES;

    // Act
    const pushPhase = () => {
      (phases as unknown as PhaseDefinition[]).push(phases[0]);
    };

    // Assert
    expect(Object.isFrozen(phases)).toBe(true);
    expect(Object.isFrozen(trees)).toBe(true);
    expect(pushPhase).toThrow();
  });
});
