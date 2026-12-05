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

1. **Barra lateral:** marca DESPEGA y eslogan pequeño; navegación Inicio, Diagnóstico, Practicar, Simulacros, Mi progreso, Mi meta y Perfil y configuración (alinear texto final con rutas reales). Iconos lineales sencillos y etiquetas visibles; activo con superficie Cobalto, indicador de borde y texto, no solo color. En móvil se convierte en drawer/nav compacta. No mostrar botones inactivos.
2. **Bienvenida:** título amplio “¡Hola! Es hora de seguir avanzando” o variante neutral si no hay nombre; saludo no requiere nombre legal. Acción secundaria “Ver historial” solo si hay cuenta y datos. El eslogan permanece en marca/barra lateral, no se duplica en el saludo.
3. **Tarjeta de progreso/meta:** separar tres conceptos mediante etiquetas visibles:
   - “Estimación DESPEGA” (solo si hay método implementado y validado), con escala, fecha de cálculo, número de prácticas/muestra y enlace “Cómo se calcula”. En el mockup, `347/500` es dato ficticio y no habilita su presentación como estimación real.
   - “Meta personal” con un único valor por estudiante, `meta_puntaje/500`, compartido por dashboard, perfil y pantalla Meta. CTA “Editar meta”. La meta es objetivo, no predicción. El ejemplo del mockup es `430/500` en todos los lugares donde se repita; corregir la discrepancia visual `437/500` a `430/500`.
   - El resultado oficial ICFES no forma parte de los datos que DESPEGA calcula o conserva en el MVP; no mostrar un número oficial en dashboard. Explicar que el resultado oficial se consulta en ICFES y no equivale a una medición DESPEGA.
   Mostrar “Continuar practicando” como botón naranja principal, con texto Azul Medianoche. El indicador cian representa progreso estimado hacia la meta y solo aparece si hay estimación validada. Si no, mantener el valor de la meta y mostrar “Completa prácticas para ver tu evolución”, sin porcentaje ni barra engañosa. En el ejemplo ficticio `347/500` frente a meta `430/500`, la proporción sería cerca de 81%; no usar el gráfico de puntos del mockup como serie real.
4. **Rendimiento en cinco áreas:** Lectura Crítica, Matemáticas, Sociales y Ciudadanas, Ciencias Naturales e Inglés. Respetar una tarjeta vertical como en la referencia; cada fila muestra icono lineal, nombre, barra y porcentaje o aciertos/total legibles. No dejar barras sin cifra/etiqueta accesible. El porcentaje se calcula solo con intentos respondidos. Incluir muestra y periodo; si es escasa, decirlo y no afirmar “dominio”. Color acompañado por texto/icono. Orden curricular fijo, no ordenar automáticamente por “peor”.
5. **Evolución histórica:** gráfica de líneas o puntos, una serie claramente identificada y fechas legibles; no mezclar puntaje de práctica, estimación DESPEGA ni resultado oficial. Las etiquetas 2021–2025 y la curva dibujada en el mockup no son historial real: sustituir por datos del estudiante o estado vacío. Selector de periodo solo si hay suficientes registros. Tooltip accesible con fecha, tipo de resultado, valor y muestra. Añadir resumen textual y tabla equivalente para lectores de pantalla; no depender de hover.
6. **Fortalezas y aspectos por mejorar:** dos listas breves derivadas de respuestas asociadas a competencia/evidencia, cada una con aciertos/total y periodo. Corregir los errores de escritura de la imagen; rótulos de ejemplo pueden ser “Comprensión lectora” o “Análisis de datos”, pero el texto final debe venir del catálogo curricular validado, no de etiquetas inventadas. Los rótulos/categorías del mockup son ejemplos ficticios hasta esa validación. Si la muestra es escasa, decirlo. Cada elemento enlaza a práctica filtrada. No usar etiquetas fijas tipo “débil”.
7. **Comparativa nacional:** conservar la tarjeta inferior de la referencia, pero no usar el texto genérico en inglés ni cifras sin fuente. Comparar solo resultados en escalas compatibles; incluir año, enlace a fuente, población/cohorte, área, escala y nota metodológica. Si no existe dato verificable, mostrar “Referencia nacional no disponible”. No inventar promedio, ranking ni percentil. Si la meta se repite en esta tarjeta en un prototipo, usar exactamente el mismo valor de la tarjeta principal; no confundir la meta con una referencia nacional.
8. **Siguiente paso:** una recomendación explicable (“Practica interpretación de textos: 4/10 en esta muestra — ejemplo ficticio”) y botón “Practicar esta competencia”. Indicar qué dato la generó. Si no hay datos, ofrecer iniciar diagnóstico o escoger un área; no personalizar mediante inferencias opacas.

