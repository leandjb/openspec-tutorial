import { describe, expect, it } from 'vitest';

import { PHASES, TREES, WorkflowGuide } from '../src/domain/guide';
import { BASE_PATH } from '../src/lib/url';
import { createGuideView } from '../src/lib/guide-view';

describe('initial guide view state', () => {
  it('marks the initialization phase as the selected control in the core profile', () => {
    // Arrange
    const guide = new WorkflowGuide();

    // Act
    const view = createGuideView(guide);
    const selectedControls = view.phaseControls.filter((control) => control.selected);

    // Assert
    expect(view.snapshot).toEqual({ profile: 'core', selectedPhaseId: 'init' });
    expect(selectedControls.map((control) => control.phase.id)).toEqual(['init']);
  });

  it('exposes a control for every phase and hides the custom-only ones', () => {
    // Arrange
    const guide = new WorkflowGuide();

    // Act
    const view = createGuideView(guide);
    const visibleIds = view.phaseControls.filter((control) => control.visible).map((control) => control.phase.id);
    const hiddenIds = view.phaseControls.filter((control) => !control.visible).map((control) => control.phase.id);

    // Assert
    expect(view.phaseControls).toHaveLength(PHASES.length);
    expect(visibleIds).toEqual(['init', 'explore', 'propose', 'apply', 'update-change', 'sync', 'archive']);
    expect(hiddenIds).toEqual(['verify']);
  });

  it('numbers the visible controls by their position in the active profile', () => {
    // Arrange
    const guide = new WorkflowGuide();

    // Act
    const view = createGuideView(guide);
    const positions = view.phaseControls
      .filter((control) => control.visible)
      .map((control) => control.position);

    // Assert
    expect(positions).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('renders a detail panel for every phase with only the selected one active', () => {
    // Arrange
    const guide = new WorkflowGuide();

    // Act
    const view = createGuideView(guide);
    const activePanels = view.phasePanels.filter((panel) => panel.selected);

    // Assert
    expect(view.phasePanels).toHaveLength(PHASES.length);
    expect(activePanels.map((panel) => panel.phase.id)).toEqual(['init']);
  });

  it('renders a tree panel for every snapshot with only the initial one active', () => {
    // Arrange
    const guide = new WorkflowGuide();

    // Act
    const view = createGuideView(guide);
    const activePanels = view.treePanels.filter((panel) => panel.selected);

    // Assert
    expect(view.treePanels).toHaveLength(Object.keys(TREES).length);
    expect(activePanels).toHaveLength(1);
    expect(activePanels[0].treeKey).toBe('initialization');
    expect(activePanels[0].entries).toEqual(TREES.initialization);
  });

  it('marks the active profile control', () => {
    // Arrange
    const guide = new WorkflowGuide();

    // Act
    const view = createGuideView(guide);
    const selectedProfiles = view.profileControls.filter((control) => control.selected);

    // Assert
    expect(selectedProfiles.map((control) => control.profile)).toEqual(['core']);
  });
});

describe('guide view after a profile change', () => {
  it('shows the custom-only phase and renumbers the visible controls', () => {
    // Arrange
    const guide = new WorkflowGuide({ profile: 'custom' });

    // Act
    const view = createGuideView(guide);
    const verifyControl = view.phaseControls.find((control) => control.phase.id === 'verify');

    // Assert
    expect(verifyControl?.visible).toBe(true);
    expect(verifyControl?.position).toBe(5);
  });

  it('activates the tree panel of the selected phase', () => {
    // Arrange
    const guide = new WorkflowGuide();
    guide.selectPhase('apply');

    // Act
    const view = createGuideView(guide);
    const activePanels = view.treePanels.filter((panel) => panel.selected);

    // Assert
    expect(activePanels.map((panel) => panel.treeKey)).toEqual(['application']);
  });
});

describe('base-path-aware references', () => {
  it('resolves the stylesheet under the repository base path', () => {
    // Arrange
    const guide = new WorkflowGuide();

    // Act
    const view = createGuideView(guide);

    // Assert
    expect(view.stylesheetHref).toBe(`${BASE_PATH}/styles/guide.css`);
    expect(view.stylesheetHref.startsWith(`${BASE_PATH}/`)).toBe(true);
  });

  it('never exposes a root-relative reference that bypasses the base path', () => {
    // Arrange
    const guide = new WorkflowGuide();

    // Act
    const view = createGuideView(guide);
    const references = [view.stylesheetHref];

    // Assert
    expect(references.every((reference) => reference.startsWith(BASE_PATH))).toBe(true);
  });
});
