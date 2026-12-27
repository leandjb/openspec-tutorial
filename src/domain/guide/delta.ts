import { deepFreeze } from './freeze';

export type DeltaOperation = 'ADDED' | 'MODIFIED' | 'REMOVED' | 'RENAMED';

export const DELTA_OPERATIONS: readonly DeltaOperation[] = deepFreeze([
  'ADDED',
  'MODIFIED',
  'REMOVED',
  'RENAMED',
]);
