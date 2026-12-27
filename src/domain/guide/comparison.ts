export const OPENSPEC_COMPARISON = {
  versions: {
    legacy: '1.17.0',
    current: '2.4.2',
  },
  workflowMappings: [
    { slashCommand: '/opsx:proposal', skill: 'openspec-propose' },
    { slashCommand: '/opsx:explore', skill: 'openspec-explore' },
    { slashCommand: '/opsx:apply', skill: 'openspec-apply-change' },
    { slashCommand: '/opsx:archive', skill: 'openspec-archive-change' },
    { slashCommand: '/opsx:verify', skill: 'openspec verify' },
    { slashCommand: '/opsx:verify', skill: 'openspec verify' },
  ],
  cli: {
    added: ['openspec preset', 'openspec lifecycle'],
    deprecatedInLegacy: ['openspec experimental', 'openspec change list'],
  },
  migration: {
    legacyPath: '.agent',
    sharedPath: '.agents/skills',
    updateCommand: 'openspec update',
    initCommand: 'openspec init',
  },
} as const;
