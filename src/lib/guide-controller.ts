import { WorkflowGuide } from '../domain/guide';
import type { PhaseId, Profile } from '../domain/guide';
import { createGuideView, formatPhasePosition } from './guide-view';

const EDITABLE_TAGS = new Set(['input', 'textarea', 'select']);

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }

  if (EDITABLE_TAGS.has(target.tagName.toLowerCase())) {
    return true;
  }

  const contentEditable = target.getAttribute('contenteditable');

  return target.isContentEditable || (contentEditable !== null && contentEditable !== 'false');
}

export class GuideController {
  readonly #root: HTMLElement;
  readonly #guide: WorkflowGuide;

  constructor(root: HTMLElement, guide: WorkflowGuide = new WorkflowGuide()) {
    this.#root = root;
    this.#guide = guide;
  }

  connect(): void {
    this.#root.addEventListener('click', this.#handleClick);
    document.addEventListener('keydown', this.#handleKeydown);
    this.render();
  }

  disconnect(): void {
    this.#root.removeEventListener('click', this.#handleClick);
    document.removeEventListener('keydown', this.#handleKeydown);
  }

  render(): void {
    const view = createGuideView(this.#guide);

    for (const control of view.profileControls) {
      this.#root
        .querySelector<HTMLElement>(`[data-profile="${control.profile}"]`)
        ?.setAttribute('aria-pressed', control.selected ? 'true' : 'false');
    }

    for (const control of view.phaseControls) {
      const element = this.#root.querySelector<HTMLElement>(
        `[data-phase-control][data-phase-id="${control.phase.id}"]`,
      );

      if (element === null) {
        continue;
      }

      element.hidden = !control.visible;

      if (control.selected) {
        element.setAttribute('aria-current', 'step');
      } else {
        element.removeAttribute('aria-current');
      }

      const position = element.querySelector<HTMLElement>('[data-phase-position]');

      if (position !== null) {
        position.textContent = formatPhasePosition(control.position);
      }
    }

    for (const panel of view.phasePanels) {
      const element = this.#root.querySelector<HTMLElement>(
        `[data-phase-panel][data-phase-id="${panel.phase.id}"]`,
      );

      if (element !== null) {
        element.hidden = !panel.selected;
      }
    }

    for (const panel of view.treePanels) {
      const element = this.#root.querySelector<HTMLElement>(`[data-tree-panel][data-tree-key="${panel.treeKey}"]`);

      if (element !== null) {
        element.hidden = !panel.selected;
      }
    }
  }

  readonly #handleClick = (event: Event): void => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const phaseControl = target.closest<HTMLElement>('[data-phase-control]');

    if (phaseControl !== null) {
      this.#guide.selectPhase(phaseControl.getAttribute('data-phase-id') as PhaseId);
      this.render();

      return;
    }

    const profileControl = target.closest<HTMLElement>('[data-profile]');

    if (profileControl !== null) {
      this.#guide.setProfile(profileControl.getAttribute('data-profile') as Profile);
      this.render();
    }
  };

  readonly #handleKeydown = (event: KeyboardEvent): void => {
    if (isEditableTarget(event.target)) {
      return;
    }

    if (event.key === 'ArrowRight') {
      this.#guide.next();
    } else if (event.key === 'ArrowLeft') {
      this.#guide.previous();
    } else if (event.key === 'p' || event.key === 'P') {
      this.#guide.toggleProfile();
    } else if (/^[1-9]$/.test(event.key)) {
      this.#guide.selectPosition(Number(event.key));
    } else {
      return;
    }

    this.render();
  };
}
