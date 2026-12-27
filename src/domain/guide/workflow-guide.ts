import { PHASES } from './phases';
import { TREES } from './trees';
import type { PhaseDefinition, PhaseId, Profile, TreeSnapshot } from './types';

export interface WorkflowSnapshot {
  readonly profile: Profile;
  readonly selectedPhaseId: PhaseId;
}

const INITIAL_PHASE_ID: PhaseId = 'init';

export class WorkflowGuide {
  #profile: Profile;
  #selectedPhaseId: PhaseId;

  constructor(initialState?: Partial<WorkflowSnapshot>) {
    this.#profile = initialState?.profile ?? 'core';
    this.#selectedPhaseId = INITIAL_PHASE_ID;

    if (initialState?.selectedPhaseId !== undefined) {
      this.selectPhase(initialState.selectedPhaseId);
    }
  }

  getSnapshot(): WorkflowSnapshot {
    return Object.freeze({ profile: this.#profile, selectedPhaseId: this.#selectedPhaseId });
  }

  getVisiblePhases(): readonly PhaseDefinition[] {
    return Object.freeze(PHASES.filter((phase) => phase.profile === 'core' || phase.profile === this.#profile));
  }

  selectPhase(phaseId: PhaseId): void {
    if (!this.getVisiblePhases().some((phase) => phase.id === phaseId)) {
      throw new RangeError(`Phase "${phaseId}" is not selectable in the "${this.#profile}" profile.`);
    }

    this.#selectedPhaseId = phaseId;
  }

  selectPosition(position: number): void {
    const visiblePhases = this.getVisiblePhases();

    if (!Number.isInteger(position) || position < 1 || position > visiblePhases.length) {
      return;
    }

    this.#selectedPhaseId = visiblePhases[position - 1].id;
  }

  next(): void {
    const visiblePhases = this.getVisiblePhases();
    const index = visiblePhases.findIndex((phase) => phase.id === this.#selectedPhaseId);

    this.#selectedPhaseId = visiblePhases[(index + 1) % visiblePhases.length].id;
  }

  previous(): void {
    const visiblePhases = this.getVisiblePhases();
    const index = visiblePhases.findIndex((phase) => phase.id === this.#selectedPhaseId);

    this.#selectedPhaseId = visiblePhases[(index - 1 + visiblePhases.length) % visiblePhases.length].id;
  }

  setProfile(profile: Profile): void {
    this.#profile = profile;

    if (!this.getVisiblePhases().some((phase) => phase.id === this.#selectedPhaseId)) {
      this.#selectedPhaseId = INITIAL_PHASE_ID;
    }
  }

  toggleProfile(): void {
    this.setProfile(this.#profile === 'core' ? 'custom' : 'core');
  }

  getFileTree(): TreeSnapshot {
    const phase = PHASES.find((candidate) => candidate.id === this.#selectedPhaseId)!;

    return Object.freeze([...TREES[phase.treeKey]]);
  }
}
