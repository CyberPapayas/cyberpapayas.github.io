# CyberPapayas

Sitio web oficial de CyberPapayas, construido con Astro y preparado para GitHub Pages.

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
