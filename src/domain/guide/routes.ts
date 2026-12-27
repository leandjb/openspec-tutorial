import { deepFreeze } from './freeze';
import type { PhaseId, Profile } from './types';

export interface WorkflowRoute {
  readonly id: string;
  readonly profile: Profile;
  readonly steps: readonly PhaseId[];
}

export const ROUTES: readonly WorkflowRoute[] = deepFreeze([
  {
    id: 'fast',
    profile: 'core',
    steps: ['propose', 'apply', 'archive'],
  },
  {
    id: 'exploratory',
    profile: 'core',
    steps: ['explore', 'propose', 'apply', 'archive'],
  },
  {
    id: 'verified',
    profile: 'custom',
    steps: ['propose', 'apply', 'verify', 'archive'],
  },
  {
    id: 'long-running',
    profile: 'core',
    steps: ['propose', 'apply', 'update-change', 'sync', 'archive'],
  },
]);
