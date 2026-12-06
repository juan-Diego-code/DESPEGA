import { learningPilot } from './learningPilot.ts';

export type SyllabusTopic = { number: number; title: string; status?: 'upcoming' };
export type SyllabusModule = { number: number; title: string; status?: 'upcoming'; topics: SyllabusTopic[] };
export type SyllabusArea = { slug: string; title: string; modules: SyllabusModule[] };

// Imported verbatim from docs/temario-icfes.md; "Próximamente" is a source status, not a title.
export const syllabusAreas: SyllabusArea[] = [
  {
    "slug": "matematicas",
    "title": "MATEMÁTICAS",
    "modules": [
      {
        "number": 1,
        "title": "Álgebra y Cálculo",
        "topics": [
          {
            "number": 1,
            "title": "Números racionales"
          },
          {
            "number": 2,
            "title": "Operaciones aritméticas y propiedades"
          },
          {
            "number": 3,
            "title": "Proporcionalidad directa e inversa"
          },
          {
            "number": 4,
            "title": "Relaciones lineales y razones de cambio"
          },
          {
            "number": 5,
            "title": "Expresiones algebraicas"
          },
          {
            "number": 6,
            "title": "Ecuaciones lineales, sistemas 2x2 e inecuaciones"
          },
          {
            "number": 7,
            "title": "Ecuaciones cuadráticas y función cuadrática"
          },
          {
            "number": 8,
            "title": "Funciones: representación y propiedades generales"
          },
          {
            "number": 9,
            "title": "Sucesiones y patrones",
            "status": "upcoming"
          }
        ]
      },
      {
        "number": 2,
        "title": "Estadística",
        "topics": [
          {
            "number": 1,
            "title": "Tablas y gráficas estadísticas"
          },
          {
            "number": 2,
            "title": "Conjuntos: intersección, unión y contenencia"
          },
          {
            "number": 3,
            "title": "Promedio y rango"
          },
          {
            "number": 4,
            "title": "Promedios ponderados y cálculos con frecuencias"
          },
          {
            "number": 5,
            "title": "Conteos: principios de suma y multiplicación"
          },
          {
            "number": 6,
            "title": "Combinaciones y permutaciones"
          },
          {
            "number": 7,
            "title": "Probabilidad: regla de Laplace y eventos"
          },
          {
            "number": 8,
            "title": "Probabilidad condicional e independencia"
          },
          {
            "number": 9,
            "title": "Población, muestra, inferencia y estimación del error"
          },
          {
            "number": 10,
            "title": "Varianza, percentiles y correlación"
          }
        ],
        "status": "upcoming"
      },
      {
        "number": 3,
        "title": "Geometría",
        "topics": [
          {
            "number": 1,
            "title": "Triángulos y desigualdad triangular"
          },
          {
            "number": 2,
            "title": "Teorema de Pitágoras y aplicaciones"
          },
          {
            "number": 3,
            "title": "Círculos, paralelogramos, polígonos y figuras compuestas"
          },
          {
            "number": 4,
            "title": "Sólidos: volumen y área superficial"
          },
          {
            "number": 5,
            "title": "Paralelismo, ortogonalidad y coordenadas cartesianas"
          },
          {
            "number": 6,
            "title": "Congruencia, semejanza y Teorema de Tales"
          },
          {
            "number": 7,
            "title": "Transformaciones en el plano"
          },
          {
            "number": 8,
            "title": "Coordenadas polares y tridimensionales"
          }
        ],
        "status": "upcoming"
      }
    ]
  },
  {
    "slug": "lectura-critica",
    "title": "LECTURA CRÍTICA",
    "modules": [
      {
        "number": 1,
        "title": "Identificar y entender contenidos locales",
        "topics": [
          {
            "number": 1,
            "title": "Significado de palabras en contexto"
          },
          {
            "number": 2,
            "title": "Significado de expresiones, frases y conectores"
          },
          {
            "number": 3,
            "title": "Identificación de eventos narrados explícitamente"
          },
          {
            "number": 4,
            "title": "Identificación de personajes y sus características"
          }
        ]
      },
      {
        "number": 2,
        "title": "Articulación global del texto",
        "topics": [
          {
            "number": 1,
            "title": "Estructura de textos argumentativos"
          },
          {
            "number": 2,
            "title": "Estructura de textos narrativos",
            "status": "upcoming"
          },
          {
            "number": 3,
            "title": "Estructura de textos expositivos e informativos",
            "status": "upcoming"
          },
          {
            "number": 4,
            "title": "Tipos de narrador en textos literarios",
            "status": "upcoming"
          },
          {
            "number": 5,
            "title": "Voces, citas y polifonía en textos informativos",
            "status": "upcoming"
          },
          {
            "number": 6,
            "title": "Relaciones lógicas entre enunciados",
            "status": "upcoming"
          },
          {
            "number": 7,
            "title": "Cohesión textual y conectores discursivos",
            "status": "upcoming"
          },
          {
            "number": 8,
            "title": "Identificación de tesis e ideas principales",
            "status": "upcoming"
          },
          {
            "number": 9,
            "title": "Distinción entre hechos, opiniones y citas en textos informativos",
            "status": "upcoming"
          },
          {
            "number": 10,
            "title": "Textos discontinuos literarios: cómic y caricatura",
            "status": "upcoming"
          },
          {
            "number": 11,
            "title": "Textos discontinuos informativos: infografía, tabla, manual, etiqueta",
            "status": "upcoming"
          }
        ]
      },
      {
        "number": 3,
        "title": "Reflexión y evaluación a partir del texto",
        "topics": [
          {
            "number": 1,
            "title": "Inferencias e implicaciones válidas"
          },
          {
            "number": 2,
            "title": "Supuestos, presupuestos y falacias argumentativas"
          },
          {
            "number": 3,
            "title": "Relaciones intertextuales: paráfrasis, alusión y contraste"
          },
          {
            "number": 4,
            "title": "Comparación de posturas entre dos o más textos"
          },
          {
            "number": 5,
            "title": "Contenidos valorativos: postura del autor"
          },
          {
            "number": 6,
            "title": "Tono, ironía y modalizadores"
          },
          {
            "number": 7,
            "title": "Estrategias argumentativas"
          },
          {
            "number": 8,
            "title": "Recursos retóricos: metáfora, hipérbole, paradoja, pregunta retórica"
          },
          {
            "number": 9,
            "title": "Contextualización histórica, cultural y geográfica"
          },
          {
            "number": 10,
            "title": "Tipo de publicación y propósito comunicativo"
          }
        ],
        "status": "upcoming"
      }
    ]
  },
  {
    "slug": "ciencias-sociales",
    "title": "CIENCIAS SOCIALES",
    "modules": [
      {
        "number": 1,
        "title": "Pensamiento social",
        "topics": [
          {
            "number": 1,
            "title": "Conceptos económicos básicos"
          },
          {
            "number": 2,
            "title": "Conceptos políticos básicos"
          },
          {
            "number": 3,
            "title": "Conceptos culturales y sociales"
          },
          {
            "number": 4,
            "title": "Conceptos geográficos",
            "status": "upcoming"
          },
          {
            "number": 5,
            "title": "Estado Social de Derecho y Constitución de 1991",
            "status": "upcoming"
          },
          {
            "number": 6,
            "title": "Las tres ramas del poder en Colombia",
            "status": "upcoming"
          },
          {
            "number": 7,
            "title": "Organismos de control y otros poderes del Estado",
            "status": "upcoming"
          },
          {
            "number": 8,
            "title": "Mecanismos de participación ciudadana",
            "status": "upcoming"
          },
          {
            "number": 9,
            "title": "Historia política de Colombia",
            "status": "upcoming"
          },
          {
            "number": 10,
            "title": "Historia reciente de Colombia",
            "status": "upcoming"
          },
          {
            "number": 11,
            "title": "Procesos históricos globales y su impacto en Colombia",
            "status": "upcoming"
          },
          {
            "number": 12,
            "title": "Geografía histórica colombiana",
            "status": "upcoming"
          },
          {
            "number": 13,
            "title": "Problemáticas socioespaciales en Colombia",
            "status": "upcoming"
          }
        ]
      },
      {
        "number": 2,
        "title": "Interpretación y análisis de perspectivas",
        "topics": [
          {
            "number": 1,
            "title": "Fuentes primarias y secundarias"
          },
          {
            "number": 2,
            "title": "Inscripción de fuentes primarias en contexto"
          },
          {
            "number": 3,
            "title": "Validez, sesgo y limitaciones de fuentes"
          },
          {
            "number": 4,
            "title": "Identificación de prejuicios e intenciones en discursos"
          },
          {
            "number": 5,
            "title": "Análisis crítico de medios y desinformación"
          },
          {
            "number": 6,
            "title": "Identificación de actores sociales en una situación"
          },
          {
            "number": 7,
            "title": "Comparación de perspectivas en conflictos colombianos"
          },
          {
            "number": 8,
            "title": "Ideologías políticas y cosmovisiones"
          },
          {
            "number": 9,
            "title": "Resolución de conflictos y propuestas de solución"
          }
        ],
        "status": "upcoming"
      },
      {
        "number": 3,
        "title": "Pensamiento reflexivo y sistémico",
        "topics": [
          {
            "number": 1,
            "title": "Modelos económicos y sus implicaciones sociales"
          },
          {
            "number": 2,
            "title": "Modelos de desarrollo y políticas públicas en Colombia"
          },
          {
            "number": 3,
            "title": "Análisis multidimensional de problemáticas"
          },
          {
            "number": 4,
            "title": "Sostenibilidad: tensiones entre desarrollo y conservación"
          },
          {
            "number": 5,
            "title": "Evaluación de políticas públicas: efectos no previstos"
          },
          {
            "number": 6,
            "title": "Toma de decisiones colectivas y dilemas éticos"
          }
        ],
        "status": "upcoming"
      }
    ]
  },
  {
    "slug": "ciencias-naturales",
    "title": "CIENCIAS NATURALES",
    "modules": [
      {
        "number": 1,
        "title": "Componente Biológico",
        "topics": [
          {
            "number": 1,
            "title": "La célula"
          },
          {
            "number": 2,
            "title": "Metabolismo celular"
          },
          {
            "number": 3,
            "title": "Genética molecular"
          },
          {
            "number": 4,
            "title": "Herencia mendeliana y genética de poblaciones"
          },
          {
            "number": 5,
            "title": "División celular"
          },
          {
            "number": 6,
            "title": "Sistemas del cuerpo humano y homeostasis"
          },
          {
            "number": 7,
            "title": "Ecología: ecosistemas, flujo de energía y ciclos biogeoquímicos"
          },
          {
            "number": 8,
            "title": "Relaciones ecológicas y dinámica de poblaciones"
          },
          {
            "number": 9,
            "title": "Evolución: selección natural, adaptación y biodiversidad"
          },
          {
            "number": 10,
            "title": "Microbiología, salud pública y sistema inmune"
          }
        ]
      },
      {
        "number": 2,
        "title": "Componente Físico",
        "topics": [
          {
            "number": 1,
            "title": "Cinemática: movimiento rectilíneo"
          },
          {
            "number": 2,
            "title": "Dinámica: fuerzas y leyes de Newton"
          },
          {
            "number": 3,
            "title": "Trabajo, energía mecánica y conservación de la energía"
          },
          {
            "number": 4,
            "title": "Termodinámica: calor, temperatura y leyes"
          },
          {
            "number": 5,
            "title": "Ondas: características y fenómenos ondulatorios"
          },
          {
            "number": 6,
            "title": "Electricidad: carga, circuitos y ley de Ohm"
          },
          {
            "number": 7,
            "title": "Electromagnetismo y campo gravitacional"
          }
        ],
        "status": "upcoming"
      },
      {
        "number": 3,
        "title": "Componente Químico",
        "topics": [
          {
            "number": 1,
            "title": "Estructura atómica y tabla periódica"
          },
          {
            "number": 2,
            "title": "Enlaces químicos y fuerzas intermoleculares"
          },
          {
            "number": 3,
            "title": "Propiedades de la materia: estados y cambios de fase"
          },
          {
            "number": 4,
            "title": "Reacciones químicas: tipos, balanceo y conservación de masa"
          },
          {
            "number": 5,
            "title": "Estequiometría: relaciones cuantitativas"
          },
          {
            "number": 6,
            "title": "Mezclas, soluciones y separación"
          },
          {
            "number": 7,
            "title": "Gases ideales: leyes y ecuación de estado"
          }
        ],
        "status": "upcoming"
      },
      {
        "number": 4,
        "title": "Ciencia, Tecnología y Sociedad (CTS)",
        "topics": [
          {
            "number": 1,
            "title": "Impacto ambiental: calentamiento global y contaminación"
          },
          {
            "number": 2,
            "title": "Recursos naturales, energía y desarrollo sostenible"
          },
          {
            "number": 3,
            "title": "Tecnología, artefactos y uso responsable"
          },
          {
            "number": 4,
            "title": "Ciencia, salud pública y bioética"
          }
        ],
        "status": "upcoming"
      }
    ]
  },
  {
    "slug": "ingles",
    "title": "INGLES",
    "modules": [
      {
        "number": 1,
        "title": "Palabras y avisos",
        "topics": [
          {
            "number": 1,
            "title": "Profesiones y oficios"
          },
          {
            "number": 2,
            "title": "Objetos, actividades y para qué sirven"
          },
          {
            "number": 3,
            "title": "Vocabulario de la vida diaria"
          },
          {
            "number": 4,
            "title": "Avisos que prohíben, piden y advierten"
          },
          {
            "number": 5,
            "title": "Lectura literal"
          },
          {
            "number": 6,
            "title": "Horarios, carteles, placas y anuncios",
            "status": "upcoming"
          }
        ]
      },
      {
        "number": 2,
        "title": "Conversaciones",
        "topics": [
          {
            "number": 1,
            "title": "Responder preguntas: sí o no, por qué y datos"
          },
          {
            "number": 2,
            "title": "Reaccionar a comentarios y noticias"
          },
          {
            "number": 3,
            "title": "Propuestas, invitaciones y ofertas"
          }
        ],
        "status": "upcoming"
      },
      {
        "number": 3,
        "title": "Gramática en el texto",
        "topics": [
          {
            "number": 1,
            "title": "La forma del verbo en el texto"
          },
          {
            "number": 2,
            "title": "Cuánto y comparado con qué: cuantificadores, determinantes y comparativos"
          },
          {
            "number": 3,
            "title": "Preposiciones y partículas"
          },
          {
            "number": 4,
            "title": "Adverbios cortos: also, still, even, often, already, yet, just"
          },
          {
            "number": 5,
            "title": "Conectores, relativos y pronombres"
          }
        ],
        "status": "upcoming"
      },
      {
        "number": 4,
        "title": "Lectura",
        "topics": [
          {
            "number": 1,
            "title": "Leer un texto largo sin traducirlo entero"
          },
          {
            "number": 2,
            "title": "La paráfrasis: la respuesta correcta no copia el texto"
          },
          {
            "number": 3,
            "title": "Datos, fechas y secuencia"
          },
          {
            "number": 4,
            "title": "Razones, objetivos y la pregunta final"
          },
          {
            "number": 5,
            "title": "Qué está haciendo el autor: propósito, idea general y título"
          },
          {
            "number": 6,
            "title": "Qué dice cada párrafo"
          },
          {
            "number": 7,
            "title": "Las preguntas trampa: \"NO se menciona\" y la frase subrayada"
          }
        ],
        "status": "upcoming"
      },
      {
        "number": 5,
        "title": "Vocabulario en contexto",
        "topics": [
          {
            "number": 1,
            "title": "Verbos por su compañía"
          },
          {
            "number": 2,
            "title": "Sustantivos y adjetivos por el contexto"
          },
          {
            "number": 3,
            "title": "Adverbios de significado cercano"
          },
          {
            "number": 4,
            "title": "Formas verbales B1"
          },
          {
            "number": 5,
            "title": "Conectores de contraste y expresiones fijas"
          },
          {
            "number": 6,
            "title": "Falsos amigos"
          }
        ],
        "status": "upcoming"
      }
    ]
  }
];

export function findSyllabusArea(areaSlug: string): SyllabusArea | undefined {
  return syllabusAreas.find((area) => area.slug === areaSlug);
}

export function areaPath(areaSlug: string): string {
  return `/aprender/${areaSlug}`;
}

export function modulePath(areaSlug: string, moduleNumber: number): string {
  return `${areaPath(areaSlug)}/modulo-${moduleNumber}`;
}

export function topicPath(areaSlug: string, moduleNumber: number, topicNumber: number): string {
  return `${modulePath(areaSlug, moduleNumber)}/tema-${topicNumber}`;
}

export function classesForTopic(areaSlug: string, moduleNumber: number, topicNumber: number): typeof learningPilot.lessons {
  const placement = learningPilot.syllabusLocation;
  return placement.areaSlug === areaSlug
    && placement.moduleNumber === moduleNumber
    && placement.topicNumber === topicNumber
    ? learningPilot.lessons
    : [];
}
