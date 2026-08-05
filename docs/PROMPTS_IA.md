# Prompts utilizados con IA

La IA se utilizó como apoyo para redactar mensajes de commit y descripciones de Pull Request. Cada salida fue revisada antes de usarla.

## Plantilla reutilizable para commits

```text
Actúa como desarrollador de software. Genera un mensaje de commit siguiendo Conventional Commits.

Reglas:
- Español.
- Verbo en imperativo y presente.
- Primera línea de máximo 50 caracteres.
- Sin punto final en la primera línea.
- Un solo cambio lógico.
- Incluye un cuerpo breve que explique por qué se hizo el cambio.

Intención del cambio:
[EXPLICAR OBJETIVO]

Resumen o diff:
[PEGAR git diff --staged]

Devuelve únicamente el asunto y el cuerpo del commit.
```

## Ejemplo 1: lógica de categoría

**Contexto enviado:** Se agregaron términos permitidos y una función que clasifica el ticket en acceso, facturación, técnico, solicitud u otro.

**Prompt:**

```text
Usa Conventional Commits en español. El cambio agrega detección de categoría a partir de términos explícitos. La intención es producir una salida válida sin inventar información. Primera línea menor de 50 caracteres y cuerpo que explique el porqué.
```

**Salida revisada:**

```text
feat(clasificador): detectar categoría del ticket

Asigna una categoría válida a partir de términos explícitos para producir una primera clasificación estructurada.
```

## Ejemplo 2: corrección encontrada por pruebas

**Contexto enviado:** Una consulta sobre cambiar el idioma incluía la palabra pantalla y era clasificada como técnica, aunque indicaba que no había error.

**Prompt:**

```text
Genera un commit tipo fix. Se corrigió el orden de evaluación para que una solicitud explícita sin errores tenga prioridad sobre términos técnicos secundarios. Usa imperativo, máximo 50 caracteres y explica por qué.
```

**Salida revisada:**

```text
fix(clasificador): priorizar solicitud explícita

Evita que palabras como pantalla o portal conviertan una consulta sin error en un incidente técnico.
```

## Plantilla reutilizable para Pull Requests

```text
Genera la descripción de un Pull Request en español con estas secciones:
¿Qué hace este PR?, ¿Por qué?, ¿Cómo se probó? y Checklist.

Rama: [NOMBRE]
Objetivo: [OBJETIVO]
Commits: [PEGAR git log --oneline]
Pruebas: [INDICAR PASOS Y RESULTADOS]

No inventes archivos, pruebas ni resultados que no aparezcan en el contexto.
```

## Criterio de revisión humana

Antes de utilizar cada mensaje se verificó el tipo, el alcance, el verbo en imperativo, la longitud del asunto y que el cuerpo explicara la razón del cambio. Cuando la IA propuso un mensaje genérico, se agregó más contexto y se volvió a solicitar.