### Estados del dashboard

- **Carga:** estructura estable con skeleton discreto; etiquetas accesibles “Cargando tu progreso”. No mostrar ceros falsos.
- **Sin datos:** bienvenida, explicación breve y CTA “Iniciar diagnóstico” y enlace “Explorar prácticas”. No representar áreas como 0% ni simular una gráfica.
- **Muestra insuficiente:** conservar conteos reales, ocultar etiquetas concluyentes y explicar “Aún hay pocas respuestas para observar una tendencia”.
- **Error/red:** mantener navegación; informar qué no cargó y ofrecer reintento. No borrar un intento local no sincronizado ni mostrar guardado ficticio.
- **Sin cuenta:** dashboard de sesión puede mostrar resultado temporal disponible en el navegador; explicar que historial y meta persistentes requieren registro, sin interrumpir la práctica.

## Navegación y comportamiento adaptable

- **Escritorio (≥1200 px):** sidebar fija o sticky; contenido 12 columnas; simulacro usa área central más navegador de preguntas lateral si cabe.
- **Tablet (768–1199 px):** sidebar compactable a rail con etiquetas accesibles; dashboards en dos columnas cuando cada tarjeta conserva ancho legible; de lo contrario, una columna. No reducir fuente para forzar dos columnas.
- **Móvil (<768 px):** sidebar se convierte en menú accesible (drawer) y navegación inferior de hasta cinco destinos principales; los otros destinos desde “Más”/menú. Orden de dashboard: bienvenida/acción, meta y estimación, áreas, siguiente paso, fortalezas, evolución, comparación. Tarjetas a ancho completo, gráficos con tabla/resumen; no usar carruseles para ocultar datos importantes.
- **Anchos angostos/zoom:** reflujo sin desplazamiento horizontal a 320 CSS px; tablas se convierten en filas apiladas o contenedor etiquetado; foco no queda oculto por cabeceras fijas.
- **Tacto:** controles cómodos (objetivo 44×44 CSS px), separación suficiente y acciones destructivas confirmadas. En simulacro, teclado y botones permanecen utilizables con teclado virtual.

## Especificación de pantallas y flujos

Para todas las pantallas: conservar encabezado, navegación, tipografía, paleta, foco y estados anteriores. Los valores de wireframe son ficticios y deben llevar esa marca. Los estados de carga, vacío y error son parte del diseño, no excepciones.

### 1. Landing page

- **Objetivo:** explicar propósito gratuito y dirigir a diagnóstico o práctica sin exigir cuenta.
- **Estructura/componentes:** encabezado con marca y navegación (Cómo funciona, Áreas, Iniciar sesión); hero con nombre, eslogan, descriptor y CTA “Iniciar diagnóstico”; visual original y ligero (órbita/lanzamiento lineal, no ilustración recargada); resumen de cinco áreas, cómo funciona, qué significa/no significa el puntaje, acceso a prácticas y pie con privacidad, contacto y fuentes.
- **Información:** preparación Saber 11, funciones gratuitas esenciales y aviso de que DESPEGA no es el ICFES. No prometer puntaje ni resultado.
- **Acciones/navegación:** CTA diagnóstico lleva a instrucciones; “Practicar” permite elegir área; login solo lleva a acceso.
- **Estados:** carga con contenido esencial renderizado; vacío no aplica a contenido editorial (si falta, omitir módulo); error de recursos conserva texto/CTA y alt text.
- **Responsive:** hero en una columna en móvil, CTA visible sin scroll excesivo, áreas en lista o tarjetas apiladas; evitar decoraciones que empujen acción bajo el pliegue.

### 2. Diagnóstico inicial

- **Objetivo:** observar un punto de partida en las cinco áreas e identificar fortalezas/dificultades orientativas sin crear cuenta.
- **Estructura/componentes:** introducción y duración orientativa; alcance y aviso de resultado no oficial; pasos/progreso con “Pregunta n de N”; selector de opción; anterior/siguiente y confirmar respuesta; guardar avance solo en sesión de navegador, con salida/reinicio claros.
- **Información:** pregunta original, área y competencia en lenguaje entendible; no revelar respuesta correcta hasta contestar. No solicitar identidad, correo, colegio ni fecha de nacimiento.
- **Acciones/navegación:** empezar, responder, revisar/cambiar respuesta y entregar. Confirmar salida si se perdería el estado temporal.
- **Estados:** carga del ítem con skeleton; vacío si no hay diagnóstico publicado, explicar y permitir ir a prácticas disponibles; error de red con reintento y preservar selecciones locales; finalización con confirmación.
- **Responsive:** una pregunta por vista en móvil, opciones amplias y apiladas; progreso compacto y anunciado a lector; evitar panel lateral.

