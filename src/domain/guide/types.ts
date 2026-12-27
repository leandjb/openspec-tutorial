export type Profile = 'core' | 'custom';

export type PhaseId =
  | 'init'
  | 'explore'
  | 'propose'
  | 'apply'
  | 'verify'
  | 'update-change'
  | 'sync'
  | 'archive';

export type TreeKey =
  | 'initialization'
  | 'proposal'
  | 'planning-update'
  | 'application'
  | 'synchronization'
  | 'archival';

export type TreeEntryKind = 'directory' | 'file';

export type TreeEntryChange = 'unchanged' | 'new' | 'modified' | 'moved';

export type CommandSurface = 'command-file' | 'prompt-library' | 'skill';

export type ChangeArtifactEffect = 'never' | 'with-explicit-confirmation' | 'always';

export interface Baseline {
  readonly tool: string;
  readonly version: string;
}

export interface ToolCommandForm {
  readonly surface: CommandSurface;
  readonly form: string;
}

export interface PhaseCommand {
  readonly canonical: string | null;
  readonly cli: string | null;
  readonly toolForms: readonly ToolCommandForm[];
  readonly generatedInCoreInstallation: boolean;
}

export interface PhaseBehavior {
  readonly writesApplicationCode: boolean;
  readonly writesChangeArtifacts: ChangeArtifactEffect;
}

export interface PhaseDefinition {
  readonly id: PhaseId;
  readonly abbreviation: string;
  readonly contentKey: string;
  readonly profile: Profile;
  readonly optional: boolean;
  readonly order: number;
  readonly treeKey: TreeKey;
  readonly command: PhaseCommand;
  readonly behavior: PhaseBehavior;
  readonly baseline: Baseline;
}

export interface TreeEntry {
  readonly depth: number;
  readonly path: string;
  readonly kind: TreeEntryKind;
  readonly change: TreeEntryChange;
  readonly commentKey?: string;
  readonly emptyLabelKey?: string;
}

export type TreeSnapshot = readonly TreeEntry[];
