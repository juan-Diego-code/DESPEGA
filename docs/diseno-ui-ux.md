# Especificación UI/UX de DESPEGA

## Estado de la referencia

La referencia visual principal es `docs/referencias/dashboard-despega.jpeg` (el archivo disponible tiene extensión `.jpeg`; la ruta `.png` indicada no existe). Se revisó visualmente. La composición observada es: barra lateral oscura, bienvenida, tarjeta ancha de estimación/meta/progreso/acción; debajo, rendimiento por áreas, evolución y fortalezas en tres columnas; una fila inferior con comparación nacional y siguiente paso bajo las dos columnas de la derecha. Esta especificación conserva esa composición y corrige los datos inconsistentes, textos con errores y problemas de contraste. La imagen sirve como referencia visual, no como fuente de cifras.

## Principios y sistema visual

- **Identidad:** DESPEGA. Eslogan: “Tu próximo logro comienza aquí”. Descriptor: “Plataforma de preparación Saber 11”. Plataforma gratuita de preparación.
- **Dirección:** moderna, profesional y juvenil; temática espacial sobria, ambiciosa y cercana. Evitar estética infantil, presión competitiva, degradados extensos, brillos, sombras fuertes y tarjetas con demasiadas métricas.
- **Acceso:** diagnóstico, práctica, simulacros y explicaciones no se bloquean por registro. La cuenta se solicita para persistir historial y metas. No diseñar pantallas que impliquen un paywall.
- **Paleta Órbita:** Azul Medianoche `#0B132B` para cabecera/estructura; Azul Cobalto `#1C2541` para navegación y superficies secundarias; Cian Eléctrico `#00F5D4` para indicadores/progreso; Naranja Propulsión `#FF5400` para la acción primaria/logros; Blanco Hielo `#F8FAFC` para superficies de lectura.
- **Uso:** reservar cian y naranja para acentos; no llenar grandes superficies con ambos. Usar texto Azul Medianoche sobre botones naranjas. El cian sobre Blanco Hielo no sirve como texto pequeño. Verificar contraste por par real: WCAG 2.2 AA (4.5:1 para texto normal, 3:1 para texto grande y elementos gráficos relevantes). Color nunca es la única señal: añadir texto, forma, icono o patrón.
- **Modo claro/oscuro:** el dashboard de referencia es oscuro; este será el modo visual de referencia para implementar el dashboard. El modo claro sigue siendo objetivo del sistema, sin selector complejo en el MVP. En oscuro predomina Azul Medianoche, con Azul Cobalto en tarjetas; en claro, Blanco Hielo con texto oscuro. Ajustar tokens de acento por tema, respetar `prefers-color-scheme` y mantener contraste/estados equivalentes.
- **Tipografía:** sans serif legible; preferir stack del sistema para evitar descarga y dependencia de fuentes. Si se elige una fuente embebida, validar licencia y carga local. Texto base 16 px, interlineado cómodo; cifras/tablas alineadas con cifras tabulares. No usar mayúsculas sostenidas para textos largos.
- **Forma y espaciado:** retícula de 8 px; escala sugerida 4/8/12/16/24/32/48 px. Radio moderado (8–12 px), bordes finos y sombra discreta o ninguna. Separar visualmente grupos con espacio y títulos, no anidar tarjetas sin necesidad.
- **Datos demostrativos:** todo número usado en wireframe/prototipo debe llevar la marca visible “Datos ficticios de ejemplo”. Para esta referencia, usar **meta 430/500** en todas las pantallas de la misma maqueta y **estimación 347/500** solo en tarjetas etiquetadas como ficticias. No convertirlos en valores predeterminados de producto. En producto, mostrar datos reales del usuario o estado vacío. Nunca rellenar gráficas con puntos inventados sin una marca ficticia persistente.

### Jerarquía común

1. Identidad y navegación global.
2. Título de página y contexto del estudiante/acción actual.
3. Una acción primaria claramente distinguible.
4. Información educativa principal, con etiquetas y unidades.
5. Explicación, contexto de muestra, fuente o acción secundaria.

Cada pantalla debe tener un título único y un foco primario. Evitar que la puntuación, la gamificación o la comparación desplacen la tarea de aprendizaje.

## Dashboard: referencia principal

### Objetivo y estructura

Ayudar al estudiante a decidir qué estudiar ahora, revisar su avance y entender qué significan sus cifras. No diagnosticar dominio a partir de pocas respuestas ni presentar una estimación como resultado ICFES.

