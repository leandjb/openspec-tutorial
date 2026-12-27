import type {
  CommandReference,
  CommandSurface,
  DeltaOperation,
  PhaseId,
  Profile,
  TreeEntryChange,
} from '../../domain/guide';

export type RichTextFragment =
  | { readonly kind: 'text'; readonly value: string }
  | { readonly kind: 'emphasis'; readonly value: string }
  | { readonly kind: 'code'; readonly value: string };

export type RichText = readonly RichTextFragment[];

export interface HeaderTitleLine {
  readonly text: string;
  readonly accent: 'primary' | 'secondary' | 'none';
}

export interface PhaseContent {
  readonly title: string;
  readonly question: string;
  readonly description: RichText;
  readonly does: readonly RichText[];
  readonly doesNot: readonly RichText[];
}

export interface RouteContent {
  readonly title: string;
  readonly when: RichText;
  readonly note: RichText;
}

export interface DeltaOperationContent {
  readonly heading: string;
  readonly title: string;
  readonly description: RichText;
  readonly warning?: RichText;
}

export interface FormatRuleContent {
  readonly number: string;
  readonly body: RichText;
  readonly warning?: string;
}

export interface CheatsheetItemContent {
  readonly when: RichText;
  readonly note: RichText;
  readonly command: CommandReference;
}

export interface GuideContent {
  readonly meta: {
    readonly documentTitle: string;
    readonly description: string;
    readonly htmlLang: string;
  };
  readonly versionLabel: string;
  readonly accessibility: {
    readonly skipToContent: string;
    readonly profileControls: string;
    readonly phaseControls: string;
    readonly phaseDetail: string;
    readonly fileTree: string;
    readonly commandTable: string;
  };
  readonly localeSwitcher: {
    readonly label: string;
  };
  readonly header: {
    readonly eyebrow: string;
    readonly titleLines: readonly HeaderTitleLine[];
    readonly lede: RichText;
  };
  readonly profiles: {
    readonly label: string;
    readonly options: Readonly<Record<Profile, { readonly hint: string }>>;
  };
  readonly commandNaming: {
    readonly title: string;
    readonly body: RichText;
    readonly columns: {
      readonly phase: string;
      readonly canonical: string;
      readonly surfaces: Readonly<Record<CommandSurface, string>>;
    };
    readonly unavailable: string;
  };
  readonly flow: {
    readonly title: string;
    readonly subtitle: RichText;
    readonly optionalBadge: string;
    readonly keyHints: readonly { readonly keys: readonly string[]; readonly label: string }[];
  };
  readonly detail: {
    readonly metaLabels: {
      readonly command: string;
      readonly cli: string;
      readonly kind: string;
      readonly optional: string;
      readonly required: string;
      readonly unavailable: string;
    };
    readonly doesLabel: string;
    readonly doesNotLabel: string;
    readonly phases: Readonly<Record<PhaseId, PhaseContent>>;
  };
  readonly tree: {
    readonly title: string;
    readonly legend: Readonly<Record<TreeEntryChange | 'directory', string>>;
    readonly comments: Readonly<Record<string, string>>;
    readonly emptyLabels: Readonly<Record<string, string>>;
  };
  readonly routes: {
    readonly title: string;
    readonly subtitle: RichText;
    readonly items: Readonly<Record<string, RouteContent>>;
  };
  readonly inventory: {
    readonly title: string;
    readonly subtitle: RichText;
    readonly columns: {
      readonly path: string;
      readonly purpose: string;
      readonly generated: string;
      readonly modified: string;
    };
    readonly origins: {
      readonly manual: string;
      readonly none: string;
    };
    readonly entries: Readonly<Record<string, { readonly purpose: RichText }>>;
  };
  readonly specs: {
    readonly title: string;
    readonly subtitle: RichText;
    readonly main: {
      readonly title: string;
      readonly path: string;
      readonly description: RichText;
      readonly sample: {
        readonly filename: string;
        readonly language: string;
        readonly lines: readonly string[];
      };
    };
    readonly delta: {
      readonly title: string;
      readonly path: string;
      readonly description: RichText;
      readonly operations: Readonly<Record<DeltaOperation, DeltaOperationContent>>;
    };
    readonly merge: {
      readonly label: string;
      readonly rows: Readonly<Record<DeltaOperation, RichText>>;
    };
    readonly format: {
      readonly title: string;
      readonly description: RichText;
      readonly rules: readonly FormatRuleContent[];
    };
  };
  readonly cheatsheet: {
    readonly title: string;
    readonly subtitle: string;
    readonly items: readonly CheatsheetItemContent[];
  };
  readonly versionComparison: {
    readonly title: string;
    readonly subtitle: string;
    readonly regionLabel: string;
    readonly columns: {
      readonly aspect: string;
      readonly legacy: string;
      readonly current: string;
    };
    readonly workflowHeading: string;
    readonly workflowNote: string;
    readonly cliHeading: string;
    readonly cliNote: string;
    readonly migrationHeading: string;
    readonly migrationNote: string;
  };
  readonly footer: {
    readonly text: RichText;
  };
}