### 3. Resultados del diagnóstico

- **Objetivo:** presentar aciertos por área y sugerir un primer paso sin concluir dominio.
- **Estructura/componentes:** título “Tu punto de partida”; resumen de número respondido/total; cinco barras etiquetadas con porcentaje y conteo; fortalezas/áreas para practicar con muestras; aviso “Orientativo, no es puntaje oficial ni estimación ICFES”; CTA para practicar y opción de crear cuenta para guardar (no obligatoria para leer el resultado actual).
- **Información:** cada área con aciertos/total, fecha de sesión y cautela por tamaño de muestra. Si el diagnóstico no permite calcular estimación validada, no mostrarla.
- **Acciones/navegación:** iniciar práctica por área, repetir diagnóstico si se ofrece, crear cuenta para persistir (flujo de Auth pendiente de decisión técnica).
- **Estados:** carga; vacío/error con reintentar diagnóstico; resultado parcial si se interrumpió, marcado incompleto y sin usarlo para fortalezas concluyentes.
- **Responsive:** barras horizontales con valor numérico; resumen textual antes de visualización; botones apilados en móvil.

### 4. Registro e inicio de sesión

- **Objetivo:** permitir guardar historial y meta, con recolección mínima.
- **Estructura/componentes:** pantalla simple con marca, propósito del registro, método de autenticación autorizado, aviso de privacidad y consentimiento requerido según flujo aprobado; formularios etiquetados solo si el método elegido los requiere.
- **Información:** explicar qué se guardará (perfil mínimo, intentos, meta), para qué y cómo pedir acceso/eliminación. No solicitar datos opcionales sin propósito.
- **Acciones/navegación:** crear cuenta, iniciar sesión, recuperar acceso solo cuando el método configurado lo soporte, volver al resultado temporal. No dar por decidida contraseña, correo u OAuth; el método sigue bloqueado hasta comprobar opción gratuita y recuperación adecuada.
- **Estados:** carga/espera, validación en línea, error de credenciales sin revelar si otra persona tiene cuenta, límite de intentos con mensaje y salida; estado vacío no aplica.
- **Responsive:** formulario de una columna, teclado apropiado, campos 100% y errores asociados al campo. Nunca perder el resultado invitado por iniciar registro; preservarlo localmente durante el flujo con expiración clara.

### 5. Dashboard

Seguir la especificación detallada de “Dashboard: referencia principal” arriba. En móvil se reorganiza verticalmente; no se eliminan etiquetas de fuente, denominador o tipo de puntaje.

### 6. Selección de áreas y competencias

- **Objetivo:** dejar que el estudiante elija práctica dirigida.
- **Estructura/componentes:** encabezado “¿Qué quieres practicar?”, cinco áreas en lista/tarjetas equivalentes, descripción breve; al elegir área, listado de competencias/evidencias y filtros disponibles (dificultad orientativa solo si está revisada; cantidad disponible).
- **Información:** nombres actuales del marco Saber 11 y contenidos activos. No mostrar conteos inventados; si la plataforma aún no publica preguntas de una competencia, indicarlo.
- **Acciones/navegación:** seleccionar área → competencia opcional → “Empezar práctica”; limpiar filtros y volver a áreas.
- **Estados:** carga skeleton; área vacía con explicación y sugerir otra competencia; error recargable.
- **Responsive:** tarjetas en una columna en móvil; filtros en panel desplegable accesible; chips con etiqueta y botón para quitar.

### 7. Práctica y resolución de preguntas

- **Objetivo:** practicar preguntas originales y aprender de la explicación.
- **Estructura/componentes:** encabezado de área/competencia; progreso textual; enunciado/contexto; opciones tipo radio; anterior/siguiente y “Marcar para revisar” cuando aplique; enviar respuesta; tras responder, panel de correcto/incorrecto con explicación pedagógica y análisis por opción disponible.
- **Información:** pregunta y opciones sin clave. La clave permanece protegida hasta que la respuesta del ítem se registre. Mostrar conteo de progreso; no usar colores solos. No incluir contenido de licencia no verificada.
- **Acciones/navegación:** seleccionar, cambiar antes de confirmar, enviar, ver explicación, continuar o salir con confirmación. Login no requerido para completar una sesión; solo historial persistente requiere cuenta.
- **Estados:** carga de pregunta; conjunto vacío con volver a selección; error de guardado indica si la respuesta quedó local o confirmada por servidor; reintento idempotente; sin conexión deja claro qué no se sincronizó.
- **Responsive:** pregunta ocupa ancho legible; opciones a ancho completo; contexto largo puede desplazarse naturalmente; navegación anterior/siguiente accesible sin tapar contenido.

