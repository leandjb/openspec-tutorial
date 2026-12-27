import { describe, expect, it } from 'vitest';

import { PHASES, TREES } from '../src/domain/guide';
import type { PhaseDefinition } from '../src/domain/guide';

const DOCUMENTED_TREE_KEYS = [
  'initialization',
  'proposal',
  'planning-update',
  'application',
  'synchronization',
  'archival',
];

describe('phase to file-tree mapping', () => {
  it('maps exploration to the initialization snapshot', () => {
    // Arrange
    const explore = PHASES.find((phase) => phase.id === 'explore') as PhaseDefinition;

    // Act
    const treeKey = explore.treeKey;

    // Assert
    expect(treeKey).toBe('initialization');
  });

  it('maps update-change to the planning-update snapshot', () => {
    // Arrange
    const updateChange = PHASES.find((phase) => phase.id === 'update-change') as PhaseDefinition;

    // Act
    const treeKey = updateChange.treeKey;

    // Assert
    expect(treeKey).toBe('planning-update');
  });

  it('maps verification to the application snapshot', () => {
    // Arrange
    const verify = PHASES.find((phase) => phase.id === 'verify') as PhaseDefinition;

    // Act
    const treeKey = verify.treeKey;

    // Assert
    expect(treeKey).toBe('application');
  });

  it('keeps the proposal and update-change snapshots distinct', () => {
    // Arrange
    const propose = PHASES.find((phase) => phase.id === 'propose') as PhaseDefinition;
    const updateChange = PHASES.find((phase) => phase.id === 'update-change') as PhaseDefinition;

    // Act
    const treeKeys = [propose.treeKey, updateChange.treeKey];

    // Assert
    expect(new Set(treeKeys).size).toBe(2);
  });

  it('resolves every phase to a documented snapshot', () => {
    // Arrange
    const phases = PHASES;

    // Act
    const treeKeys = phases.map((phase) => phase.treeKey);

    // Assert
    expect(treeKeys.every((treeKey) => DOCUMENTED_TREE_KEYS.includes(treeKey))).toBe(true);
  });
});

describe('corrected snapshot content', () => {
  it('uses Astro and TypeScript example filenames in the application snapshot', () => {
    // Arrange
    const apply = PHASES.find((phase) => phase.id === 'apply') as PhaseDefinition;

    // Act
    const paths = TREES[apply.treeKey].map((entry) => entry.path);

    // Assert
    expect(paths.some((path) => path.endsWith('.astro'))).toBe(true);
    expect(paths.some((path) => path.endsWith('.ts'))).toBe(true);
  });

  it('shows revised planning artifacts in the planning-update snapshot', () => {
    // Arrange
    const updateChange = PHASES.find((phase) => phase.id === 'update-change') as PhaseDefinition;

    // Act
    const modifiedPaths = TREES[updateChange.treeKey]
      .filter((entry) => entry.change === 'modified')
      .map((entry) => entry.path);

    // Assert
    expect(modifiedPaths).toEqual([
      'openspec/changes/add-dark-mode/proposal.md',
      'openspec/changes/add-dark-mode/design.md',
      'openspec/changes/add-dark-mode/tasks.md',
      'openspec/changes/add-dark-mode/specs/ui/spec.md',
    ]);
  });

  it('does not present planning artifacts as newly created in the planning-update snapshot', () => {
    // Arrange
    const updateChange = PHASES.find((phase) => phase.id === 'update-change') as PhaseDefinition;

    // Act
    const newPaths = TREES[updateChange.treeKey]
      .filter((entry) => entry.change === 'new')
      .map((entry) => entry.path);

    // Assert
    expect(newPaths).toEqual([]);
  });
});
