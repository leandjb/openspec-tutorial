// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';

import { PHASES, PROFILES, TREES } from '../src/domain/guide';
import { GuideController } from '../src/lib/guide-controller';

const trackedControllers: GuideController[] = [];
const trackedRoots: HTMLElement[] = [];

afterEach(() => {
  for (const controller of trackedControllers) {
    controller.disconnect();
  }

  for (const root of trackedRoots) {
    root.remove();
  }

  trackedControllers.length = 0;
  trackedRoots.length = 0;
});

function createFixture(): HTMLElement {
  const root = document.createElement('div');
  root.setAttribute('data-guide', '');

  const profileControls = document.createElement('div');
  profileControls.setAttribute('data-profile-controls', '');

  for (const profile of PROFILES) {
    const button = document.createElement('button');
    button.setAttribute('data-profile', profile);
    profileControls.append(button);
  }

  const phaseControls = document.createElement('div');
  phaseControls.setAttribute('data-phase-controls', '');

  for (const phase of PHASES) {
    const button = document.createElement('button');
    button.setAttribute('data-phase-control', '');
    button.setAttribute('data-phase-id', phase.id);

    const position = document.createElement('span');
    position.setAttribute('data-phase-position', '');
    button.append(position);
    phaseControls.append(button);
  }

  const phasePanels = document.createElement('div');
  phasePanels.setAttribute('data-phase-panels', '');

  for (const phase of PHASES) {
    const panel = document.createElement('article');
    panel.setAttribute('data-phase-panel', '');
    panel.setAttribute('data-phase-id', phase.id);
    phasePanels.append(panel);
  }

  const treePanels = document.createElement('div');
  treePanels.setAttribute('data-tree-panels', '');

  for (const treeKey of Object.keys(TREES)) {
    const panel = document.createElement('div');
    panel.setAttribute('data-tree-panel', '');
    panel.setAttribute('data-tree-key', treeKey);
    treePanels.append(panel);
  }

  root.append(profileControls, phaseControls, phasePanels, treePanels);
  document.body.append(root);
  trackedRoots.push(root);

  return root;
}

function arrangeConnectedGuide(): { root: HTMLElement; controller: GuideController } {
  const root = createFixture();
  const controller = new GuideController(root);
  controller.connect();
  trackedControllers.push(controller);

  return { root, controller };
}

function phaseControl(root: HTMLElement, phaseId: string): HTMLElement {
  return root.querySelector<HTMLElement>(`[data-phase-control][data-phase-id="${phaseId}"]`)!;
}

function phasePanel(root: HTMLElement, phaseId: string): HTMLElement {
  return root.querySelector<HTMLElement>(`[data-phase-panel][data-phase-id="${phaseId}"]`)!;
}

function treePanel(root: HTMLElement, treeKey: string): HTMLElement {
  return root.querySelector<HTMLElement>(`[data-tree-panel][data-tree-key="${treeKey}"]`)!;
}

function profileButton(root: HTMLElement, profile: string): HTMLElement {
  return root.querySelector<HTMLElement>(`[data-profile="${profile}"]`)!;
}

function phasePosition(root: HTMLElement, phaseId: string): string {
  return phaseControl(root, phaseId).querySelector<HTMLElement>('[data-phase-position]')!.textContent ?? '';
}

function pressKey(key: string, target: EventTarget = document): void {
  target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
}

describe('GuideController initial render', () => {
  it('activates the initialization phase and its tree when it connects', () => {
    // Arrange
    const root = createFixture();
    const controller = new GuideController(root);
    trackedControllers.push(controller);

    // Act
    controller.connect();

    // Assert
    expect(phaseControl(root, 'init').getAttribute('aria-current')).toBe('step');
    expect(phasePanel(root, 'init').hidden).toBe(false);
    expect(phasePanel(root, 'apply').hidden).toBe(true);
    expect(treePanel(root, 'initialization').hidden).toBe(false);
    expect(treePanel(root, 'application').hidden).toBe(true);
  });
});

describe('GuideController phase selection', () => {
  it('activates the detail and tree panels of the clicked phase', () => {
    // Arrange
    const { root } = arrangeConnectedGuide();

    // Act
    phaseControl(root, 'apply').click();

    // Assert
    expect(phasePanel(root, 'apply').hidden).toBe(false);
    expect(phasePanel(root, 'init').hidden).toBe(true);
    expect(treePanel(root, 'application').hidden).toBe(false);
    expect(treePanel(root, 'initialization').hidden).toBe(true);
  });

  it('marks only the clicked phase control as the current step', () => {
    // Arrange
    const { root } = arrangeConnectedGuide();

    // Act
    phaseControl(root, 'propose').click();
    const currentControls = root.querySelectorAll('[data-phase-control][aria-current="step"]');

    // Assert
    expect(currentControls).toHaveLength(1);
    expect(currentControls[0].getAttribute('data-phase-id')).toBe('propose');
  });
});

