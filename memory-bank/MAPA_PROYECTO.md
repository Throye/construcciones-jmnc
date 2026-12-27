# MAPA_PROYECTO.md — Construcciones JMNC

**Estado actual:** `develop` al día con `feature/header-y-hero` y `feature/catalogo-servicios` integrada (Navbar claro alineado a la derecha, Hero responsivo con altura dinámica en PC/tablet, `globals.css` con paleta JMNC, `layout.tsx` con `lang="es"` y metadata JMNC, y Catálogo de Servicios con filtros acumulables, grilla 2+3 en PC y carrusel en móvil/tablet). Siguiente paso: `feature/modal-cotizacion`.  
**Última actualización:** 2026-12-27

> **Regla:** No pegar bloques de código aquí. Solo rutas, responsabilidades y estado (`[Por crear]`, `[En progreso]`, `[Listo]`).

## 1. Estructura Actual del Repositorio
```text
construcciones-jmnc/
├── memory-bank/
│   └── MAPA_PROYECTO.md      # Este mapa [Listo]
├── public/
│   ├── hero-obra.png         # Imagen de fondo del Hero [Listo]
│   └── servicios/            # Imágenes referenciales de los 5 servicios [Listo]
├── src/
│   ├── app/
│   │   ├── favicon.ico       # Ícono base del navegador [Listo]
│   │   ├── globals.css       # Tailwind CSS 4 + paleta JMNC + scroll suave [Listo]
│   │   ├── layout.tsx        # Layout raíz (lang="es", Geist / Geist Mono, metadata JMNC) [Listo]
│   │   └── page.tsx          # Página principal (conecta Navbar, Hero y ServicesCatalog) [Listo]
│   ├── components/
│   │   ├── Hero.tsx          # Hero responsivo con altura dinámica PC/tablet + 3 pilares [Listo]
│   │   ├── Navbar.tsx        # Barra fija superior clara (enlaces + cotización a la derecha) + menú móvil [Listo]
│   │   └── ServicesCatalog.tsx # Catálogo con selector PC, filtros acumulables, grilla 2+3 y carrusel móvil/tablet [Listo]
│   └── data/
│       └── services.ts       # Datos, tipos y categorías de los 5 servicios cotizables [Listo]
├── .gitignore                # Excluir .env*, node_modules/, .next/ [Listo]
├── AGENTS.md                 # Reglas, stack cerrado y convenciones [Listo]
├── eslint.config.mjs         # Configuración ESLint 10 + Next.js [Listo]
├── next-env.d.ts             # Tipos generados por Next.js [Listo]
├── next.config.ts            # Next.js 16 [Listo]
├── package.json              # Nombre "construcciones-jmnc", scripts y dependencias base (pnpm) [Listo]
├── pnpm-lock.yaml            # Lockfile de pnpm [Listo]
├── pnpm-workspace.yaml       # Configuración workspace de pnpm [Listo]
├── README.md                 # Documentación base del proyecto [Listo]
└── tsconfig.json             # TypeScript strict con alias "@/*" -> "./src/*" [Listo]
```

## 2. Identidad y Estilos Globales
- `src/app/layout.tsx` — `lang="es"`, fuentes Geist / Geist Mono y metadata de Construcciones JMNC (`title` con template y `description`) configuradas `[Listo]` *(Nota: Vercel Analytics se agregará al desplegar en Vercel)*
- `src/app/globals.css` — Tailwind CSS 4, tokens de paleta JMNC (`#FFFFFF`, `#F4F4F5`, `#121212`, `#27272A`, `#D97706`), alias semánticos y `scroll-behavior: smooth` `[Listo]`
- `src/app/page.tsx` — Renderiza `<Navbar />`, `<Hero />` y `<ServicesCatalog />` `[Listo]`

## 3. Secciones Públicas y Catálogo (UI)
- **01 Navbar (`src/components/Navbar.tsx`):** Barra fija superior clara con logo a la izquierda, enlaces (*Servicios*, *Proyectos*, *Nosotros*, *Mi cuenta*) agrupados junto a *Mi cotización* a la derecha (`md:ml-auto md:mr-8`), contador ámbar y menú hamburguesa móvil. **Pendiente:** conectar contador al estado real del carrito `[Listo]`
- **02 Hero Principal (`src/components/Hero.tsx`):** Imagen `hero-obra.png` responsiva con altura dinámica en tablet/PC (`sm:h-[calc(100dvh-4rem)]`, `sm:min-h-[520px]` y `clamp()` con `dvh`) para mantener visible la franja de 3 pilares, titular *"Hacemos bien lo que imaginas."*, OGUC/SEC, CTAs y sello **JMNC** flotante abajo a la derecha `[Listo]`
- **03 Catálogo de Servicios (`src/components/ServicesCatalog.tsx`, `src/data/services.ts`):** Selector rápido en PC, filtros acumulables por categoría, 5 tarjetas cotizables (Construcción, Domótica, Electricidad/Gasfitería, Muebles, Pisos/Terminaciones), grilla 2+3 en escritorio y carrusel horizontal con snap en móvil/tablet. **Pendiente:** conectar botón *"Agregar a mi cotización"* al modal `[Listo]`
- **04 Modal de Cotización:** Objetivo, medidas opcionales, casilla de visita, notas y máx. 4 fotos (5 MB c/u) `[Por crear]`
- **05 Panel Lateral (*Mi cotización*):** Resumen, eliminar/vaciar, *"Continuar con mis datos"* `[Por crear]`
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
| 2026-12-23 | `develop` | Layout / Metadata | `src/app/layout.tsx`, `memory-bank/MAPA_PROYECTO.md` | Actualización de metadata (`title` con template y `description` de JMNC); sección 2 lista |
| 2026-12-25 | `feature/catalogo-servicios` | UI / Header y Hero | `src/components/Hero.tsx`, `src/components/Navbar.tsx`, `memory-bank/MAPA_PROYECTO.md` | Ajuste de altura dinámica del Hero en tablet/PC para mostrar siempre los 3 pilares y alineación derecha de enlaces + *Mi cotización* en Navbar |
| 2026-12-27 | `feature/catalogo-servicios` -> `develop` | UI / Catálogo de Servicios | `src/data/services.ts`, `src/components/ServicesCatalog.tsx`, `src/app/page.tsx`, `public/servicios/*`, `memory-bank/MAPA_PROYECTO.md` | Cierre de sección 03 (filtros acumulables, grilla 2+3 en PC, carrusel móvil/tablet) y merge a `develop` |