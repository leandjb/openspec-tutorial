import { CLI_COMMANDS } from './cli';
import type { CliCommandId } from './cli';
import type { InventoryOrigin } from './inventory';
import { PHASES } from './phases';
import type { PhaseId } from './types';

export type CommandReference =
  | { readonly kind: 'phase'; readonly phaseId: PhaseId }
  | { readonly kind: 'cli'; readonly commandId: CliCommandId };

export function resolveCommandText(reference: CommandReference): string {
  if (reference.kind === 'cli') {
    return CLI_COMMANDS[reference.commandId];
  }

  const phase = PHASES.find((candidate) => candidate.id === reference.phaseId);

  if (phase === undefined) {
    throw new RangeError(`Unknown phase "${reference.phaseId}".`);
  }

  return phase.command.canonical ?? phase.command.cli ?? '';
}

export function resolveOriginText(origin: InventoryOrigin): string | null {
  if (origin.kind === 'manual' || origin.kind === 'none') {
    return null;
  }

  return resolveCommandText(
    origin.kind === 'phase'
      ? { kind: 'phase', phaseId: origin.phaseId }
      : { kind: 'cli', commandId: origin.commandId },
  );
}
