---
name: site-editorial-workflow
description: Consulta secciones concretas del flujo editorial de @cyberpapayas/production para entender pasos, entradas, salidas y contratos.
---

# Flujo editorial

- Usa `node_modules/@cyberpapayas/production/workflow.json` como referencia local. Si falta, indícalo; no recorras el repositorio hermano.
- Si solo preguntan si el archivo está disponible, comprueba su existencia sin leerlo entero.
- Para responder sobre un proceso, busca la clave exacta con `grep` y lee solo el bloque necesario con `offset` y `limit`. Para seguir el flujo, parte de `outputs`, localiza el paso que produce el artefacto mediante `emits` y rastrea sus `inputs` o `oneOfInputs` solo hasta donde lo requiera la pregunta.
- Consulta los archivos de `contracts`, `examples` o `composition` únicamente si hacen falta. Reutiliza lo ya leído en la sesión si el paquete no cambió.
- Cita las claves consultadas y distingue el estado declarado del flujo de lo que está implementado en el sitio. Leer el flujo no autoriza a ejecutar sus pasos ni a publicar.
