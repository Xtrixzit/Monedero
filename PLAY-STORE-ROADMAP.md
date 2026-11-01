# Roadmap de publicación de Alcancía Móvil

## Lo que ya está bien encaminado

Alcancía Móvil funciona como una app local-first: registra ingresos, gastos y presupuestos en el dispositivo, ofrece importación/exportación CSV, tutorial inicial, PIN local, temas claro/oscuro/automático y una interfaz adaptada a iOS y Android. La configuración conserva el paquete Android existente, usa orientación vertical y tiene una versión/versionCode incrementables.

## Bloqueadores de publicación

1. **Política de privacidad pública.** Crear una página HTTPS estable, enlazarla desde la ficha de Play Store y abrirla también desde Ajustes. Debe explicar que los movimientos, presupuestos, perfil y PIN permanecen en el dispositivo; qué almacenamiento local se usa; qué ocurre al exportar o importar CSV; y que no se venden ni comparten datos financieros.
2. **Seguridad de los datos.** Completar la sección Data safety de Play Console de forma coherente con la compilación final y las bibliotecas incluidas. Google exige que esta declaración sea precisa y también cubra las prácticas de SDKs de terceros.
3. **Borrado de datos.** Añadir un flujo claro de “Borrar todos mis datos locales”, con confirmación, que elimine movimientos, presupuestos, perfil, PIN, preferencias y tutorial. Si se habilita una cuenta remota en el futuro, habrá que ofrecer además borrado de cuenta y datos desde la app y desde un recurso web externo.
4. **Artefacto Android real.** Generar un AAB firmado desde el Dashboard de Mobile; no confundir el Preview web ni el ZIP de código fuente con un paquete instalable para Play.
5. **Ficha de tienda.** Preparar icono, capturas verticales, descripción breve, descripción completa, categoría, correo de soporte, clasificación de contenido y declaración de que no es una entidad bancaria ni ofrece productos financieros.
6. **Permisos mínimos.** La configuración actual ya no declara micrófono, multimedia en segundo plano ni notificaciones, porque esas funciones no están implementadas.
7. **Prueba cerrada.** Si la cuenta de desarrollador es personal y fue creada después del 13 de noviembre de 2023, Google exige al menos 12 testers que participen de forma continua durante 14 días antes de solicitar acceso a producción.
8. **API objetivo.** Para nuevas apps y actualizaciones enviadas desde el 31 de agosto de 2026, Google exige Android 16 / API 36 o superior. Hay que confirmar el target efectivo del AAB en el build de Android y actualizar Expo/SDK si el artefacto no cumple.

## Funciones recomendadas para el primer lanzamiento

- **Copia de seguridad local guiada:** exportación completa en CSV/JSON, botón de restaurar y aviso visible de que la copia no se sube automáticamente a ningún servidor.
- **Borrado total de datos:** separado de “Borrar perfil”, con resumen de lo que se eliminará y confirmación nativa/web compatible.
- **Gastos recurrentes ligeros:** plantillas mensuales para renta, suscripciones y servicios, sin crear una pestaña nueva.
- **Duplicar movimiento:** acción rápida desde un registro para reutilizar categoría y descripción.
- **Metas de ahorro:** una o varias metas con monto objetivo, aportes manuales y progreso; debe funcionar completamente offline.
- **Alertas locales reales o eliminación del interruptor:** si se mantienen alertas de presupuesto, deben usar una implementación de notificaciones local con permiso explicado; si no, quitar el control para no prometer una función inexistente.
- **Centro de privacidad:** acceso desde Ajustes a privacidad local, exportación, borrado total, permisos y versión de la app.
- **Estados vacíos y soporte:** botón de ayuda/feedback, explicación de que los datos viven en el dispositivo y recuperación mediante la última copia exportada.

## Funciones para una segunda versión

- Sincronización cifrada opcional entre dispositivos, solo después de definir backend, recuperación de cuenta, cifrado y eliminación remota.
- Recordatorios de vencimientos y calendario de pagos.
- Categorías personalizadas y reglas de importación CSV configurables.
- Widgets de saldo y gasto, cuando exista una base de pruebas nativa estable.
- Biometría mediante Face ID/huella como alternativa al PIN, con fallback local seguro.

## Orden recomendado

**P0:** privacidad pública, borrado total, Data safety, AAB firmado, target API 36+, ficha de tienda y prueba cerrada.

**P1:** copia/restauración, duplicar movimiento, gastos recurrentes, metas de ahorro, ayuda y centro de privacidad.

**P2:** notificaciones reales, biometría, widgets y sincronización cifrada opcional.

## Fuentes oficiales

- [Política de Datos de Usuario de Google Play](https://support.google.com/googleplay/android-developer/answer/10144311?hl=es)
- [Sección Seguridad de los datos](https://support.google.com/googleplay/android-developer/answer/10787469?hl=es)
- [Requisitos generales antes de enviar una app](https://support.google.com/googleplay/android-developer/answer/10788890?hl=es)
- [Requisitos de API objetivo](https://developer.android.com/google/play/requirements/target-sdk)
- [Pruebas para nuevas cuentas personales](https://support.google.com/googleplay/android-developer/answer/14151465?hl=es)