**Escritorio (desde 1200 px):** marco de dos columnas: barra lateral persistente de aproximadamente 200 px y contenido flexible. En el área principal, margen interior aproximado de 22–28 px y separación de 16 px. Bienvenida en la parte superior, seguida por una tarjeta de estimación/meta que ocupa todo el ancho. Debajo, cuadrícula de tres columnas de ancho similar: rendimiento por áreas ocupa la primera columna y se extiende en altura; evolución ocupa la parte superior de la segunda; fortalezas ocupa la parte superior de la tercera; comparación nacional queda debajo de evolución y siguiente paso debajo de fortalezas. La distribución debe colapsar si el contenido no cabe, sin reducir tipografía.

La jerarquía observada es: bienvenida → tarjeta principal y CTA → tres paneles de aprendizaje → comparación y recomendación. Usar fondo Azul Medianoche, navegación lateral del mismo tono con separación sutil, tarjetas Azul Cobalto ligeramente diferenciadas, texto principal Blanco Hielo y secundarios con contraste validado. Cian para la barra de progreso; naranja para el CTA con texto Azul Medianoche (la imagen parece usar texto claro y debe corregirse). Limitar bordes/sombras y evitar degradados intensos.

### Componentes del dashboard

1. **Barra lateral:** marca DESPEGA y eslogan; tres apartados funcionales: **Aprender**, **Mi progreso** y **Simulacros**. Inicio y Perfil son accesos auxiliares; no incluir Diagnóstico, Aprende, Demuestra lo aprendido, Meta, Estadísticas, Historial ni Práctica libre como opciones independientes. Diagnóstico se inicia desde Inicio. Iconos lineales sencillos y etiquetas visibles; activo con superficie Cobalto, indicador de borde y texto, no solo color. En móvil se reutilizan las mismas etiquetas y rutas.
2. **Bienvenida:** título amplio “¡Hola! Es hora de seguir avanzando” o variante neutral si no hay nombre; saludo no requiere nombre legal. Acción secundaria “Ver historial” solo si hay cuenta y datos. El eslogan permanece en marca/barra lateral, no se duplica en el saludo.
3. **Tarjeta de progreso/meta:** separar tres conceptos mediante etiquetas visibles:
   - “Estimación DESPEGA” (solo si hay método implementado y validado), con escala, fecha de cálculo, intentos elegibles y enlace “Cómo se calcula”. En el mockup, `347/500` es dato ficticio y no habilita su presentación como estimación real.
   - “Meta personal” con un único valor por estudiante, `meta_puntaje/500`, compartido por dashboard y bloque Meta dentro de Mi progreso. El CTA “Editar meta” lleva a ese bloque. La meta es objetivo, no predicción. El ejemplo del mockup es `430/500` en todos los lugares donde se repita; corregir la discrepancia visual `437/500` a `430/500`.
   - El resultado oficial ICFES no forma parte de los datos que DESPEGA calcula o conserva en el MVP; no mostrar un número oficial en dashboard. Explicar que el resultado oficial se consulta en ICFES y no equivale a una medición DESPEGA.
   Mostrar “Continuar practicando” como botón naranja principal que lleva a Aprender, con texto Azul Medianoche. El indicador cian representa progreso estimado hacia la meta y solo aparece si hay estimación validada. Si no, mantener el valor de la meta y mostrar “Completa actividades para ver tu evolución”, sin porcentaje ni barra engañosa. En el ejemplo ficticio `347/500` frente a meta `430/500`, la proporción sería cerca de 81%; no usar el gráfico de puntos del mockup como serie real.
