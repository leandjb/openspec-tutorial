import { PHASES, PROFILES, TREES } from '../domain/guide';
import type {
  PhaseDefinition,
  Profile,
  TreeKey,
  TreeSnapshot,
  WorkflowGuide,
  WorkflowSnapshot,
} from '../domain/guide';
import { withBase } from './url';

export interface GuideProfileControl {
  readonly profile: Profile;
  readonly selected: boolean;
}

export interface GuidePhaseControl {
  readonly phase: PhaseDefinition;
  readonly visible: boolean;
  readonly position: number | null;
  readonly selected: boolean;
}

export interface GuidePhasePanel {
  readonly phase: PhaseDefinition;
  readonly selected: boolean;
}

export interface GuideTreePanel {
  readonly treeKey: TreeKey;
  readonly entries: TreeSnapshot;
  readonly selected: boolean;
}

export interface GuideView {
  readonly stylesheetHref: string;
  readonly snapshot: WorkflowSnapshot;
  readonly profileControls: readonly GuideProfileControl[];
  readonly phaseControls: readonly GuidePhaseControl[];
  readonly phasePanels: readonly GuidePhasePanel[];
  readonly treePanels: readonly GuideTreePanel[];
}

const TREE_KEYS = Object.keys(TREES) as TreeKey[];

export function formatPhasePosition(position: number | null): string {
  return position === null ? '' : String(position).padStart(2, '0');
}

export function createGuideView(guide: WorkflowGuide): GuideView {
  const snapshot = guide.getSnapshot();
  const visiblePhases = guide.getVisiblePhases();
  const selectedPhase = PHASES.find((phase) => phase.id === snapshot.selectedPhaseId);

  if (selectedPhase === undefined) {
    throw new RangeError(`Unknown phase "${snapshot.selectedPhaseId}".`);
  }

  return {
    stylesheetHref: withBase('/styles/guide.css'),
    snapshot,
    profileControls: PROFILES.map((profile) => ({ profile, selected: profile === snapshot.profile })),
    phaseControls: PHASES.map((phase) => {
      const index = visiblePhases.findIndex((visiblePhase) => visiblePhase.id === phase.id);

      return {
        phase,
        visible: index !== -1,
        position: index === -1 ? null : index + 1,
        selected: phase.id === snapshot.selectedPhaseId,
      };
    }),
    phasePanels: PHASES.map((phase) => ({ phase, selected: phase.id === snapshot.selectedPhaseId })),
    treePanels: TREE_KEYS.map((treeKey) => ({
      treeKey,
      entries: TREES[treeKey],
      selected: treeKey === selectedPhase.treeKey,
    })),
  };
}
