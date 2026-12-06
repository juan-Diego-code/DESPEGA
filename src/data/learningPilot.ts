export type LessonSection = {
  id: string;
  title: string;
  body: string;
  example?: string;
  takeaway?: string;
};

export type ActivityOption = { id: string; text: string };
export type ActivityQuestion = {
  id: string;
  prompt: string;
  options: ActivityOption[];
  correctOptionId: string;
  explanation: string;
  skill: string;
};
export type LessonActivity = { id: string; questions: ActivityQuestion[] };
export type PilotLesson = {
  id: string;
  title: string;
  summary: string;
  sections: LessonSection[];
  activity: LessonActivity;
};
export type AnswerStatus = 'correct' | 'incorrect' | 'unanswered';
export type GradedResponse = {
  question: ActivityQuestion;
  selectedOptionId: string | null;
  status: AnswerStatus;
};
export type ActivityResult = {
  activityId: string;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  totalCount: number;
  responses: GradedResponse[];
};

const tableSections: LessonSection[] = [
  { id: 'intro', title: 'Introducción', body: 'Una tabla reúne datos relacionados para que puedas localizarlos y compararlos. En esta clase practicarás cómo responder preguntas usando sus filas, columnas y encabezados.' },
  { id: 'concepts', title: 'Conceptos clave', body: 'Cada fila suele representar un registro o categoría y cada columna una variable. El encabezado nombra esa variable; una unidad como kg o km aclara cómo se mide. El periodo indica cuándo se obtuvo el dato.' },
  { id: 'recognition', title: 'Cómo reconocer este tipo de pregunta', body: 'Si el enunciado pregunta por una persona, fecha o categoría, busca primero la fila correspondiente. Después ubica la columna de la variable solicitada y lee el valor en su intersección.' },
  { id: 'method', title: 'Método de resolución', body: '1. Identifica qué dato pide el enunciado. 2. Localiza la fila o categoría. 3. Revisa el encabezado y la unidad. 4. Lee o compara el valor sin cambiar su contexto.' },
  { id: 'example', title: 'Ejemplo explicado', body: 'Una tabla registra libros leídos por un grupo en dos meses.', example: 'Enero: 12 libros · Febrero: 18 libros. La diferencia es 18 − 12 = 6 libros. Febrero tuvo seis libros más que enero porque 18 es el valor mayor.' },
  { id: 'mistakes', title: 'Errores frecuentes', body: 'Leer un valor de la fila vecina, confundir el encabezado o comparar datos con unidades distintas. Antes de calcular, verifica que ambos valores describan la misma variable.' },
  { id: 'summary', title: 'Resumen', body: 'Las filas ubican categorías y las columnas describen variables. Lee el cruce correcto y conserva unidad y periodo.', takeaway: 'Sigue el encabezado y la fila hasta encontrar el dato solicitado.' },
];

const graphSections: LessonSection[] = [
  { id: 'intro', title: 'Introducción', body: 'Las gráficas muestran datos de forma visual. En esta clase aprenderás a relacionar cada marca con los ejes y a describir cambios entre valores representados.' },
  { id: 'concepts', title: 'Conceptos clave', body: 'El título explica el tema; los ejes identifican variables y categorías; la escala indica cuánto representa cada intervalo. En una gráfica de barras se comparan categorías; en una gráfica de líneas se observa cómo cambia una variable.' },
  { id: 'recognition', title: 'Cómo reconocer este tipo de pregunta', body: 'Una pregunta puede pedir el valor de una categoría, cuál es mayor o menor, o cuánto cambió una cantidad. Ubica primero el punto o barra y lee el eje que aporta su valor.' },
  { id: 'method', title: 'Método de resolución', body: '1. Lee el título. 2. Revisa las etiquetas y unidades de ambos ejes. 3. Interpreta la escala. 4. Localiza los valores. 5. Describe el cambio con dirección y diferencia.' },
  { id: 'example', title: 'Ejemplo explicado', body: 'Una gráfica de líneas registra la cantidad de agua en un tanque durante dos días.', example: 'El lunes marca 30 L y el martes 42 L. Como 42 es mayor que 30, aumentó. La diferencia es 42 − 30 = 12 L.' },
  { id: 'mistakes', title: 'Errores frecuentes', body: 'Ignorar que la escala avanza de dos en dos, confundir el eje horizontal con el vertical o describir solo una diferencia sin indicar si subió o bajó.' },
  { id: 'summary', title: 'Resumen', body: 'Título, ejes, unidades y escala dan contexto a cada valor. Para describir variaciones, compara el valor final con el inicial.', takeaway: 'Una gráfica se interpreta leyendo sus ejes y su escala, no solo la altura o forma.' },
];

const question = (
  id: string,
  prompt: string,
  options: ActivityOption[],
  correctOptionId: string,
  explanation: string,
  skill: string,
): ActivityQuestion => ({ id, prompt, options, correctOptionId, explanation, skill });