### 8. Simulacros

- **Objetivo:** realizar simulacros cronometrados con preguntas distribuidas según estructura oficial versionada.
- **Estructura/componentes:** catálogo que distingue simulacro completo y por área; ficha con áreas, duración, cantidad y blueprint/edición; instrucciones; confirmación de inicio; intento con temporizador, navegador numerado, estados respondida/sin responder/marcar para revisar y entrega confirmada.
- **Información:** fuente/edición de la estructura y aviso prominente “Simulacro DESPEGA, no es examen oficial”. No mostrar cifras de estructura hasta verificar blueprint activo. El reloj del servidor manda si existe persistencia; la interfaz indica guardado confirmado.
- **Acciones/navegación:** comenzar, ir a pregunta, volver, marcar, entregar; resumen de pendientes antes de confirmar. Diagnóstico/simulacro de sesión puede realizarse sin login según producto; el historial solo se conserva con cuenta.
- **Estados:** carga de plantilla; catálogo vacío con enlace a práctica; intento sin preguntas no se inicia; error de conexión muestra último guardado y reintentar; expiración informa entrega/cierre según resultado confirmado. Nunca fingir autosave.
- **Responsive:** escritorio: pregunta central y navegación compacta lateral; tablet: navegación plegable; móvil: pregunta a pantalla completa y selector de números en hoja/modal accesible; temporizador visible pero discreto; no hacer navegación fija que tape teclado/contexto.

### 9. Resultados de simulacros

- **Objetivo:** explicar desempeño del intento y permitir revisión/aprendizaje.
- **Estructura/componentes:** encabezado con fecha, modo y duración; tarjeta de puntaje formativo (aciertos/total); desgloses de áreas y competencias; revisión de cada pregunta y explicación; CTA para práctica dirigida.
- **Información:** etiquetar “Resultado de práctica/simulacro DESPEGA” y “Estimación DESPEGA” (esta última solo con modelo validado). El MVP no almacena puntajes oficiales ICFES; explicar que son distintos y no convertir aciertos a escala oficial. Toda gráfica tiene denominador.
- **Acciones/navegación:** revisar respuesta, practicar competencia, volver al dashboard; registro ofrece guardar historial si aún no hay cuenta, conservando vista temporal.
- **Estados:** carga; falta de respuestas indica intento incompleto; error de resultado permite recargar y no crear resultado duplicado; muestra pequeña con advertencia.
- **Responsive:** resumen primero; tabla de desgloses apilada en móvil con nombre, valor, muestra y descripción textual.

### 10. Estadísticas y evolución

- **Objetivo:** observar cambios en el tiempo con contexto.
- **Estructura/componentes:** rango temporal, selector de tipo de dato (aciertos o estimación DESPEGA validada), gráfica y tabla accesible, desglose por área/competencia y nota de muestra/metodología.
- **Información:** fechas reales y tipo de cada intento; no interpolar ni rellenar periodos sin datos. No combinar escalas. El modelo de datos MVP no guarda puntaje oficial ICFES; la comparación nacional va en su módulo con fuente/año y población.
- **Acciones/navegación:** cambiar periodo, filtrar área y abrir resultado de origen.
- **Estados:** carga; vacío invita a completar diagnóstico/práctica; muestra insuficiente explica límites; error permite reintento y conserva filtros.
- **Responsive:** la tabla es alternativa completa; en móvil mostrar resumen textual más puntos por fecha, no un gráfico diminuto.

### 11. Meta personal

- **Objetivo:** definir y consultar un objetivo que el estudiante elige en escala de 0 a 500.
- **Estructura/componentes:** control numérico accesible y validación 0–500; valor actual destacado; explicación de diferencia entre meta y resultado; progreso hacia meta solo cuando una estimación DESPEGA validada esté disponible.
- **Información:** el mismo valor `target_score` en dashboard, meta y perfil. En el mockup de esta referencia se usa “430/500 — dato ficticio” en todas las apariciones. Mostrar fecha/método de estimación si existe; si no, indicar que aún no se calcula progreso numérico.
- **Acciones/navegación:** crear/editar/guardar/cancelar; confirmar cambio si se reemplaza; establecer meta requiere cuenta. Sin cuenta permitir conocer la función y llevar al acceso, sin bloquear prácticas.
- **Estados:** carga; sin meta con CTA “Definir meta”; error conserva valor previo y permite reintentar; rechazo de valor fuera del rango con mensaje específico.
- **Responsive:** control de rango puede acompañar campo numérico, pero no ser el único método; entrada cómoda en móvil.

