# Regalo Kike — Amigo Invisible (Raspberry Pi Zero 2 W)

Web interactiva mobile-first en **React + TypeScript + Tailwind CSS** para revelar el regalo del amigo invisible en la cena de Navidad mediante una tarjeta con código QR.

## Rutas
- `/` — Experiencia principal: consola de boot, revelación del hardware, 4 proyectos a medida con botón de copiar prompt y vale de entrega por WhatsApp.
- `/tarjeta` — Estudio de impresión para tarjeta de visita **85 × 55 mm** con QR automático, modo oscuro/claro y guías de corte A4.

## Desarrollo local
```bash
npm install
npm run dev
```

## Despliegue

### Opción 1: GitHub Pages (gratis, sin cuentas externas)
Este repositorio ya incluye `.github/workflows/deploy-pages.yml`.
1. Ve a **Settings → Pages** en GitHub.
2. En **Build and deployment → Source**, elige **GitHub Actions**.
3. En cada push a `main` se publicará automáticamente en `https://jdouss.github.io/RegaloKike/`.

### Opción 2: Vercel
1. Entra en [vercel.com/new](https://vercel.com/new) e importa el repositorio `JDouss/RegaloKike`.
2. Vercel detecta Vite automáticamente y `vercel.json` gestiona el enrutado de `/tarjeta`.
3. Pulsa **Deploy**.
