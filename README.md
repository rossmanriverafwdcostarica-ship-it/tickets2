# Clasificador de tickets de soporte

Mini-proyecto del laboratorio **Commits y Pull Requests con IA**. Convierte tickets escritos en texto libre a una salida JSON con categoría, prioridad, resumen, datos faltantes, acción sugerida y una bandera de revisión humana.

## Funcionalidades

- Clasificación en `acceso`, `facturacion`, `tecnico`, `solicitud` u `otro`.
- Prioridad `critica`, `alta`, `media` o `baja` según reglas explícitas.
- Resumen de máximo 30 palabras.
- Identificación de datos faltantes.
- Prompt final reutilizable.
- Copiado de JSON y prompt.
- Historial local de ocho tickets.
- Exportación del historial a JSON.
- Pruebas automáticas en navegador y terminal.

## Ejecutar la mini-demo

Los módulos de JavaScript deben abrirse mediante un servidor local.

### Opción 1: Python

```bash
python -m http.server 5500
```

En Windows también puede usarse:

```powershell
py -m http.server 5500
```

Después abra `http://localhost:5500`.

### Opción 2: VS Code

Instale la extensión **Live Server**, abra `index.html` y seleccione **Open with Live Server**.

## Ejecutar pruebas

```bash
npm test
```

No es necesario instalar paquetes porque el proyecto no usa dependencias externas.

## Estructura

```text
.
├── .github/pull_request_template.md
├── docs/
│   ├── CHECKLIST_PR.md
│   ├── PROMPTS_IA.md
│   ├── PR_01_CLASIFICACION.md
│   ├── PR_02_INTERFAZ.md
│   └── PR_03_CALIDAD.md
├── src/
│   ├── classifier.js
│   ├── constants.js
│   ├── prompt.js
│   ├── storage.js
│   └── utils.js
├── app.js
├── index.html
├── package.json
├── styles.css
└── tests.js
```

## Ramas y Pull Requests

1. `feature/clasificacion` → `main`
2. `feature/interfaz` → `main`
3. `feature/calidad` → `main`

Las ramas son acumulativas. Fusione los PR en ese orden y use **Create a merge commit** para conservar los commits individuales.

## Documentación de IA

Los prompts, ejemplos revisados y criterios de validación están en [`docs/PROMPTS_IA.md`](docs/PROMPTS_IA.md). Las descripciones listas para los PR se encuentran en `docs/PR_*.md`.
