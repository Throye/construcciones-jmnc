# MAPA_PROYECTO.md — Construcciones JMNC

**Estado actual:** Secciones 01 a 05 listas en `feature/modal-cotizacion` (Navbar con contador real y apertura del panel, Hero, Catálogo de servicios, Modal de cotización reutilizable con `z-[60]` y Panel lateral editable *Mi cotización* conectado mediante `QuoteProvider` en memoria). Siguiente paso: integrar `feature/modal-cotizacion` en `develop` y avanzar con la sección 06 Portafolio.  
**Última actualización:** 2027-01-01

> **Regla:** No pegar bloques de código aquí. Solo rutas, responsabilidades y estado (`[Por crear]`, `[En progreso]`, `[Listo]`).

## 1. Estructura Actual del Repositorio
- `memory-bank/MAPA_PROYECTO.md` — Este mapa `[Listo]`
- `public/hero-obra.png` — Imagen de fondo del Hero `[Listo]`
- `public/servicios/` — 5 imágenes del catálogo de servicios `[Listo]`
- `public/*.svg` — SVGs base de Next.js (`file`, `globe`, `next`, `vercel`, `window`) `[Listo]`
- `src/app/favicon.ico` — Ícono base del navegador `[Listo]`
- `src/app/globals.css` — Tailwind CSS 4 + paleta JMNC + scroll suave `[Listo]`
- `src/app/layout.tsx` — Layout raíz (`lang="es"`, Geist / Geist Mono, metadata JMNC y `QuoteProvider`) `[Listo]`
- `src/app/page.tsx` — Página principal (`Navbar`, `Hero` y `QuoteCatalogSection`) `[Listo]`
- `src/components/Hero.tsx` — Hero responsivo a pantalla completa + 3 pilares `[Listo]`
- `src/components/Navbar.tsx` — Barra fija superior clara + menú móvil + botón *Mi cotización* conectado al contador real `[Listo]`
- `src/components/QuoteCatalogSection.tsx` — Wrapper cliente que conecta `ServicesCatalog` con `openAddModal` de `QuoteProvider` `[Listo]`
- `src/components/QuoteDrawer.tsx` — Panel lateral derecho editable (*Mi cotización*): tarjetas, lápiz de editar, basurero, confirmar vaciado y estado vacío `[Listo]`
- `src/components/QuoteModal.tsx` — Modal reutilizable de cotización (`z-[60]` para abrirse sobre el panel al editar) `[Listo]`
- `src/components/QuoteProvider.tsx` — Contexto cliente con estado compartido en memoria (lista, panel y modal en modo agregar/editar) `[Listo]`
- `src/components/ServicesCatalog.tsx` — Catálogo con selector (PC), filtros acumulables y carrusel móvil/tablet `[Listo]`
- `src/data/services.ts` — Categorías y datos de los 5 servicios cotizables `[Listo]`
- `src/types/quote.ts` — Interfaces `QuotePhoto` y `QuoteItem` (objeto editable) `[Listo]`
- `.gitignore` — Excluir `.env*`, `node_modules/`, `.next/` `[Listo]`
- `AGENTS.md` — Reglas, stack cerrado y convenciones `[Listo]`
- `eslint.config.mjs` — Configuración ESLint 10 + Next.js `[Listo]`
- `next-env.d.ts` — Tipos generados por Next.js `[Listo]`
- `next.config.ts` — Next.js 16 `[Listo]`
- `package.json` — Nombre `construcciones-jmnc`, scripts y dependencias base (`pnpm`) `[Listo]`
- `pnpm-lock.yaml` — Lockfile de `pnpm` `[Listo]`
- `pnpm-workspace.yaml` — Configuración workspace de `pnpm` `[Listo]`
- `README.md` — Documentación base del proyecto `[Listo]`
- `tsconfig.json` — TypeScript strict con alias `@/*` -> `./src/*` `[Listo]`

## 2. Identidad y Estilos Globales
- `src/app/layout.tsx` — `lang="es"`, fuentes Geist / Geist Mono, metadata de Construcciones JMNC y `QuoteProvider`. **Pendiente:** agregar Vercel Analytics cuando corresponda `[Listo]`
- `src/app/globals.css` — Tailwind CSS 4, tokens de paleta JMNC (`#FFFFFF`, `#F4F4F5`, `#121212`, `#27272A`, `#D97706`), alias semánticos y `scroll-behavior: smooth` `[Listo]`
- `src/app/page.tsx` — Renderiza `Navbar`, `Hero` y `QuoteCatalogSection` `[Listo]`

