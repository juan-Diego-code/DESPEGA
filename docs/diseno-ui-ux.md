# Propuesta de diseño UI/UX

## Principios

- **Estudiante primero:** una acción principal por pantalla; avance legible y sin navegación innecesaria.
- **Aprender sin pagar:** práctica, explicación y resultados básicos no se bloquean por plan comercial.
- **Móvil y conectividad variable:** contenido ligero, navegación táctil, guardado perceptible, sin video/autoplay.
- **Accesibilidad:** controles semánticos, teclado, foco visible, contraste WCAG AA, lector de pantalla, zoom y preferencia de movimiento reducido.
- **Confianza:** explicar si el resultado es orientativo, contar preguntas y ofrecer corrección del contenido.
- **Diseño propio:** identidad, paleta, ilustración, textos y composición nuevos; no reutilizar mascotas, pantallas, iconografía de marca, ilustraciones o copy de Skora.

## Identidad visual propuesta

**Identidad oficial:** DESPEGA. Eslogan: **“Tu próximo logro comienza aquí.”** Descriptor: **“Plataforma de preparación Saber 11.”** Dirección visual: temática espacial, moderna y ambiciosa; cercana y alentadora, sin estética infantil ni presión competitiva. El motivo orbital/propulsión debe resolverse con recursos originales y sobrios.

Paleta oficial **Órbita**. Los colores son tokens de marca, no pares de contraste automáticamente aprobados; validar cada combinación antes de implementar:

| Uso | Color | Hex inicial |
|---|---|---|
| Cabecera/estructura | Azul Medianoche | `#0B132B` |
| Tarjetas secundarias/menús | Azul Cobalto | `#1C2541` |
| Progreso/indicadores/acento | Cian Eléctrico | `#00F5D4` |
| Botones principales/logros | Naranja Propulsión | `#FF5400` |
| Fondos de lectura | Blanco Hielo | `#F8FAFC` |

**Contraste y jerarquía:** texto pequeño con combinaciones WCAG 2.2 AA (4.5:1; texto grande 3:1). En botones naranjas usar texto Azul Medianoche, no asumir que blanco tiene contraste suficiente. Cian sobre Blanco Hielo no debe usarse para texto pequeño; reservarlo para progreso/indicadores con etiqueta y contraste suficiente. No codificar estado solo mediante color: añadir icono y texto. Usar naranja en acciones puntuales y cian en progreso, evitando grandes superficies saturadas. Verificar pares reales automáticamente y con revisión humana.

El diseño tendrá objetivos de **modo claro y oscuro**. Claro: Blanco Hielo como superficie de lectura y texto oscuro. Oscuro: Azul Medianoche como base, Azul Cobalto como superficie y texto claro. Cian y naranja son acentos y se ajustan por token si una combinación no pasa contraste. Para el MVP basta un tema accesible que respete la preferencia del sistema; un selector manual puede esperar.

**Tipografía:** sistema sans-serif de alta legibilidad (por ejemplo, Inter si se hospeda localmente y su licencia se confirma; alternativa: stack del sistema). Texto base 16 px, altura de línea cómoda; fórmulas y cifras con alineación consistente. Evitar depender de fuente externa para el primer render.

## Componentes del sistema visual

- Encabezado compacto con logo original, nombre de sección, acceso a perfil y menú móvil.
- Navegación principal: Inicio, Diagnóstico, Practicar, Simulacros, Progreso, Meta y perfil. El plan de estudio queda para una versión posterior.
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
└── Perfil y privacidad
    ├── Preferencias/accesibilidad
    ├── Consentimientos
    └── Exportar/eliminar cuenta
```

En escritorio se puede usar barra lateral estable; en móvil, navegación inferior con 4–5 entradas y la acción contextual en botón superior. No ocultar diagnóstico ni práctica esencial detrás de login.

## Dashboard

Primera pantalla tras volver: “Continuar”, acción principal “Practicar”, meta personal sobre 500 y, solo cuando exista estimación DESPEGA validada, progreso numérico hacia ella; si no, mostrar la meta junto con evolución formativa sin una distancia inventada. Incluir fortalezas y aspectos por mejorar con muestra visible (“3/8 correctas en interpretación”), historial reciente y comparación nacional solo con referencia verificable, comparable y contextualizada. No presentar práctica como resultado oficial. Mostrar “Aún hay pocos datos” ante muestras pequeñas. El diagnóstico inicial se inicia sin cuenta; el registro se necesita para guardar historial y meta.

## Experiencia de simulacro

- **Antes:** área/formato, cantidad, tiempo, reglas de guardado, pausas/reanudación y advertencia de resultado no oficial.
- **Durante:** texto de pregunta y contexto centrado, navegación anterior/siguiente, marcador para revisar, lista de números con estados accesibles, temporizador no intrusivo, botón finalizar con confirmación y resumen de no respondidas.
- **En móvil:** opción de navegación compacta; permitir desplazamiento natural de texto; mantener navegación fija únicamente si no cubre contenido/teclado. Usar tamaño táctil mínimo y orientación vertical por defecto.
- **Al perder conexión:** mostrar el último guardado confirmado y no indicar que respuesta se guardó si no es cierto. El diseño MVP puede requerir conexión para enviar/recuperar; una cola offline completa se deja para más adelante.
- **Después:** aciertos/total, duración, desgloses por competencia con muestra, revisión de preguntas, explicación y siguiente paso. Etiquetar el resultado como puntaje formativo DESPEGA; una estimación propia y un resultado oficial ICFES son categorías distintas. Sin compartir automáticamente.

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

Crear wireframes originales para Inicio, Diagnóstico invitado, Práctica, Simulacro, Resultado/seguimiento y móvil; validarlos con estudiantes/docentes de distintos contextos y necesidades de accesibilidad. Revisar cuotas y formatos contra la guía ICFES vigente sin copiar sus activos visuales. La marca ya está decidida; quedan prototipos y comprobaciones de contraste.
