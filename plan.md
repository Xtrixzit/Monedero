# Plan de implementación — Alcancía Móvil

## Alcance aprobado

Aplicación móvil de presupuesto personal para registrar ingresos y gastos con categorías, definir presupuestos mensuales por categoría, consultar cuánto queda, analizar el gasto con paneles y tendencias mensuales, importar/exportar CSV y mantener todos los datos en el navegador mediante almacenamiento local, sin cuenta ni servidor.

Cada instalación comienza con movimientos y presupuestos en cero. En el primer uso se muestra un tutorial breve de tres pasos que explica cómo registrar movimientos, importar CSV y fijar límites; el usuario puede saltarlo y la app recuerda localmente que ya fue visto.

## Próxima evolución de navegación

La navegación seguirá siendo de tres pestañas para no dispersar la atención:

- **Resumen**: panel ejecutivo, alertas inteligentes y acceso rápido a cambiar tema.
- **Movimientos**: registro, búsqueda, filtros, CSV y futuras acciones rápidas.
- **Presupuestos**: límites, progreso, metas y alertas de categorías.
- **Ajustes**: cuenta local, seguridad, apariencia, alertas y privacidad del dispositivo.

Funciones candidatas para la siguiente iteración, priorizadas por utilidad: metas de ahorro con progreso visual; alertas locales cuando una categoría alcance 80 % o supere su límite; duplicar un movimiento frecuente; gastos recurrentes; y un centro de “insights” que explique variaciones mes a mes. No se añadirá una cuarta pestaña hasta que una función necesite un espacio propio; metas y alertas pueden entrar primero como módulos dentro de Resumen para conservar una navegación clara.

La compatibilidad inicial se validará con el mismo código Expo para iOS y Android: safe areas, modales nativos, teclado decimal, Share/CSV, AsyncStorage, SecureStore, expo-blur y navegación por gestos. La cuenta será explícitamente local: perfil y PIN del dispositivo, sin fingir una sesión web ni subir datos financieros. La auditoría Expo Doctor debe permanecer en 21/21 comprobaciones; cualquier build nativo posterior usará el mismo bundle ID/package ya registrado.

El modo claro usa texto foreground y muted de alto contraste, superficies casi opacas, bordes perceptibles y pistas semánticas para ingresos/gastos. Las barras, chips, selector Gasto/Ingreso, estado EN CONTROL y tarjetas Liquid Glass reciben sus colores desde el tema activo para evitar etiquetas perdidas sobre fondo blanco.

La experiencia visual usa fondos AMOLED puros —blanco #FFFFFF para Claro y negro #000000 para Oscuro— y una animación ambiental continua en las superficies Liquid Glass. Cada tarjeta conserva su entrada spring y mantiene un brillo diagonal de baja intensidad que recorre el recuadro en bucle, sin bloquear gestos ni navegación.

La identidad evolucionó hacia un grafiti financiero: símbolo de alcancía con salpicaduras y moneda, acentos lima/teal, coral, violeta y azul eléctrico, marcadores verticales en encabezados y una voz de marca más urbana (“Dinero con actitud”). Los botones siguen siendo cápsulas translúcidas y las tarjetas conservan el lenguaje Liquid Glass para equilibrar energía callejera y confianza financiera.

Las funciones de expansión permanecen dentro de las pestañas existentes: el Resumen contiene metas de ahorro con aportes; Movimientos ofrece duplicado y plantillas recurrentes con registro directo; Ajustes controla las alertas locales. El modelo local migra de forma tolerante a la versión 2 y conserva los datos existentes.

La referencia visual aportada orienta el siguiente refinamiento: estética de póster financiero con titulares muy pesados, superficies crema/blanco o negro carbón, contornos visibles, cápsulas translúcidas y acentos rosa neón, lima y violeta. Los tokens se aplican globalmente a Claro y Oscuro para que cambie la luminosidad, no la identidad: el texto siempre conserva contraste y las tarjetas mantienen profundidad, bordes y brillo ambiental.

