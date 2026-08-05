# PR 2 — `feature/interfaz` → `main`

**Título:** `feat(ui): completar interfaz del clasificador`

## ¿Qué hace este PR?

Agrega una interfaz adaptable con formulario, etiquetas de resultado, contador, ejemplo, copiado, historial local y exportación JSON.

## ¿Por qué?

La lógica necesita una mini-demo clara que muestre el flujo entrada → clasificación → resultado reutilizable.

## ¿Cómo se probó?

1. Abrir la aplicación con un servidor local.
2. Usar el ticket de ejemplo y clasificarlo.
3. Copiar el JSON y el prompt.
4. Recargar la página y confirmar el historial.
5. Exportar el historial y verificar el archivo descargado.
6. Probar la vista en un ancho móvil.

## Checklist

- [x] El código corre sin errores
- [x] Los controles tienen etiquetas
- [x] El diseño responde en pantallas pequeñas
- [x] El historial se limita a ocho registros
- [x] No hay dependencias externas
