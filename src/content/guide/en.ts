import { deepFreeze } from '../../domain/guide/freeze';
import { OPENSPEC_BASELINE } from '../../domain/guide';
import type { GuideContent, RichText, RichTextFragment } from './types';

const text = (value: string): RichTextFragment => ({ kind: 'text', value });
const emphasis = (value: string): RichTextFragment => ({ kind: 'emphasis', value });
const code = (value: string): RichTextFragment => ({ kind: 'code', value });

const versionLabel = `${OPENSPEC_BASELINE.tool} ${OPENSPEC_BASELINE.version}`;

const MAIN_SPEC_SAMPLE: readonly string[] = [
  '# Auth Specification',
  '',
  '## Purpose',
  'Authentication and session management for the application.',
  '',
  '## Requirements',
  '',
  '### Requirement: User Authentication',
  'The system SHALL issue a JWT token upon successful login.',
  '',
  '#### Scenario: Valid credentials',
  '- GIVEN a user with valid credentials',
  '- WHEN the user submits the login form',
  '- THEN a JWT is issued',
  '- AND the user is redirected to the dashboard',
  '',
  '#### Scenario: Invalid credentials',
  '- GIVEN invalid credentials',
  '- WHEN the user submits the login form',
  '- THEN an error is shown',
  '- AND no token is issued',
];

function phaseContent(
  title: string,
  question: string,
  description: RichText,
  does: readonly RichText[],
  doesNot: readonly RichText[],
) {
  return { title, question, description, does, doesNot };
}

