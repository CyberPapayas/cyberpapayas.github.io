---
name: site-github-pages
description: Configura o diagnostica CI, dependencias empaquetadas, rutas y despliegues de CyberPapayas en GitHub Pages.
---

# Build y despliegue

- Consulta [deploy.yml](../../../.github/workflows/deploy.yml), [astro.config.mjs](../../../astro.config.mjs) y el [README](../../../README.md). El sitio es estático y se sirve desde la raíz. Los pull requests a `main` compilan; el paso de GitHub Pages corresponde al despliegue.
- Usa Node.js 24 y comprueba que las rutas y dependencias funcionen en Windows y Ubuntu. Si actualizas un paquete privado, verifica el tarball, los exports y el lockfile. Comprueba además que el runner puede obtenerlo con la configuración autorizada.
- Para afirmar que el cambio está publicado, comprueba la ejecución de Actions y la página pública. Conserva el dominio y la rama de publicación salvo cambio autorizado.