4. **Rendimiento en cinco áreas:** Lectura Crítica, Matemáticas, Sociales y Ciudadanas, Ciencias Naturales e Inglés. Respetar una tarjeta vertical como en la referencia; cada fila muestra icono lineal, nombre, barra y porcentaje o aciertos/total legibles. No dejar barras sin cifra/etiqueta accesible. El porcentaje se calcula solo con intentos respondidos. Incluir muestra y periodo; si es escasa, decirlo y no afirmar “dominio”. Color acompañado por texto/icono. Orden curricular fijo, no ordenar automáticamente por “peor”.
5. **Evolución histórica:** gráfica de líneas o puntos, una serie claramente identificada y fechas legibles; no mezclar puntaje de práctica, estimación DESPEGA ni resultado oficial. Las etiquetas 2021–2025 y la curva dibujada en el mockup no son historial real: sustituir por datos del estudiante o estado vacío. Selector de periodo solo si hay suficientes registros. Tooltip accesible con fecha, tipo de resultado, valor y muestra. Añadir resumen textual y tabla equivalente para lectores de pantalla; no depender de hover.
6. **Fortalezas y aspectos por mejorar:** dos listas breves derivadas de respuestas asociadas a competencia/evidencia, cada una con aciertos/total y periodo. Corregir los errores de escritura de la imagen; rótulos de ejemplo pueden ser “Comprensión lectora” o “Análisis de datos”, pero el texto final debe venir del catálogo curricular validado, no de etiquetas inventadas. Los rótulos/categorías del mockup son ejemplos ficticios hasta esa validación. Si la muestra es escasa, decirlo. Cada elemento enlaza a práctica filtrada. No usar etiquetas fijas tipo “débil”.
7. **Comparativa nacional:** conservar la tarjeta inferior de la referencia, pero no usar el texto genérico en inglés ni cifras sin fuente. Comparar solo resultados en escalas compatibles; incluir año, enlace a fuente, población/cohorte, área, escala y nota metodológica. Si no existe dato verificable, mostrar “Referencia nacional no disponible”. No inventar promedio, ranking ni percentil. Si la meta se repite en esta tarjeta en un prototipo, usar exactamente el mismo valor de la tarjeta principal; no confundir la meta con una referencia nacional.
8. **Siguiente paso:** una recomendación explicable (“Reforzar interpretación de textos: 4/10 en esta muestra — ejemplo ficticio”) y botón “Ver clases de esta competencia”. Indicar qué dato la generó. Si no hay datos, ofrecer iniciar diagnóstico o abrir Aprender; no personalizar mediante inferencias opacas.

### Estados del dashboard

- **Carga:** estructura estable con skeleton discreto; etiquetas accesibles “Cargando tu progreso”. No mostrar ceros falsos.
- **Sin datos:** bienvenida, explicación breve y CTA “Iniciar diagnóstico” y enlace “Explorar prácticas”. No representar áreas como 0% ni simular una gráfica.
- **Muestra insuficiente:** conservar conteos reales, ocultar etiquetas concluyentes y explicar “Aún hay pocas respuestas para observar una tendencia”.
- **Error/red:** mantener navegación; informar qué no cargó y ofrecer reintento. No borrar un intento local no sincronizado ni mostrar guardado ficticio.
- **Sin cuenta:** dashboard de sesión puede mostrar resultado temporal disponible en el navegador; explicar que historial y meta persistentes requieren registro, sin interrumpir la práctica.

## Navegación y comportamiento adaptable

- El menú lateral presenta en este orden Aprender, Mi progreso y Simulacros. Inicio y Perfil quedan como accesos auxiliares. Mi progreso es una sola pantalla con bloques internos para meta, promedios, cinco áreas, evolución e historial; esos bloques no aparecen como opciones del menú. Aprende y Demuestra lo aprendido son experiencias dentro de cada clase. Simulacros no depende de completar clases.
- **Escritorio (≥1200 px):** sidebar fija o sticky; contenido 12 columnas; simulacro usa área central más navegador de preguntas lateral si cabe.
- **Tablet (768–1199 px):** sidebar compactable a rail con etiquetas accesibles; dashboards en dos columnas cuando cada tarjeta conserva ancho legible; de lo contrario, una columna. No reducir fuente para forzar dos columnas.
- **Móvil (<768 px):** sidebar se convierte en menú accesible (drawer); navegación inferior puede mostrar los mismos cinco destinos: Inicio, Aprender, Mi progreso, Simulacros y Perfil. Mantener nombres/rutas iguales al escritorio. Orden del dashboard: bienvenida/acción, meta y estimación, áreas, siguiente paso, fortalezas, evolución, comparación. Tarjetas a ancho completo, gráficos con tabla/resumen; no usar carruseles para ocultar datos importantes.
- **Anchos angostos/zoom:** reflujo sin desplazamiento horizontal a 320 CSS px; tablas se convierten en filas apiladas o contenedor etiquetado; foco no queda oculto por cabeceras fijas.
- **Tacto:** controles cómodos (objetivo 44×44 CSS px), separación suficiente y acciones destructivas confirmadas. En simulacro, teclado y botones permanecen utilizables con teclado virtual.

