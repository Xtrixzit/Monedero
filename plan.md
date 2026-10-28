# Plan de implementación — Alcancía Móvil

## Alcance aprobado

Aplicación móvil de presupuesto personal para registrar ingresos y gastos con categorías, definir presupuestos mensuales por categoría, consultar cuánto queda, analizar el gasto con paneles y tendencias mensuales, importar/exportar CSV y mantener todos los datos en el navegador mediante almacenamiento local, sin cuenta ni servidor.

Cada instalación comienza con movimientos y presupuestos en cero. En el primer uso se muestra un tutorial breve de tres pasos que explica cómo registrar movimientos, importar CSV y fijar límites; el usuario puede saltarlo y la app recuerda localmente que ya fue visto.

La dirección visual aprobada es **Neón Nocturno**: panel oscuro y compacto, acentos eléctricos, tarjetas translúcidas y visualizaciones vibrantes para comunicar control y precisión sin parecer una app bancaria tradicional.

## Diseño

### Movimiento de diseño
Neón Nocturno, inspirado en dashboards de control nocturnos y herramientas de productividad con contraste alto.

### Principios
- La información crítica aparece primero: saldo, gasto del mes y cuánto queda.
- El color comunica estado: lima para control, coral para sobrepresupuesto y azul eléctrico para ingresos.
- Las superficies se sienten táctiles y ligeras mediante transparencias, bordes finos y radios generosos.
- La densidad es intencional: módulos cortos, jerarquía clara y acciones accesibles con una mano.

### Filosofía de color
El fondo azul carbón (#0D1020) reduce el ruido visual; el lima eléctrico (#B8F500) funciona como color propio de la marca y señal de progreso; el cian (#72DDF7) identifica ingresos y el coral (#FF7A6B) alerta sobre desviaciones. El blanco azulado se reserva para lecturas y el gris lavanda para contexto.

### Paradigma de layout
Un lienzo vertical de módulos apilados, con una cabecera de estado que actúa como tablero de mando y tarjetas que se deslizan visualmente hacia el historial. Se evita el grid rígido: los bloques cambian de peso según la prioridad del dato.

### Elementos distintivos
- Indicador de saldo con una línea de pulso en lima.
- Barras de categorías con rieles oscuros, porcentaje visible y estados cromáticos.
- Etiqueta de mes como selector compacto tipo “chip” en la cabecera.

### Interacción y animación
Los formularios deben abrirse en hojas o modales simples, con foco inmediato en el importe. Las pulsaciones usan feedback breve de opacidad/haptics sin movimientos decorativos. Las barras y el gráfico aparecen con una transición corta y estable; ninguna animación debe dificultar la lectura ni la navegación con una mano.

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
