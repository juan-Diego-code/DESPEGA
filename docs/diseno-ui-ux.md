# Propuesta de diseño UI/UX

## Principios

- **Estudiante primero:** una acción principal por pantalla; avance legible y sin navegación innecesaria.
- **Aprender sin pagar:** práctica, explicación y resultados básicos no se bloquean por plan comercial.
- **Móvil y conectividad variable:** contenido ligero, navegación táctil, guardado perceptible, sin video/autoplay.
- **Accesibilidad:** controles semánticos, teclado, foco visible, contraste WCAG AA, lector de pantalla, zoom y preferencia de movimiento reducido.
- **Confianza:** explicar si el resultado es orientativo, contar preguntas y ofrecer corrección del contenido.
- **Diseño propio:** identidad, paleta, ilustración, textos y composición nuevos; no reutilizar mascotas, pantallas, iconografía de marca, ilustraciones o copy de Skora.

## Identidad visual propuesta

**Dirección:** “laboratorio de aprendizaje cercano”: seria para estudiar, amable en las microinteracciones, sin estética infantil ni presión competitiva.

Paleta inicial accesible (validar contraste de cada combinación antes de diseñar componentes):

| Uso | Color | Hex inicial |
|---|---|---|
| Texto y navegación | Azul petróleo | `#14324A` |
| Acción primaria | Azul intenso | `#145DA0` |
| Acento de avance | Verde turquesa oscuro | `#167D74` |
| Acento de atención | Ámbar | `#A65300` |
| Fondo | Gris azulado muy claro | `#F4F7FA` |
| Superficie | Blanco | `#FFFFFF` |
| Error | Rojo oscuro | `#A12632` |

No comunicar acierto/error solo mediante color: usar icono y texto. Verificar pares de texto/fondo con herramienta automática y revisión humana. Evitar el ámbar como texto pequeño si no cumple contraste.

**Tipografía:** sistema sans-serif de alta legibilidad (por ejemplo, Inter si se hospeda localmente y su licencia se confirma; alternativa: stack del sistema). Texto base 16 px, altura de línea cómoda; fórmulas y cifras con alineación consistente. Evitar depender de fuente externa para el primer render.

## Componentes del sistema visual

- Encabezado compacto con logo original, nombre de sección, acceso a perfil y menú móvil.
- Navegación principal: Inicio, Practicar, Simulacros, Progreso, Plan.
- Tarjeta de área con color/icono propios, pregunta disponible y progreso sin ranking.
- Indicador de progreso textual y visual accesible (`Pregunta 6 de 20`).
- Panel de pregunta con texto reflowable, opciones seleccionables tipo radio, botón “Marcar para revisar” y controles anterior/siguiente.
- Resultado/explicación por opción con encabezados (correcta/por qué otras no), no solo color.
- Estado de guardado visible (“Guardado”, “Guardando…”, “Sin conexión: pendiente de guardar”).
- Estados: loading con esqueleto, vacío con acción, error con recuperación, éxito con siguiente paso.
- Formulario con etiquetas, mensajes de validación asociados, mostrar/ocultar contraseña y ayudas.
- Aviso de consentimiento de medición separado de funciones necesarias y sin casillas premarcadas.

## Navegación y pantallas

```text
Inicio
├── Diagnóstico (invitado, breve)
├── Practicar
│   ├── Área → competencia → preguntas
│   └── Resultado → explicación → lección
├── Simulacros
│   ├── Elegir formato/duración
│   ├── Instrucciones → intento
│   └── Resultado y revisión
├── Progreso
│   ├── Historial
│   └── Fortalezas y próximos pasos
├── Plan semanal
└── Perfil y privacidad
    ├── Preferencias/accesibilidad
    ├── Consentimientos
    └── Exportar/eliminar cuenta
```

En escritorio se puede usar barra lateral estable; en móvil, navegación inferior con 4–5 entradas y la acción contextual en botón superior. No ocultar diagnóstico ni práctica esencial detrás de login.

## Dashboard

Primera pantalla tras volver: saludo opcional, “Continuar donde quedaste”, botón principal “Practicar”, objetivo semanal editable, resumen de actividad de 7 días y áreas a reforzar con su muestra (“3/8 correctas en interpretación”). Mantener una sección de recomendación y una de accesos, sin tablero de ranking ni estimado de puntaje. Mostrar “Aún hay pocos datos” en vez de mostrar debilidad concluyente.

## Experiencia de simulacro

- **Antes:** área/formato, cantidad, tiempo, reglas de guardado, pausas/reanudación y advertencia de resultado no oficial.
- **Durante:** texto de pregunta y contexto centrado, navegación anterior/siguiente, marcador para revisar, lista de números con estados accesibles, temporizador no intrusivo, botón finalizar con confirmación y resumen de no respondidas.
- **En móvil:** opción de navegación compacta; permitir desplazamiento natural de texto; mantener navegación fija únicamente si no cubre contenido/teclado. Usar tamaño táctil mínimo y orientación vertical por defecto.
- **Al perder conexión:** mostrar el último guardado confirmado y no indicar que respuesta se guardó si no es cierto. El diseño MVP puede requerir conexión para enviar/recuperar; una cola offline completa se deja para más adelante.
- **Después:** total de aciertos, total de preguntas, duración, desgloses por competencia con n, revisar cada pregunta, explicación opción por opción y un siguiente paso. Sin compartir resultado automáticamente.

## Accesibilidad y contenido

- Objetivo WCAG 2.2 AA para páginas y flujos clave.
- Todas las acciones alcanzables por teclado, orden de foco lógico, foco visible, no atrapar foco salvo diálogo y devolverlo al cerrar.
- Opciones agrupadas con `fieldset/legend` o equivalentes; `aria-live` solo para eventos útiles como guardado/resultado.
- Para tablas/gráficas: alternativa textual y datos tabulares; no depender de gráfica con color.
- Fórmulas legibles por lector de pantalla; ecuaciones no representadas únicamente como imagen.
- Inglés con instrucciones compatibles con el nivel evaluado, sin controles difíciles de operar con teclado.
- Texto en lenguaje claro, sin vergüenza o culpabilización (“aún no consolidado” vs. “malo”).
- Revisar lectura a 200% zoom, contraste, idioma declarado y reflow en viewport angosto.

## Validación previa a implementación

Crear wireframes originales para Inicio, Práctica, Simulacro, Resultado y móvil; validarlos con estudiantes/docentes de distintos contextos y necesidades de accesibilidad. Las cuotas de espacio, nombre de áreas y formatos deben revisarse contra la guía ICFES más reciente, pero no copiar sus activos visuales. No se incluye aquí un mockup pixel-perfect porque corresponde al equipo decidir nombre, marca y personalidad final.
