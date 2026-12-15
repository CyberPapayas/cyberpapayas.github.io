---
name: site-astro
description: Implementa y valida cambios de páginas, componentes, estilos y configuración local del sitio Astro.
---

# Implementación Astro

- Lee [README.md](../../../README.md), [astro.config.mjs](../../../astro.config.mjs) y los archivos afectados. Busca patrones en `src/` antes de extraer componentes. Las rutas viven en `src/pages/` y los recursos estáticos en `public/`.
- Usa frontmatter para los datos y CSS cercano a la página o componente. Conserva el build estático y usa HTML y CSS cuando cubran el comportamiento. Introduce JavaScript y dependencias donde resuelvan una necesidad concreta.
- Para probar, usa los comandos del README y el Node.js del workflow. Mantén sincronizados el manifiesto y el lockfile si el encargo toca dependencias. `dist/`, `.astro/` y `node_modules/` son resultados de trabajo locales.
- Antes de entregar, revisa el build, las rutas que cambiaste y el diff. Las tareas solo de documentación requieren comprobar coherencia y enlaces.
