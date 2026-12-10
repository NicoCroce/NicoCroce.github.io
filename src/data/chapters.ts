export type DetailSection = { heading: string; items: string[] };

export type Chapter = {
  id: string;
  years: string;
  title: string;
  place: string;
  question: string;
  answer: string;
  kpi: string;
  kpiLabel: string;
  tags: string[];
  detail: DetailSection[];
};

export const CHAPTERS: Chapter[] = [
  {
    "id": "cap-00",
    "years": "2002",
    "title": "La esencia",
    "place": "La secundaria",
    "question": "¿Cómo empezó todo?",
    "answer": "A los 14 años empecé a programar en Visual Basic, digitalizando los proyectos de la secundaria: el primero fue un sistema para calcular cañerías de gas. Montaba servidores de Lineage, y ese juego me llevó a Java. Invertí el viaje de egresados para comprarme la mejor computadora del momento. Ya sabía que iba a ser ingeniero en sistemas.",
    "kpi": "14",
    "kpiLabel": "años, mi primer programa",
    "tags": [
      "Visual Basic",
      "Java",
      "Unreal"
    ],
    "detail": [
      {
        "heading": "Aprender de todo",
        "items": [
          "Programaba en Visual Basic para digitalizar trabajos de la escuela, como el cálculo de cañerías de gas.",
          "Al mismo tiempo estudiaba inglés, había aprendido Corel y hacía cursos de reparador de PC."
        ]
      },
      {
        "heading": "Lineage, la puerta a Java",
        "items": [
          "Montaba servidores de Lineage y, por ese juego, empecé con Java.",
          "Con Unreal creaba armas y armaduras para el juego."
        ]
      },
      {
        "heading": "Una decisión",
        "items": [
          "Invertí el viaje de egresados para comprarme la mejor computadora del momento. Tenía claro que mi futuro era ser ingeniero en sistemas."
        ]
      }
    ]
  },
  {
    "id": "cap-01",
    "years": "2006 — 2012",
    "title": "El punto de partida",
    "place": "Rosario",
    "question": "¿Cómo te convertiste en ingeniero?",
    "answer": "En 2006 me fui a Rosario a estudiar Ingeniería en Sistemas, y en 2012 me recibí con el mejor promedio de la provincia de Santa Fe. Mis primeros trabajos fueron videojuegos educativos en Unity y C#, mientras daba clases en la universidad.",
    "kpi": "#1",
    "kpiLabel": "promedio de Santa Fe",
    "tags": [
      "C#",
      "SQL",
      "Unity"
    ],
    "detail": [
      {
        "heading": "La carrera",
        "items": [
          "Ingeniería en Sistemas Informáticos en la UAI, cursada al día entre 2007 y 2012.",
          "Medalla de oro al mejor promedio de sistemas de la provincia de Santa Fe y medalla de plata al mejor promedio de la UAI.",
          "Trabajo final: un juego en Unity y C#, desarrollado en un equipo de tres.",
          "Fui disertante en el congreso WAVI con un paper científico sobre Soultaker, un juego hecho en Unity 3D."
        ]
      },
      {
        "heading": "Los primeros trabajos",
        "items": [
          "Gobierno de Santa Fe (2013–2014): un juego educativo sobre el cuidado de los recursos naturales. Colonizás un planeta parecido a la Tierra y la civilización evoluciona si cuida el ecosistema, con desafíos de matemática, lógica, geografía, lengua e historia. Lo hicimos 3 desarrolladores junto a ilustradores, sonidistas, directores de cine y guionistas.",
          "Ministerio de Educación (2014–2016): toda la lógica y la jugabilidad de un juego con un tiempo que nunca se detiene. Al volver a entrar, calcula cuánto pasó y lo refleja en el mundo.",
          "Game designer en la UAI: Unity 3D con C#, C++ y JavaScript, trabajo con Kanban, testing y documentos de diseño (GDD). También modelado 3D, texturas y shaders en Maya, y After Effects."
        ]
      },
      {
        "heading": "Enseñar",
        "items": [
          "Mientras estudiaba en la UAI fui ayudante de cátedra de Programación Orientada a Objetos durante dos años.",
          "También colaboré para llevar adelante los proyectos de los estudiantes de tercer año de Analista en Sistemas.",
          "Docente de la Tecnicatura en Videojuegos de la UAI (2013–2016). Con dos ingenieros abrimos una cátedra optativa de Unity y C#.",
          "Como profesor particular diseñé la tesis de un grupo de Analistas en Sistemas: un sistema farmacéutico en .NET, C# y Entity Framework."
        ]
      }
    ]
  },
  {
    "id": "cap-02",
    "years": "2012 — 2015",
    "title": "Del juego a la web",
    "place": "Making Sense · remoto",
    "question": "¿Cómo llegaste al desarrollo web?",
    "answer": "Haciendo videojuegos vi que el mercado se abría por otro lado, así que me pasé a la web. Empecé en front, en la época de Backbone y los primeros pasos de AngularJS, aprendiendo diseño al lado del head del área y diseño responsive con media queries. Pasé de hacer páginas a construir aplicaciones web. En 2014 sumé Node.js y comenzó mi camino full stack.",
    "kpi": "2014",
    "kpiLabel": "el inicio de mi camino full stack",
    "tags": [
      "HTML",
      "CSS",
      "Responsive",
      "AngularJS",
      "Node.js"
    ],
    "detail": [
      {
        "heading": "Making Sense (2014–2015, remoto)",
        "items": [
          "Diseñé y maqueté interfaces multi-dispositivo para clientes de Estados Unidos, junto a diseñadores UX.",
          "Proyectos: HealthCare.com, COPsync y el sitio de la propia compañía."
        ]
      },
      {
        "heading": "Lo que me dejó esa etapa",
        "items": [
          "Trabajar todos los días con el head del área me dio criterio visual y de interacción. Es la base de todo lo que hice después con design systems.",
          "Aprendí los conceptos de media queries y diseño responsive, y a construir aplicaciones web, no solamente páginas.",
          "Aprender back no fue un cambio de rumbo: quería entender el producto completo, del pixel al dato.",
          "Durante esos años seguí dando clases y haciendo videojuegos en paralelo."
        ]
      }
    ]
  },
  {
    "id": "cap-03",
    "years": "2015 — 2019",
    "title": "BBVA: aprender a escala",
    "place": "BBVA Francés · GloMo",
    "question": "¿Qué aprendiste en BBVA?",
    "answer": "Entré a BBVA en 2015 a través de una consultora y al año me sumaron al banco. Empecé construyendo el home banking y terminé como arquitecto front de GloMo, el nuevo banco móvil, acompañando a cinco países con un design system compartido.",
    "kpi": "Top 5",
    "kpiLabel": "cinturón negro del programa Ninja",
    "tags": [
      "LitElement",
      "Polymer",
      "Material Design"
    ],
    "detail": [
      {
        "heading": "BBVA Francés (2015–2018) · Arquitecto front / Senior UI Engineer",
        "items": [
          "Desarrollé componentes y flujos completos de Francés Net para todos los productos del banco.",
          "En la migración a Material Design, sin frameworks de UI, definí las interacciones, las animaciones y el comportamiento responsive.",
          "Creé un framework de automatización de front con Gulp para AngularJS, usado en 3 proyectos del banco.",
          "Lideré técnicamente un grupo de desarrollo y di capacitaciones internas de HTML5, CSS3 y SASS."
        ]
      },
      {
        "heading": "GloMo (2018–2019) · Arquitecto y líder técnico front",
        "items": [
          "GloMo es el nuevo home banking móvil, el proyecto digital más importante del banco, construido entre los países con Polymer 2 y LitElement.",
          "Planteé una nueva arquitectura de front, escalable y mantenible, para todos los países.",
          "Lideré al equipo front: revisión de código, estimaciones y decisiones de diseño de interacción.",
          "Fui el nexo con los equipos globales (Baseline, Catálogo y Arquitectura Holding), con seguridad local y con la consultora, y reportaba a España el avance de la migración del Brand Center.",
          "Fui responsable de la automatización de pruebas en BBVA Argentina y capacité a la consultora en pruebas e2e.",
          "Desarrollé un backend que simula la comunicación segurizada con el front a nivel global."
        ]
      },
      {
        "heading": "España y el programa Ninja",
        "items": [
          "Durante la capacitación en España desarrollé una extensión de navegador que analiza la comunicación entre componentes.",
          "En 2018 llegué a cinturón negro, el rango más alto de Ninja, con charlas y talleres de WebComponents, UI, diseño de interacción y Polymer.",
          "Ahí empecé a planificar con Gantt, el triángulo de hierro (alcance, tiempo y costo) y Jira."
        ]
      }
    ]
  },
  {
    "id": "cap-04",
    "years": "2019 — 2023",
    "title": "Tiendanube: formar un equipo",
    "place": "Engineering Manager & Tech Lead",
    "question": "Contame tu paso por Tiendanube.",
    "answer": "Llegué como Engineering Manager y Tech Lead con un desafío: una sola app para web y mobile. Armé desde cero un equipo de 12 personas y elegimos React con Capacitor para tener un solo código y un solo design system. La app pasó de 2.2 a 4.9 estrellas, y con integración continua pasamos de deployar una vez por semana a 3 o 4 funcionalidades por día.",
    "kpi": "2.2 → 4.9",
    "kpiLabel": "estrellas de la app",
    "tags": [
      "React",
      "Capacitor",
      "Microfrontends",
      "Liderazgo de equipos",
      "Coordinación entre equipos",
      "Comunicación asertiva",
      "Feedback SBI",
      "Planes de carrera",
      "Performance review",
      "CircleCI",
      "GitHub Actions",
      "Datadog",
      "New Relic",
      "Jira"
    ],
    "detail": [
      {
        "heading": "El equipo",
        "items": [
          "5 desarrolladores front, 3 back, 1 diseñador, 1 PM, 1 QA y 1 persona de contenido. Cada entrevista tenía una parte técnica y una cultural."
        ]
      },
      {
        "heading": "De técnico a manager",
        "items": [
          "Tiendanube fue mi punto de inflexión: llegué con un perfil muy técnico y ahí empecé a liderar personas. Fue una etapa de crecimiento mucho más humano.",
          "Acompañé el crecimiento de la empresa de 126 a casi 1000 personas durante la pandemia: hice más de 140 entrevistas y ayudé a formar otros equipos, como producto y ventas."
        ]
      },
      {
        "heading": "Comunicación y feedback",
        "items": [
          "Fui el nexo entre los cerca de 15 equipos de la empresa y el administrador de Tiendanube: estaba en comunicación constante con sus PMs y managers y coordinaba toda la integración.",
          "Trabajé mucho la comunicación asertiva: reducir el ruido, ser preciso con lo que quiero transmitir y entender el problema de fondo antes de explicarlo.",
          "Doy feedback con el formato SBI (situación, comportamiento, impacto): concreto, cuidando las formas y planteando cada oportunidad de mejora como algo que ayuda a la otra persona a crecer."
        ]
      },
      {
        "heading": "Planes de carrera y performance review",
        "items": [
          "Formé parte de la primera instancia de performance review de la empresa y diseñé planes de carrera con tres ejes: cultura (humildad, apertura a recibir y dar feedback), procedimental (planificar, detectar rabbit holes, priorizar y decidir con y para el cliente) y técnico (estudio, evolución y nuevos desafíos).",
          "Participé en el rediseño del esquema de compensación para ser más competitivos y sumar talento."
        ]
      },
      {
        "heading": "Herramientas de gestión",
        "items": [
          "Desde Tiendanube incorporé herramientas de planificación y comunicación que después llevé a itti: SMART goals, cinco porqués, diagrama de Ishikawa, Pareto 80/20, EDT, matriz RACI, ROI y matriz de Eisenhower.",
          "Con dashboards en Datadog y New Relic, y métricas de producto en Amplitude y Google Analytics, pasé a decidir con un nivel más estratégico: qué necesitaba el cliente y cuáles eran sus dolores para resolverlos cuanto antes."
        ]
      },
      {
        "heading": "La arquitectura",
        "items": [
          "Más del 90% del código compartido entre web y mobile: React, TypeScript, Capacitor y un BFF en NestJS, con un design system propio que respeta cada plataforma.",
          "Cuando hacía falta algo nativo, lo resolví en Swift y Kotlin con un middleware que lo comunica con la web. Por ejemplo, un teclado virtual que trae los productos de la tienda.",
          "Con microfrontends, cada equipo arma su pantalla con el design system y sus propias APIs. Un token mantiene la sesión y, por postMessage, cada pantalla le avisa al app shell qué pasó.",
          "Integré productos, ventas, envíos, pagos y aplicaciones de partners sin que nadie tuviera que esperar a otro equipo.",
          "Llegué a ser referente de cerca del 70% del front de la empresa y definí muchas de sus arquitecturas."
        ]
      },
      {
        "heading": "Operación",
        "items": [
          "Fui el responsable de la integración continua del administrador de Tiendanube, con CircleCI y GitHub Actions. Pasamos de deployar una vez por semana a deployar 3 o 4 funcionalidades de todos los equipos por día.",
          "Monitoreo de la salud de la app en Datadog y New Relic.",
          "Automaticé Jira y los reportes del equipo."
        ]
      }
    ]
  },
  {
    "id": "cap-05",
    "years": "2019 — 2023",
    "title": "Aprender a liderar personas",
    "place": "Tiendanube",
    "question": "¿Y qué te dejó como líder?",
    "answer": "Tiendanube pasó de 126 a casi 1000 personas durante la pandemia, y yo crecí con ella. Ahí entendí que liderar es mucho más que el código: diseñé planes de carrera y evaluaciones de desempeño, aprendí a dar feedback y empecé a decidir con datos.",
    "kpi": "126 → 1000",
    "kpiLabel": "personas en la empresa mientras crecíamos",
    "tags": [
      "SBI",
      "SMART",
      "RACI",
      "Datadog"
    ],
    "detail": [
      {
        "heading": "Los tres ejes de la evaluación",
        "items": [
          "Cultura: si la persona es humilde, si está abierta al feedback, si sabe darlo y cómo lo da.",
          "Procesos: planificar, detectar rabbit holes, priorizar y tomar decisiones con y para el cliente.",
          "Técnica: cómo evoluciona, si estudia y qué nuevos desafíos se propone."
        ]
      },
      {
        "heading": "Cómo cambié",
        "items": [
          "Llegué con un perfil muy técnico. Ahí aprendí a planificar y a liderar personas.",
          "Estudié cómo reducir el ruido al comunicar, ser preciso y entender el problema de fondo antes de explicarlo.",
          "Con SBI aprendí a dar feedback concreto, a presentar la mejora como algo que ayuda a crecer, a cuidar la forma y a buscar que la otra persona lo acepte.",
          "Participé en el primer performance review de la empresa y en el nuevo esquema de compensación para atraer talento."
        ]
      },
      {
        "heading": "Mi caja de herramientas",
        "items": [
          "Cinco porqués para entender por qué hacemos lo que hacemos, e Ishikawa cuando la causa es compleja.",
          "Pareto (80/20) para elegir lo de menor esfuerzo y mayor impacto, y ROI para saber si una tarea vale la pena.",
          "EDT para dividir el trabajo hasta tener visibilidad real, y RACI para que cada uno sepa su rol.",
          "Matriz de Eisenhower: no todo es urgente e importante."
        ]
      },
      {
        "heading": "Decidir con datos",
        "items": [
          "Los dashboards de alta disponibilidad me mostraban la salud técnica, y Amplitude y Google Analytics, qué le dolía al cliente.",
          "Con eso pasé a decidir cómo evolucionar el producto con una mirada más estratégica."
        ]
      }
    ]
  },
  {
    "id": "cap-06",
    "years": "2024",
    "title": "De escritorio a la nube",
    "place": "Macrosistemas",
    "question": "¿Qué es lo primero que considerás para construir solo?",
    "answer": "Pienso en tres pilares: negocio, producto y equipo. Lo primero es entender el negocio y qué métricas vamos a mirar: el comportamiento de los clientes, el uso y la evolución del producto, y los errores registrados, para que el equipo sea proactivo y no reactivo. En Macrosistemas, una empresa de 1998 con su producto de escritorio en PowerBuilder, me pidieron llevarla a la nube. Diseñé la arquitectura de punta a punta y creé Blendverse, la base de toda la plataforma. Como al principio no tenía equipo, lo armé con IA: desarrolladores, QA y diseño como agentes, y yo delego, controlo y verifico el resultado final.",
    "kpi": "100%",
    "kpiLabel": "del sistema migrado a la web",
    "tags": [
      "tRPC",
      "Hexagonal",
      "DDD",
      "OpenCode"
    ],
    "detail": [
      {
        "heading": "Negocio, producto y equipo",
        "items": [
          "Negocio: es lo primero que considero. Entender qué necesita la empresa y por qué; acá, llevar a la nube un producto que vivía en escritorio desde 1998.",
          "Producto: definir qué métricas miramos para verificar el comportamiento de los clientes, el uso y la evolución del producto. Y tener los errores evidenciados y registrados, para que el equipo sea proactivo y no reactivo.",
          "Equipo: si no cuento con uno, lo armo con inteligencia artificial. Desarrolladores, QA y diseñadores como agentes, y yo soy quien delega, controla y verifica el resultado final."
        ]
      },
      {
        "heading": "El stack",
        "items": [
          "Front: React, TypeScript, TailwindCSS y shadcn.",
          "Back: Node.js, tRPC, Sequelize y MySQL, en un monorepo con pnpm.",
          "Una API pensada para alta disponibilidad, con monitoreo y logs, y despliegue continuo con GitHub y Coolify."
        ]
      },
      {
        "heading": "Blendverse por dentro",
        "items": [
          "Front con Screaming Architecture en tres carpetas: infrastructure (servicios y configuración), application (librerías y componentes genéricos) y domain (cada dominio con sus pantallas, componentes y hooks).",
          "Back en capas con las mismas tres carpetas, para que front y back se lean igual: controladores y middleware, servicios y casos de uso, y dominio con DDD.",
          "Inyección de dependencias con Awilix y patrón repository."
        ]
      },
      {
        "heading": "El arnés, paso a paso",
        "items": [
          "Primero, un análisis de producto.",
          "Después, subagentes que analizan e implementan, y un agente padre que orquesta.",
          "Al final, checks de tipos y tests y, si todo pasa, el padre abre el pull request en GitHub.",
          "Lo monté sobre OpenCode para que fuera lo más determinístico posible. Los desarrolladores que se sumaron lo adoptaron y aceleró el desarrollo en más de un 300%. El principal cuello de botella era el diseño de interfaces gráficas, y una skill del arnés lo resolvía."
        ]
      },
      {
        "heading": "Lo que vino después",
        "items": [
          "Sobre la misma arquitectura sumamos productos satélite: mails por notificaciones, un gestor de documentación de RR. HH. y un carrito de compras a medida.",
          "Hoy doy soporte: actualicé las dependencias de front y back, publiqué el design system en NPM y pasé la sincronización cliente–nube a eventos con Redis, tópicos y recuperación automática."
        ]
      }
    ]
  },
  {
    "id": "cap-07",
    "years": "2024 — 2026",
    "title": "De 60 días a 4 minutos",
    "place": "itti · Ueno Bank · Onboarding B2B",
    "question": "¿Cuál fue tu desafío más grande en itti?",
    "answer": "En itti formé desde cero el equipo de Onboarding de empresas de Ueno Bank. Dar de alta una empresa llevaba unos 60 días: rediseñamos el flujo completo y lo bajamos a menos de 4 minutos. Las EAS y unipersonales se abren en el momento, y lo presenté al Ministro de Economía.",
    "kpi": "4 min",
    "kpiLabel": "antes, unos 60 días",
    "tags": [
      "KYB",
      "OCR",
      "Kotlin",
      "SNS/SQS"
    ],
    "detail": [
      {
        "heading": "Lo que encontré",
        "items": [
          "No había métricas de cuántas empresas se daban de alta por día.",
          "El front y el back del onboarding no tenían soporte ni evolución.",
          "Relevé con todos los equipos qué documentación se pedía para cada tipo de empresa."
        ]
      },
      {
        "heading": "El flujo KYB, en 8 pasos",
        "items": [
          "La persona se autentica como cliente y elige qué cuenta abrir.",
          "Precargamos los datos de la empresa desde el gobierno y pedimos la documentación que corresponde a su tipo, con OCR.",
          "Validamos socios, accionistas y firmantes contra listas de exclusión, y después todos los datos.",
          "Un equipo interno hace la revisión legal y, al final, SNS avisa que todo está validado."
        ]
      },
      {
        "heading": "La arquitectura",
        "items": [
          "Front en React, TypeScript y TanStack. Construí más del 90% de la librería de UI interna.",
          "BFF en capas con Fastify y microservicios en Kotlin con arquitectura hexagonal y DynamoDB, integrados a través de Kong.",
          "Eventos con SNS y SQS, con idempotencia por ID de evento y DLQ para recuperarse sola cuando falla otro equipo.",
          "Migramos la lógica del core priorizando por el riesgo para la disponibilidad del alta, con un dashboard en New Relic para seguir la salud de todo el sistema.",
          "Despliegues sin caída con Nullplatform y alertas de incidentes en Squadcast."
        ]
      },
      {
        "heading": "De 20 a 7 días",
        "items": [
          "Ordenamos el proceso y dimos visibilidad a los documentos que más tardaban en revisarse.",
          "Sumamos herramientas de gestión documental y OCR, y corregimos servicios que fallaban.",
          "Con Salesforce, el error manual llegó a 0%."
        ]
      },
      {
        "heading": "También",
        "items": [
          "Estabilicé el alta de individuos (B2C) y el servicio de IPS para jubilados, y creé desde cero las alertas en sistemas heredados sin telemetría.",
          "La escala: unas 3.000 altas de individuos y 45 de empresas por día.",
          "El alta en tiempo real fue posible gracias a un equipo del gobierno que compartió sus datos. Participé en esos acuerdos y presentamos el resultado al presidente de Ueno Bank."
        ]
      }
    ]
  },
  {
    "id": "cap-08",
    "years": "2024 — 2026",
    "title": "Medir para mejorar",
    "place": "itti · gestión",
    "question": "¿Cómo medías el trabajo del equipo?",
    "answer": "Para que un equipo mejore, primero tiene que ver dónde está. Planifiqué por quarter, armé reportes en tiempo real que llegaron al directorio del banco y di feedback constante. Cuando sumamos IA, medí su impacto con métricas DORA: la productividad subió un 60%.",
    "kpi": "+60%",
    "kpiLabel": "productividad con agentes de IA",
    "tags": [
      "DORA",
      "Gantt",
      "Salesforce",
      "Feedback 360"
    ],
    "detail": [
      {
        "heading": "Planificar sin bloquearse",
        "items": [
          "En el Gantt asignaba cada tarea a una persona desde el inicio del quarter, con estimaciones de alto nivel.",
          "Organizaba las vacaciones del equipo para que no hubiera huecos.",
          "Con los PMs sincronizaba las dependencias con otros equipos, con fechas por persona, para no quedar esperando información.",
          "Con workflows y automatizaciones en Jira llegamos a ver el 100% del trabajo."
        ]
      },
      {
        "heading": "Feedback que no espera",
        "items": [
          "Cuando llegué, el equipo no tenía performance review ni planes de carrera. Los armé dentro de mi equipo.",
          "Con el Gem de Gemini tomaba notas y convertía objetivos en metas SMART.",
          "Con la skill de Slack, cualquiera podía dejar feedback a un compañero en segundos, incluso por voz.",
          "Con todo eso armaba, para cada persona, un plan de mejora y otro de reconocimiento."
        ]
      },
      {
        "heading": "DORA, traducido",
        "items": [
          "Lead time: cuánto tardaba una tarea y cuánto tiempo quedaba un pull request sin mergear.",
          "Tasa de fallos en cambios: cuántos errores generábamos.",
          "Tiempo de recuperación: qué tan rápido los resolvíamos."
        ]
      },
      {
        "heading": "Lo que contagió",
        "items": [
          "Muchos equipos adoptaron los reportes que llevé al directorio.",
          "Llevé las herramientas de Tiendanube (SMART, RACI, Pareto, Eisenhower) a todos los equipos que pude.",
          "En los últimos seis meses sumé agentes, skills y reglas, y el arnés que había armado en Macrosistemas."
        ]
      }
    ]
  },
  {
    "id": "cap-09",
    "years": "2026",
    "title": "Arquitecto de IA",
    "place": "itti · Accesos — KYB",
    "question": "¿Cómo te convertiste en referente de IA?",
    "answer": "En el equipo de Accesos construimos un usuario único para todas las empresas del Grupo Vázquez. Además me nombraron arquitecto de IA y champion: me tocó acompañar a otros equipos a llevar la IA a su día a día.",
    "kpi": "Champion",
    "kpiLabel": "de IA para otros equipos",
    "tags": [
      "SDD",
      "Skills",
      "Hooks",
      "MCP"
    ],
    "detail": [
      {
        "heading": "El equipo de Accesos",
        "items": [
          "Un equipo de 6 personas a cargo del acceso centralizado a todas las aplicaciones del grupo, incluido Ueno Bank.",
          "Daba servicios críticos a entidades del gobierno y acompañó la incorporación de más de 30 empresas nuevas al grupo."
        ]
      },
      {
        "heading": "Ordenar primero",
        "items": [
          "No había un plan de ejecución, las tareas no estaban en Jira y faltaban planes de carrera y evaluaciones.",
          "No había dashboards ni alertas, y casi no había logs.",
          "Armé el plan, bajé el backlog a Jira y pasamos de Kanban a Scrum para ganar previsibilidad.",
          "Sumé dashboards, alertas y logs en New Relic para pasar a un soporte proactivo."
        ]
      },
      {
        "heading": "La parte de IA",
        "items": [
          "Implementé Spec Driven Development sobre Spec-kit.",
          "Diseñé sub-agentes especializados conectados por MCP, con memoria persistente y un grafo del código, que dieron respuestas más rápidas y consistentes.",
          "Definí lineamientos, skills, agentes y reglas que bajaron el consumo de tokens y subieron la calidad del código.",
          "Para tareas chicas propuse un SDD liviano: documentación simple y un bucle que, si algo queda mal, lo corrige solo.",
          "Al principio costó que el equipo adoptara la IA. Lo destrabamos con capacitaciones y con un modelo colaborativo de contenido que hacía a la IA cada vez más determinística."
        ]
      }
    ]
  },
  {
    "id": "cap-10",
    "years": "2026",
    "title": "Construir en abierto",
    "place": "Open source",
    "question": "¿Y después de itti?",
    "answer": "Después de itti, con más de 8 años liderando equipos, seguí construyendo y publicando en abierto: herramientas para ver qué hacen los agentes por dentro, para que la IA entienda un proyecto antes de tocarlo y para estudiar lo que pide el mercado.",
    "kpi": "14",
    "kpiLabel": "versiones de FlowBrain en una semana",
    "tags": [
      "FlowBrain",
      "Agent Viz",
      "PWA"
    ],
    "detail": [
      {
        "heading": "FlowBrain",
        "items": [
          "Un grafo de conocimiento para que un agente de código entienda el producto antes de tocarlo: funcionalidades, pantallas, endpoints, métodos y tablas, y qué se rompe si algo cambia, incluso entre repositorios.",
          "Para cada funcionalidad muestra sus reglas de negocio, el archivo que las implementa y el test que las verifica.",
          "Es determinístico: ninguna consulta llama a un LLM y cada dato cita la línea de código de donde salió.",
          "Tiene servidor MCP, hooks para Claude Code, CLI y un visor con mapa 3D. Está en TypeScript, con licencia Apache 2.0, y mide precisión y recall en 9 stacks en cada CI."
        ]
      },
      {
        "heading": "OpenCode Agent Viz",
        "items": [
          "Mucha gente no sabía qué hace la IA por detrás. Esta herramienta lo muestra como un grafo en vivo: herramientas, parámetros, razonamiento, tiempos, errores, compactación de contexto y tokens de cada subagente.",
          "Eventos en vivo por SSE y TanStack Query. La hice con un modelo de bajo costo para mostrar que el desarrollo con agentes puede ser accesible."
        ]
      },
      {
        "heading": "Momentum Flow",
        "items": [
          "Invierte el orden habitual: antes de escribir código, hace un discovery en paralelo en UX, seguridad, performance, calidad y accesibilidad.",
          "Subagentes en waves seguras: verifica en 39 segundos lo que antes llevaba 200, con menos errores y menos tokens. Más de 4.000 impresiones."
        ]
      },
      {
        "heading": "Cuaderno de conceptos fundamentales",
        "items": [
          "Analicé decenas de búsquedas laborales y armé una PWA para estudiar lo que pide el mercado: producto, diseño, tecnología, IA y planificación, con glosario.",
          "Sin registro: los datos quedan en el navegador y el progreso se exporta. Tiene notas, modo lectura y audiolibro, y se compartió 11 veces en LinkedIn."
        ]
      },
      {
        "heading": "Escribir",
        "items": [
          "Un experimento de SDD con un modelo accesible (Spec-kit, Engram y gentle-ai sobre OpenCode) superó las 15.000 impresiones.",
          "Un texto sobre disciplina, estudio y liderazgo superó las 18.000."
        ]
      }
    ]
  },
  {
    "id": "cap-11",
    "years": "Hoy",
    "title": "Lo que sigue",
    "place": "Chabás, Santa Fe · remoto",
    "question": "¿Qué buscás ahora?",
    "answer": "Formo equipos y diseño arquitecturas de front a back. En el front trabajo con React, TypeScript, Capacitor, design systems y PWA con service workers y push notifications, para lograr una experiencia nativa en mobile; en el back, con Node.js, NestJS, Kotlin y AWS, sobre arquitectura hexagonal, DDD y eventos. Y llevo la IA al día a día del desarrollo con agentes, Spec-kit y MCP, midiendo su impacto.",
    "kpi": "14+",
    "kpiLabel": "años construyendo producto",
    "tags": [
      "React",
      "TypeScript",
      "PWA",
      "Node.js",
      "NestJS",
      "Kotlin",
      "AWS",
      "MCP",
      "Liderazgo"
    ],
    "detail": [
      {
        "heading": "Frontend",
        "items": [
          "React, TypeScript, Next, TanStack Query, Redux / RTK y Zustand. También Svelte, Angular y LitElement.",
          "Micro frontends, PWA y Capacitor para compartir código entre web y mobile.",
          "Progressive Web Apps con service workers y push notifications, para una experiencia nativa en mobile.",
          "Design systems con Storybook, Tailwind CSS, shadcn, CSS Modules y SASS, con animaciones y diseño responsive.",
          "Vite y Webpack para el build."
        ]
      },
      {
        "heading": "Backend y arquitectura",
        "items": [
          "Node.js, NestJS, Fastify, Express y tRPC, con Sequelize y Awilix. También Kotlin y Java.",
          "Arquitectura hexagonal, Clean Architecture y DDD.",
          "Microservicios, sistemas distribuidos y arquitectura orientada a eventos, con APIs REST."
        ]
      },
      {
        "heading": "Datos, nube y operación",
        "items": [
          "PostgreSQL, MySQL, MongoDB, DynamoDB, Firebase / Firestore y Redis.",
          "AWS (EC2, S3, SNS y SQS), Kong, Docker, Nullplatform, Coolify y Rancher.",
          "CI/CD con GitHub Actions y CircleCI.",
          "Observabilidad con New Relic, Datadog, Grafana, Kibana y Squadcast; analítica de producto con Amplitude y Google Analytics.",
          "Testing con Jest, React Testing Library, Cypress y Cucumber / Gherkin."
        ]
      },
      {
        "heading": "IA aplicada al desarrollo",
        "items": [
          "Spec Driven Development con Spec-kit, MCP, sub-agentes e ingeniería de contexto.",
          "OpenCode, Claude Code, Cursor, Engram, GitHub Copilot y Gemini, con skills, hooks, reglas propias, RAG, evals y respuestas determinísticas.",
          "Siempre midiendo el impacto con métricas DORA."
        ]
      },
      {
        "heading": "Liderazgo",
        "items": [
          "Equipos armados desde cero, contratación, performance review, planes de carrera y feedback 360.",
          "Feedback SBI, objetivos SMART, RACI, Gantt, Pareto, matriz de Eisenhower, Scrum y Kanban.",
          "Comunicación con C-Level: reportes en tiempo real con Jira, Salesforce y Zendesk."
        ]
      },
      {
        "heading": "Cómo lidero",
        "items": [
          "Desde el acompañamiento: comparto lo que sé, doy feedback continuo y construyo la confianza que el equipo necesita.",
          "Para mí, liderar es hacer las preguntas correctas, priorizar y ver los riesgos a tiempo.",
          "Trabajo en remoto desde Chabás, Santa Fe."
        ]
      }
    ]
  }
];
