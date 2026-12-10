export type ProjectLink = { label: string; href: string };

export type Project = {
  id: string;
  name: string;
  kind: string;
  date: string;
  summary: string;
  highlight?: string;
  tags: string[];
  links: ProjectLink[];
};

export const PROJECTS: Project[] = [
  {
    id: 'flowbrain',
    name: 'FlowBrain',
    kind: 'Open source · Grafo de conocimiento',
    date: 'Nov 2026',
    summary:
      'Muestra qué entendió la IA de tu proyecto. Arma un grafo de punta a punta (funcionalidad, pantalla, endpoint, método y tabla) para que vos y tu agente sepan qué se rompe antes de tocar algo, incluso entre repositorios. Es determinístico: no llama a un LLM y cada dato cita la línea de código de donde salió.',
    highlight: '14 versiones en su primera semana en npm',
    tags: ['TypeScript', 'MCP', 'CLI', 'Claude Code'],
    links: [
      { label: 'Repositorio', href: 'https://github.com/NicoCroce/FlowBrain' },
      { label: 'npm', href: 'https://www.npmjs.com/package/@nicocroce/flowbrain' },
      { label: 'Novedades', href: 'https://nicocroce.github.io/FlowBrain/changelog/index.es.html' },
      { label: 'Lanzamiento', href: 'https://lnkd.in/p/dSSWJs-S' },
      { label: '14 versiones en 7 días', href: 'https://lnkd.in/p/dwZvBEnx' },
    ],
  },
  {
    id: 'agent-viz',
    name: 'OpenCode Agent Viz',
    kind: 'Open source · Observabilidad de agentes',
    date: 'Oct 2026',
    summary:
      'Cuando trabajan varios agentes a la vez, es difícil saber qué hizo cada uno. Esta herramienta lo muestra en vivo como un grafo: qué subagentes se levantaron, cuánto tardó cada uno, qué recibió y qué devolvió, si se compactó el contexto y cuántos tokens consumió. La hice con un modelo de bajo costo para mostrar que el desarrollo con agentes puede ser accesible.',
    tags: ['OpenCode', 'SSE', 'TanStack Query'],
    links: [
      { label: 'Repositorio', href: 'https://github.com/NicoCroce/opencode-agent-viz' },
      { label: 'Publicación', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7516180801898688512/' },
    ],
  },
  {
    id: 'momentum-flow',
    name: 'Momentum Flow',
    kind: 'Investigación · Desarrollo con agentes',
    date: 'Oct 2026',
    summary:
      'Un proyecto de investigación que invierte el orden habitual: antes de escribir código, subagentes hacen un discovery en paralelo en UX, seguridad, performance, calidad y accesibilidad. Trabajan en waves seguras y verifican en 39 segundos lo que antes llevaba 200, con menos errores y menos tokens.',
    highlight: '39 s contra 200 s de verificación',
    tags: ['Spec-kit', 'Subagentes', 'SDD'],
    links: [
      { label: 'Publicación', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7517301885888921600/' },
      { label: 'Documentación', href: 'https://lnkd.in/ddPn7_A9' },
    ],
  },
  {
    id: 'cuaderno',
    name: 'Cuaderno de conceptos fundamentales',
    kind: 'Open source · App de estudio',
    date: 'Oct 2026',
    summary:
      'Analicé decenas de búsquedas laborales y armé una app para estudiar lo que pide el mercado: producto, diseño, tecnología, IA y planificación, con glosario. No pide registro: los datos quedan en tu navegador y podés exportar el progreso para seguir en el celular. Tiene notas, modo lectura y audiolibro.',
    highlight: 'Más de 7.000 impresiones',
    tags: ['PWA', 'Offline', 'Open source'],
    links: [
      { label: 'Abrir la app', href: 'https://conceptos-fundamentales.nicoc123.workers.dev/' },
      { label: 'Repositorio', href: 'https://github.com/NicoCroce/conceptos-fundamentales' },
      { label: 'Publicación', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7525398767546728448/' },
    ],
  },
  {
    id: 'chabashoy',
    name: 'ChabásHoy',
    kind: 'App para mi pueblo',
    date: 'Versión 2.0',
    summary:
      'Una guía para la gente de Chabás, en un solo lugar: la farmacia de turno, los horarios y la disponibilidad de los colectivos, los servicios de la localidad, el clima y el padrón electoral. Funciona sin conexión, así que se puede consultar aunque no haya señal.',
    highlight: 'Lista para usar sin conexión',
    tags: ['PWA', 'Offline', 'Comunidad'],
    links: [{ label: 'Abrir la app', href: 'https://chabashoy.com.ar/#/home' }],
  },
  {
    id: 'blendverse',
    name: 'Blendverse',
    kind: 'Framework full stack',
    date: '2024',
    summary:
      'La base con la que llevé a Macrosistemas de escritorio a la nube. Es un monorepo que une front y back con tRPC y tipado de punta a punta. El front usa Screaming Architecture y el back, capas con DDD, Sequelize, MySQL y Awilix, con la misma estructura de carpetas en los dos lados.',
    tags: ['tRPC', 'React', 'Node.js', 'DDD'],
    links: [{ label: 'Repositorio', href: 'https://github.com/NicoCroce/blendverse' }],
  },
  {
    id: 'ui-angularjs',
    name: 'UI AngularJS Framework',
    kind: 'Automatización de front',
    date: 'BBVA · 2015–2018',
    summary:
      'Un framework de automatización con Gulp para proyectos AngularJS, que armé en BBVA Francés y se usó en 3 proyectos del banco.',
    tags: ['AngularJS', 'Gulp'],
    links: [{ label: 'Repositorio', href: 'https://github.com/NicoCroce/UI-Angularjs-Framework/tree/Angularjs' }],
  },
];

export const WRITING: ProjectLink[] = [
  {
    label: 'Un experimento de SDD con un modelo accesible: Spec-kit, Engram y gentle-ai sobre OpenCode. Más de 15.000 impresiones.',
    href: 'https://lnkd.in/p/dXT2TTHR',
  },
  {
    label: 'Disciplina, estudio y liderazgo: hacer las preguntas correctas, priorizar y ver los riesgos a tiempo. Más de 18.000 impresiones.',
    href: 'https://lnkd.in/p/dSanYK4B',
  },
];