## Aprende y demuestra lo aprendido

**Aprender** es la opción del menú que abre la navegación curricular. Dentro de cada clase se ofrecen dos experiencias vinculadas: “Aprende” y “Demuestra lo aprendido”. Esta última no es una sección independiente del menú. Simulacros permanece como apartado opcional separado.

### Navegación curricular: áreas, competencias y clases

- **Objetivo:** encontrar una clase pertinente y entender su estado antes de abrirla.
- **Estructura/componentes:** encabezado “Aprender”; cinco áreas; al seleccionar una, lista de competencias; al seleccionar una competencia, lista ordenada de clases con título, descripción breve, tiempo de lectura si está editorialmente definido y estado. Cada clase ofrece “Aprende” y “Demuestra lo aprendido”; la segunda aparece bloqueada hasta completar la primera. No mostrar contadores sin datos publicados.
- **Acciones/navegación:** área → competencia → clase → Aprende → Demuestra lo aprendido. La actividad se desbloquea únicamente al completar la clase; explicar el requisito en texto además del estado visual.
- **Estados:** carga con skeleton; competencia sin clases publicadas con mensaje y regreso; error con reintento conservando la selección. Sin cuenta, se puede leer el material; el progreso persistente requiere cuenta, según la decisión vigente.
- **Responsive:** lista/tarjetas de una columna en móvil, filtros en panel accesible si se agregan; mantener el contexto de área y competencia en migas/título.

### Clase educativa

- **Objetivo:** enseñar una competencia mediante una secuencia independiente de texto y recursos visuales útiles.
- **Estructura/componentes:** título, área y competencia; índice de secciones; cuerpo tipográfico legible con bloques para introducción, conceptos, reconocimiento de preguntas, método de resolución, ejemplo paso a paso, errores frecuentes y resumen; navegación anterior/siguiente y progreso textual. Diagramas/imágenes con texto alternativo y licencia registrada.
- **Acciones/navegación:** navegar entre bloques y clases; al final, acción explícita “Terminar clase”. La propuesta es marcar completada tras alcanzar el último bloque obligatorio y confirmar; no inferir aprendizaje por tiempo en pantalla. Luego habilitar “Demuestra lo aprendido” para esta clase. El criterio de finalización requiere aprobación.
- **Estados:** carga; clase no disponible/publicada aún; error de contenido con reintento; progreso local no sincronizado claramente identificado. No mostrar como completada si el guardado falla.
- **Responsive:** una columna en todos los tamaños; índice plegable en móvil; controles grandes y lectura sin scroll horizontal. No depender de imágenes ni de contenido audiovisual.

### Actividad asociada a la clase

- **Objetivo:** comprobar lo trabajado en esa clase concreta.
- **Estructura/componentes:** portada con título de clase, instrucciones, cantidad específica de preguntas y acción de inicio; vista de una pregunta con opciones accesibles, navegación y progreso; confirmación de entrega; pantalla final de retroalimentación.
- **Acciones/navegación:** se entra desde una clase completada. Permitir responder, revisar y entregar; no revelar si una respuesta es correcta ni su explicación hasta enviar toda la actividad. Al finalizar, presentar correctas e incorrectas, explicación, resultado con aciertos/total y aspectos por mejorar. Enlace para volver a la clase o continuar a otra clase.
- **Estados:** bloqueada con explicación y enlace a la clase; carga; actividad no publicada; intento en curso con guardado confirmado o fallo claramente indicado; entrega pendiente con confirmación; resultado vacío solo si se entregó con cero aciertos, nunca confundirlo con falta de datos; error al entregar con reintento idempotente.
- **Responsive:** una pregunta por vista en móvil, opciones apiladas y navegación accesible; resumen de resultado antes del detalle, con desgloses apilados.

### Componentes compartidos del flujo

`AreaCard`, `CompetencyCard`, `ClassListItem` con estado textual, `LessonSectionNav`, `LessonContentBlock`, `QuestionCard`, `AnswerOptionGroup`, `QuestionNavigator`, `AttemptProgress`, `SubmitConfirmation`, `FeedbackSummary`, `BreakdownList` y `EmptyState`. Son responsabilidades propuestas, no componentes implementados. `QuestionCard` y controles de respuesta pueden reutilizarse con práctica/simulacros; la política de revelar feedback la determina el tipo de intento, no el componente visual.

## Especificación de pantallas y flujos

