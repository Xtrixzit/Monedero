# Entregables

## Panel de resumen mensual
- [x] La app muestra un panel con ingresos, gastos y saldo del mes seleccionado.
- [x] La app muestra el gasto por categoría con barras de progreso y estado visual.
- [x] La app muestra cuánto queda disponible por categoría durante el mes seleccionado.
- [x] La app muestra un gráfico de tendencia mes a mes para comparar la evolución de ingresos y gastos.
- [x] La app muestra análisis automáticos en lenguaje sencillo, incluyendo mensajes del tipo “Comer fuera está un 32 % por encima del presupuesto” cuando exista un presupuesto comparable.

## Movimientos y categorías
- [x] El usuario puede registrar ingresos y gastos con fecha, importe, descripción y categoría.
- [x] El usuario puede editar y eliminar ingresos y gastos.
- [x] Los movimientos se organizan mediante categorías de ingresos y gastos.
- [x] El historial permite revisar los movimientos del mes seleccionado, buscar por descripción o categoría y acceder a añadir un movimiento.

## Presupuestos mensuales
- [x] El usuario puede definir y actualizar un presupuesto mensual para cada categoría de gasto.
- [x] La app calcula gasto, límite y restante por categoría.
- [x] La app distingue visualmente las categorías dentro de presupuesto y las que lo superan.

## CSV
- [x] El usuario puede importar movimientos desde un archivo CSV.
- [x] La importación valida encabezados, tipos, importes y fechas ISO estrictas, y muestra una previsualización antes de incorporar filas.
- [x] El usuario puede exportar los datos de presupuesto y movimientos a CSV.