## 3. Secciones Públicas y Catálogo (UI)
- **01 Navbar (`src/components/Navbar.tsx`):** Barra fija superior clara con logo, enlaces (*Servicios*, *Proyectos*, *Nosotros*, *Mi cuenta*), menú hamburguesa móvil y botón *Mi cotización* conectado al contador ámbar real y apertura del panel `[Listo]`
- **02 Hero Principal (`src/components/Hero.tsx`):** Imagen `hero-obra.png` responsiva con degradado lateral, titular *"Hacemos bien lo que imaginas."*, OGUC/SEC, CTAs, sello **JMNC** y franja blanca inferior de 3 pilares `[Listo]`
- **03 Catálogo de Servicios (`src/components/ServicesCatalog.tsx`, `src/data/services.ts`):** Selector rápido (escritorio), filtros por categoría acumulables, carrusel horizontal con `snap` (móvil/tablet) y grilla 2+3 / 3 columnas (escritorio) con 5 tarjetas cotizables `[Listo]`
- **04 Modal de Cotización (`src/components/QuoteModal.tsx`, `src/types/quote.ts`):** Objetivo (`highlights`), medidas opcionales, casilla de visita técnica, notas adicionales y carga de máx. 4 fotos (5 MB c/u, `.jpg`/`.png`/`.webp`). Soporta modo edición (`initialItem`) sobre el panel lateral (`z-[60]`) `[Listo]`
- **05 Panel Lateral (*Mi cotización*, `src/components/QuoteDrawer.tsx`, `src/components/QuoteProvider.tsx`):** Resumen en lista editable (lápiz para editar, eliminar ítem, vaciar lista con confirmación), aviso provisional en *"Continuar con mis datos"* y conexión con el contador del `Navbar` `[Listo]`
- **06 Portafolio (fondo oscuro):** Galería de trabajos destacados `[Por crear]`
- **07 Quiénes Somos:** Historia, foto con insignia y 3 valores `[Por crear]`
- **08 Asistente JMNC:** Botón flotante *"¿Te orientamos?"* guiado por botones `[Por crear]`
- **09 Registro Progresivo / Login:** *"Un último paso — Tus datos, por favor"* + verificación de correo `[Por crear]`
- **10 Footer Legal:** Banda *"¿Lo conversamos?"*, contacto y © 2026 Construcciones JMNC E.I.R.L. `[Por crear]`

## 4. Auth, Base de Datos y Storage (Supabase)
- `src/lib/supabase/` — Clientes browser y server (`@supabase/supabase-js`, `@supabase/ssr`) `[Por crear]`
- Tablas SQL (`users`, `catalog_items`, `quote_requests` con `estado`) + RLS `[Por crear]`
- Bucket privado de fotos de cotización `[Por crear]`

## 5. Validaciones, API y Correos
- `src/lib/validations/` — Esquemas Zod (formulario + máx. 4 imágenes `.jpg`/`.png`/`.webp` de 5 MB) `[Por crear]`
- `src/app/api/` o Server Actions — Envío de cotización, anti-spam y correo con Resend `[Por crear]`

## 6. Últimos Cambios Estructurales
| Fecha | Rama | Área | Rutas | Resumen |
|---|---|---|---|---|
| 2026-12-22 | `main` / `feature/base-repo` | Base | `README.md`, `AGENTS.md`, `MAPA_PROYECTO.md` | Creación inicial de reglas y mapa del proyecto |
| 2026-12-22 | `feature/base-repo` | Repositorio | `README.md`, remoto `origin` | Actualización del nombre de GitHub a `construcciones-jmnc` |
| 2026-12-22 | `feature/base-repo` | Base Next.js | `package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `src/app/*`, `public/` | Inicialización de Next.js 16.5.3 con React 19, Tailwind CSS 4 y pnpm |
| 2026-12-23 | `feature/header-y-hero` | UI / Header y Hero | `public/hero-obra.png`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/components/Navbar.tsx`, `src/components/Hero.tsx` | Paleta JMNC en `globals.css`, `lang="es"` en `layout.tsx`, Navbar claro y Hero responsivo con franja de 3 pilares |
| 2026-12-23 | `feature/header-y-hero` | UI / Hero móvil | `src/components/Hero.tsx`, `memory-bank/MAPA_PROYECTO.md` | Ajuste del Hero en móvil a pantalla completa (pilares bajo el pliegue) y reubicación de sello y guía de scroll |
| 2026-12-27 | `develop` | Metadata | `src/app/layout.tsx`, `memory-bank/MAPA_PROYECTO.md` | Metadata de Construcciones JMNC integrada en `develop` |
| 2026-12-27 | `feature/catalogo-servicios` | UI / Servicios | `public/servicios/*`, `src/data/services.ts`, `src/components/ServicesCatalog.tsx` | Catálogo de 5 servicios con filtros acumulables, selector en escritorio y carrusel táctil en móvil/tablet |
| 2026-12-27 | `feature/modal-cotizacion` | Cotización / UI | `src/types/quote.ts`, `src/components/QuoteModal.tsx`, `src/components/QuoteCatalogSection.tsx`, `src/app/page.tsx` | Tipos de cotización, modal reutilizable con validación de fotos y conexión temporal al catálogo |
| 2027-01-01 | `feature/modal-cotizacion` | Cotización / UI | `src/components/QuoteDrawer.tsx`, `src/components/QuoteProvider.tsx`, `src/components/QuoteModal.tsx`, `src/components/QuoteCatalogSection.tsx`, `src/components/Navbar.tsx`, `src/app/layout.tsx`, `memory-bank/MAPA_PROYECTO.md` | Panel lateral editable *Mi cotización*, estado compartido en memoria, `z-[60]` en modal y contador real en Navbar |