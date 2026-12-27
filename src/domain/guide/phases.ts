import { deepFreeze } from './freeze';
import type { Baseline, PhaseDefinition, Profile, ToolCommandForm } from './types';

export const OPENSPEC_BASELINE: Baseline = deepFreeze({ tool: 'OpenSpec', version: '1.17.0' });

export const PROFILES: readonly Profile[] = deepFreeze(['core', 'custom']);

function toolForms(workflow: string, skill: string): readonly ToolCommandForm[] {
  return [
    { surface: 'command-file', form: `/opsx-${workflow}` },
    { surface: 'prompt-library', form: `@opsx-${workflow}` },
    { surface: 'skill', form: skill },
  ];
}

export const PHASES: readonly PhaseDefinition[] = deepFreeze([
  {
    id: 'init',
    abbreviation: 'INIT',
    contentKey: 'init',
    profile: 'core',
    optional: false,
    order: 1,
    treeKey: 'initialization',
    command: {
      canonical: null,
      cli: 'openspec init',
      toolForms: [],
      generatedInCoreInstallation: false,
    },
    behavior: {
      writesApplicationCode: false,
      writesChangeArtifacts: 'never',
    },
    baseline: OPENSPEC_BASELINE,
  },
  {
    id: 'explore',
    abbreviation: 'EXPLORE',
    contentKey: 'explore',
    profile: 'core',
    optional: true,
    order: 2,
    treeKey: 'initialization',
    command: {
      canonical: '/opsx:explore',
      cli: null,
      toolForms: toolForms('explore', 'openspec-explore'),
      generatedInCoreInstallation: true,
    },
    behavior: {
      writesApplicationCode: false,
      writesChangeArtifacts: 'with-explicit-confirmation',
    },
    baseline: OPENSPEC_BASELINE,
  },
  {
    id: 'propose',
    abbreviation: 'PROPOSE',
    contentKey: 'propose',
    profile: 'core',
    optional: false,
    order: 3,
    treeKey: 'proposal',
    command: {
      canonical: '/opsx:propose',
      cli: 'openspec new change "<name>"',
      toolForms: toolForms('propose', 'openspec-propose'),
      generatedInCoreInstallation: true,
    },
    behavior: {
      writesApplicationCode: false,
      writesChangeArtifacts: 'always',
    },
    baseline: OPENSPEC_BASELINE,
  },
  {
    id: 'apply',
    abbreviation: 'APPLY',
    contentKey: 'apply',
    profile: 'core',
    optional: false,
    order: 4,
    treeKey: 'application',
    command: {
      canonical: '/opsx:apply',
      cli: null,
      toolForms: toolForms('apply', 'openspec-apply-change'),
      generatedInCoreInstallation: true,
    },
    behavior: {
      writesApplicationCode: true,
      writesChangeArtifacts: 'always',
    },
    baseline: OPENSPEC_BASELINE,
  },
  {
    id: 'verify',
    abbreviation: 'VERIFY',
    contentKey: 'verify',
    profile: 'custom',
    optional: true,
    order: 5,
    treeKey: 'application',
    command: {
      canonical: '/opsx:verify',
      cli: null,
      toolForms: toolForms('verify', 'openspec-verify-change'),
      generatedInCoreInstallation: false,
    },
    behavior: {
      writesApplicationCode: false,
      writesChangeArtifacts: 'never',
    },
    baseline: OPENSPEC_BASELINE,
  },
  {
    id: 'update-change',
    abbreviation: 'UPDATE',
    contentKey: 'update-change',
    profile: 'core',
    optional: true,
    order: 6,
    treeKey: 'planning-update',
    command: {
      canonical: '/opsx:update',
      cli: null,
      toolForms: toolForms('update', 'openspec-update-change'),
      generatedInCoreInstallation: true,
    },
    behavior: {
      writesApplicationCode: false,
      writesChangeArtifacts: 'always',
    },
    baseline: OPENSPEC_BASELINE,
  },
  {
    id: 'sync',
    abbreviation: 'SYNC',
    contentKey: 'sync',
    profile: 'core',
    optional: true,
    order: 7,
    treeKey: 'synchronization',
    command: {
      canonical: '/opsx:sync',
      cli: null,
      toolForms: toolForms('sync', 'openspec-sync-specs'),
      generatedInCoreInstallation: true,
    },
    behavior: {
      writesApplicationCode: false,
      writesChangeArtifacts: 'never',
    },
    baseline: OPENSPEC_BASELINE,
  },
  {
    id: 'archive',
    abbreviation: 'ARCHIVE',
    contentKey: 'archive',
    profile: 'core',
    optional: false,
    order: 8,
    treeKey: 'archival',
    command: {
      canonical: '/opsx:archive',
      cli: 'openspec archive "<name>"',
      toolForms: toolForms('archive', 'openspec-archive-change'),
      generatedInCoreInstallation: true,
    },
    behavior: {
      writesApplicationCode: false,
      writesChangeArtifacts: 'never',
    },
    baseline: OPENSPEC_BASELINE,
  },
]);