El fondo persistente añade una ilustración vectorial Tokyo cyberpunk —cables, skyline, retícula, letrero y trazos de graffiti— detrás de cada contenedor de pantalla, además del tutorial y bloqueo local. Los contenedores de las pestañas permanecen montados para que el pulso ambiental continúe al cambiar entre Resumen, Movimientos, Presupuestos y Ajustes. En Claro el rosa baja a magenta editorial; en Oscuro conserva mayor luminancia neón.

La siguiente capa de identidad se denomina **Vault Terminal**: una tipografía monoespaciada de sistema, etiquetas con sintaxis `VAULT://` y una bóveda bancaria vectorial integrada en el fondo. Circuitos, columnas, escudo, ledger local y paneles de código aparecen en todas las superficies sin bloquear gestos; el verde fósforo marca seguridad y margen, el cian marca operaciones y el magenta queda reservado para alertas.

La revisión visual reemplaza el verde fósforo por cian eléctrico, violeta ultravioleta y rosa glitch. El logo de alcancía se convierte en una mascota cyberpunk con visor, antenas, fragmentos de interferencia y circuitos, conservando una silueta reconocible en tamaños pequeños. La tipografía usa una familia monoespaciada de sistema con tracking y etiquetas en mayúsculas para conservar compatibilidad nativa sin depender de fuentes externas frágiles.

La función de paleta ahora es un selector de identidad persistente separado del modo claro/oscuro. Incluye Tokyo Cyberpunk, Ugly Cash, Watch Dogs Urbano, Synthwave 2088 y Matrix Terminal. Cada identidad cambia tokens, familia tipográfica, etiquetas y escena vectorial de fondo; los componentes de botón, gestos y bucles de animación se comparten para conservar la misma interacción.

Las escenas ya no dependen de líneas genéricas: usan composiciones propias con rellenos, gradientes, paneles, skyline, stickers, nodos de vigilancia, sol retro, lluvia de código y HUDs. Cada fondo añade un movimiento ambiental ligero —parallax, brillo pulsante, flicker y elementos flotantes— mediante Animated + SVG nativo, evitando videos pesados y preservando el rendimiento móvil.

La dirección visual aprobada es **Liquid Glass Neón**: superficies translúcidas inspiradas en iPhone, acentos eléctricos y visualizaciones vibrantes. La app ofrece tema claro, oscuro y automático para que cada persona elija fondo blanco, negro o el tema del dispositivo.

## Diseño

### Movimiento de diseño
Liquid Glass Neón, inspirado en las capas translúcidas de iPhone y dashboards de productividad con contraste alto.

### Principios
- La información crítica aparece primero: saldo, gasto del mes y cuánto queda.
- El color comunica estado: lima para control, coral para sobrepresupuesto y azul eléctrico para ingresos.
- Las superficies se sienten táctiles y ligeras mediante transparencias, bordes finos, brillos superiores, elevación y radios generosos.
- La densidad es intencional: módulos cortos, jerarquía clara y acciones accesibles con una mano.

