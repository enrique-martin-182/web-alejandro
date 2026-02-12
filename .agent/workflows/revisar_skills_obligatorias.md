---
description: Revisar skills obligatorias antes de cada tarea
---
# Workflow: Revisión de Skills Obligatorias

Este workflow debe ejecutarse antes de comenzar la planificación de cualquier tarea compleja para asegurar que se utilizan las capacidades (skills) disponibles en el sistema.

## Pasos

1. **Listar Skills Disponibles**
   - Ejecuta `list_dir` en la ruta: `c:/Users/enriq/Desktop/Apps/webs/skills/.agent/skills/skills`
   - Revisa los nombres de las carpetas para identificar skills relevantes.

2. **Seleccionar Skills Relevantes**
   - Basado en el `User Request` y la lista anterior, selecciona las skills que podrían ser útiles.
   - *Ejemplo: Si la tarea es sobre SEO, busca skills como `seo-audit`, `programmatic-seo`, etc.*

3. **Leer Instrucciones de la Skill**
   - Para cada skill seleccionada, lee su archivo de definición:
   - `view_file` -> `c:/Users/enriq/Desktop/Apps/webs/skills/.agent/skills/skills/<NOMBRE_SKILL>/SKILL.md`

4. **Incorporar en el Plan**
   - Utiliza las instrucciones, prompts, o guías del `SKILL.md` para informar tu `implementation_plan.md` o tu ejecución.
