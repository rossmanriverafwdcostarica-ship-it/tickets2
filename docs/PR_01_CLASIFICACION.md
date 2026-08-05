# PR 1 — `feature/clasificacion` → `main`

**Título:** `feat(clasificador): implementar triage de tickets`

## ¿Qué hace este PR?

Implementa el prompt reutilizable y la lógica que transforma un ticket en una salida JSON con categoría, prioridad, resumen, datos faltantes, acción sugerida y revisión humana.

## ¿Por qué?

El negocio necesita convertir descripciones desordenadas en información consistente para acelerar el triage sin inventar datos.

## ¿Cómo se probó?

1. Ejecutar un servidor local.
2. Abrir la página.
3. Ingresar un ticket técnico, uno de facturación y una consulta.
4. Confirmar que la salida sea JSON y use valores permitidos.

## Checklist

- [x] El código corre sin errores
- [x] Los commits siguen Conventional Commits
- [x] Los commits son atómicos
- [x] La salida no inventa datos
- [x] La documentación técnica se actualizó