describe('GuideController profile changes', () => {
  it('reveals the custom-only phase control and renumbers the visible controls', () => {
    // Arrange
    const { root } = arrangeConnectedGuide();

    // Act
    profileButton(root, 'custom').click();

    // Assert
    expect(phaseControl(root, 'verify').hidden).toBe(false);
    expect(phasePosition(root, 'verify')).toBe('05');
    expect(phasePosition(root, 'archive')).toBe('08');
  });

  it('hides the custom-only phase control again in the core profile', () => {
    // Arrange
    const { root } = arrangeConnectedGuide();
    profileButton(root, 'custom').click();

    // Act
    profileButton(root, 'core').click();

    // Assert
    expect(phaseControl(root, 'verify').hidden).toBe(true);
    expect(phasePosition(root, 'archive')).toBe('07');
  });

  it('falls back to initialization when the selected phase is hidden by the new profile', () => {
    // Arrange
    const { root } = arrangeConnectedGuide();
    profileButton(root, 'custom').click();
    phaseControl(root, 'verify').click();

    // Act
    profileButton(root, 'core').click();

    // Assert
    expect(phasePanel(root, 'init').hidden).toBe(false);
    expect(phasePanel(root, 'verify').hidden).toBe(true);
  });

  it('marks the active profile control as pressed', () => {
    // Arrange
    const { root } = arrangeConnectedGuide();

    // Act
    profileButton(root, 'custom').click();

    // Assert
    expect(profileButton(root, 'custom').getAttribute('aria-pressed')).toBe('true');
    expect(profileButton(root, 'core').getAttribute('aria-pressed')).toBe('false');
  });
});

describe('GuideController keyboard navigation', () => {
  it('moves to the next visible phase with the right arrow', () => {
    // Arrange
    const { root } = arrangeConnectedGuide();

    // Act
    pressKey('ArrowRight');

    // Assert
    expect(phasePanel(root, 'explore').hidden).toBe(false);
  });

  it('wraps from the last visible phase to the first with the right arrow', () => {
    // Arrange
    const { root } = arrangeConnectedGuide();
    phaseControl(root, 'archive').click();

    // Act
    pressKey('ArrowRight');

    // Assert
    expect(phasePanel(root, 'init').hidden).toBe(false);
  });

  it('wraps from the first visible phase to the last with the left arrow', () => {
    // Arrange
    const { root } = arrangeConnectedGuide();

    // Act
    pressKey('ArrowLeft');

    // Assert
    expect(phasePanel(root, 'archive').hidden).toBe(false);
  });

  it('selects a visible phase by its number key', () => {
    // Arrange
    const { root } = arrangeConnectedGuide();

    // Act
    pressKey('3');

    // Assert
    expect(phasePanel(root, 'propose').hidden).toBe(false);
  });

  it('toggles the profile with the P key', () => {
    // Arrange
    const { root } = arrangeConnectedGuide();

    // Act
    pressKey('p');

    // Assert
    expect(phaseControl(root, 'verify').hidden).toBe(false);
    expect(profileButton(root, 'custom').getAttribute('aria-pressed')).toBe('true');
  });

  it('ignores shortcuts while focus is inside an editable field', () => {
    // Arrange
    const { root } = arrangeConnectedGuide();
    const editableFields = ['input', 'textarea', 'select'].map((tagName) => {
      const field = document.createElement(tagName);
      root.append(field);

      return field;
    });
    const contentEditable = document.createElement('div');
    contentEditable.setAttribute('contenteditable', 'true');
    root.append(contentEditable);

    // Act
    for (const field of [...editableFields, contentEditable]) {
      field.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
      field.dispatchEvent(new KeyboardEvent('keydown', { key: 'p', bubbles: true }));
    }

    // Assert
    expect(phasePanel(root, 'init').hidden).toBe(false);
    expect(profileButton(root, 'core').getAttribute('aria-pressed')).toBe('true');
  });
});

describe('GuideController accessible state', () => {
  it('exposes the pressed profile and the current phase after an interaction', () => {
    // Arrange
    const { root } = arrangeConnectedGuide();

    // Act
    profileButton(root, 'custom').click();
    phaseControl(root, 'verify').click();

    // Assert
    expect(profileButton(root, 'custom').getAttribute('aria-pressed')).toBe('true');
    expect(profileButton(root, 'core').getAttribute('aria-pressed')).toBe('false');
    expect(phaseControl(root, 'verify').getAttribute('aria-current')).toBe('step');
    expect(phaseControl(root, 'init').hasAttribute('aria-current')).toBe(false);
  });
});
