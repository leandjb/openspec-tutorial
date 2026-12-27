import { describe, expect, it } from 'vitest';

import { PHASES, TREES, WorkflowGuide } from '../src/domain/guide';
import type { PhaseDefinition, PhaseId, Profile, TreeEntry } from '../src/domain/guide';

describe('WorkflowGuide initial state', () => {
  it('starts with the core profile and the initialization phase selected', () => {
    // Arrange
    const guide = new WorkflowGuide();

    // Act
    const snapshot = guide.getSnapshot();

    // Assert
    expect(snapshot).toEqual({ profile: 'core', selectedPhaseId: 'init' });
  });

  it('restores a provided initial state', () => {
    // Arrange
    const guide = new WorkflowGuide({ profile: 'custom', selectedPhaseId: 'verify' });

    // Act
    const snapshot = guide.getSnapshot();

    // Assert
    expect(snapshot).toEqual({ profile: 'custom', selectedPhaseId: 'verify' });
  });
});

describe('WorkflowGuide visible phases', () => {
  it('exposes the core phases in documented order for the core profile', () => {
    // Arrange
    const guide = new WorkflowGuide();

    // Act
    const ids = guide.getVisiblePhases().map((phase) => phase.id);

    // Assert
    expect(ids).toEqual(['init', 'explore', 'propose', 'apply', 'update-change', 'sync', 'archive']);
  });

  it('adds verified custom-only phases in documented order for the custom profile', () => {
    // Arrange
    const guide = new WorkflowGuide({ profile: 'custom' });

    // Act
    const ids = guide.getVisiblePhases().map((phase) => phase.id);

    // Assert
    expect(ids).toEqual(['init', 'explore', 'propose', 'apply', 'verify', 'update-change', 'sync', 'archive']);
  });
});

describe('WorkflowGuide phase selection', () => {
  it('selects a visible phase by identifier', () => {
    // Arrange
    const guide = new WorkflowGuide();

    // Act
    guide.selectPhase('propose');

    // Assert
    expect(guide.getSnapshot().selectedPhaseId).toBe('propose');
  });

  it('fails fast when the phase identifier is unknown', () => {
    // Arrange
    const guide = new WorkflowGuide();

    // Act
    const select = () => guide.selectPhase('unknown' as PhaseId);

    // Assert
    expect(select).toThrow(RangeError);
  });

  it('fails fast when the phase is hidden by the active profile', () => {
    // Arrange
    const guide = new WorkflowGuide();

    // Act
    const select = () => guide.selectPhase('verify');

    // Assert
    expect(select).toThrow(RangeError);
  });

  it('selects a visible phase by one-based position', () => {
    // Arrange
    const guide = new WorkflowGuide();

    // Act
    guide.selectPosition(3);

    // Assert
    expect(guide.getSnapshot().selectedPhaseId).toBe('propose');
  });

  it('keeps the current selection for an out-of-range position', () => {
    // Arrange
    const guide = new WorkflowGuide();
    guide.selectPhase('apply');

    // Act
    guide.selectPosition(0);
    guide.selectPosition(99);

    // Assert
    expect(guide.getSnapshot().selectedPhaseId).toBe('apply');
  });

  it('keeps the current selection for a non-integer position', () => {
    // Arrange
    const guide = new WorkflowGuide();
    guide.selectPhase('apply');

    // Act
    guide.selectPosition(2.5);
    guide.selectPosition(Number.NaN);

    // Assert
    expect(guide.getSnapshot().selectedPhaseId).toBe('apply');
  });
});

describe('WorkflowGuide navigation', () => {
  it('moves to the next visible phase', () => {
    // Arrange
    const guide = new WorkflowGuide();

    // Act
    guide.next();

    // Assert
    expect(guide.getSnapshot().selectedPhaseId).toBe('explore');
  });

  it('wraps from the last visible phase to the first', () => {
    // Arrange
    const guide = new WorkflowGuide();
    guide.selectPhase('archive');

    // Act
    guide.next();

    // Assert
    expect(guide.getSnapshot().selectedPhaseId).toBe('init');
  });

  it('wraps from the first visible phase to the last', () => {
    // Arrange
    const guide = new WorkflowGuide();

    // Act
    guide.previous();

    // Assert
    expect(guide.getSnapshot().selectedPhaseId).toBe('archive');
  });
});

describe('WorkflowGuide profile changes', () => {
  it('preserves a visible selection when the profile changes', () => {
    // Arrange
    const guide = new WorkflowGuide();
    guide.selectPhase('propose');

    // Act
    guide.setProfile('custom');

    // Assert
    expect(guide.getSnapshot()).toEqual({ profile: 'custom', selectedPhaseId: 'propose' });
  });

  it('selects initialization when the selected phase becomes hidden', () => {
    // Arrange
    const guide = new WorkflowGuide({ profile: 'custom', selectedPhaseId: 'verify' });

    // Act
    guide.setProfile('core');

    // Assert
    expect(guide.getSnapshot()).toEqual({ profile: 'core', selectedPhaseId: 'init' });
  });

  it('toggles between the core and custom profiles', () => {
    // Arrange
    const guide = new WorkflowGuide();

    // Act
    guide.toggleProfile();
    const afterFirstToggle = guide.getSnapshot().profile;
    guide.toggleProfile();
    const afterSecondToggle = guide.getSnapshot().profile;

    // Assert
    expect(afterFirstToggle).toBe('custom');
    expect(afterSecondToggle).toBe('core');
  });
});

describe('WorkflowGuide immutable views', () => {
  it('returns a snapshot that cannot be mutated', () => {
    // Arrange
    const guide = new WorkflowGuide();
    const snapshot = guide.getSnapshot();

    // Act
    const mutate = () => {
      (snapshot as { profile: Profile }).profile = 'custom';
    };

    // Assert
    expect(Object.isFrozen(snapshot)).toBe(true);
    expect(mutate).toThrow();
    expect(guide.getSnapshot()).toEqual({ profile: 'core', selectedPhaseId: 'init' });
  });

  it('returns frozen visible phase views that cannot alter later results', () => {
    // Arrange
    const guide = new WorkflowGuide();
    const visiblePhases = guide.getVisiblePhases();

    // Act
    const mutate = () => {
      (visiblePhases as PhaseDefinition[]).push(PHASES[0]);
    };

    // Assert
    expect(Object.isFrozen(visiblePhases)).toBe(true);
    expect(mutate).toThrow();
    expect(guide.getVisiblePhases().map((phase) => phase.id)).toEqual([
      'init',
      'explore',
      'propose',
      'apply',
      'update-change',
      'sync',
      'archive',
    ]);
  });

  it('resolves the selected phase to its file-tree snapshot', () => {
    // Arrange
    const guide = new WorkflowGuide();

    // Act
    const tree = guide.getFileTree();

    // Assert
    expect(tree).toEqual(TREES.initialization);
  });

  it('returns a frozen file-tree view that cannot alter later results', () => {
    // Arrange
    const guide = new WorkflowGuide();
    const tree = guide.getFileTree();

    // Act
    const mutate = () => {
      (tree as TreeEntry[]).push(tree[0]);
    };

    // Assert
    expect(Object.isFrozen(tree)).toBe(true);
    expect(mutate).toThrow();
    expect(guide.getFileTree()).toEqual(TREES.initialization);
  });
});
