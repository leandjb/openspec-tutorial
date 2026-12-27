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

export const IT_CONTENT: GuideContent = deepFreeze({
  meta: {
    documentTitle: 'OpenSpec · il flusso di lavoro, sezionato',
    description:
      'Una guida fase per fase al flusso di lavoro spec-driven di OpenSpec 1.17.0: a quale domanda risponde ogni fase, cosa attiva e cosa lascia su disco.',
    htmlLang: 'it',
  },
  versionLabel,
  accessibility: {
    skipToContent: 'Salta alla guida',
    profileControls: 'Profilo del flusso di lavoro',
    phaseControls: 'Fasi del flusso di lavoro',
    phaseDetail: 'Dettaglio della fase selezionata',
    fileTree: 'File del progetto dopo la fase selezionata',
    commandTable: 'Tabella dei nomi dei comandi',
  },
  localeSwitcher: {
    label: 'Lingua',
  },
  header: {
    eyebrow: 'Dissezione tecnica',
    titleLines: [
      { text: 'OpenSpec', accent: 'none' },
      { text: 'il flusso di lavoro,', accent: 'primary' },
      { text: 'sezionato.', accent: 'secondary' },
    ],
    lede: [
      text('OpenSpec è un sistema '),
      emphasis('spec-driven'),
      text(' per concordare cosa costruire prima di toccare il codice. Include una CLI ('),
      code('openspec'),
      text(') e un insieme di comandi slash ('),
      code('/opsx:*'),
      text(') che orchestrano il tuo agente. Questa è '),
      emphasis('ogni fase del ciclo, una per una'),
      text(': a quale domanda risponde, cosa attiva e cosa lascia su disco. Seleziona un nodo per ispezionarlo.'),
    ],
  },
  profiles: {
    label: 'Profilo',
    options: {
      core: { hint: 'i comandi essenziali del flusso di lavoro' },
      custom: { hint: 'il flusso esteso, incluso verify' },
    },
  },
  commandNaming: {
    title: 'Nomi dei comandi per strumento',
    body: [
      text('Il nome canonico di un comando di flusso è la sua forma '),
      code('/opsx:*'),
      text('. Ogni strumento riceve lo stesso flusso tramite una superficie diversa: un file di comando, una voce di libreria di prompt o una skill. I dati delle fasi qui sotto derivano dalla definizione del flusso, così le forme restano in un unico punto invece di essere hardcoded per strumento.'),
    ],
    columns: {
      phase: 'Fase',
      canonical: 'Canonico',
      surfaces: {
        'command-file': 'File di comando',
        'prompt-library': 'Libreria di prompt',
        skill: 'Skill',
      },
    },
    unavailable: '—',
  },
  flow: {
    title: 'Il ciclo',
    subtitle: [
      text('Ogni riquadro è una fase con la domanda a cui risponde. Le fasi contrassegnate come '),
      emphasis('opt'),
      text(' sono opzionali. Spostati tra loro con le scorciatoie da tastiera qui sotto.'),
    ],
    optionalBadge: 'opt',
    keyHints: [
      { keys: ['←', '→'], label: 'navigare' },
      { keys: ['1', '9'], label: 'saltare a una fase' },
      { keys: ['P'], label: 'cambiare profilo' },
    ],
  },
  detail: {
    metaLabels: {
      command: 'Comando slash',
      cli: 'CLI',
      kind: 'Tipo',
      optional: 'opzionale',
      required: 'obbligatorio',
      unavailable: '—',
    },
    doesLabel: 'Fa',
    doesNotLabel: 'Non fa',
    phases: {
      init: phaseContent(
        'Inizializzazione',
        'Dove vivo e con chi parlo?',
        [
          text('Prepara il progetto: la struttura base di OpenSpec su disco e l’integrazione con il tuo agente IA. È la prima cosa che esegui, '),
          emphasis('una sola volta per repository'),
          text('.'),
        ],
        [
          [
            text('Crea '),
            code('openspec/'),
            text(' con '),
            code('specs/'),
            text(', '),
            code('changes/archive/'),
            text(' e '),
            code('config.yaml'),
          ],
          [
            text('Genera i comandi e le skill di flusso per gli strumenti che selezioni, per esempio '),
            code('.agents/skills/openspec-*/'),
          ],
          [text('Crea la configurazione globale dell’utente la prima volta che lo esegui')],
          [text('Pulisce i file legacy quando li trova')],
        ],
        [
          [text('Non crea cambiamenti né spec; non c’è ancora nulla da documentare')],
          [text('Non tocca il codice sorgente della tua applicazione')],
          [text('Non installa le dipendenze del tuo progetto')],
        ],
      ),
      explore: phaseContent(
        'Esplorazione',
        'Capisco il problema?',
        [
          text('Indagine libera con il tuo agente prima di impegnarti in un cambiamento. L’esplorazione è '),
          emphasis('in sola lettura per impostazione predefinita'),
          text(': legge e ragiona, e cattura artefatti di pianificazione solo quando lo confermi esplicitamente.'),
        ],
        [
          [text('Legge e cerca nel codice reale')],
          [text('Confronta approcci prima di impegnarti su uno')],
          [text('Affina il perimetro così sai quale cambiamento aprire')],
          [text('Cattura artefatti di pianificazione solo dopo la tua conferma esplicita')],
          [
            text('Passa il controllo a '),
            code('/opsx:propose'),
            text(' quando il perimetro è chiaro'),
          ],
        ],
        [
          [text('Non scrive codice applicativo')],
          [text('Non crea artefatti di pianificazione senza conferma')],
          [text('Non è obbligatoria: vai direttamente a propose quando sai già cosa vuoi')],
        ],
      ),
      propose: phaseContent(
        'Proporre un cambiamento',
        'Perché, cosa e per chi?',
        [
          text('Crea la directory del cambiamento e genera '),
          emphasis('tutti gli artefatti di pianificazione'),
          text(' — proposal, spec, design e tasks — iterando con il tuo agente. Quando finisce, il cambiamento è pronto per essere implementato.'),
        ],
        [
          [
            text('Esegue '),
            code('openspec new change "<name>"'),
            text(' per creare '),
            code('.openspec.yaml'),
          ],
          [
            text('Itera su '),
            code('openspec status'),
            text(' e '),
            code('openspec instructions'),
          ],
          [
            text('Genera '),
            code('proposal.md'),
            text(': perché, cosa cambia, capacità, impatto'),
          ],
          [text('Genera la spec delta in '), code('specs/<domain>/spec.md')],
          [text('Genera '), code('design.md'), text(' con le decisioni tecniche')],
          [
            text('Genera '),
            code('tasks.md'),
            text(' come checklist '),
            code('- [ ] X.Y'),
          ],
        ],
        [
          [text('Non implementa ancora nulla; quello è apply')],
          [text('Non tocca le spec principali in '), code('openspec/specs/')],
          [text('Non archivia né sincronizza')],
        ],
      ),
      apply: phaseContent(
        'Implementazione',
        'È davvero fatto?',
        [
          text('Il comando che scrive codice. Legge '),
          code('tasks.md'),
          text(', trova le attività aperte '),
          code('- [ ]'),
          text(', le implementa una per una con le spec e il design come contesto, e le segna come '),
          code('- [x]'),
          text('. È '),
          emphasis('interrompibile e riprendibile'),
          text('.'),
        ],
        [
          [
            text('Legge '),
            code('tasks.md'),
            text(', '),
            code('specs/**'),
            text(' e '),
            code('design.md'),
            text(' del cambiamento'),
          ],
          [
            text('Scrive e modifica file del progetto come '),
            code('src/components/ThemeToggle.astro'),
            text(' e '),
            code('src/lib/theme.ts'),
          ],
          [text('Segna '), code('- [x] X.Y'), text(' man mano che completa ogni attività')],
          [text('Si ferma e chiede quando incontra un blocco')],
        ],
        [
          [text('Non forza un ordine quando non è dichiarata alcuna dipendenza')],
          [text('Non segna attività che non ha svolto')],
          [text('Non archivia né sincronizza le spec principali')],
        ],
      ),
      verify: phaseContent(
        'Verifica',
        'Fa quello che ho promesso?',
        [
          text('Un audit che non cambia nulla. Confronta il codice reale con gli artefatti lungo tre dimensioni: '),
          emphasis('completezza'),
          text(', '),
          emphasis('correttezza'),
          text(' e '),
          emphasis('coerenza'),
          text('. Riporta i risultati e '),
          emphasis('non blocca archive'),
          text('.'),
        ],
        [
          [
            text('Esamina '),
            code('tasks.md'),
            text(', le spec e il codice'),
          ],
          [text('Segnala lacune: requisiti senza codice, scenari senza test')],
          [text('Rileva scostamenti tra le decisioni di design e il codice')],
          [text('Si conclude con un riepilogo di prontezza per archive')],
        ],
        [
          [text('Non modifica codice né artefatti')],
          [text('Non archivia; si limita a fare audit')],
          [text('Non ti impedisce di chiudere il cambiamento con avvisi')],
        ],
      ),
      'update-change': phaseContent(
        'Aggiornare il piano',
        'Il piano corrisponde ancora alla realtà?',
        [
          text('Rivede gli artefatti di pianificazione di un cambiamento attivo e li mantiene coerenti tra loro. Usalo quando l’implementazione rivela un problema di design, o quando incorpori una nuova decisione nel piano prima di continuare.'),
        ],
        [
          [
            text('Rivede '),
            code('proposal.md'),
            text(', le spec delta, '),
            code('design.md'),
            text(' e '),
            code('tasks.md'),
          ],
          [text('Mantiene gli artefatti coerenti tra loro')],
          [text('Lascia il cambiamento attivo e implementabile')],
        ],
        [
          [text('Non scrive codice applicativo')],
          [text('Non tocca le spec principali in '), code('openspec/specs/')],
          [text('Non archivia il cambiamento')],
        ],
      ),
      sync: phaseContent(
        'Sincronizzare i delta',
        'Aggiorno le spec senza chiudere il cambiamento?',
        [
          text('Unisce i delta di un cambiamento nelle spec principali '),
          emphasis('senza archiviare il cambiamento'),
          text('. Utile per cambiamenti di lunga durata, o quando un cambiamento parallelo deve partire da spec aggiornate.'),
        ],
        [
          [
            text('Applica '),
            code('ADDED'),
            text(', '),
            code('MODIFIED'),
            text(', '),
            code('REMOVED'),
            text(' e '),
            code('RENAMED'),
            text(' a '),
            code('openspec/specs/<domain>/spec.md'),
          ],
          [text('Crea la spec principale quando il dominio è nuovo')],
          [text('Mantiene il cambiamento attivo invece di spostarlo nell’archivio')],
        ],
        [
          [text('Non chiude il cambiamento né sposta cartelle')],
          [text('Non è obbligatorio prima di archive; anche archive esegue la fusione')],
          [text('Non annulla una sincronizzazione precedente')],
        ],
      ),
      archive: phaseContent(
        'Archiviare',
        'Chiudo il ciclo e aggiorno la verità?',
        [
          text('La fine del ciclo. Convalida il cambiamento, unisce i delta nelle spec principali e sposta la cartella in '),
          code('changes/archive/<date>-<name>/'),
          text('. Da qui in poi, le spec descrivono il comportamento attuale del sistema.'),
        ],
        [
          [text('Convalida il cambiamento a meno che tu non salti la convalida')],
          [text('Chiede conferma a meno che tu non passi '), code('-y')],
          [text('Unisce i delta: ADDED aggiunge, MODIFIED sostituisce, REMOVED elimina, RENAMED rinomina')],
          [
            text('Sposta '),
            code('openspec/changes/<name>/'),
            text(' nella cartella di archivio datata'),
          ],
        ],
        [
          [text('Non implementa nulla; quello era apply')],
          [text('Non è automaticamente reversibile; usa il controllo di versione per annullarlo')],
          [
            text('Non blocca per attività '),
            code('- [ ]'),
            text(' aperte; avvisa invece'),
          ],
        ],
      ),
    },
  },
  tree: {
    title: 'openspec/ dopo questa fase',
    legend: {
      unchanged: 'invariato',
      new: 'nuovo',
      modified: 'modificato',
      moved: 'spostato',
      directory: 'directory',
    },
    comments: {
      'initialization.tool-directory': 'directory dello strumento',
      'initialization.generated-skills': 'skill generate',
      'initialization.existing-source': 'il tuo codice esistente',
      'proposal.delta-spec': 'delta',
      'application.task-progress': 'attività segnate [x]',
      'synchronization.delta-merge': 'unito dai delta',
      'synchronization.change-stays-active': 'ancora attivo',
      'archival.main-specs-updated': 'spec principali aggiornate',
      'archival.illustrative-date': 'data illustrativa',
      'archival.feature-implemented': 'la tua feature, implementata',
    },
    emptyLabels: {
      'initialization.specs-empty': 'vuoto all’inizio',
      'initialization.archive-empty': 'vuoto',
      'proposal.specs-empty': 'ancora vuoto fino ad archive',
      'planning-update.specs-empty': 'ancora vuoto',
      'application.specs-empty': 'ancora vuoto',
    },
  },
  routes: {
    title: 'I percorsi completi nel ciclo',
    subtitle: [
      text('Questi sono i percorsi canonici. Scegli in base a quanto controllo vuoi su ogni artefatto e quanto è già chiaro il perimetro.'),
    ],
    items: {
      fast: {
        title: 'Percorso rapido',
        when: [text('Sai cosa vuoi. L’impostazione predefinita consigliata quando inizi.')],
        note: [
          emphasis('Costo:'),
          text(' tre comandi. '),
          code('propose'),
          text(' genera proposal, spec, design e tasks in un unico passaggio; poi implementi e chiudi.'),
        ],
      },
      exploratory: {
        title: 'Percorso esplorativo',
        when: [text('Non sai ancora cosa costruire. Indaga prima di impegnarti in un cambiamento.')],
        note: [
          emphasis('Nota:'),
          text(' '),
          code('explore'),
          text(' è in sola lettura per impostazione predefinita, quindi nulla arriva su disco finché non confermi una cattura.'),
        ],
      },
      verified: {
        title: 'Percorso verificato',
        when: [text('Vuoi un audit prima di chiudere. Disponibile nel profilo custom.')],
        note: [
          emphasis('Costo:'),
          text(' quattro comandi. '),
          code('verify'),
          text(' segnala lacune e scostamenti senza cambiare nulla, e non blocca archive.'),
        ],
      },
      'long-running': {
        title: 'Percorso di lunga durata',
        when: [text('Il cambiamento copre più sessioni, oppure un cambiamento parallelo ha bisogno di spec aggiornate.')],
        note: [
          emphasis('Costo:'),
          text(' cinque comandi. '),
          code('update-change'),
          text(' rivede il piano e '),
          code('sync'),
          text(' unisce i delta senza chiudere il cambiamento.'),
        ],
      },
    },
  },
  inventory: {
    title: 'I file, uno per uno',
    subtitle: [text('Cosa c’è su disco, quale comando lo crea e quale comando lo modifica.')],
    columns: {
      path: 'File',
      purpose: 'A cosa serve',
      generated: 'Generato da',
      modified: 'Modificato da',
    },
    origins: {
      manual: 'tu, a mano',
      none: 'mai',
    },
    entries: {
      'project-config': {
        purpose: [
          emphasis('Configurazione del progetto.'),
          text(' Schema predefinito, contesto iniettato nell’agente e regole per artefatto.'),
        ],
      },
      'main-spec': {
        purpose: [
          emphasis('Fonte di verità.'),
          text(' Il comportamento attuale del sistema in un dominio, come requisiti e scenari.'),
        ],
      },
      'change-metadata': {
        purpose: [
          emphasis('Metadati del cambiamento.'),
          text(' Quale schema usa il cambiamento e quando è stato creato. '),
          code('openspec status'),
          text(' li legge per risolvere gli artefatti.'),
        ],
      },
      proposal: {
        purpose: [
          emphasis('Il perché.'),
          text(' Intento, cosa cambia, capacità interessate e impatto, senza dettagli di implementazione.'),
        ],
      },
      'delta-spec': {
        purpose: [
          emphasis('Spec delta.'),
          text(' Cosa cambia in una spec esistente, senza ripetere l’intero dominio. Si unisce alla spec principale in fase di archivio.'),
        ],
      },
      design: {
        purpose: [
          emphasis('Il come.'),
          text(' Decisioni tecniche, alternative considerate e rischi. Saltalo quando il cambiamento è banale.'),
        ],
      },
      tasks: {
        purpose: [
          emphasis('La checklist.'),
          text(' L’elenco di attività '),
          code('- [ ] X.Y'),
          text(' che traccia l’avanzamento reale.'),
        ],
      },
      'archive-folder': {
        purpose: [
          emphasis('Storia immutabile.'),
          text(' Il cambiamento dopo l’archiviazione, con i suoi artefatti originali conservati per l’audit.'),
        ],
      },
      'tool-integration': {
        purpose: [
          emphasis('Integrazione con gli strumenti.'),
          text(' Le skill e i comandi che orchestrano il flusso. Non modificarli a mano; vengono rigenerati.'),
        ],
      },
      'user-config': {
        purpose: [
          emphasis('Configurazione globale dell’utente.'),
          text(' Profilo di flusso e preferenze di consegna. Vive nella tua home directory, non nel repository.'),
        ],
      },
    },
  },
  specs: {
    title: 'Cos’è davvero una spec',
    subtitle: [
      text('Una spec è un '),
      emphasis('contratto di comportamento'),
      text(': ciò che il sistema deve fare, non come. OpenSpec mantiene due forme dello stesso documento. Non confonderle.'),
    ],
    main: {
      title: 'La spec principale',
      path: 'openspec/specs/<domain>/spec.md',
      description: [
        text('La '),
        emphasis('fonte di verità'),
        text(', una per dominio funzionale. Descrive ciò che il sistema fa '),
        emphasis('oggi'),
        text(', al presente. Vive fuori da qualsiasi cambiamento e non viene mai modificata a mano: cambia solo quando '),
        code('archive'),
        text(' o '),
        code('sync'),
        text(' unisce un delta in essa. Quando un dominio compare per la prima volta in un cambiamento, la sua spec principale viene '),
        emphasis('creata'),
        text(' in fase di archivio, non prima.'),
      ],
      sample: {
        filename: 'openspec/specs/auth/spec.md',
        language: 'Markdown',
        lines: MAIN_SPEC_SAMPLE,
      },
    },
    delta: {
      title: 'La spec delta',
      path: 'openspec/changes/<name>/specs/<domain>/spec.md',
      description: [
        text('Vive '),
        emphasis('dentro'),
        text(' un cambiamento attivo e non ripete l’intera spec: indica solo cosa cambia. È questo che rende OpenSpec utilizzabile su codice esistente. Senza delta, ogni proposta riscriverebbe un intero dominio e ogni cambiamento parallelo andrebbe in conflitto. Un delta usa una o più di queste quattro sezioni a livello '),
        code('##'),
        text(':'),
      ],
      operations: {
        ADDED: {
          heading: '## ADDED Requirements',
          title: 'Nuovo comportamento',
          description: [
            text('Requisiti che non esistevano. In fase di archivio vengono aggiunti alla spec principale del dominio.'),
          ],
        },
        MODIFIED: {
          heading: '## MODIFIED Requirements',
          title: 'Comportamento modificato',
          description: [
            text('Requisiti esistenti che cambiano, come un timeout più breve o una nuova policy.'),
          ],
          warning: [
            emphasis('Incolla il blocco completo'),
            text(' — l’intestazione del requisito e ogni scenario, inclusi quelli che non cambiano. Archive sostituisce l’intero blocco; se copi solo la parte modificata, perdi gli altri scenari.'),
          ],
        },
        REMOVED: {
          heading: '## REMOVED Requirements',
          title: 'Comportamento obsoleto',
          description: [
            text('Requisiti che vengono rimossi. Includi '),
            code('Reason'),
            text(' e '),
            code('Migration'),
            text(' così i consumatori sanno cosa fare. In fase di archivio il requisito viene eliminato.'),
          ],
        },
        RENAMED: {
          heading: '## RENAMED Requirements',
          title: 'Rinomina',
          description: [
            text('Usa la forma '),
            code('FROM: ... → TO: ...'),
            text('. In fase di archivio la voce esistente viene rinominata senza toccarne il contenuto.'),
          ],
        },
      },
    },
    merge: {
      label: 'Cosa succede in fase di archivio — la fusione',
      rows: {
        ADDED: [emphasis('Aggiunto'), text(' alla spec principale del dominio, così com’è.')],
        MODIFIED: [
          emphasis('Sostituisce'),
          text(' l’intero blocco del requisito, motivo per cui incolli il blocco completo.'),
        ],
        REMOVED: [
          emphasis('Eliminato'),
          text(' dalla spec principale. Reason e Migration restano nella cartella archiviata del cambiamento.'),
        ],
        RENAMED: [
          emphasis('Rinomina'),
          text(' la voce esistente. Il contenuto del requisito viene preservato.'),
        ],
      },
    },
    format: {
      title: 'Anatomia condivisa',
      description: [
        text('Entrambe le forme seguono lo '),
        emphasis('stesso formato'),
        text(' e condividono gli stessi fallimenti silenziosi. Le regole sono rigide perché il motore analizza il markdown in modo letterale: infrangi la convenzione e ti ignora senza avvisare.'),
      ],
      rules: [
        {
          number: '01',
          body: [
            code('### Requirement: <name>'),
            text(' con '),
            emphasis('esattamente tre cancelletto'),
            text('. Indica ciò che il sistema fa, non come.'),
          ],
        },
        {
          number: '02',
          body: [
            code('#### Scenario: <name>'),
            text(' con '),
            emphasis('esattamente quattro cancelletto'),
            text('.'),
          ],
          warning: 'Con tre cancelletto il parser lo ignora in silenzio — un errore frequente e costoso.',
        },
        {
          number: '03',
          body: [
            text('Linguaggio normativo RFC 2119: '),
            code('SHALL'),
            text(' e '),
            code('MUST'),
            text(' per comportamento obbligatorio, '),
            code('SHOULD'),
            text(' per raccomandazioni, '),
            code('MAY'),
            text(' per comportamento opzionale. Non usare '),
            code('should'),
            text(' in minuscolo né verbi ambigui.'),
          ],
        },
        {
          number: '04',
          body: [
            text('Ogni requisito ha bisogno di '),
            emphasis('almeno uno scenario'),
            text('. Senza scenari non c’è modo di sapere se il comportamento regge, e '),
            code('openspec validate'),
            text(' fallisce.'),
          ],
        },
        {
          number: '05',
          body: [
            text('Gli scenari si scrivono con '),
            code('WHEN'),
            text(' e '),
            code('THEN'),
            text(', facoltativamente preceduti da '),
            code('GIVEN'),
            text('. Idealmente ogni scenario corrisponde uno a uno a un test.'),
          ],
        },
        {
          number: '06',
          body: [
            emphasis('Nessun dettaglio di implementazione'),
            text(': niente nomi di classi, librerie o tabelle SQL in una spec. Questo appartiene a '),
            code('design.md'),
            text(' o a '),
            code('tasks.md'),
            text('.'),
          ],
        },
      ],
    },
  },
  cheatsheet: {
    title: 'Cheatsheet · “Voglio fare X, cosa uso?”',
    subtitle: 'La decisione rapida.',
    items: [
      {
        when: [text('Partire da zero in un progetto')],
        note: [text('Una volta per repository. Crea '), code('openspec/'), text(' e l’integrazione con il tuo agente.')],
        command: { kind: 'phase', phaseId: 'init' },
      },
      {
        when: [text('So cosa voglio, aprire l’intero cambiamento')],
        note: [text('Genera proposal, spec, design e tasks in un solo passaggio.')],
        command: { kind: 'phase', phaseId: 'propose' },
      },
      {
        when: [text('Non lo so ancora, fammi pensare')],
        note: [text('Sola lettura per impostazione predefinita; nulla arriva su disco finché non confermi una cattura.')],
        command: { kind: 'phase', phaseId: 'explore' },
      },
      {
        when: [text('Implementarlo')],
        note: [text('Scorre '), code('tasks.md'), text(' segnando '), code('[x]'), text('. Interrompibile e riprendibile.')],
        command: { kind: 'phase', phaseId: 'apply' },
      },
      {
        when: [text('Fare audit prima di chiudere')],
        note: [text('Profilo custom. Segnala completezza, correttezza e coerenza senza bloccare archive.')],
        command: { kind: 'phase', phaseId: 'verify' },
      },
      {
        when: [text('Rivedere il piano a metà del cambiamento')],
        note: [text('Aggiorna gli artefatti di pianificazione e li mantiene coerenti.')],
        command: { kind: 'phase', phaseId: 'update-change' },
      },
      {
        when: [text('Aggiornare le spec senza chiudere il cambiamento')],
        note: [text('Unisce i delta e lascia il cambiamento attivo.')],
        command: { kind: 'phase', phaseId: 'sync' },
      },
      {
        when: [text('Chiudere il ciclo')],
        note: [text('Unisce i delta in '), code('specs/'), text(' e sposta la cartella in '), code('archive/'), text('.')],
        command: { kind: 'phase', phaseId: 'archive' },
      },
      {
        when: [text('Quali cambiamenti sono aperti?')],
        note: [text('Per un audit rapido, o per script con '), code('--json'), text('.')],
        command: { kind: 'cli', commandId: 'list' },
      },
      {
        when: [text('Cosa manca in questo cambiamento?')],
        note: [text('Stati degli artefatti: done, ready o blocked.')],
        command: { kind: 'cli', commandId: 'status' },
      },
      {
        when: [text('Convalidare cambiamenti e spec')],
        note: [text('Controlla le regole rigide di formato di spec e delta.')],
        command: { kind: 'cli', commandId: 'validate' },
      },
      {
        when: [text('Passare tra i profili core e custom')],
        note: [text('Poi rigenera i file degli strumenti con '), code('openspec update'), text('.')],
        command: { kind: 'cli', commandId: 'config-profile' },
      },
    ],
  },
  versionComparison: {
    title: 'OpenSpec 1.17.0 contro 2.4.2',
    subtitle: 'Confronto tra versioni fisse: superfici del flusso, modifiche alla CLI e percorsi di migrazione.',
    regionLabel: 'Tabella di confronto delle versioni OpenSpec',
    columns: {
      aspect: 'Aspetto',
      legacy: 'OpenSpec 1.17.0',
      current: 'OpenSpec 2.4.2',
    },
    workflowHeading: 'Comandi del flusso',
    workflowNote: 'Gli slash command sono file di comando generati nella 1.x. Nella 2.0 vengono rimossi e sostituiti da skill; i flussi restano disponibili come skill, mentre la CLI terminale openspec viene mantenuta.',
    cliHeading: 'CLI del terminale',
    cliNote: 'OpenSpec 2.4.2 aggiunge openspec preset e openspec lifecycle. I comandi openspec experimental e openspec change list erano già deprecati nella 1.17.0.',
    migrationHeading: 'Percorsi di agent e skill',
    migrationNote: 'Per Antigravity, .agent è il percorso legacy e .agents/skills è il percorso condiviso delle skill di progetto. Gli aggiornamenti dalla 1.x usano openspec update. OpenSpec migra o rimuove i file legacy generati solo dopo aver scritto i sostituti e conserva per la revisione i file personalizzati o modificati. Nella 2.4.2, openspec init scrive le skill con ambito progetto in .agents/skills; i nuovi progetti usano per impostazione predefinita le skill globali.',
  },
  footer: {
    text: [text(versionLabel), text(' · sezionato, fase per fase · seleziona, premi, naviga')],
  },
});
