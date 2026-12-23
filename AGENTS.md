# CyberPapayas · GitHub Pages

- Usa Beads para gestionar tareas del sitio. Consulta `bd ready` para ver las disponibles y `bd show <id>` para leer los detalles.
- Al iniciar una tarea, ejecuta `bd prime`. Si verificas un hallazgo que servirá en futuras sesiones, guárdalo con `bd remember`.

- El [flujo del diagnóstico](docs/diagnostic-flow.md) y su interfaz Astro
  pertenecen a este repositorio. Sigue el [plan de desarrollo](ROADMAP.md#diagnostic-development-plan).
  Pide aprobación expresa antes de implementar cada MVP o integrar una
  distribución de CDDC. No edites `knowledge` desde una tarea del sitio.

- Conserva los cambios ajenos y limita el diff a la solicitud. Usa Node.js 24, el lockfile y Astro estático. Consulta [README.md](README.md) para comandos.
- Lee [ROADMAP.md](ROADMAP.md) cuando necesites contexto sobre decisiones, prioridades o deudas pendientes.
- Antes de implementar una mejora o deuda propuesta, si el usuario aún no ha decidido qué hacer con ella, pregúntale si prefiere anotarla en el ROADMAP, implementarla ahora o descartarla. Si ya eligió, sigue su decisión.
- Cuando una deuda esté implementada y el usuario confirme que el resultado le satisface, actualiza su entrada en el ROADMAP y márcala como completada.
- Carga solo las [skills del sitio](.agents/skills) pertinentes. Para decisiones de marca, usa los archivos concretos de `node_modules/@cyberpapayas/brand`. Consulta `../brand` solo para sincronizarlo, investigar una discrepancia o recuperar un recurso que falte en el paquete.
- Diseña y valida primero en móvil. Para cambios del sitio, ejecuta el build. Para cambios visuales, comprueba también escritorio, teclado, contraste y desbordes.
- Protege datos personales y secretos del repo público. Conserva créditos y licencias. Verifica las fuentes y la revisión humana antes de publicar contenido editorial.
- Commits, push, releases y cambios de dominio requieren solicitud expresa. Informa qué verificaste y qué quedó pendiente.
