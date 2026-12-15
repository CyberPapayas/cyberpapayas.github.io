# CyberPapayas

Sitio web oficial de CyberPapayas, construido con Astro y preparado para GitHub Pages.
La interfaz se diseña con enfoque **mobile-first**: se prioriza la experiencia móvil
y se amplía progresivamente para pantallas mayores.

## Desarrollo local

Requisitos: Node.js 24 y npm. Astro instalado: 7.5.1.

```powershell
npm.cmd ci
npm.cmd run dev
```

Abre http://localhost:4321. La portada está en `src/pages/index.astro` y el favicon en `public/favicon.svg`.

## Compilación

```powershell
npm.cmd run build
npm.cmd run preview
```

Astro genera el sitio estático en `dist/`. No se versionan `dist/`, `.astro/` ni `node_modules/`.

## Paquete `@cyberpapayas/brand`

El sitio consume el paquete privado de identidad visual y verbal CyberPapayas.
Actualmente `package.json` lo resuelve desde `../brand/cyberpapayas-brand-0.1.0.tgz`,
un archivo generado en el repositorio hermano `brand`.

Incluye tokens (`tokens/colors.json`, `tokens/typography.json`, `tokens/logo.json`),
identidad (`identity/`) y recursos gráficos (`assets/`). Para importar los tokens
desde código, usa las rutas públicas del paquete, por ejemplo:

```js
import colors from '@cyberpapayas/brand/tokens/colors.json';
```

Para instalar dependencias desde cero, el `.tgz` debe existir en esa ruta relativa y
ser accesible para npm; luego ejecuta `npm.cmd ci`. Si el archivo se actualiza,
genera o copia la nueva versión al repositorio `brand`, actualiza la referencia de
dependencia y el lockfile, y verifica con `npm.cmd run build`. No uses una ruta de
ejemplo como `C:\ruta\al\brand\...`: debe ser la ruta real del archivo.

La fuente normativa y las instrucciones para consultar o generar el paquete están en
el [repositorio privado CyberPapayas/brand](https://github.com/CyberPapayas/brand).

## Paquete `@cyberpapayas/production`

El proyecto también incluye el paquete privado de procesos editoriales, actualmente
resuelto desde `../production/cyberpapayas-production-0.1.0.tgz`. Contiene la
composición y los flujos de producción, esquemas JSON, plantillas, ejemplos y
scripts de validación. Sus rutas públicas se definen en el `package.json` del paquete;
por ejemplo:

```js
import workflow from '@cyberpapayas/production/workflow.json';
```

Para una instalación limpia, el archivo `.tgz` debe estar disponible en la ruta
relativa indicada antes de ejecutar `npm.cmd ci`. Al actualizarlo, actualiza la
dependencia y `package-lock.json`, y valida el sitio con `npm.cmd run build`.

## GitHub Pages

- URL: https://cyberpapayas.github.io/
- En Settings > Pages, Source debe ser GitHub Actions.
- `.github/workflows/deploy.yml` compila los pull requests y publica los cambios enviados a `main`. También admite ejecución manual desde Actions.
- Se usa `package-lock.json` para instalar las versiones bloqueadas. No ejecutar actualizaciones de Astro sin revisarlas.
- El sitio se publica en la raíz: no requiere `base` con el nombre del repositorio.
- No se ha configurado un dominio personalizado ni un archivo `CNAME`.

## Estado inicial

Portada provisional con el isotipo de llaves naranjas y tres puntos en las posiciones 4, 2 y 8 de la celda de ocho puntos. Los contenidos definitivos se añadirán más adelante.

La auditoría inicial de npm informó cuatro paquetes con alertas moderadas en la cadena `astro > svgo > css-select > css-what`. Astro 7.5.1 se mantiene por decisión del proyecto; las alertas siguen pendientes de revisión. No se ha aplicado `npm audit fix --force`.

Sin licencia añadida por ahora.