Para todas las pantallas: conservar encabezado, navegación, tipografía, paleta, foco y estados anteriores. Los valores de wireframe son ficticios y deben llevar esa marca. Los estados de carga, vacío y error son parte del diseño, no excepciones.

### 1. Landing page

- **Objetivo:** explicar propósito gratuito y dirigir a diagnóstico o Aprender sin exigir cuenta.
- **Estructura/componentes:** encabezado con marca y navegación (Cómo funciona, Áreas, Iniciar sesión); hero con nombre, eslogan, descriptor y CTA “Iniciar diagnóstico”; visual original y ligero (órbita/lanzamiento lineal, no ilustración recargada); resumen de cinco áreas, cómo funciona, qué significa/no significa el puntaje, acceso a Aprender y pie con privacidad, contacto y fuentes.
- **Información:** preparación Saber 11, funciones gratuitas esenciales y aviso de que DESPEGA no es el ICFES. No prometer puntaje ni resultado.
- **Acciones/navegación:** CTA diagnóstico lleva a instrucciones; “Aprender” abre la selección de área; login solo lleva a acceso.
- **Estados:** carga con contenido esencial renderizado; vacío no aplica a contenido editorial (si falta, omitir módulo); error de recursos conserva texto/CTA y alt text.
- **Responsive:** hero en una columna en móvil, CTA visible sin scroll excesivo, áreas en lista o tarjetas apiladas; evitar decoraciones que empujen acción bajo el pliegue.

### 2. Diagnóstico inicial

- **Objetivo:** observar un punto de partida en las cinco áreas e identificar fortalezas/dificultades orientativas sin crear cuenta.
- **Estructura/componentes:** introducción y duración orientativa; alcance y aviso de resultado no oficial; pasos/progreso con “Pregunta n de N”; selector de opción; anterior/siguiente y confirmar respuesta; guardar avance solo en sesión de navegador, con salida/reinicio claros.
- **Información:** pregunta original, área y competencia en lenguaje entendible; no revelar respuesta correcta hasta contestar. No solicitar identidad, correo, colegio ni fecha de nacimiento.
- **Acciones/navegación:** empezar, responder, revisar/cambiar respuesta y entregar. Confirmar salida si se perdería el estado temporal.
- **Estados:** carga del ítem con skeleton; vacío si no hay diagnóstico publicado, explicar y permitir ir a Aprender; error de red con reintento y preservar selecciones locales; finalización con confirmación.
- **Responsive:** una pregunta por vista en móvil, opciones amplias y apiladas; progreso compacto y anunciado a lector; evitar panel lateral.

### 3. Resultados del diagnóstico

- **Objetivo:** presentar aciertos por área y sugerir un primer paso sin concluir dominio.
- **Estructura/componentes:** título “Tu punto de partida”; resumen de número respondido/total; cinco barras etiquetadas con porcentaje y conteo; fortalezas/áreas para seguir aprendiendo con muestras; aviso “Orientativo, no es puntaje oficial ni estimación ICFES”; CTA para ir a Aprender y opción de crear cuenta para guardar (no obligatoria para leer el resultado actual).
- **Información:** cada área con aciertos/total, fecha de sesión y cautela por tamaño de muestra. Si el diagnóstico no permite calcular estimación validada, no mostrarla.
- **Acciones/navegación:** abrir Aprender en el área correspondiente, repetir diagnóstico si se ofrece, crear cuenta para persistir (flujo de Auth pendiente de decisión técnica).
- **Estados:** carga; vacío/error con reintentar diagnóstico; resultado parcial si se interrumpió, marcado incompleto y sin usarlo para fortalezas concluyentes.
- **Responsive:** barras horizontales con valor numérico; resumen textual antes de visualización; botones apilados en móvil.

### 4. Registro e inicio de sesión

