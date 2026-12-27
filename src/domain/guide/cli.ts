import { deepFreeze } from './freeze';

export type CliCommandId = 'list' | 'status' | 'validate' | 'config-profile' | 'update';

export const CLI_COMMANDS: Readonly<Record<CliCommandId, string>> = deepFreeze({
  list: 'openspec list',
  status: 'openspec status --change <name>',
  validate: 'openspec validate',
  'config-profile': 'openspec config profile',
  update: 'openspec update',
});
