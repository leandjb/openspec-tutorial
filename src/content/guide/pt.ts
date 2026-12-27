import { deepFreeze } from '../../domain/guide/freeze';
import { OPENSPEC_BASELINE } from '../../domain/guide';
import type { GuideContent, RichText, RichTextFragment } from './types';

// Terminology review: OpenSpec command identifiers, CLI syntax, file paths, and
// the Markdown spec sample remain in English. Profile ids (core/custom), delta
// operation names (ADDED/MODIFIED/REMOVED/RENAMED), and RFC 2119 keywords stay
// unchanged. Visible UI labels were translated for locale-natural phrasing.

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

export const PT_CONTENT: GuideContent = deepFreeze({
  meta: {
    documentTitle: 'OpenSpec · o fluxo de trabalho, dissecado',
    description:
      'Um guia fase a fase do fluxo de trabalho spec-driven do OpenSpec 1.17.0: que pergunta cada fase responde, o que ela dispara e o que deixa em disco.',
    htmlLang: 'pt',
  },
  versionLabel,
  accessibility: {
    skipToContent: 'Saltar para o guia',
    profileControls: 'Perfil do fluxo de trabalho',
    phaseControls: 'Fases do fluxo de trabalho',
    phaseDetail: 'Detalhe da fase selecionada',
    fileTree: 'Arquivos do projeto após a fase selecionada',
    commandTable: 'Tabela de nomes de comandos',
  },
  localeSwitcher: {
    label: 'Idioma',
  },
  header: {
    eyebrow: 'Dissecação técnica',
    titleLines: [
      { text: 'OpenSpec', accent: 'none' },
      { text: 'o fluxo de trabalho,', accent: 'primary' },
      { text: 'dissecado.', accent: 'secondary' },
    ],
    lede: [
      text('OpenSpec é um sistema '),
      emphasis('spec-driven'),
      text(' para concordar sobre o que construir antes de tocar no código. Ele inclui uma CLI ('),
      code('openspec'),
      text(') e um conjunto de comandos slash ('),
      code('/opsx:*'),
      text(') que orquestram seu agente. Isto é '),
      emphasis('cada fase do ciclo, uma por uma'),
      text(': que pergunta ela responde, o que dispara e o que deixa em disco. Selecione um nó para inspecioná-lo.'),
    ],
  },
  profiles: {
    label: 'Perfil',
    options: {
      core: { hint: 'os comandos essenciais do fluxo de trabalho' },
      custom: { hint: 'o fluxo ampliado, incluindo verify' },
    },
  },
  commandNaming: {
    title: 'Nomes de comandos por ferramenta',
    body: [
      text('O nome canônico de um comando de fluxo de trabalho é a sua forma '),
      code('/opsx:*'),
      text('. Cada ferramenta recebe o mesmo fluxo por uma superfície diferente: um arquivo de comando, uma entrada de biblioteca de prompts ou uma skill. Os dados de fase abaixo vêm da definição do fluxo, então as formas ficam em um só lugar em vez de serem hardcoded por ferramenta.'),
    ],
    columns: {
      phase: 'Fase',
      canonical: 'Canônico',
      surfaces: {
        'command-file': 'Arquivo de comando',
        'prompt-library': 'Biblioteca de prompts',
        skill: 'Skill',
      },
    },
    unavailable: '—',
  },
  flow: {
    title: 'O ciclo',
    subtitle: [
      text('Cada caixa é uma fase com a pergunta que ela responde. Fases marcadas como '),
      emphasis('opt'),
      text(' são opcionais. Navegue por elas com os atalhos de teclado abaixo.'),
    ],
    optionalBadge: 'opt',
    keyHints: [
      { keys: ['←', '→'], label: 'navegar' },
      { keys: ['1', '9'], label: 'saltar para uma fase' },
      { keys: ['P'], label: 'alternar perfil' },
    ],
  },
  detail: {
    metaLabels: {
      command: 'Comando slash',
      cli: 'CLI',
      kind: 'Tipo',
      optional: 'opcional',
      required: 'obrigatório',
      unavailable: '—',
    },
    doesLabel: 'Faz',
    doesNotLabel: 'Não faz',
    phases: {
      init: phaseContent(
        'Inicialização',
        'Onde eu moro e com quem eu falo?',
        [
          text('Prepara o projeto: a estrutura base do OpenSpec em disco e a integração com o seu agente de IA. É a primeira coisa que você executa, '),
          emphasis('uma única vez por repositório'),
          text('.'),
        ],
        [
          [
            text('Cria '),
            code('openspec/'),
            text(' com '),
            code('specs/'),
            text(', '),
            code('changes/archive/'),
            text(' e '),
            code('config.yaml'),
          ],
          [
            text('Gera os comandos e skills de fluxo para as ferramentas que você seleciona, por exemplo '),
            code('.agents/skills/openspec-*/'),
          ],
          [text('Cria a configuração global do usuário na primeira vez que você executa')],
          [text('Limpa arquivos legados quando os encontra')],
        ],
        [
          [text('Não cria mudanças nem specs; ainda não há nada para documentar')],
          [text('Não toca no código-fonte da sua aplicação')],
          [text('Não instala as dependências do seu projeto')],
        ],
      ),
      explore: phaseContent(
        'Exploração',
        'Eu entendo o problema?',
        [
          text('Investigação livre com seu agente antes de se comprometer com uma mudança. A exploração é '),
          emphasis('somente leitura por padrão'),
          text(': lê e raciocina, e só captura artefatos de planejamento quando você confirma explicitamente.'),
        ],
        [
          [text('Lê e pesquisa o código real')],
          [text('Compara abordagens antes de se comprometer com uma')],
          [text('Afina o escopo para você saber qual mudança abrir')],
          [text('Captura artefatos de planejamento só após a sua confirmação explícita')],
          [
            text('Passa o controle para '),
            code('/opsx:propose'),
            text(' quando o escopo está claro'),
          ],
        ],
        [
          [text('Não escreve código de aplicação')],
          [text('Não cria artefatos de planejamento sem confirmação')],
          [text('Não é obrigatória: vá direto para propose quando você já sabe o que quer')],
        ],
      ),
      propose: phaseContent(
        'Propor uma mudança',
        'Por quê, o quê e para quem?',
        [
          text('Cria o diretório da mudança e gera '),
          emphasis('todos os artefatos de planejamento'),
          text(' — proposal, specs, design e tasks — iterando com seu agente. Quando termina, a mudança está pronta para implementação.'),
        ],
        [
          [
            text('Executa '),
            code('openspec new change "<name>"'),
            text(' para criar '),
            code('.openspec.yaml'),
          ],
          [
            text('Itera sobre '),
            code('openspec status'),
            text(' e '),
            code('openspec instructions'),
          ],
          [
            text('Gera '),
            code('proposal.md'),
            text(': por quê, o que muda, capacidades, impacto'),
          ],
          [text('Gera a spec delta em '), code('specs/<domain>/spec.md')],
          [text('Gera '), code('design.md'), text(' com as decisões técnicas')],
          [
            text('Gera '),
            code('tasks.md'),
            text(' como uma checklist '),
            code('- [ ] X.Y'),
          ],
        ],
        [
          [text('Não implementa nada ainda; isso é apply')],
          [text('Não toca nas specs principais em '), code('openspec/specs/')],
          [text('Não arquiva nem sincroniza')],
        ],
      ),
      apply: phaseContent(
        'Implementação',
        'Está realmente feito?',
        [
          text('O comando que escreve código. Lê '),
          code('tasks.md'),
          text(', encontra as tarefas abertas '),
          code('- [ ]'),
          text(', implementa uma por uma com as specs e o design como contexto, e as marca como '),
          code('- [x]'),
          text('. É '),
          emphasis('interrompível e retomável'),
          text('.'),
        ],
        [
          [
            text('Lê '),
            code('tasks.md'),
            text(', '),
            code('specs/**'),
            text(' e '),
            code('design.md'),
            text(' da mudança'),
          ],
          [
            text('Escreve e edita arquivos do projeto como '),
            code('src/components/ThemeToggle.astro'),
            text(' e '),
            code('src/lib/theme.ts'),
          ],
          [text('Marca '), code('- [x] X.Y'), text(' conforme conclui cada tarefa')],
          [text('Para e pergunta quando encontra um bloqueio')],
        ],
        [
          [text('Não força uma ordem quando nenhuma dependência é declarada')],
          [text('Não marca tarefas que não fez')],
          [text('Não arquiva nem sincroniza as specs principais')],
        ],
      ),
      verify: phaseContent(
        'Verificação',
        'Faz o que eu prometi?',
        [
          text('Uma auditoria que não muda nada. Compara o código real com os artefatos em três dimensões: '),
          emphasis('completude'),
          text(', '),
          emphasis('correção'),
          text(' e '),
          emphasis('coerência'),
          text('. Reporta achados e '),
          emphasis('não bloqueia archive'),
          text('.'),
        ],
        [
          [
            text('Percorre '),
            code('tasks.md'),
            text(', as specs e o código'),
          ],
          [text('Reporta lacunas: requisitos sem código, cenários sem testes')],
          [text('Detecta desvios entre as decisões de design e o código')],
          [text('Termina com um resumo de prontidão para archive')],
        ],
        [
          [text('Não modifica código nem artefatos')],
          [text('Não arquiva; apenas audita')],
          [text('Não impede você de fechar a mudança com avisos')],
        ],
      ),
      'update-change': phaseContent(
        'Atualizar o plano',
        'O plano ainda corresponde à realidade?',
        [
          text('Revisa os artefatos de planejamento de uma mudança ativa e os mantém coerentes entre si. Use quando a implementação revela um problema de design, ou quando você incorpora uma nova decisão ao plano antes de continuar.'),
        ],
        [
          [
            text('Revisa '),
            code('proposal.md'),
            text(', as specs delta, '),
            code('design.md'),
            text(' e '),
            code('tasks.md'),
          ],
          [text('Mantém os artefatos coerentes entre si')],
          [text('Deixa a mudança ativa e implementável')],
        ],
        [
          [text('Não escreve código de aplicação')],
          [text('Não toca nas specs principais em '), code('openspec/specs/')],
          [text('Não arquiva a mudança')],
        ],
      ),
      sync: phaseContent(
        'Sincronizar deltas',
        'Atualizo as specs sem fechar a mudança?',
        [
          text('Mescla os deltas de uma mudança nas specs principais '),
          emphasis('sem arquivar a mudança'),
          text('. Útil para mudanças de longa duração, ou quando uma mudança paralela precisa partir de specs atualizadas.'),
        ],
        [
          [
            text('Aplica '),
            code('ADDED'),
            text(', '),
            code('MODIFIED'),
            text(', '),
            code('REMOVED'),
            text(' e '),
            code('RENAMED'),
            text(' em '),
            code('openspec/specs/<domain>/spec.md'),
          ],
          [text('Cria a spec principal quando o domínio é novo')],
          [text('Mantém a mudança ativa em vez de movê-la para o arquivo')],
        ],
        [
          [text('Não fecha a mudança nem move pastas')],
          [text('Não é obrigatório antes de archive; archive também faz a mesclagem')],
          [text('Não reverte uma sincronização anterior')],
        ],
      ),
      archive: phaseContent(
        'Arquivar',
        'Eu fecho o ciclo e atualizo a verdade?',
        [
          text('O fim do ciclo. Valida a mudança, mescla os deltas nas specs principais e move a pasta para '),
          code('changes/archive/<date>-<name>/'),
          text('. A partir daqui, as specs descrevem o comportamento atual do sistema.'),
        ],
        [
          [text('Valida a mudança a menos que você pule a validação')],
          [text('Pede confirmação a menos que você passe '), code('-y')],
          [text('Mescla deltas: ADDED acrescenta, MODIFIED substitui, REMOVED remove, RENAMED renomeia')],
          [
            text('Move '),
            code('openspec/changes/<name>/'),
            text(' para a pasta de arquivo datada'),
          ],
        ],
        [
          [text('Não implementa nada; isso foi apply')],
          [text('Não é automaticamente reversível; use controle de versão para desfazer')],
          [
            text('Não bloqueia por tarefas '),
            code('- [ ]'),
            text(' abertas; avisa em vez disso'),
          ],
        ],
      ),
    },
  },
  tree: {
    title: 'openspec/ depois desta fase',
    legend: {
      unchanged: 'sem alteração',
      new: 'novo',
      modified: 'modificado',
      moved: 'movido',
      directory: 'diretório',
    },
    comments: {
      'initialization.tool-directory': 'diretório da ferramenta',
      'initialization.generated-skills': 'skills geradas',
      'initialization.existing-source': 'seu código existente',
      'proposal.delta-spec': 'delta',
      'application.task-progress': 'tarefas marcadas [x]',
      'synchronization.delta-merge': 'mesclado a partir dos deltas',
      'synchronization.change-stays-active': 'ainda ativo',
      'archival.main-specs-updated': 'specs principais atualizadas',
      'archival.illustrative-date': 'data ilustrativa',
      'archival.feature-implemented': 'sua feature, implementada',
    },
    emptyLabels: {
      'initialization.specs-empty': 'vazio no início',
      'initialization.archive-empty': 'vazio',
      'proposal.specs-empty': 'ainda vazio até archive',
      'planning-update.specs-empty': 'ainda vazio',
      'application.specs-empty': 'ainda vazio',
    },
  },
  routes: {
    title: 'As rotas completas pelo ciclo',
    subtitle: [
      text('Estes são os caminhos canônicos. Escolha com base em quanto controle você quer sobre cada artefato e quão claro o escopo já está.'),
    ],
    items: {
      fast: {
        title: 'Rota rápida',
        when: [text('Você sabe o que quer. O padrão recomendado quando está começando.')],
        note: [
          emphasis('Custo:'),
          text(' três comandos. '),
          code('propose'),
          text(' gera proposal, specs, design e tasks de uma vez; depois você implementa e fecha.'),
        ],
      },
      exploratory: {
        title: 'Rota exploratória',
        when: [text('Você ainda não sabe o que construir. Investigue antes de se comprometer com uma mudança.')],
        note: [
          emphasis('Nota:'),
          text(' '),
          code('explore'),
          text(' é somente leitura por padrão, então nada vai para o disco até você confirmar uma captura.'),
        ],
      },
      verified: {
        title: 'Rota verificada',
        when: [text('Você quer uma auditoria antes de fechar. Disponível no perfil custom.')],
        note: [
          emphasis('Custo:'),
          text(' quatro comandos. '),
          code('verify'),
          text(' reporta lacunas e desvios sem mudar nada, e não bloqueia archive.'),
        ],
      },
      'long-running': {
        title: 'Rota de longa duração',
        when: [text('A mudança se estende por várias sessões, ou uma mudança paralela precisa de specs atualizadas.')],
        note: [
          emphasis('Custo:'),
          text(' cinco comandos. '),
          code('update-change'),
          text(' revisa o plano e '),
          code('sync'),
          text(' mescla os deltas sem fechar a mudança.'),
        ],
      },
    },
  },
  inventory: {
    title: 'Os arquivos, um por um',
    subtitle: [text('O que está em disco, qual comando cria e qual comando modifica.')],
    columns: {
      path: 'Arquivo',
      purpose: 'Para que serve',
      generated: 'Gerado por',
      modified: 'Modificado por',
    },
    origins: {
      manual: 'você, manualmente',
      none: 'nunca',
    },
    entries: {
      'project-config': {
        purpose: [
          emphasis('Configuração do projeto.'),
          text(' Esquema padrão, contexto injetado no agente e regras por artefato.'),
        ],
      },
      'main-spec': {
        purpose: [
          emphasis('Fonte da verdade.'),
          text(' O comportamento atual do sistema em um domínio, como requisitos e cenários.'),
        ],
      },
      'change-metadata': {
        purpose: [
          emphasis('Metadados da mudança.'),
          text(' Qual esquema a mudança usa e quando foi criada. '),
          code('openspec status'),
          text(' lê isso para resolver artefatos.'),
        ],
      },
      proposal: {
        purpose: [
          emphasis('O porquê.'),
          text(' Intenção, o que muda, capacidades afetadas e impacto, sem detalhe de implementação.'),
        ],
      },
      'delta-spec': {
        purpose: [
          emphasis('Spec delta.'),
          text(' O que muda em uma spec existente, sem repetir todo o domínio. Faz merge na spec principal no archive.'),
        ],
      },
      design: {
        purpose: [
          emphasis('O como.'),
          text(' Decisões técnicas, alternativas consideradas e riscos. Pule quando a mudança for trivial.'),
        ],
      },
      tasks: {
        purpose: [
          emphasis('A checklist.'),
          text(' A lista de tarefas '),
          code('- [ ] X.Y'),
          text(' que acompanha o progresso real.'),
        ],
      },
      'archive-folder': {
        purpose: [
          emphasis('Histórico imutável.'),
          text(' A mudança depois de arquivada, com seus artefatos originais preservados para auditoria.'),
        ],
      },
      'tool-integration': {
        purpose: [
          emphasis('Integração com ferramentas.'),
          text(' As skills e comandos que orquestram o fluxo. Não edite à mão; são regenerados.'),
        ],
      },
      'user-config': {
        purpose: [
          emphasis('Configuração global do usuário.'),
          text(' Perfil de fluxo e preferências de entrega. Fica no seu diretório home, não no repositório.'),
        ],
      },
    },
  },
  specs: {
    title: 'O que uma spec realmente é',
    subtitle: [
      text('Uma spec é um '),
      emphasis('contrato de comportamento'),
      text(': o que o sistema deve fazer, não como. O OpenSpec mantém duas formas do mesmo documento. Não as confunda.'),
    ],
    main: {
      title: 'A spec principal',
      path: 'openspec/specs/<domain>/spec.md',
      description: [
        text('A '),
        emphasis('fonte da verdade'),
        text(', uma por domínio funcional. Descreve o que o sistema faz '),
        emphasis('hoje'),
        text(', no presente. Vive fora de qualquer mudança e nunca é editada à mão: só muda quando '),
        code('archive'),
        text(' ou '),
        code('sync'),
        text(' mescla um delta nela. Quando um domínio aparece pela primeira vez em uma mudança, sua spec principal é '),
        emphasis('criada'),
        text(' no archive, não antes.'),
      ],
      sample: {
        filename: 'openspec/specs/auth/spec.md',
        language: 'Markdown',
        lines: MAIN_SPEC_SAMPLE,
      },
    },
    delta: {
      title: 'A spec delta',
      path: 'openspec/changes/<name>/specs/<domain>/spec.md',
      description: [
        text('Vive '),
        emphasis('dentro'),
        text(' de uma mudança ativa e não repete a spec inteira: apenas declara o que muda. É isso que torna o OpenSpec utilizável em código existente. Sem deltas, cada proposta reescreveria um domínio inteiro e cada mudança paralela entraria em conflito. Um delta usa uma ou mais destas quatro seções no nível '),
        code('##'),
        text(':'),
      ],
      operations: {
        ADDED: {
          heading: '## ADDED Requirements',
          title: 'Comportamento novo',
          description: [
            text('Requisitos que não existiam. No archive são acrescentados à spec principal do domínio.'),
          ],
        },
        MODIFIED: {
          heading: '## MODIFIED Requirements',
          title: 'Comportamento alterado',
          description: [
            text('Requisitos existentes que mudam, como um timeout menor ou uma nova política.'),
          ],
          warning: [
            emphasis('Cole o bloco completo'),
            text(' — o cabeçalho do requisito e cada cenário, inclusive os que não mudam. O archive substitui o bloco inteiro; se você copiar só a parte alterada, perde os outros cenários.'),
          ],
        },
        REMOVED: {
          heading: '## REMOVED Requirements',
          title: 'Comportamento obsoleto',
          description: [
            text('Requisitos que são removidos. Inclua '),
            code('Reason'),
            text(' e '),
            code('Migration'),
            text(' para que os consumidores saibam o que fazer. No archive o requisito é excluído.'),
          ],
        },
        RENAMED: {
          heading: '## RENAMED Requirements',
          title: 'Renomeação',
          description: [
            text('Usa a forma '),
            code('FROM: ... → TO: ...'),
            text('. No archive a entrada existente é renomeada sem tocar no conteúdo.'),
          ],
        },
      },
    },
    merge: {
      label: 'O que acontece no archive — o merge',
      rows: {
        ADDED: [emphasis('Acrescentado'), text(' à spec principal do domínio, como está.')],
        MODIFIED: [
          emphasis('Substitui'),
          text(' o bloco inteiro do requisito, por isso você cola o bloco completo.'),
        ],
        REMOVED: [
          emphasis('Excluído'),
          text(' da spec principal. Reason e Migration permanecem na pasta arquivada da mudança.'),
        ],
        RENAMED: [
          emphasis('Renomeia'),
          text(' a entrada existente. O conteúdo do requisito é preservado.'),
        ],
      },
    },
    format: {
      title: 'Anatomia compartilhada',
      description: [
        text('As duas formas seguem o '),
        emphasis('mesmo formato'),
        text(' e compartilham as mesmas falhas silenciosas. As regras são rígidas porque o motor interpreta o markdown literalmente: quebre a convenção e ele ignora você sem avisar.'),
      ],
      rules: [
        {
          number: '01',
          body: [
            code('### Requirement: <name>'),
            text(' com '),
            emphasis('exatamente três cerquilhas'),
            text('. Declara o que o sistema faz, não como.'),
          ],
        },
        {
          number: '02',
          body: [
            code('#### Scenario: <name>'),
            text(' com '),
            emphasis('exatamente quatro cerquilhas'),
            text('.'),
          ],
          warning: 'Com três cerquilhas o parser ignora em silêncio — um erro frequente e caro.',
        },
        {
          number: '03',
          body: [
            text('Linguagem normativa RFC 2119: '),
            code('SHALL'),
            text(' e '),
            code('MUST'),
            text(' para comportamento obrigatório, '),
            code('SHOULD'),
            text(' para recomendações, '),
            code('MAY'),
            text(' para comportamento opcional. Não use '),
            code('should'),
            text(' em minúsculas nem verbos ambíguos.'),
          ],
        },
        {
          number: '04',
          body: [
            text('Todo requisito precisa de '),
            emphasis('pelo menos um cenário'),
            text('. Sem cenários não há como saber se o comportamento se mantém, e '),
            code('openspec validate'),
            text(' falha.'),
          ],
        },
        {
          number: '05',
          body: [
            text('Os cenários são escritos com '),
            code('WHEN'),
            text(' e '),
            code('THEN'),
            text(', opcionalmente precedidos por '),
            code('GIVEN'),
            text('. Idealmente cada cenário mapeia um a um para um teste.'),
          ],
        },
        {
          number: '06',
          body: [
            emphasis('Sem detalhe de implementação'),
            text(': nada de nomes de classes, bibliotecas ou tabelas SQL em uma spec. Isso pertence a '),
            code('design.md'),
            text(' ou a '),
            code('tasks.md'),
            text('.'),
          ],
        },
      ],
    },
  },
  cheatsheet: {
    title: 'Cheatsheet · “Quero fazer X, o que uso?”',
    subtitle: 'A decisão rápida.',
    items: [
      {
        when: [text('Começar do zero em um projeto')],
        note: [text('Uma vez por repositório. Cria '), code('openspec/'), text(' e a integração com seu agente.')],
        command: { kind: 'phase', phaseId: 'init' },
      },
      {
        when: [text('Sei o que quero, abrir a mudança inteira')],
        note: [text('Gera proposal, specs, design e tasks em uma única etapa.')],
        command: { kind: 'phase', phaseId: 'propose' },
      },
      {
        when: [text('Ainda não sei, deixe-me pensar')],
        note: [text('Somente leitura por padrão; nada vai para o disco até você confirmar uma captura.')],
        command: { kind: 'phase', phaseId: 'explore' },
      },
      {
        when: [text('Implementar')],
        note: [text('Percorre '), code('tasks.md'), text(' marcando '), code('[x]'), text('. Interrompível e retomável.')],
        command: { kind: 'phase', phaseId: 'apply' },
      },
      {
        when: [text('Auditar antes de fechar')],
        note: [text('Perfil custom. Reporta completude, correção e coerência sem bloquear archive.')],
        command: { kind: 'phase', phaseId: 'verify' },
      },
      {
        when: [text('Revisar o plano no meio da mudança')],
        note: [text('Atualiza os artefatos de planejamento e os mantém coerentes.')],
        command: { kind: 'phase', phaseId: 'update-change' },
      },
      {
        when: [text('Atualizar as specs sem fechar a mudança')],
        note: [text('Mescla os deltas e deixa a mudança ativa.')],
        command: { kind: 'phase', phaseId: 'sync' },
      },
      {
        when: [text('Fechar o ciclo')],
        note: [text('Mescla os deltas em '), code('specs/'), text(' e move a pasta para '), code('archive/'), text('.')],
        command: { kind: 'phase', phaseId: 'archive' },
      },
      {
        when: [text('Quais mudanças estão abertas?')],
        note: [text('Para uma auditoria rápida, ou para scripts com '), code('--json'), text('.')],
        command: { kind: 'cli', commandId: 'list' },
      },
      {
        when: [text('O que falta nesta mudança?')],
        note: [text('Estados dos artefatos: done, ready ou blocked.')],
        command: { kind: 'cli', commandId: 'status' },
      },
      {
        when: [text('Validar mudanças e specs')],
        note: [text('Verifica as regras rígidas de formato de specs e deltas.')],
        command: { kind: 'cli', commandId: 'validate' },
      },
      {
        when: [text('Alternar entre os perfis core e custom')],
        note: [text('Depois regenere os arquivos das ferramentas com '), code('openspec update'), text('.')],
        command: { kind: 'cli', commandId: 'config-profile' },
      },
    ],
  },
  versionComparison: {
    title: 'OpenSpec 1.17.0 versus 2.4.2',
    subtitle: 'Comparação entre versões fixas: superfícies do fluxo, alterações da CLI e caminhos de migração.',
    regionLabel: 'Tabela de comparação de versões do OpenSpec',
    columns: {
      aspect: 'Aspecto',
      legacy: 'OpenSpec 1.17.0',
      current: 'OpenSpec 2.4.2',
    },
    workflowHeading: 'Comandos do fluxo',
    workflowNote: 'Os slash commands são arquivos de comando gerados na 1.x. Na 2.0 eles são removidos e substituídos por skills; os fluxos permanecem disponíveis como skills, enquanto a CLI terminal openspec é mantida.',
    cliHeading: 'CLI do terminal',
    cliNote: 'O OpenSpec 2.4.2 adiciona openspec preset e openspec lifecycle. Os comandos openspec experimental e openspec change list já estavam obsoletos na 1.17.0.',
    migrationHeading: 'Caminhos de agente e skills',
    migrationNote: 'No Antigravity, .agent é o caminho legado e .agents/skills é o caminho compartilhado de skills do projeto. Atualizações da 1.x usam openspec update. O OpenSpec migra ou remove arquivos gerados legados somente depois de escrever os substitutos e mantém arquivos personalizados ou editados para revisão. Na 2.4.2, openspec init escreve skills com escopo de projeto em .agents/skills; novos projetos usam skills globais por padrão.',
  },
  footer: {
    text: [text(versionLabel), text(' · dissecado, fase por fase · selecione, pressione, navegue')],
  },
});