export const learningPilot = {
  dataLabel: 'Contenido original de demostración; no es material oficial del ICFES.',
  area: 'Matemáticas',
  competency: 'Interpretación y representación',
  syllabusLocation: { areaSlug: 'matematicas', moduleNumber: 2, topicNumber: 1 },
  lessons: [
    {
      id: 'leer-tablas',
      title: 'Leer información en tablas',
      summary: 'Ubica datos, encabezados y unidades para responder preguntas con precisión.',
      sections: tableSections,
      activity: {
        id: 'actividad-leer-tablas-demo',
        questions: [
          question('tabla-1', 'Una tabla indica que el lunes se recolectaron 14 kg y el martes 19 kg. ¿Cuántos kilogramos más se recolectaron el martes?', [{ id: 'a', text: '5 kg' }, { id: 'b', text: '33 kg' }, { id: 'c', text: '19 kg' }], 'a', 'La diferencia es 19 − 14 = 5 kg. Restar permite comparar cuánto más se recolectó.', 'Comparar cantidades'),
          question('tabla-2', 'En una tabla, la columna “Distancia (km)” contiene el valor 8 en la fila de Sara. ¿Qué representa el 8?', [{ id: 'a', text: 'El tiempo de Sara en horas' }, { id: 'b', text: 'La distancia recorrida por Sara, en kilómetros' }, { id: 'c', text: 'La distancia de todas las personas' }], 'b', 'El encabezado nombra la variable y su unidad; la fila identifica a Sara.', 'Interpretar encabezados y unidades'),
          question('tabla-3', 'Una tabla muestra ventas de 20 cuadernos en abril y 15 en mayo. ¿Qué afirmación se sustenta con esos datos?', [{ id: 'a', text: 'En abril se vendieron 5 cuadernos más que en mayo' }, { id: 'b', text: 'En mayo se vendieron 5 cuadernos más que en abril' }, { id: 'c', text: 'En ambos meses se vendió la misma cantidad' }], 'a', '20 − 15 = 5, así que abril tuvo cinco ventas más que mayo.', 'Sustentar comparaciones'),
        ],
      },
    },
    {
      id: 'comparar-graficas',
      title: 'Comparar valores en gráficas',
      summary: 'Interpreta ejes, escalas y cambios para describir una gráfica.',
      sections: graphSections,
      activity: {
        id: 'actividad-comparar-graficas-demo',
        questions: [
          question('grafica-1', 'En una gráfica de barras, el eje vertical está marcado en litros y la barra A llega a 12. ¿Qué informa ese valor?', [{ id: 'a', text: 'La categoría A corresponde a 12 litros' }, { id: 'b', text: 'Hay 12 categorías' }, { id: 'c', text: 'La barra mide 12 centímetros' }], 'a', 'La unidad del eje vertical es litros; el valor de la barra representa la cantidad para la categoría A.', 'Leer ejes y unidades'),
          question('grafica-2', 'Una línea pasa de 30 a 42 entre dos semanas. ¿Cuál es el cambio?', [{ id: 'a', text: 'Disminuyó 12 unidades' }, { id: 'b', text: 'Aumentó 12 unidades' }, { id: 'c', text: 'Aumentó 72 unidades' }], 'b', '42 − 30 = 12. El valor final es mayor, por lo que el cambio es un aumento de 12 unidades.', 'Describir variación'),
          question('grafica-3', '¿Qué conviene revisar antes de comparar alturas de barras?', [{ id: 'a', text: 'El título, las etiquetas y la escala del eje' }, { id: 'b', text: 'El color favorito del lector' }, { id: 'c', text: 'Solo el tamaño del título' }], 'a', 'El título, las categorías, las unidades y la escala permiten interpretar la comparación sin sacar conclusiones engañosas.', 'Interpretar escalas'),
        ],
      },
    },
  ],
} satisfies {
  dataLabel: string;
  area: string;
  competency: string;
  syllabusLocation: { areaSlug: string; moduleNumber: number; topicNumber: number };
  lessons: PilotLesson[];
};

export function canStartActivity(lessonId: string, completedLessonIds: string[]): boolean {
  return learningPilot.lessons.some((lesson) => lesson.id === lessonId)
    && completedLessonIds.includes(lessonId);
}

export function gradeActivity(activity: LessonActivity, answers: Record<string, string>): ActivityResult {
  const responses = activity.questions.map((item) => {
    const selectedOptionId = answers[item.id] ?? null;
    return {
      question: item,
      selectedOptionId,
      status: selectedOptionId === null ? 'unanswered' as const : selectedOptionId === item.correctOptionId ? 'correct' as const : 'incorrect' as const,
    };
  });
  const correctCount = responses.filter(({ status }) => status === 'correct').length;
  return {
    activityId: activity.id,
    correctCount,
    incorrectCount: responses.filter(({ status }) => status === 'incorrect').length,
    unansweredCount: responses.filter(({ status }) => status === 'unanswered').length,
    totalCount: responses.length,
    responses,
  };
}