- **Objetivo:** permitir guardar historial y meta, con recolección mínima.
- **Estructura/componentes:** pantalla simple con marca, propósito del registro, método de autenticación autorizado, aviso de privacidad y consentimiento requerido según flujo aprobado; formularios etiquetados solo si el método elegido los requiere.
- **Información:** explicar qué se guardará (perfil mínimo, intentos, meta), para qué y cómo pedir acceso/eliminación. No solicitar datos opcionales sin propósito.
- **Acciones/navegación:** la arquitectura objetivo está en [Autenticación y acceso](arquitectura-propuesta.md#autenticación-y-acceso): Firebase Authentication con registro `name`, `username`, `password` y acceso username/password. No ofrecer email, Google OAuth ni otros métodos sociales. El backend para custom auth debe elegirse antes de integrar. El código de recuperación se contempla tras el alta, pero su flujo técnico y jurídico no está aprobado ni implementado. El acceso público e invitado seguirá disponible.
- **Estados:** interfaz futura contempla carga/espera, autorización o cuenta pendiente solo si el flujo aprobado lo requiere, sesión expirada, error de credenciales sin revelar si un username existe, límite de intentos con mensaje y salida; estado vacío no aplica. No asumir verificación por email. Actualmente Firebase no está conectado, la interfaz no registra ni inicia sesión y los controles legales permanecen deshabilitados; no hay altas públicas ni autorización para persistir datos reales.
- **Responsive:** formulario de una columna, teclado apropiado, campos 100% y errores asociados al campo. Nunca perder el resultado invitado por iniciar registro; preservarlo localmente durante el flujo con expiración clara.

### 5. Dashboard

Seguir la especificación detallada de “Dashboard: referencia principal” arriba. En móvil se reorganiza verticalmente; no se eliminan etiquetas de fuente, denominador o tipo de puntaje.

### 6. Selección de áreas y competencias

- **Objetivo:** seleccionar el área y competencia dentro del apartado Aprender.
- **Estructura/componentes:** catálogo de cinco áreas; cada área abre sus competencias y clases disponibles, según el flujo “Navegación curricular” documentado arriba.
- **Acciones/navegación:** seleccionar área → competencia → clase. No hay catálogo de práctica libre ni pantalla de selección independiente.
- **Estados y responsive:** aplicar los estados de carga, vacío, error y adaptación descritos en el flujo Aprender anterior.

### 7. Aprende y Demuestra lo aprendido

Cada clase ofrece las dos experiencias y estados ya definidos en “Clase educativa” y “Actividad asociada a la clase”. No crear una entrada lateral ni un destino separado para ninguna de ellas. La actividad espera a que se complete la clase y presenta retroalimentación al entregar todas sus preguntas.

### 8. Simulacros

- **Objetivo:** ofrecer una evaluación opcional, independiente del aprendizaje y de las actividades por clase.
- **Estructura/componentes:** selector de tres modalidades: por área (una de cinco), múltiple (selección de 2 a 5 áreas) y completo (cinco áreas); ficha previa con áreas, cantidad, tiempo sugerido y, para completo, blueprint/edición; instrucciones, confirmación y luego temporizador, navegador numerado, estados respondida/sin responder/marcar para revisar y entrega confirmada.
- **Información:** en área y múltiple, elegir 10–100 preguntas. En completo, cantidad fija superior a 100 solo si la estructura oficial vigente verificada así lo exige. Mostrar fuente/edición/versionado y aviso “Simulacro DESPEGA, no es examen oficial”. No exponer cifras de estructura no validadas. Guardado e indicación de conexión claros; tiempo sugerido previo no sustituye la configuración cronometrada de la versión elegida.
- **Acciones/navegación:** elegir modalidad/áreas/cantidad, revisar tiempo sugerido, comenzar, navegar, marcar y entregar; mostrar preguntas pendientes antes de confirmar. No se requiere haber completado clases. Todo intento enviado debe generar y guardar un resultado. Cuenta: historial persistente; visitante: propuesta de intento temporal ligado a sesión anónima, sin PII y con expiración, no incorporado al historial de cuenta. Requiere aprobar privacidad y TTL.
- **Estados:** carga de plantilla; catálogo vacío con enlace a Aprender; intento sin preguntas no se inicia; error de conexión muestra último guardado y reintentar; expiración informa entrega/cierre según resultado confirmado. Nunca fingir autosave.
- **Responsive:** escritorio: pregunta central y navegación compacta lateral; tablet: navegación plegable; móvil: pregunta a pantalla completa y selector de números en hoja/modal accesible; temporizador visible pero discreto; no hacer navegación fija que tape teclado/contexto.

### 9. Resultados de simulacros

- **Objetivo:** explicar desempeño al finalizar el simulacro y permitir revisión/aprendizaje; no revelar correctas durante la sesión.
- **Estructura/componentes:** encabezado con fecha, modo y duración; tarjeta de puntaje formativo (aciertos/total); desgloses de áreas y competencias; revisión de cada pregunta y explicación; CTA para ver clases relacionadas en Aprender.
- **Información:** mostrar modalidad, áreas efectivamente evaluadas, aciertos/total, porcentaje formativo y, si procede, desgloses por área compatibles. Etiquetar “Resultado formativo DESPEGA”; estimación DESPEGA en escala 0–500 solo con metodología validada. El simulacro no es un resultado oficial ICFES y no se convierte a escala oficial por regla de tres. Toda gráfica/indicador tiene denominador o fuente.
- **Acciones/navegación:** revisar respuesta, abrir clases relacionadas, volver a Inicio o Mi progreso; el registro permite guardar historial si aún no hay cuenta, conservando vista temporal.
- **Estados:** carga; falta de respuestas indica intento incompleto; error de resultado permite recargar y no crear resultado duplicado; muestra pequeña con advertencia.
- **Responsive:** resumen primero; tabla de desgloses apilada en móvil con nombre, valor, muestra y descripción textual.

### 10. Mi progreso: estadísticas e historial

- **Objetivo:** reunir en una sola sección el resumen de puntajes, metas, comparación nacional, áreas, evolución e historial.
- **Estructura/componentes:** tres referencias generales diferenciadas en escala 0–500: meta personal, promedio estimado del estudiante y promedio nacional oficial comparable; cada una con etiqueta textual, valor/fuente/estado. Añadir desempeño formativo para las cinco áreas y comparación con referencia nacional de área cuando exista; usar la escala publicada de área y no convertirla a 0–500 sin metodología validada. Incluir evolución cronológica accesible e historial de simulacros con modalidad, áreas, fecha, aciertos/total y resultado. El selector de tipo/periodo filtra series sin unir escalas.
- **Información:** meta es un objetivo; promedio estimado no se muestra hasta validar el método y disponer de muestra apta; promedio nacional total y por área indica fuente, año, población y escala. Los resultados por área/múltiple/completo actualizan solamente áreas/series compatibles; porcentajes de distinto alcance no se promedian. No hay conversión automática a puntaje oficial. Fechas reales, nada de interpolación.
- **Acciones/navegación:** cambiar periodo, filtrar área, editar la meta en su bloque y abrir resultados de origen. No navegar a páginas independientes de Meta, Estadísticas o Historial.
- **Estados:** carga; si no hay simulacros, estado vacío sin puntaje, gráfico ni promedio del estudiante ficticio, con acción opcional para iniciar uno; referencia nacional no disponible con fuente/edición explicada; muestra insuficiente; error con reintento y filtros preservados.
- **Responsive:** la tabla es alternativa completa; en móvil mostrar resumen textual más puntos por fecha, no un gráfico diminuto.

### 11. Bloque Meta personal dentro de Mi progreso

- **Objetivo:** definir y consultar un objetivo que el estudiante elige en escala de 0 a 500.
- **Estructura/componentes:** control numérico accesible y validación 0–500; valor actual destacado; explicación de diferencia entre meta y resultado; progreso hacia meta solo cuando una estimación DESPEGA validada esté disponible.
- **Información:** el mismo valor `target_score` en dashboard y Mi progreso. En el mockup de esta referencia se usa “430/500 — dato ficticio” en todas las apariciones. Mostrar fecha/método de estimación si existe; si no, indicar que aún no se calcula progreso numérico.
- **Acciones/navegación:** crear/editar/guardar/cancelar dentro del bloque de Mi progreso; confirmar cambio si se reemplaza; establecer meta requiere cuenta. Sin cuenta permitir conocer la función y llevar al acceso, sin bloquear Aprende ni simulacros.
- **Estados:** carga; sin meta con CTA “Definir meta”; error conserva valor previo y permite reintentar; rechazo de valor fuera del rango con mensaje específico.
- **Responsive:** control de rango puede acompañar campo numérico, pero no ser el único método; entrada cómoda en móvil.

### 12. Perfil y configuración

- **Objetivo:** acceso auxiliar para información de perfil y preferencias.
- **Estructura/componentes:** perfil mínimo (nombre elegido opcional, preferencias de accesibilidad/tema) y acciones de privacidad/exportar/eliminar según capacidades aprobadas. El historial y la meta residen solo en Mi progreso.
- **Información:** no pedir edad exacta, colegio ni datos demográficos sin necesidad definida.
- **Acciones/navegación:** gestionar perfil, cerrar sesión y solicitar exportación/eliminación conforme a flujo implementado; ofrecer enlace a Mi progreso sin duplicar allí sus datos.
- **Estados:** carga; perfil mínimo e historial vacío con CTA a practicar; error al guardar conserva datos existentes y explica recuperación; sesión expirada pide volver a acceder sin borrar contenido local no sincronizado.
- **Responsive:** historial como tarjetas resumidas en móvil, tabla en pantallas amplias; acciones de cuenta separadas de navegación educativa.

## Componentes reutilizables y contenido

- Botón primario naranja con texto oscuro; secundario con borde/tono neutro; destructivo separado y confirmado. Todos con focus ring visible.
- Barra de progreso con valor accesible, etiqueta y alternativa textual; no animación obligatoria.
- Para “Aprende”: tarjeta de área, competencia y clase con estado textual; índice/progreso de secciones; bloque de contenido adaptable para texto, fórmulas e ilustración.
- Para evaluación: grupo de opciones accesible, navegación de preguntas, confirmación de entrega y revisión final reutilizables. “Demuestra lo aprendido” y simulacros no muestran feedback por ítem antes de la entrega completa.
- Para “Mi progreso”: referencia general etiquetada (meta/estimación/media nacional), desglose por área, estado vacío y tabla/lista de intentos; cada visual conserva denominador, escala, fuente y texto equivalente.
- Etiquetas explícitas en UI: **Formativo DESPEGA** y **Estimación DESPEGA**. En texto de ayuda aclarar que el resultado oficial ICFES es externo y distinto; no etiquetar como oficial una cifra calculada por DESPEGA.
- Gráficas acompañadas por tabla/resumen; barras con nombre del área, porcentaje y conteo; patrones/íconos además del color.
- Formularios con `label`, ayuda y error vinculados; no usar placeholder como única etiqueta. Diálogos con foco contenido y devuelto al cierre.
- Copy breve, español claro y sin errores: “Aspectos por mejorar”, “Comparación nacional”, “Ver clases de esta competencia”. Evitar faltas tipográficas del mockup y corregirlas editorialmente.
- Ilustraciones e iconos originales o de licencia compatible. No calcar la imagen si contiene recursos de procedencia/licencia desconocida.

## Accesibilidad y calidad visual

- Objetivo WCAG 2.2 AA en páginas y flujos clave; navegación completa por teclado, foco lógico/visible, foco no oculto, controles táctiles y estados de error anunciados.
- Usar HTML semántico, encabezados jerárquicos, regiones de navegación identificadas, radios agrupados con `fieldset/legend` y texto alternativo útil; decoración con alt vacío.
- Gráficos con resumen textual y tabla de los mismos datos; no comunicar comparaciones solo con color, posición o hover. Contemplar patrones distinguibles en gráficos.
- Reflow a 320 CSS px, zoom 200%, orientación vertical y movimiento reducido. No autoplay ni temporizador animado/febril.
- Revisar redacción, contraste de cada estado (hover, disabled, selected, error), tema claro/oscuro y contenido de prueba antes de implementar.

## Pendientes de diseño antes de ampliar el frontend y publicar

1. La referencia disponible es `docs/referencias/dashboard-despega.jpeg`; alinear el nombre/enlace a esa extensión si se normaliza el inventario de referencias. La ruta `.png` mencionada originalmente no existe.
2. Confirmar fuente, año, licencia y comparabilidad para la referencia nacional. Sin esa verificación, diseñar y mostrar el estado “no disponible”.
3. Definir metodología/versionado de estimación DESPEGA. Hasta entonces, ocultar cifra y progreso numérico hacia la meta.
4. Diseñar el backend de custom auth para Firebase Authentication y el código de recuperación, junto con la aprobación de privacidad de menores. No implementar registro ni persistencia real hasta cerrar esos bloqueos.
5. Seleccionar umbrales de muestra para advertencias de suficiencia con revisión educativa; no codificar un umbral arbitrario como hecho psicométrico.
6. Probar wireframes con estudiantes/docentes y completar revisión de accesibilidad. El dashboard y un recorrido piloto de Aprender/Mi progreso ya están implementados por fases; consulta el estado exacto en [README](../README.md). Esta especificación no aprueba por sí sola todo el alcance restante.
7. Resolver los criterios de finalización/desbloqueo, reintentos, persistencia de simulacros invitados, blueprint/tiempos y reglas de agregación listados en [decisiones pendientes](decisiones-pendientes.md) antes de generalizar la experiencia a producción, conectar servicios o publicar.