### 12. Perfil e historial

- **Objetivo:** controlar preferencias y revisar intentos persistidos.
- **Estructura/componentes:** perfil mínimo (nombre elegido opcional, preferencias de accesibilidad/tema), meta común, historial ordenado por fecha con tipo, áreas, aciertos/total y duración; acciones de privacidad/exportar/eliminar según capacidades aprobadas.
- **Información:** no pedir edad exacta, colegio ni datos demográficos sin necesidad definida. Mostrar etiquetas de tipo de puntaje; no presentar práctica como puntaje oficial.
- **Acciones/navegación:** abrir un resultado, editar meta, cerrar sesión, solicitar exportación/eliminación conforme a flujo implementado. No mostrar funciones inexistentes.
- **Estados:** carga; perfil mínimo e historial vacío con CTA a practicar; error al guardar conserva datos existentes y explica recuperación; sesión expirada pide volver a acceder sin borrar contenido local no sincronizado.
- **Responsive:** historial como tarjetas resumidas en móvil, tabla en pantallas amplias; acciones de cuenta separadas de navegación educativa.

## Componentes reutilizables y contenido

- Botón primario naranja con texto oscuro; secundario con borde/tono neutro; destructivo separado y confirmado. Todos con focus ring visible.
- Barra de progreso con valor accesible, etiqueta y alternativa textual; no animación obligatoria.
- Etiquetas explícitas en UI: **Formativo DESPEGA** y **Estimación DESPEGA**. En texto de ayuda aclarar que el resultado oficial ICFES es externo y distinto; no etiquetar como oficial una cifra calculada por DESPEGA.
- Gráficas acompañadas por tabla/resumen; barras con nombre del área, porcentaje y conteo; patrones/íconos además del color.
- Formularios con `label`, ayuda y error vinculados; no usar placeholder como única etiqueta. Diálogos con foco contenido y devuelto al cierre.
- Copy breve, español claro y sin errores: “Aspectos por mejorar”, “Comparación nacional”, “Practicar esta competencia”. Evitar faltas tipográficas del mockup y corregirlas editorialmente.
- Ilustraciones e iconos originales o de licencia compatible. No calcar la imagen si contiene recursos de procedencia/licencia desconocida.

## Accesibilidad y calidad visual

- Objetivo WCAG 2.2 AA en páginas y flujos clave; navegación completa por teclado, foco lógico/visible, foco no oculto, controles táctiles y estados de error anunciados.
- Usar HTML semántico, encabezados jerárquicos, regiones de navegación identificadas, radios agrupados con `fieldset/legend` y texto alternativo útil; decoración con alt vacío.
- Gráficos con resumen textual y tabla de los mismos datos; no comunicar comparaciones solo con color, posición o hover. Contemplar patrones distinguibles en gráficos.
- Reflow a 320 CSS px, zoom 200%, orientación vertical y movimiento reducido. No autoplay ni temporizador animado/febril.
- Revisar redacción, contraste de cada estado (hover, disabled, selected, error), tema claro/oscuro y contenido de prueba antes de implementar.

## Pendientes de diseño antes de implementación

1. La referencia disponible es `docs/referencias/dashboard-despega.jpeg`; alinear el nombre/enlace a esa extensión si se normaliza el inventario de referencias. La ruta `.png` mencionada originalmente no existe.
2. Confirmar fuente, año, licencia y comparabilidad para la referencia nacional. Sin esa verificación, diseñar y mostrar el estado “no disponible”.
3. Definir metodología/versionado de estimación DESPEGA. Hasta entonces, ocultar cifra y progreso numérico hacia la meta.
4. Resolver método gratuito y recuperable de autenticación y aprobación de privacidad de menores; no se especifica proveedor ni método visual definitivo hasta cerrar esas decisiones.
5. Seleccionar umbrales de muestra para advertencias de suficiencia con revisión educativa; no codificar un umbral arbitrario como hecho psicométrico.
6. Probar wireframes con estudiantes/docentes y revisar accesibilidad antes de convertirlos en componentes. Esta especificación no autoriza la implementación.
