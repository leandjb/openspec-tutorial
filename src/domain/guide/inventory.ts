import type { CliCommandId } from './cli';
import { deepFreeze } from './freeze';
import type { PhaseId } from './types';

export type InventoryOrigin =
  | { readonly kind: 'phase'; readonly phaseId: PhaseId }
  | { readonly kind: 'cli'; readonly commandId: CliCommandId }
  | { readonly kind: 'manual' }
  | { readonly kind: 'none' };

export interface InventoryEntry {
  readonly id: string;
  readonly path: string;
  readonly generatedBy: InventoryOrigin;
  readonly modifiedBy: InventoryOrigin;
}

export const INVENTORY: readonly InventoryEntry[] = deepFreeze([
  {
    id: 'project-config',
    path: 'openspec/config.yaml',
    generatedBy: { kind: 'phase', phaseId: 'init' },
    modifiedBy: { kind: 'manual' },
  },
  {
    id: 'main-spec',
    path: 'openspec/specs/<domain>/spec.md',
    generatedBy: { kind: 'phase', phaseId: 'archive' },
    modifiedBy: { kind: 'phase', phaseId: 'sync' },
  },
  {
    id: 'change-metadata',
    path: 'openspec/changes/<name>/.openspec.yaml',
    generatedBy: { kind: 'phase', phaseId: 'propose' },
    modifiedBy: { kind: 'none' },
  },
  {
    id: 'proposal',
    path: 'openspec/changes/<name>/proposal.md',
    generatedBy: { kind: 'phase', phaseId: 'propose' },
    modifiedBy: { kind: 'manual' },
  },
  {
    id: 'delta-spec',
    path: 'openspec/changes/<name>/specs/<domain>/spec.md',
    generatedBy: { kind: 'phase', phaseId: 'propose' },
    modifiedBy: { kind: 'manual' },
  },
  {
    id: 'design',
    path: 'openspec/changes/<name>/design.md',
    generatedBy: { kind: 'phase', phaseId: 'propose' },
    modifiedBy: { kind: 'manual' },
  },
  {
    id: 'tasks',
    path: 'openspec/changes/<name>/tasks.md',
    generatedBy: { kind: 'phase', phaseId: 'propose' },
    modifiedBy: { kind: 'phase', phaseId: 'apply' },
  },
  {
    id: 'archive-folder',
    path: 'openspec/changes/archive/<date>-<name>/',
    generatedBy: { kind: 'phase', phaseId: 'archive' },
    modifiedBy: { kind: 'none' },
  },
  {
    id: 'tool-integration',
    path: '.agents/skills/openspec-*/',
    generatedBy: { kind: 'phase', phaseId: 'init' },
    modifiedBy: { kind: 'cli', commandId: 'update' },
  },
  {
    id: 'user-config',
    path: '~/.config/openspec/config.json',
    generatedBy: { kind: 'phase', phaseId: 'init' },
    modifiedBy: { kind: 'cli', commandId: 'config-profile' },
  },
]);
