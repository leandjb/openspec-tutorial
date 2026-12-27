import { describe, expect, it } from 'vitest';

import { PHASES } from '../src/domain/guide';
import type { PhaseDefinition } from '../src/domain/guide';

describe('documented command relationships', () => {
  it('exposes the CLI form for the phases the CLI performs', () => {
    // Arrange
    const phases = PHASES;

    // Act
    const cliByPhaseId = new Map(phases.map((phase) => [phase.id, phase.command.cli]));

    // Assert
    expect(cliByPhaseId.get('init')).toBe('openspec init');
    expect(cliByPhaseId.get('propose')).toBe('openspec new change "<name>"');
    expect(cliByPhaseId.get('archive')).toBe('openspec archive "<name>"');
  });

  it('keeps the update-change workflow distinct from the openspec update CLI', () => {
    // Arrange
    const updateChange = PHASES.find((phase) => phase.id === 'update-change') as PhaseDefinition;

    // Act
    const command = updateChange.command;

    // Assert
    expect(command.canonical).toBe('/opsx:update');
    expect(command.cli).toBeNull();
  });

  it('names a generated skill for every core workflow command', () => {
    // Arrange
    const generatedPhases = PHASES.filter((phase) => phase.command.generatedInCoreInstallation);

    // Act
    const skillNames = generatedPhases.map(
      (phase) => phase.command.toolForms.find((toolForm) => toolForm.surface === 'skill')?.form,
    );

    // Assert
    expect(skillNames).toEqual([
      'openspec-explore',
      'openspec-propose',
      'openspec-apply-change',
      'openspec-update-change',
      'openspec-sync-specs',
      'openspec-archive-change',
    ]);
  });

  it('keeps the custom-profile verify skill identifiable without claiming core generation', () => {
    // Arrange
    const verify = PHASES.find((phase) => phase.id === 'verify') as PhaseDefinition;

    // Act
    const skillForm = verify.command.toolForms.find((toolForm) => toolForm.surface === 'skill');

    // Assert
    expect(skillForm?.form).toBe('openspec-verify-change');
    expect(verify.command.generatedInCoreInstallation).toBe(false);
  });
});