export const EN_CONTENT: GuideContent = deepFreeze({
  meta: {
    documentTitle: 'OpenSpec · the workflow, dissected',
    description:
      'A phase-by-phase guide to the OpenSpec 1.17.0 spec-driven workflow: what each phase answers, what it triggers, and what it leaves on disk.',
    htmlLang: 'en',
  },
  versionLabel,
  accessibility: {
    skipToContent: 'Skip to the guide',
    profileControls: 'Workflow profile',
    phaseControls: 'Workflow phases',
    phaseDetail: 'Selected phase detail',
    fileTree: 'Project files after the selected phase',
    commandTable: 'Command naming table',
  },
  localeSwitcher: {
    label: 'Language',
  },
  header: {
    eyebrow: 'Technical dissection',
    titleLines: [
      { text: 'OpenSpec', accent: 'none' },
      { text: 'the workflow,', accent: 'primary' },
      { text: 'dissected.', accent: 'secondary' },
    ],
    lede: [
      text('OpenSpec is a '),
      emphasis('spec-driven'),
      text(' system for agreeing on what to build before touching code. It ships a CLI ('),
      code('openspec'),
      text(') and a set of slash commands ('),
      code('/opsx:*'),
      text(') that orchestrate your agent. This is '),
      emphasis('every phase of the cycle, one by one'),
      text(': what question it answers, what it triggers, and what it leaves on disk. Select a node to inspect it.'),
    ],
  },
  profiles: {
    label: 'Profile',
    options: {
      core: { hint: 'the essential workflow commands' },
      custom: { hint: 'the expanded workflow, including verify' },
    },
  },
  commandNaming: {
    title: 'Command naming by tool',
    body: [
      text('The canonical name of a workflow command is its '),
      code('/opsx:*'),
      text(' form. Every tool receives the same workflow under a different surface: a command file, a prompt-library entry, or a skill. The phase data below comes from the workflow definition, so the forms stay in one place instead of being hardcoded per tool.'),
    ],
    columns: {
      phase: 'Phase',
      canonical: 'Canonical',
      surfaces: {
        'command-file': 'Command file',
        'prompt-library': 'Prompt library',
        skill: 'Skill',
      },
    },
    unavailable: '—',
  },
  flow: {
    title: 'The cycle',
    subtitle: [
      text('Each box is a phase with the question it answers. Phases marked '),
      emphasis('opt'),
      text(' are optional. Move through them with the keyboard shortcuts below.'),
    ],
    optionalBadge: 'opt',
    keyHints: [
      { keys: ['←', '→'], label: 'navigate' },
      { keys: ['1', '9'], label: 'jump to a phase' },
      { keys: ['P'], label: 'toggle profile' },
    ],
  },
  detail: {
    metaLabels: {
      command: 'Slash command',
      cli: 'CLI',
      kind: 'Type',
      optional: 'optional',
      required: 'required',
      unavailable: '—',
    },
    doesLabel: 'It does',
    doesNotLabel: 'It does not',
    phases: {
      init: phaseContent(
        'Initialization',
        'Where do I live and who do I talk to?',
        [
          text('Prepares the project: the base OpenSpec structure on disk and the integration with your AI agent. It is the first thing you run, '),
          emphasis('once per repository'),
          text('.'),
        ],
        [
          [
            text('Creates '),
            code('openspec/'),
            text(' with '),
            code('specs/'),
            text(', '),
            code('changes/archive/'),
            text(' and '),
            code('config.yaml'),
          ],
          [
            text('Generates the workflow commands and skills for the tools you select, for example '),
            code('.agents/skills/openspec-*/'),
          ],
          [text('Creates the global user configuration the first time you run it')],
          [text('Cleans up legacy files when it finds them')],
        ],
        [
          [text('Does not create changes or specs; there is nothing to document yet')],
          [text('Does not touch your application source code')],
          [text('Does not install your project dependencies')],
        ],
      ),
      explore: phaseContent(
        'Exploration',
        'Do I understand the problem?',
        [
          text('Free-form investigation with your agent before you commit to a change. Exploration is '),
          emphasis('read-only by default'),
          text(': it reads and reasons, and it captures planning artifacts only when you explicitly confirm it.'),
        ],
        [
          [text('Reads and searches the real code')],
          [text('Compares approaches before you commit to one')],
          [text('Sharpens the scope so you know which change to open')],
          [text('Captures planning artifacts only after your explicit confirmation')],
          [
            text('Hands over to '),
            code('/opsx:propose'),
            text(' once the scope is clear'),
          ],
        ],
        [
          [text('Does not write application code')],
          [text('Does not create planning artifacts without confirmation')],
          [text('Is not mandatory: go straight to propose when you already know what you want')],
        ],
      ),
      propose: phaseContent(
        'Propose a change',
        'Why, what, and for whom?',
        [
          text('Creates the change directory and generates '),
          emphasis('every planning artifact'),
          text(' — proposal, specs, design and tasks — by iterating with your agent. When it finishes, the change is ready to implement.'),
        ],
        [
          [
            text('Runs '),
            code('openspec new change "<name>"'),
            text(' to create '),
            code('.openspec.yaml'),
          ],
          [
            text('Loops over '),
            code('openspec status'),
            text(' and '),
            code('openspec instructions'),
          ],
          [
            text('Generates '),
            code('proposal.md'),
            text(': why, what changes, capabilities, impact'),
          ],
          [text('Generates the delta spec at '), code('specs/<domain>/spec.md')],
          [text('Generates '), code('design.md'), text(' with the technical decisions')],
          [
            text('Generates '),
            code('tasks.md'),
            text(' as a '),
            code('- [ ] X.Y'),
            text(' checklist'),
          ],
        ],
        [
          [text('Does not implement anything yet; that is apply')],
          [text('Does not touch the main specs in '), code('openspec/specs/')],
          [text('Does not archive or synchronize')],
        ],
      ),
      apply: phaseContent(
        'Implementation',
        'Is it actually done?',
        [
          text('The command that writes code. It reads '),
          code('tasks.md'),
          text(', finds the open '),
          code('- [ ]'),
          text(' tasks, implements them one by one with the specs and design as context, and marks them '),
          code('- [x]'),
          text('. It is '),
          emphasis('interruptible and resumable'),
          text('.'),
        ],
        [
          [
            text('Reads '),
            code('tasks.md'),
            text(', '),
            code('specs/**'),
            text(' and '),
            code('design.md'),
            text(' of the change'),
          ],
          [
            text('Writes and edits project files such as '),
            code('src/components/ThemeToggle.astro'),
            text(' and '),
            code('src/lib/theme.ts'),
          ],
          [text('Marks '), code('- [x] X.Y'), text(' as it completes each task')],
          [text('Stops and asks when it hits a blocker')],
        ],
        [
          [text('Does not force an order when no dependency is declared')],
          [text('Does not mark tasks it has not done')],
          [text('Does not archive or synchronize the main specs')],
        ],
      ),
      verify: phaseContent(
        'Verification',
        'Does it do what I promised?',
        [
          text('An audit that changes nothing. It compares the real code with the artifacts along three dimensions: '),
          emphasis('completeness'),
          text(', '),
          emphasis('correctness'),
          text(' and '),
          emphasis('coherence'),
          text('. It reports findings and '),
          emphasis('does not block archive'),
          text('.'),
        ],
        [
          [
            text('Walks '),
            code('tasks.md'),
            text(', the specs and the code'),
          ],
          [text('Reports gaps: requirements without code, scenarios without tests')],
          [text('Detects drift between the design decisions and the code')],
          [text('Ends with a readiness summary for archive')],
        ],
        [
          [text('Does not modify code or artifacts')],
          [text('Does not archive; it only audits')],
          [text('Does not prevent you from closing the change with warnings')],
        ],
      ),
      'update-change': phaseContent(
        'Update the plan',
        'Does the plan still match reality?',
        [
          text('Revises the planning artifacts of an active change and keeps them coherent with one another. Use it when implementation reveals a design problem, or when you fold a new decision into the plan before continuing.'),
        ],
        [
          [
            text('Revises '),
            code('proposal.md'),
            text(', the delta specs, '),
            code('design.md'),
            text(' and '),
            code('tasks.md'),
          ],
          [text('Keeps the artifacts consistent with one another')],
          [text('Leaves the change active and implementable')],
        ],
        [
          [text('Does not write application code')],
          [text('Does not touch the main specs in '), code('openspec/specs/')],
          [text('Does not archive the change')],
        ],
      ),
      sync: phaseContent(
        'Synchronize deltas',
        'Do I bring the specs up to date without closing the change?',
        [
          text('Merges the deltas of a change into the main specs '),
          emphasis('without archiving the change'),
          text('. Useful for long-running changes, or when a parallel change needs to start from updated specs.'),
        ],
        [
          [
            text('Applies '),
            code('ADDED'),
            text(', '),
            code('MODIFIED'),
            text(', '),
            code('REMOVED'),
            text(' and '),
            code('RENAMED'),
            text(' to '),
            code('openspec/specs/<domain>/spec.md'),
          ],
          [text('Creates the main spec when the domain is new')],
          [text('Keeps the change active instead of moving it to the archive')],
        ],
        [
          [text('Does not close the change or move folders')],
          [text('Is not required before archive; archive merges as well')],
          [text('Does not revert an earlier synchronization')],
        ],
      ),
      archive: phaseContent(
        'Archive',
        'Do I close the cycle and update the truth?',
        [
          text('The end of the cycle. It validates the change, merges the deltas into the main specs and moves the folder to '),
          code('changes/archive/<date>-<name>/'),
          text('. From here on, the specs describe the current behaviour of the system.'),
        ],
        [
          [text('Validates the change unless you skip validation')],
          [text('Asks for confirmation unless you pass '), code('-y')],
          [text('Merges deltas: ADDED appends, MODIFIED replaces, REMOVED deletes, RENAMED renames')],
          [
            text('Moves '),
            code('openspec/changes/<name>/'),
            text(' into the dated archive folder'),
          ],
        ],
        [
          [text('Does not implement anything; that was apply')],
          [text('Is not automatically reversible; use version control to undo it')],
          [
            text('Does not block on open '),
            code('- [ ]'),
            text(' tasks; it warns instead'),
          ],
        ],
      ),
    },
  },
  tree: {
    title: 'openspec/ after this phase',
    legend: {
      unchanged: 'unchanged',
      new: 'new',
      modified: 'modified',
      moved: 'moved',
      directory: 'directory',
    },
    comments: {
      'initialization.tool-directory': 'tool directory',
      'initialization.generated-skills': 'generated skills',
      'initialization.existing-source': 'your existing code',
      'proposal.delta-spec': 'delta',
      'application.task-progress': 'tasks marked [x]',
      'synchronization.delta-merge': 'merged from the deltas',
      'synchronization.change-stays-active': 'still active',
      'archival.main-specs-updated': 'main specs up to date',
      'archival.illustrative-date': 'illustrative date',
      'archival.feature-implemented': 'your feature, implemented',
    },
    emptyLabels: {
      'initialization.specs-empty': 'empty at the start',
      'initialization.archive-empty': 'empty',
      'proposal.specs-empty': 'still empty until archive',
      'planning-update.specs-empty': 'still empty',
      'application.specs-empty': 'still empty',
    },
  },
  routes: {
    title: 'The complete routes through the cycle',
    subtitle: [
      text('These are the canonical paths. Choose by how much control you want over each artifact and how clear the scope already is.'),
    ],
    items: {
      fast: {
        title: 'Fast route',
        when: [text('You know what you want. The recommended default when you start.')],
        note: [
          emphasis('Cost:'),
          text(' three commands. '),
          code('propose'),
          text(' generates proposal, specs, design and tasks in one pass; then you implement and close.'),
        ],
      },
      exploratory: {
        title: 'Exploratory route',
        when: [text('You do not know yet what to build. Investigate before you commit to a change.')],
        note: [
          emphasis('Note:'),
          text(' '),
          code('explore'),
          text(' is read-only by default, so nothing lands on disk until you confirm a capture.'),
        ],
      },
      verified: {
        title: 'Verified route',
        when: [text('You want an audit before closing. Available in the custom profile.')],
        note: [
          emphasis('Cost:'),
          text(' four commands. '),
          code('verify'),
          text(' reports gaps and drift without changing anything, and it does not block archive.'),
        ],
      },
      'long-running': {
        title: 'Long-running route',
        when: [text('The change spans several sessions, or a parallel change needs up-to-date specs.')],
        note: [
          emphasis('Cost:'),
          text(' five commands. '),
          code('update-change'),
          text(' revises the plan and '),
          code('sync'),
          text(' merges deltas without closing the change.'),
        ],
      },
    },
  },
  inventory: {
    title: 'The files, one by one',
    subtitle: [text('What is on disk, which command creates it, and which command modifies it.')],
    columns: {
      path: 'File',
      purpose: 'What it is for',
      generated: 'Generated by',
      modified: 'Modified by',
    },
    origins: {
      manual: 'you, by hand',
      none: 'never',
    },
    entries: {
      'project-config': {
        purpose: [
          emphasis('Project configuration.'),
          text(' Default schema, context injected into the agent and per-artifact rules.'),
        ],
      },
      'main-spec': {
        purpose: [
          emphasis('Source of truth.'),
          text(' The current behaviour of the system in one domain, as requirements and scenarios.'),
        ],
      },
      'change-metadata': {
        purpose: [
          emphasis('Change metadata.'),
          text(' Which schema the change uses and when it was created. '),
          code('openspec status'),
          text(' reads it to resolve artifacts.'),
        ],
      },
      proposal: {
        purpose: [
          emphasis('The why.'),
          text(' Intent, what changes, affected capabilities and impact, without implementation detail.'),
        ],
      },
      'delta-spec': {
        purpose: [
          emphasis('Delta spec.'),
          text(' What changes in an existing spec, without repeating the whole domain. It merges into the main spec on archive.'),
        ],
      },
      design: {
        purpose: [
          emphasis('The how.'),
          text(' Technical decisions, alternatives considered and risks. Skip it when the change is trivial.'),
        ],
      },
      tasks: {
        purpose: [
          emphasis('The checklist.'),
          text(' The '),
          code('- [ ] X.Y'),
          text(' task list that tracks real progress.'),
        ],
      },
      'archive-folder': {
        purpose: [
          emphasis('Immutable history.'),
          text(' The change after archiving, with its original artifacts preserved for audit.'),
        ],
      },
      'tool-integration': {
        purpose: [
          emphasis('Tool integration.'),
          text(' The skills and commands that orchestrate the workflow. Do not edit them by hand; they are regenerated.'),
        ],
      },
      'user-config': {
        purpose: [
          emphasis('Global user configuration.'),
          text(' Workflow profile and delivery preferences. It lives in your home directory, not in the repository.'),
        ],
      },
    },
  },
  specs: {
    title: 'What a spec really is',
    subtitle: [
      text('A spec is a '),
      emphasis('behaviour contract'),
      text(': what the system must do, not how. OpenSpec keeps two shapes of the same document. Do not confuse them.'),
    ],
    main: {
      title: 'The main spec',
      path: 'openspec/specs/<domain>/spec.md',
      description: [
        text('The '),
        emphasis('source of truth'),
        text(', one per functional domain. It describes what the system does '),
        emphasis('today'),
        text(', in the present tense. It lives outside any change and is never edited by hand: it only changes when '),
        code('archive'),
        text(' or '),
        code('sync'),
        text(' merges a delta into it. When a domain appears for the first time in a change, its main spec is '),
        emphasis('created'),
        text(' on archive, not before.'),
      ],
      sample: {
        filename: 'openspec/specs/auth/spec.md',
        language: 'Markdown',
        lines: MAIN_SPEC_SAMPLE,
      },
    },
    delta: {
      title: 'The delta spec',
      path: 'openspec/changes/<name>/specs/<domain>/spec.md',
      description: [
        text('It lives '),
        emphasis('inside'),
        text(' an active change and does not repeat the whole spec: it only states what changes. This is what makes OpenSpec usable on existing code. Without deltas, every proposal would rewrite an entire domain and every parallel change would conflict. A delta uses one or more of these four sections at the '),
        code('##'),
        text(' level:'),
      ],
      operations: {
        ADDED: {
          heading: '## ADDED Requirements',
          title: 'New behaviour',
          description: [
            text('Requirements that did not exist. On archive they are appended to the main spec of the domain.'),
          ],
        },
        MODIFIED: {
          heading: '## MODIFIED Requirements',
          title: 'Changed behaviour',
          description: [
            text('Existing requirements that change, such as a shorter timeout or a new policy.'),
          ],
          warning: [
            emphasis('Paste the complete block'),
            text(' — the requirement heading and every scenario, including the ones that do not change. Archive replaces the whole block; if you copy only the changed part, you lose the other scenarios.'),
          ],
        },
        REMOVED: {
          heading: '## REMOVED Requirements',
          title: 'Obsolete behaviour',
          description: [
            text('Requirements that are dropped. Include '),
            code('Reason'),
            text(' and '),
            code('Migration'),
            text(' so consumers know what to do. On archive the requirement is deleted.'),
          ],
        },
        RENAMED: {
          heading: '## RENAMED Requirements',
          title: 'Renaming',
          description: [
            text('Uses the '),
            code('FROM: ... → TO: ...'),
            text(' form. On archive the existing entry is renamed without touching its content.'),
          ],
        },
      },
    },
    merge: {
      label: 'What happens on archive — the merge',
      rows: {
        ADDED: [emphasis('Appended'), text(' to the main spec of the domain, as it is.')],
        MODIFIED: [
          emphasis('Replaces'),
          text(' the whole requirement block, which is why you paste the complete block.'),
        ],
        REMOVED: [
          emphasis('Deleted'),
          text(' from the main spec. Reason and Migration stay in the archived change folder.'),
        ],
        RENAMED: [
          emphasis('Renames'),
          text(' the existing entry. The requirement content is preserved.'),
        ],
      },
    },
    format: {
      title: 'Shared anatomy',
      description: [
        text('Both shapes follow the '),
        emphasis('same format'),
        text(' and share the same silent failures. The rules are strict because the engine parses the markdown literally: break the convention and it ignores you without warning.'),
      ],
      rules: [
        {
          number: '01',
          body: [
            code('### Requirement: <name>'),
            text(' with '),
            emphasis('exactly three hashes'),
            text('. It states what the system does, not how.'),
          ],
        },
        {
          number: '02',
          body: [
            code('#### Scenario: <name>'),
            text(' with '),
            emphasis('exactly four hashes'),
            text('.'),
          ],
          warning: 'With three hashes the parser ignores it silently — a frequent and expensive mistake.',
        },
        {
          number: '03',
          body: [
            text('RFC 2119 normative language: '),
            code('SHALL'),
            text(' and '),
            code('MUST'),
            text(' for mandatory behaviour, '),
            code('SHOULD'),
            text(' for recommendations, '),
            code('MAY'),
            text(' for optional behaviour. Do not use lowercase '),
            code('should'),
            text(' or ambiguous verbs.'),
          ],
        },
        {
          number: '04',
          body: [
            text('Every requirement needs '),
            emphasis('at least one scenario'),
            text('. Without scenarios there is no way to know whether the behaviour holds, and '),
            code('openspec validate'),
            text(' fails.'),
          ],
        },
        {
          number: '05',
          body: [
            text('Scenarios are written with '),
            code('WHEN'),
            text(' and '),
            code('THEN'),
            text(', optionally preceded by '),
            code('GIVEN'),
            text('. Ideally each scenario maps one to one to a test.'),
          ],
        },
        {
          number: '06',
          body: [
            emphasis('No implementation detail'),
            text(': no class names, libraries or SQL tables in a spec. That belongs in '),
            code('design.md'),
            text(' or '),
            code('tasks.md'),
            text('.'),
          ],
        },
      ],
    },
  },
  cheatsheet: {
    title: 'Cheatsheet · “I want to do X, what do I use?”',
    subtitle: 'The fast decision.',
    items: [
      {
        when: [text('Start from scratch in a project')],
        note: [text('Once per repository. Creates '), code('openspec/'), text(' and the integration with your agent.')],
        command: { kind: 'phase', phaseId: 'init' },
      },
      {
        when: [text('I know what I want, open the whole change')],
        note: [text('Generates proposal, specs, design and tasks in one step.')],
        command: { kind: 'phase', phaseId: 'propose' },
      },
      {
        when: [text('I do not know yet, let me think')],
        note: [text('Read-only by default; nothing lands on disk until you confirm a capture.')],
        command: { kind: 'phase', phaseId: 'explore' },
      },
      {
        when: [text('Implement it')],
        note: [text('Walks '), code('tasks.md'), text(' marking '), code('[x]'), text('. Interruptible and resumable.')],
        command: { kind: 'phase', phaseId: 'apply' },
      },
      {
        when: [text('Audit before closing')],
        note: [text('Custom profile. Reports completeness, correctness and coherence without blocking archive.')],
        command: { kind: 'phase', phaseId: 'verify' },
      },
      {
        when: [text('Revise the plan mid-change')],
        note: [text('Updates the planning artifacts and keeps them coherent.')],
        command: { kind: 'phase', phaseId: 'update-change' },
      },
      {
        when: [text('Update the specs without closing the change')],
        note: [text('Merges the deltas and leaves the change active.')],
        command: { kind: 'phase', phaseId: 'sync' },
      },
      {
        when: [text('Close the cycle')],
        note: [text('Merges deltas into '), code('specs/'), text(' and moves the folder to '), code('archive/'), text('.')],
        command: { kind: 'phase', phaseId: 'archive' },
      },
      {
        when: [text('Which changes are open?')],
        note: [text('For a quick audit, or for scripts with '), code('--json'), text('.')],
        command: { kind: 'cli', commandId: 'list' },
      },
      {
        when: [text('What is missing in this change?')],
        note: [text('Artifact states: done, ready or blocked.')],
        command: { kind: 'cli', commandId: 'status' },
      },
      {
        when: [text('Validate changes and specs')],
        note: [text('Checks the strict format rules of specs and deltas.')],
        command: { kind: 'cli', commandId: 'validate' },
      },
      {
        when: [text('Switch between the core and custom profiles')],
        note: [text('Then regenerate the tool files with '), code('openspec update'), text('.')],
        command: { kind: 'cli', commandId: 'config-profile' },
      },
    ],
  },
  versionComparison: {
    title: 'OpenSpec 1.17.0 vs 2.4.2',
    subtitle: 'Fixed-release comparison: workflow surfaces, CLI changes, and migration paths.',
    regionLabel: 'OpenSpec version comparison table',
    columns: {
      aspect: 'Aspect',
      legacy: 'OpenSpec 1.17.0',
      current: 'OpenSpec 2.4.2',
    },
    workflowHeading: 'Workflow commands',
    workflowNote: 'Slash commands are generated 1.x command files. In 2.0 they are removed and replaced by skills; the slash-command workflows remain available as skills, while the terminal openspec CLI is retained.',
    cliHeading: 'Terminal CLI',
    cliNote: 'OpenSpec 2.4.2 adds openspec preset and openspec lifecycle. The openspec experimental and openspec change list commands were already deprecated in 1.17.0.',
    migrationHeading: 'Agent and skills paths',
    migrationNote: 'For Antigravity, .agent is the legacy path and .agents/skills is the shared project skills path. Upgrades from 1.x use openspec update. OpenSpec migrates or removes legacy generated files only after replacements are written, and retains custom or edited files for review. In 2.4.2, openspec init writes project-scope skills to .agents/skills; new projects use global skills by default.',
  },
  footer: {
    text: [text(versionLabel), text(' · dissected, phase by phase · select, press, navigate')],
  },
});
