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

export const ES_CONTENT: GuideContent = deepFreeze({
  meta: {
    documentTitle: 'OpenSpec · el flujo de trabajo, diseccionado',
    description:
      'Una guía fase por fase del flujo de trabajo spec-driven de OpenSpec 1.17.0: qué pregunta responde cada fase, qué desencadena y qué deja en disco.',
    htmlLang: 'es',
  },
  versionLabel,
  accessibility: {
    skipToContent: 'Saltar a la guía',
    profileControls: 'Perfil de flujo de trabajo',
    phaseControls: 'Fases del flujo de trabajo',
    phaseDetail: 'Detalle de la fase seleccionada',
    fileTree: 'Archivos del proyecto después de la fase seleccionada',
    commandTable: 'Tabla de nombres de comandos',
  },
  localeSwitcher: {
    label: 'Idioma',
  },
  header: {
    eyebrow: 'Disección técnica',
    titleLines: [
      { text: 'OpenSpec', accent: 'none' },
      { text: 'el flujo de trabajo,', accent: 'primary' },
      { text: 'diseccionado.', accent: 'secondary' },
    ],
    lede: [
      text('OpenSpec es un sistema '),
      emphasis('spec-driven'),
      text(' para acordar qué construir antes de tocar código. Incluye una CLI ('),
      code('openspec'),
      text(') y un conjunto de comandos slash ('),
      code('/opsx:*'),
      text(') que orquestan a tu agente. Esta es '),
      emphasis('cada fase del ciclo, una por una'),
      text(': qué pregunta responde, qué desencadena y qué deja en disco. Selecciona un nodo para inspeccionarlo.'),
    ],
  },
  profiles: {
    label: 'Perfil',
    options: {
      core: { hint: 'los comandos esenciales del flujo de trabajo' },
      custom: { hint: 'el flujo ampliado, incluido verify' },
    },
  },
  commandNaming: {
    title: 'Nombres de comandos por herramienta',
    body: [
      text('El nombre canónico de un comando de flujo de trabajo es su forma '),
      code('/opsx:*'),
      text('. Cada herramienta recibe el mismo flujo bajo una superficie distinta: un archivo de comando, una entrada de biblioteca de prompts o una skill. Los datos de fase de abajo vienen de la definición del flujo, así que las formas se mantienen en un solo lugar en vez de estar hardcodeadas por herramienta.'),
    ],
    columns: {
      phase: 'Fase',
      canonical: 'Canónico',
      surfaces: {
        'command-file': 'Archivo de comando',
        'prompt-library': 'Biblioteca de prompts',
        skill: 'Skill',
      },
    },
    unavailable: '—',
  },
  flow: {
    title: 'El ciclo',
    subtitle: [
      text('Cada recuadro es una fase con la pregunta que responde. Las fases marcadas como '),
      emphasis('opt'),
      text(' son opcionales. Muévete por ellas con los atajos de teclado de abajo.'),
    ],
    optionalBadge: 'opt',
    keyHints: [
      { keys: ['←', '→'], label: 'navegar' },
      { keys: ['1', '9'], label: 'saltar a una fase' },
      { keys: ['P'], label: 'cambiar perfil' },
    ],
  },
  detail: {
    metaLabels: {
      command: 'Comando slash',
      cli: 'CLI',
      kind: 'Tipo',
      optional: 'opcional',
      required: 'obligatorio',
      unavailable: '—',
    },
    doesLabel: 'Hace',
    doesNotLabel: 'No hace',
    phases: {
      init: phaseContent(
        'Inicialización',
        '¿Dónde vivo y con quién hablo?',
        [
          text('Prepara el proyecto: la estructura base de OpenSpec en disco y la integración con tu agente de IA. Es lo primero que ejecutas, '),
          emphasis('una sola vez por repositorio'),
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
            text(' y '),
            code('config.yaml'),
          ],
          [
            text('Genera los comandos y skills de flujo para las herramientas que seleccionas, por ejemplo '),
            code('.agents/skills/openspec-*/'),
          ],
          [text('Crea la configuración global del usuario la primera vez que lo ejecutas')],
          [text('Limpia archivos heredados cuando los encuentra')],
        ],
        [
          [text('No crea cambios ni specs; todavía no hay nada que documentar')],
          [text('No toca el código fuente de tu aplicación')],
          [text('No instala las dependencias de tu proyecto')],
        ],
      ),
      explore: phaseContent(
        'Exploración',
        '¿Entiendo el problema?',
        [
          text('Investigación libre con tu agente antes de comprometerte con un cambio. La exploración es '),
          emphasis('de solo lectura por defecto'),
          text(': lee y razona, y solo captura artefactos de planificación cuando lo confirmas explícitamente.'),
        ],
        [
          [text('Lee y busca en el código real')],
          [text('Compara enfoques antes de comprometerte con uno')],
          [text('Afina el alcance para saber qué cambio abrir')],
          [text('Captura artefactos de planificación solo tras tu confirmación explícita')],
          [
            text('Pasa el control a '),
            code('/opsx:propose'),
            text(' cuando el alcance está claro'),
          ],
        ],
        [
          [text('No escribe código de aplicación')],
          [text('No crea artefactos de planificación sin confirmación')],
          [text('No es obligatoria: ve directo a propose cuando ya sabes lo que quieres')],
        ],
      ),
      propose: phaseContent(
        'Proponer un cambio',
        '¿Por qué, qué y para quién?',
        [
          text('Crea el directorio del cambio y genera '),
          emphasis('todos los artefactos de planificación'),
          text(' — proposal, specs, design y tasks — iterando con tu agente. Cuando termina, el cambio está listo para implementarse.'),
        ],
        [
          [
            text('Ejecuta '),
            code('openspec new change "<name>"'),
            text(' para crear '),
            code('.openspec.yaml'),
          ],
          [
            text('Itera sobre '),
            code('openspec status'),
            text(' y '),
            code('openspec instructions'),
          ],
          [
            text('Genera '),
            code('proposal.md'),
            text(': por qué, qué cambia, capacidades, impacto'),
          ],
          [text('Genera la spec delta en '), code('specs/<domain>/spec.md')],
          [text('Genera '), code('design.md'), text(' con las decisiones técnicas')],
          [
            text('Genera '),
            code('tasks.md'),
            text(' como una checklist '),
            code('- [ ] X.Y'),
          ],
        ],
        [
          [text('No implementa nada todavía; eso es apply')],
          [text('No toca las specs principales en '), code('openspec/specs/')],
          [text('No archiva ni sincroniza')],
        ],
      ),
      apply: phaseContent(
        'Implementación',
        '¿Está realmente hecho?',
        [
          text('El comando que escribe código. Lee '),
          code('tasks.md'),
          text(', encuentra las tareas abiertas '),
          code('- [ ]'),
          text(', las implementa una por una con las specs y el design como contexto, y las marca como '),
          code('- [x]'),
          text('. Es '),
          emphasis('interrumpible y reanudable'),
          text('.'),
        ],
        [
          [
            text('Lee '),
            code('tasks.md'),
            text(', '),
            code('specs/**'),
            text(' y '),
            code('design.md'),
            text(' del cambio'),
          ],
          [
            text('Escribe y edita archivos del proyecto como '),
            code('src/components/ThemeToggle.astro'),
            text(' y '),
            code('src/lib/theme.ts'),
          ],
          [text('Marca '), code('- [x] X.Y'), text(' a medida que completa cada tarea')],
          [text('Se detiene y pregunta cuando encuentra un bloqueo')],
        ],
        [
          [text('No fuerza un orden cuando no hay una dependencia declarada')],
          [text('No marca tareas que no ha hecho')],
          [text('No archiva ni sincroniza las specs principales')],
        ],
      ),
      verify: phaseContent(
        'Verificación',
        '¿Hace lo que prometí?',
        [
          text('Una auditoría que no cambia nada. Compara el código real con los artefactos en tres dimensiones: '),
          emphasis('completitud'),
          text(', '),
          emphasis('corrección'),
          text(' y '),
          emphasis('coherencia'),
          text('. Reporta hallazgos y '),
          emphasis('no bloquea archive'),
          text('.'),
        ],
        [
          [
            text('Recorre '),
            code('tasks.md'),
            text(', las specs y el código'),
          ],
          [text('Reporta brechas: requisitos sin código, escenarios sin tests')],
          [text('Detecta desviaciones entre las decisiones de design y el código')],
          [text('Termina con un resumen de preparación para archive')],
        ],
        [
          [text('No modifica código ni artefactos')],
          [text('No archiva; solo audita')],
          [text('No te impide cerrar el cambio con advertencias')],
        ],
      ),
      'update-change': phaseContent(
        'Actualizar el plan',
        '¿El plan sigue coincidiendo con la realidad?',
        [
          text('Revisa los artefactos de planificación de un cambio activo y los mantiene coherentes entre sí. Úsalo cuando la implementación revela un problema de diseño, o cuando incorporas una nueva decisión al plan antes de continuar.'),
        ],
        [
          [
            text('Revisa '),
            code('proposal.md'),
            text(', las specs delta, '),
            code('design.md'),
            text(' y '),
            code('tasks.md'),
          ],
          [text('Mantiene los artefactos coherentes entre sí')],
          [text('Deja el cambio activo e implementable')],
        ],
        [
          [text('No escribe código de aplicación')],
          [text('No toca las specs principales en '), code('openspec/specs/')],
          [text('No archiva el cambio')],
        ],
      ),
      sync: phaseContent(
        'Sincronizar deltas',
        '¿Pongo al día las specs sin cerrar el cambio?',
        [
          text('Fusiona los deltas de un cambio en las specs principales '),
          emphasis('sin archivar el cambio'),
          text('. Útil para cambios de larga duración, o cuando un cambio paralelo necesita partir de specs actualizadas.'),
        ],
        [
          [
            text('Aplica '),
            code('ADDED'),
            text(', '),
            code('MODIFIED'),
            text(', '),
            code('REMOVED'),
            text(' y '),
            code('RENAMED'),
            text(' a '),
            code('openspec/specs/<domain>/spec.md'),
          ],
          [text('Crea la spec principal cuando el dominio es nuevo')],
          [text('Mantiene el cambio activo en lugar de moverlo al archivo')],
        ],
        [
          [text('No cierra el cambio ni mueve carpetas')],
          [text('No es obligatorio antes de archive; archive también fusiona')],
          [text('No revierte una sincronización anterior')],
        ],
      ),
      archive: phaseContent(
        'Archivar',
        '¿Cierro el ciclo y actualizo la verdad?',
        [
          text('El final del ciclo. Valida el cambio, fusiona los deltas en las specs principales y mueve la carpeta a '),
          code('changes/archive/<date>-<name>/'),
          text('. A partir de aquí, las specs describen el comportamiento actual del sistema.'),
        ],
        [
          [text('Valida el cambio salvo que omitas la validación')],
          [text('Pide confirmación salvo que pases '), code('-y')],
          [text('Fusiona deltas: ADDED añade, MODIFIED reemplaza, REMOVED elimina, RENAMED renombra')],
          [
            text('Mueve '),
            code('openspec/changes/<name>/'),
            text(' a la carpeta de archivo con fecha'),
          ],
        ],
        [
          [text('No implementa nada; eso fue apply')],
          [text('No es automáticamente reversible; usa control de versiones para deshacerlo')],
          [
            text('No bloquea por tareas '),
            code('- [ ]'),
            text(' abiertas; avisa en su lugar'),
          ],
        ],
      ),
    },
  },
  tree: {
    title: 'openspec/ después de esta fase',
    legend: {
      unchanged: 'sin cambios',
      new: 'nuevo',
      modified: 'modificado',
      moved: 'movido',
      directory: 'directorio',
    },
    comments: {
      'initialization.tool-directory': 'directorio de herramienta',
      'initialization.generated-skills': 'skills generadas',
      'initialization.existing-source': 'tu código existente',
      'proposal.delta-spec': 'delta',
      'application.task-progress': 'tareas marcadas [x]',
      'synchronization.delta-merge': 'fusionado desde los deltas',
      'synchronization.change-stays-active': 'sigue activo',
      'archival.main-specs-updated': 'specs principales al día',
      'archival.illustrative-date': 'fecha ilustrativa',
      'archival.feature-implemented': 'tu feature, implementada',
    },
    emptyLabels: {
      'initialization.specs-empty': 'vacío al inicio',
      'initialization.archive-empty': 'vacío',
      'proposal.specs-empty': 'todavía vacío hasta archive',
      'planning-update.specs-empty': 'todavía vacío',
      'application.specs-empty': 'todavía vacío',
    },
  },
  routes: {
    title: 'Las rutas completas por el ciclo',
    subtitle: [
      text('Estos son los caminos canónicos. Elige según cuánto control quieras sobre cada artefacto y qué tan claro sea ya el alcance.'),
    ],
    items: {
      fast: {
        title: 'Ruta rápida',
        when: [text('Sabes lo que quieres. La opción por defecto recomendada cuando empiezas.')],
        note: [
          emphasis('Coste:'),
          text(' tres comandos. '),
          code('propose'),
          text(' genera proposal, specs, design y tasks en una sola pasada; luego implementas y cierras.'),
        ],
      },
      exploratory: {
        title: 'Ruta exploratoria',
        when: [text('Todavía no sabes qué construir. Investiga antes de comprometerte con un cambio.')],
        note: [
          emphasis('Nota:'),
          text(' '),
          code('explore'),
          text(' es de solo lectura por defecto, así que nada llega a disco hasta que confirmas una captura.'),
        ],
      },
      verified: {
        title: 'Ruta verificada',
        when: [text('Quieres una auditoría antes de cerrar. Disponible en el perfil custom.')],
        note: [
          emphasis('Coste:'),
          text(' cuatro comandos. '),
          code('verify'),
          text(' reporta brechas y desviaciones sin cambiar nada, y no bloquea archive.'),
        ],
      },
      'long-running': {
        title: 'Ruta de larga duración',
        when: [text('El cambio abarca varias sesiones, o un cambio paralelo necesita specs actualizadas.')],
        note: [
          emphasis('Coste:'),
          text(' cinco comandos. '),
          code('update-change'),
          text(' revisa el plan y '),
          code('sync'),
          text(' fusiona los deltas sin cerrar el cambio.'),
        ],
      },
    },
  },
  inventory: {
    title: 'Los archivos, uno por uno',
    subtitle: [text('Qué hay en disco, qué comando lo crea y qué comando lo modifica.')],
    columns: {
      path: 'Archivo',
      purpose: 'Para qué sirve',
      generated: 'Generado por',
      modified: 'Modificado por',
    },
    origins: {
      manual: 'tú, a mano',
      none: 'nunca',
    },
    entries: {
      'project-config': {
        purpose: [
          emphasis('Configuración del proyecto.'),
          text(' Esquema por defecto, contexto inyectado al agente y reglas por artefacto.'),
        ],
      },
      'main-spec': {
        purpose: [
          emphasis('Fuente de verdad.'),
          text(' El comportamiento actual del sistema en un dominio, como requisitos y escenarios.'),
        ],
      },
      'change-metadata': {
        purpose: [
          emphasis('Metadatos del cambio.'),
          text(' Qué esquema usa el cambio y cuándo se creó. '),
          code('openspec status'),
          text(' lo lee para resolver artefactos.'),
        ],
      },
      proposal: {
        purpose: [
          emphasis('El porqué.'),
          text(' Intención, qué cambia, capacidades afectadas e impacto, sin detalle de implementación.'),
        ],
      },
      'delta-spec': {
        purpose: [
          emphasis('Spec delta.'),
          text(' Qué cambia en una spec existente, sin repetir todo el dominio. Se fusiona en la spec principal al archivar.'),
        ],
      },
      design: {
        purpose: [
          emphasis('El cómo.'),
          text(' Decisiones técnicas, alternativas consideradas y riesgos. Omítelo cuando el cambio sea trivial.'),
        ],
      },
      tasks: {
        purpose: [
          emphasis('La checklist.'),
          text(' La lista de tareas '),
          code('- [ ] X.Y'),
          text(' que rastrea el progreso real.'),
        ],
      },
      'archive-folder': {
        purpose: [
          emphasis('Historial inmutable.'),
          text(' El cambio después de archivar, con sus artefactos originales preservados para auditoría.'),
        ],
      },
      'tool-integration': {
        purpose: [
          emphasis('Integración con herramientas.'),
          text(' Las skills y comandos que orquestan el flujo. No los edites a mano; se regeneran.'),
        ],
      },
      'user-config': {
        purpose: [
          emphasis('Configuración global del usuario.'),
          text(' Perfil de flujo y preferencias de entrega. Vive en tu directorio home, no en el repositorio.'),
        ],
      },
    },
  },
  specs: {
    title: 'Qué es realmente una spec',
    subtitle: [
      text('Una spec es un '),
      emphasis('contrato de comportamiento'),
      text(': lo que el sistema debe hacer, no cómo. OpenSpec mantiene dos formas del mismo documento. No las confundas.'),
    ],
    main: {
      title: 'La spec principal',
      path: 'openspec/specs/<domain>/spec.md',
      description: [
        text('La '),
        emphasis('fuente de verdad'),
        text(', una por dominio funcional. Describe lo que el sistema hace '),
        emphasis('hoy'),
        text(', en presente. Vive fuera de cualquier cambio y nunca se edita a mano: solo cambia cuando '),
        code('archive'),
        text(' o '),
        code('sync'),
        text(' fusiona un delta en ella. Cuando un dominio aparece por primera vez en un cambio, su spec principal se '),
        emphasis('crea'),
        text(' al archivar, no antes.'),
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
        text(' de un cambio activo y no repite toda la spec: solo indica lo que cambia. Esto es lo que hace que OpenSpec sea utilizable sobre código existente. Sin deltas, cada propuesta reescribiría un dominio entero y cada cambio paralelo entraría en conflicto. Un delta usa una o más de estas cuatro secciones a nivel '),
        code('##'),
        text(':'),
      ],
      operations: {
        ADDED: {
          heading: '## ADDED Requirements',
          title: 'Comportamiento nuevo',
          description: [
            text('Requisitos que no existían. Al archivar se añaden a la spec principal del dominio.'),
          ],
        },
        MODIFIED: {
          heading: '## MODIFIED Requirements',
          title: 'Comportamiento modificado',
          description: [
            text('Requisitos existentes que cambian, como un timeout más corto o una política nueva.'),
          ],
          warning: [
            emphasis('Pega el bloque completo'),
            text(' — el encabezado del requisito y cada escenario, incluidos los que no cambian. Archive reemplaza el bloque entero; si copias solo la parte cambiada, pierdes los otros escenarios.'),
          ],
        },
        REMOVED: {
          heading: '## REMOVED Requirements',
          title: 'Comportamiento obsoleto',
          description: [
            text('Requisitos que se eliminan. Incluye '),
            code('Reason'),
            text(' y '),
            code('Migration'),
            text(' para que los consumidores sepan qué hacer. Al archivar el requisito se borra.'),
          ],
        },
        RENAMED: {
          heading: '## RENAMED Requirements',
          title: 'Renombrado',
          description: [
            text('Usa la forma '),
            code('FROM: ... → TO: ...'),
            text('. Al archivar se renombra la entrada existente sin tocar su contenido.'),
          ],
        },
      },
    },
    merge: {
      label: 'Qué pasa al archivar — la fusión',
      rows: {
        ADDED: [emphasis('Se añade'), text(' a la spec principal del dominio, tal cual.')],
        MODIFIED: [
          emphasis('Reemplaza'),
          text(' el bloque completo del requisito, por eso pegas el bloque completo.'),
        ],
        REMOVED: [
          emphasis('Se elimina'),
          text(' de la spec principal. Reason y Migration quedan en la carpeta archivada del cambio.'),
        ],
        RENAMED: [
          emphasis('Renombra'),
          text(' la entrada existente. El contenido del requisito se conserva.'),
        ],
      },
    },
    format: {
      title: 'Anatomía compartida',
      description: [
        text('Ambas formas siguen el '),
        emphasis('mismo formato'),
        text(' y comparten los mismos fallos silenciosos. Las reglas son estrictas porque el motor parsea el markdown literalmente: rompe la convención y te ignora sin avisar.'),
      ],
      rules: [
        {
          number: '01',
          body: [
            code('### Requirement: <name>'),
            text(' con '),
            emphasis('exactamente tres almohadillas'),
            text('. Indica lo que el sistema hace, no cómo.'),
          ],
        },
        {
          number: '02',
          body: [
            code('#### Scenario: <name>'),
            text(' con '),
            emphasis('exactamente cuatro almohadillas'),
            text('.'),
          ],
          warning: 'Con tres almohadillas el parser lo ignora en silencio — un error frecuente y costoso.',
        },
        {
          number: '03',
          body: [
            text('Lenguaje normativo RFC 2119: '),
            code('SHALL'),
            text(' y '),
            code('MUST'),
            text(' para comportamiento obligatorio, '),
            code('SHOULD'),
            text(' para recomendaciones, '),
            code('MAY'),
            text(' para comportamiento opcional. No uses '),
            code('should'),
            text(' en minúscula ni verbos ambiguos.'),
          ],
        },
        {
          number: '04',
          body: [
            text('Cada requisito necesita '),
            emphasis('al menos un escenario'),
            text('. Sin escenarios no hay forma de saber si el comportamiento se cumple, y '),
            code('openspec validate'),
            text(' falla.'),
          ],
        },
        {
          number: '05',
          body: [
            text('Los escenarios se escriben con '),
            code('WHEN'),
            text(' y '),
            code('THEN'),
            text(', opcionalmente precedidos por '),
            code('GIVEN'),
            text('. Idealmente cada escenario se corresponde uno a uno con un test.'),
          ],
        },
        {
          number: '06',
          body: [
            emphasis('Sin detalle de implementación'),
            text(': nada de nombres de clases, librerías o tablas SQL en una spec. Eso pertenece a '),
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
    title: 'Cheatsheet · “Quiero hacer X, ¿qué uso?”',
    subtitle: 'La decisión rápida.',
    items: [
      {
        when: [text('Empezar desde cero en un proyecto')],
        note: [text('Una vez por repositorio. Crea '), code('openspec/'), text(' y la integración con tu agente.')],
        command: { kind: 'phase', phaseId: 'init' },
      },
      {
        when: [text('Sé lo que quiero, abrir el cambio completo')],
        note: [text('Genera proposal, specs, design y tasks en un solo paso.')],
        command: { kind: 'phase', phaseId: 'propose' },
      },
      {
        when: [text('Todavía no lo sé, déjame pensar')],
        note: [text('Solo lectura por defecto; nada llega a disco hasta que confirmas una captura.')],
        command: { kind: 'phase', phaseId: 'explore' },
      },
      {
        when: [text('Implementarlo')],
        note: [text('Recorre '), code('tasks.md'), text(' marcando '), code('[x]'), text('. Interrumpible y reanudable.')],
        command: { kind: 'phase', phaseId: 'apply' },
      },
      {
        when: [text('Auditar antes de cerrar')],
        note: [text('Perfil custom. Reporta completitud, corrección y coherencia sin bloquear archive.')],
        command: { kind: 'phase', phaseId: 'verify' },
      },
      {
        when: [text('Revisar el plan a mitad del cambio')],
        note: [text('Actualiza los artefactos de planificación y los mantiene coherentes.')],
        command: { kind: 'phase', phaseId: 'update-change' },
      },
      {
        when: [text('Actualizar las specs sin cerrar el cambio')],
        note: [text('Fusiona los deltas y deja el cambio activo.')],
        command: { kind: 'phase', phaseId: 'sync' },
      },
      {
        when: [text('Cerrar el ciclo')],
        note: [text('Fusiona los deltas en '), code('specs/'), text(' y mueve la carpeta a '), code('archive/'), text('.')],
        command: { kind: 'phase', phaseId: 'archive' },
      },
      {
        when: [text('¿Qué cambios hay abiertos?')],
        note: [text('Para una auditoría rápida, o para scripts con '), code('--json'), text('.')],
        command: { kind: 'cli', commandId: 'list' },
      },
      {
        when: [text('¿Qué falta en este cambio?')],
        note: [text('Estados de artefactos: done, ready o blocked.')],
        command: { kind: 'cli', commandId: 'status' },
      },
      {
        when: [text('Validar cambios y specs')],
        note: [text('Comprueba las reglas estrictas de formato de specs y deltas.')],
        command: { kind: 'cli', commandId: 'validate' },
      },
      {
        when: [text('Cambiar entre los perfiles core y custom')],
        note: [text('Luego regenera los archivos de herramienta con '), code('openspec update'), text('.')],
        command: { kind: 'cli', commandId: 'config-profile' },
      },
    ],
  },
  versionComparison: {
    title: 'OpenSpec 1.17.0 frente a 2.4.2',
    subtitle: 'Comparación de versiones fijas: superficies del flujo, cambios del CLI y rutas de migración.',
    regionLabel: 'Tabla de comparación de versiones de OpenSpec',
    columns: {
      aspect: 'Aspecto',
      legacy: 'OpenSpec 1.17.0',
      current: 'OpenSpec 2.4.2',
    },
    workflowHeading: 'Comandos del flujo',
    workflowNote: 'Los slash commands son archivos de comando generados en 1.x. En 2.0 se eliminan y se reemplazan por skills; los flujos siguen disponibles como skills, mientras se conserva el CLI terminal openspec.',
    cliHeading: 'CLI de terminal',
    cliNote: 'OpenSpec 2.4.2 añade openspec preset y openspec lifecycle. Los comandos openspec experimental y openspec change list ya estaban obsoletos en 1.17.0.',
    migrationHeading: 'Rutas de agente y skills',
    migrationNote: 'En Antigravity, .agent es la ruta heredada y .agents/skills es la ruta compartida de skills del proyecto. Las actualizaciones de 1.x usan openspec update. OpenSpec migra o elimina archivos generados heredados solo después de escribir sus reemplazos y conserva los archivos personalizados o editados para revisión. En 2.4.2, openspec init escribe las skills de alcance de proyecto en .agents/skills; los proyectos nuevos usan skills globales de forma predeterminada.',
  },
  footer: {
    text: [text(versionLabel), text(' · diseccionado, fase por fase · selecciona, pulsa, navega')],
  },
});
