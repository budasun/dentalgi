# Changelog — DentalGi

> Estado: **Borrador**  
> Proyecto: Landing page DentalGi (consultorio de especialidades dentales)

## [Paso 2 — Landing page completa] - 2026-12-11 (borrador)

### Agregado
- Datos tipados en `src/data/`:
  - `promotions.ts`: promociones vigentes del HTML de referencia ($399, $599, $1,499 y ortodoncia/brackets) con CTA a WhatsApp prellenado.
  - `services.ts`: 6 servicios dentales con descripción, imagen y alt.
  - `branches.ts`: 3 sucursales verificadas (Coacalco, Maxiplaza Tultitlán, Los Agaves) con dirección, horarios, métodos de pago, calificación/reseñas y URL de embed de Google Maps.
- Componentes de sección en `src/components/sections/`:
  - `Logo.tsx` (logo SVG dorado de marca)
  - `Navbar.tsx` (navegación fija responsiva + menú móvil + CTA WhatsApp)
  - `Hero.tsx` (propuesta de valor, badges de confianza y CTAs)
  - `Promotions.tsx` (tarjetas con `Card`/`Badge`/`Button` de shadcn/ui)
  - `Services.tsx` (grid de servicios)
  - `Branches.tsx` (selector interactivo con `Tabs` de shadcn/ui + mapa embebido)
  - `ContactForm.tsx` (formulario ligero que abre WhatsApp con mensaje prellenado, sin backend)
  - `Footer.tsx` (contacto/redes, enlaces rápidos, sucursales y aviso de derechos)
  - `WhatsAppFloat.tsx` (botón flotante WhatsApp)

### Modificado
- `src/app/page.tsx`: compone la landing completa con componentes reutilizables (Server Component).
- `src/app/layout.tsx`: metadatos SEO completos (título, descripción, keywords, OpenGraph, robots) y `lang="es-MX"`.
- `src/lib/config.ts`: se agregó helper `whatsappLink()` manteniendo la fuente de verdad de contacto/marca.
- `next.config.ts`: `remotePatterns` para imágenes externas de Unsplash.

### Notas
- Se respetaron tokens del Paso 1 (texto negro `#000000`, WhatsApp `#25D366` / hover `#1EBE57`).
- No se inventaron doctores, cédulas ni precios fuera de `referencia/index.html`.
- Sin backend, pasarelas de pago, calendario ni librerías extra.
- La carpeta `referencia/` se conserva intacta.

## [Paso 1 — Base del proyecto] - 2026-12-11 (borrador)

### Inicializado
- Proyecto Next.js 16 (App Router) con carpeta `src/app/`.
- React 19 + TypeScript 5.7 en modo estricto.
- Tailwind CSS 3.4.x + PostCSS + Autoprefixer (fijado en 3.4.x; sin migración a Tailwind v4).
- shadcn/ui inicializado (configuración en `components.json`) con componentes base en `src/components/ui/`: `accordion`, `dialog`, `badge`, `button`, `card`, `tabs`.
- `lucide-react` instalado para iconografía.

### Diseño
- Tokens de marca configurados en `tailwind.config.ts` y `src/app/globals.css`.
- Tipografías configuradas con `next/font/google` en `src/app/layout.tsx`:
  - `Outfit` (600, 700) → `--font-heading`
  - `Plus_Jakarta_Sans` (400, 500, 600, 700) → `--font-sans`

### Estructura base creada
- `referencia/`, `src/components/sections/`, `src/components/ui/`, `src/data/`, `src/lib/config.ts`, `src/lib/utils.ts`, `public/images/`.
- `src/app/page.tsx` como pantalla temporal de validación (reemplazada en Paso 2).