## Persistencia local y experiencia móvil
- [x] Todos los datos se mantienen en el navegador mediante almacenamiento local, sin requerir cuenta ni servidor.
- [x] Cada instalación comienza con ingresos, gastos y presupuestos en $0, sin datos de ejemplo.
- [x] La primera instalación muestra un tutorial de tres pasos sobre registrar movimientos, importar CSV y fijar límites; el usuario puede saltarlo y no vuelve a verlo después de completarlo.
- [x] La navegación y los formularios funcionan en orientación vertical y con controles cómodos para uso con una mano.
- [x] La aplicación se llama Alcancía Móvil, usa la dirección visual Liquid Glass Neón y conserva el identificador Android del starter Expo.
- [x] La versión empaquetable de esta actualización es `1.2.0` con `versionCode 3`.
- [x] La interfaz usa superficies Liquid Glass translúcidas con bordes suaves, brillos y elevación compartida entre las tarjetas.
- [x] El usuario puede elegir tema Automático, Claro con fondo blanco u Oscuro con fondo negro; la preferencia se conserva localmente.
- [x] Las tarjetas aparecen con una animación spring breve y el estado “En control” usa un pulso sutil sin bloquear la navegación.
- [x] La auditoría Expo Doctor pasa 21/21 comprobaciones después de alinear las dependencias del SDK 57.
- [x] La configuración conserva el mismo identificador para iOS y Android, soporta iPad, mantiene Android `minSdk 24` y usa una sola base de código multiplataforma.
- [x] La aplicación incorpora una pestaña Ajustes con perfil de cuenta local, correo opcional, privacidad, alertas y apariencia.
- [x] El usuario puede activar un PIN local de 4 a 6 dígitos; en iOS/Android se guarda con SecureStore y la app muestra una pantalla de desbloqueo al volver a abrirse.
- [x] La paleta global cambia a teal, índigo y rosa financiero, y los botones adoptan cápsulas translúcidas Liquid Glass con feedback de presión.
- [x] Esta actualización queda identificada como versión `1.3.0` con `versionCode 4`.
- [x] El tema claro mantiene legibles las etiquetas y textos: superficies, bordes, barras, chips, estados y colores de ingresos/gastos se adaptan al tema activo.
- [x] Las tarjetas y controles principales usan radios Liquid Glass consistentes, cápsulas para acciones y separaciones visibles sobre fondo blanco.
- [x] Las superficies Liquid Glass mantienen un brillo ambiental animado en bucle durante el uso, además de su animación spring de entrada.
- [x] El tema Claro usa fondo AMOLED blanco puro y el tema Oscuro usa negro AMOLED puro; splash, Web y pantallas de bloqueo respetan la misma base.
- [x] La interfaz incorpora identidad grafiti financiera: símbolo vectorial de alcancía, salpicaduras, marcadores urbanos y paleta lima/teal, coral, violeta y azul eléctrico.
- [x] El logo grafiti aparece en el encabezado, tutorial, pantalla de bloqueo y Ajustes; las tarjetas mantienen botones y superficies translúcidas Liquid Glass.
- [x] La actualización grafiti queda identificada como versión `1.4.0` con `versionCode 5`.
- [x] Las metas de ahorro viven en el Resumen con alta rápida, progreso, monto objetivo y aportes tocando cada tarjeta; no añaden una pestaña nueva.
- [x] Los movimientos se pueden duplicar desde el historial, creando una copia con fecha actual y descripción identificable.
- [x] Movimientos incluye plantillas de gastos recurrentes con importe, categoría y día mensual, además de una acción Registrar para convertirlas en un gasto.
- [x] Ajustes permite activar alertas locales con permiso explícito; la app notifica cuando una categoría cruza su presupuesto y mantiene la opción desactivable.
- [x] La actualización de funciones queda identificada como versión `1.5.0` con `versionCode 6`; el rediseño visual siguiente queda en `1.6.0` con `versionCode 7`.
- [x] La paleta global se actualiza para ambos temas con estética de póster fintech: crema/blanco cálido o negro carbón, rosa neón, lima y violeta.
- [x] Tarjetas, encabezados, botones y fondos comparten contornos, radios, peso tipográfico y transparencias coherentes con la referencia visual.
- [x] La identidad Vault Terminal usa tipografía monoespaciada tipo hacker, etiquetas `VAULT://`, nomenclatura de ledger y una bóveda bancaria vectorial persistente con circuitos, escudo, skyline y paneles de código integrada en todas las pantallas, tutorial y bloqueo local.
- [x] La revisión cyberpunk sustituye el verde por cian eléctrico, violeta ultravioleta y rosa glitch; el logo es una alcancía con visor, antenas y circuitos, y la tipografía conserva una familia monoespaciada futurista compatible con iOS, Android y Web.
- [x] “Paleta de seguridad” funciona como selector persistente de identidad: Tokyo Cyberpunk, Ugly Cash, Watch Dogs Urbano, Synthwave 2088 y Matrix Terminal cambian paleta, tipografía y gráficos de fondo; botones, gestos y animaciones permanecen compartidos.
- [x] Los fondos de cada identidad usan composiciones llamativas con rellenos, gradientes, paneles, stickers, skyline, nodos de vigilancia, sol retro o lluvia de código según el preset, además de parallax, brillo pulsante, flicker y elementos flotantes ligeros.

## Preparación para Google Play
- [ ] Publicar una política de privacidad HTTPS y enlazarla desde Ajustes y la ficha de Play Store.
- [ ] Añadir un flujo explícito para borrar todos los datos locales, incluyendo movimientos, presupuestos, perfil, PIN, preferencias y tutorial.
- [ ] Completar Data safety con la compilación final y revisar bibliotecas de terceros.
- [ ] Generar y verificar un AAB firmado desde el Dashboard; confirmar target Android 16 / API 36 o superior.
- [ ] Preparar ficha de tienda, capturas, soporte, clasificación de contenido y declaración de que no es una entidad bancaria.
- [ ] Ejecutar prueba cerrada con 12 testers durante 14 días si la cuenta personal está sujeta a ese requisito.
- [ ] Mantener fuera del primer lanzamiento permisos de micrófono, multimedia y notificaciones hasta que exista una función real que los necesite.