### Filosofía de color
El tema oscuro usa azul carbón (#0D1020) para reducir el ruido visual; el tema claro usa un blanco frío (#F4F7FB) para una lectura luminosa. El lima eléctrico funciona como color propio de la marca y señal de progreso; el cian identifica ingresos y el coral alerta sobre desviaciones.

### Paradigma de layout
Un lienzo vertical de módulos apilados, con una cabecera de estado que actúa como tablero de mando y tarjetas que se deslizan visualmente hacia el historial. Se evita el grid rígido: los bloques cambian de peso según la prioridad del dato.

### Elementos distintivos
- Indicador de saldo con una línea de pulso en lima.
- Barras de categorías con rieles oscuros, porcentaje visible y estados cromáticos.
- Etiqueta de mes como selector compacto tipo “chip” en la cabecera.

### Interacción y animación
Los formularios deben abrirse en hojas o modales simples, con foco inmediato en el importe. Las tarjetas Liquid Glass entran con una elevación spring corta, el estado “En control” respira con un pulso lento y las acciones conservan feedback breve de opacidad/haptics. Ninguna animación debe dificultar la lectura ni la navegación con una mano.

### Tipografía
Space Grotesk para titulares, métricas y etiquetas de navegación; sistema sans para cuerpo y formularios. Los números grandes deben usar peso fuerte y tracking ligeramente cerrado.

### Esencia de marca
Un copiloto de bolsillo que convierte movimientos dispersos en decisiones claras. Personalidad: directo, eléctrico, tranquilizador.

### Voz
Los títulos son breves y orientados a la acción. Las ayudas explican sin regañar.

Ejemplos: “Tu dinero, en claro.” / “Este mes vas con margen.”

### Marca e icono
El logotipo visual será una “P” modular formada por dos barras lima y una diagonal, dentro de un cuadrado carbón sin esquinas redondeadas incrustadas. El mismo gesto aparece como detalle en el encabezado y el icono nativo.

## Implementación

### Estado y persistencia
- Crear `lib/budget-store.ts` como fuente única de tipos, datos de ejemplo, serialización y operaciones CRUD.
- Persistir un documento versionado en almacenamiento local del navegador, con lectura segura y fallback a un documento vacío.
- Mantener la selección de mes en estado de pantalla; derivar totales, presupuestos restantes y análisis desde movimientos y límites.
- Iniciar cada instalación con movimientos y presupuestos vacíos para que cada usuario introduzca sus propios valores.

### Navegación y pantallas
- **Inicio**: resumen del mes, saldo, progreso de gasto, análisis en lenguaje sencillo, distribución por categoría, tendencia de seis meses y últimos movimientos.
- **Movimientos**: lista filtrable por tipo/mes, búsqueda visual mínima y CTA para añadir movimiento.
- **Presupuestos**: límites mensuales por categoría, gasto actual, restante y edición rápida.
- **Importar/Exportar**: modal accesible desde el botón de opciones; exporta movimientos y presupuestos en CSV, e importa con validación y previsualización antes de incorporar.
- Navegación inferior con tres pestañas: Resumen, Movimientos y Presupuestos.
- `components/onboarding.tsx`: tutorial de primer uso persistido localmente.
- `components/glass.tsx`: superficies translúcidas y animación de entrada compartidas.
- `components/theme-picker.tsx`: selector persistido de tema automático, claro u oscuro.

### Modelo de datos
- Movimiento: `id`, `type` (`income`/`expense`), `amount`, `category`, `description`, `date`.
- Presupuesto: `category`, `month` (`YYYY-MM`), `limit`.
- Categorías iniciales: Comida, Vivienda, Transporte, Ocio, Salud, Compras, Sueldo y Otros.

### CSV
- Exportar dos bloques/archivos con encabezados estables: movimientos (`id,type,amount,category,description,date`) y presupuestos (`month,category,limit`).
- En Web usar descarga de archivo mediante `Blob` y `URL.createObjectURL`; en nativo conservar una copia de texto y usar el flujo disponible sin introducir servidor.
- Importar permite seleccionar/pegar CSV en Web, valida encabezados, números, fecha ISO y tipos, muestra filas válidas y errores, y solo confirma cambios después de la previsualización.

### Visualizaciones y análisis
- Barras horizontales para gasto por categoría con colores de estado.
- Tendencia mensual con SVG ligero, sin depender de backend.
- Frases calculadas: sobrepresupuesto, margen disponible y categoría de mayor peso. Si no existe presupuesto, mostrar una recomendación neutra en vez de un porcentaje inventado.

### Estructura
- `app/(tabs)/index.tsx`: resumen y dashboard.
- `app/(tabs)/movimientos.tsx`: historial y captura.
- `app/(tabs)/presupuestos.tsx`: límites por categoría.
- `components/budget/*`: tarjetas, barras, gráfica, formulario, modales CSV.
- `lib/budget-store.ts`: tipos, persistencia, selectores y CSV.
- `constants/theme.ts`, `global.css`, `app.config.ts`: tokens, estilos globales y branding.

No se requiere API, autenticación, base de datos ni servidor para los datos de la app; el starter conserva sus servicios instalados, pero el flujo de presupuesto será completamente local.
