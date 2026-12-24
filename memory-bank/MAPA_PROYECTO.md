# MAPA_PROYECTO.md — Construcciones JMNC

**Estado actual:** En rama `feature/catalogo-servicios` (cambios aún sin commit/merge en `develop`). Sección **03 Catálogo de Servicios** implementada con grilla `2 + 3`, selector rápido *"¿Qué necesitas hacer?"*, filtros por categoría (`Muebles` en lugar de *Mobiliario*), 5 imágenes locales en `public/servicios/` y enlace de guía de scroll del `Hero` apuntando a `#servicios`. Siguiente paso: pulir detalles/commit de `feature/catalogo-servicios`, integrar en `develop` y avanzar a `04 Modal de Cotización`.  
**Última actualización:** 2026-12-24

> **Regla:** No pegar bloques de código aquí. Solo rutas, responsabilidades y estado (`[Por crear]`, `[En progreso]`, `[Listo]`).

## 1. Estructura Actual del Repositorio
```text
construcciones-jmnc/
├── memory-bank/
│   └── MAPA_PROYECTO.md                   # Este mapa [Listo]
├── public/
│   ├── servicios/
│   │   ├── construccion-remodelacion.png  # Imagen servicio 01 [Listo]
│   │   ├── domotica-residencial.png       # Imagen servicio 02 [Listo]
│   │   ├── electricidad-gasfiteria.png    # Imagen servicio 03 [Listo]
│   │   ├── muebles-a-medida.png           # Imagen servicio 04 [Listo]
│   │   └── pisos-terminaciones.png        # Imagen servicio 05 [Listo]
│   └── hero-obra.png                      # Imagen de fondo del Hero [Listo]
├── src/
│   ├── app/
│   │   ├── favicon.ico                    # Ícono base del navegador [Listo]
│   │   ├── globals.css                    # Tailwind CSS 4 + paleta JMNC + scroll suave [Listo]
│   │   ├── layout.tsx                     # Layout raíz (lang="es", Geist / Geist Mono, metadata JMNC) [Listo]
│   │   └── page.tsx                       # Página principal (conecta Navbar, Hero y ServicesCatalog) [Listo]
│   ├── components/
│   │   ├── Hero.tsx                       # Hero responsivo + sello móvil/desktop + 3 pilares + guía a #servicios [Listo]
│   │   ├── Navbar.tsx                     # Barra de navegación fija superior clara + menú móvil [Listo]
│   │   └── ServicesCatalog.tsx            # Catálogo de 5 servicios (grilla 2 + 3, selector y filtros) [En progreso]
│   └── data/
│       └── services.ts                    # Tipos, categorías y datos de los 5 servicios JMNC [Listo]
├── .gitignore                             # Excluir .env*, node_modules/, .next/ [Listo]
├── AGENTS.md                              # Reglas, stack cerrado y convenciones [Listo]
├── eslint.config.mjs                      # Configuración ESLint 10 + Next.js [Listo]
├── next-env.d.ts                          # Tipos generados por Next.js [Listo]
├── next.config.ts                         # Next.js 16 [Listo]
├── package.json                           # Nombre "construcciones-jmnc", scripts y dependencias base (pnpm) [Listo]
├── pnpm-lock.yaml                         # Lockfile de pnpm [Listo]
├── pnpm-workspace.yaml                    # Configuración workspace de pnpm [Listo]
├── README.md                              # Documentación base del proyecto [Listo]
└── tsconfig.json                          # TypeScript strict con alias "@/*" -> "./src/*" [Listo]
```

## 2. Identidad y Estilos Globales
- `src/app/layout.tsx` — `lang="es"`, fuentes Geist / Geist Mono y metadata de Construcciones JMNC (`title` con template y `description`) configuradas `[Listo]` *(Nota: Vercel Analytics se agregará al desplegar en Vercel)*
- `src/app/globals.css` — Tailwind CSS 4, tokens de paleta JMNC (`#FFFFFF`, `#F4F4F5`, `#121212`, `#27272A`, `#D97706`), alias semánticos y `scroll-behavior: smooth` `[Listo]`
- `src/app/page.tsx` — Renderiza `<Navbar />`, `<Hero />` y `<ServicesCatalog />` `[Listo]`

## 3. Secciones Públicas y Catálogo (UI)
- **01 Navbar (`src/components/Navbar.tsx`):** Barra fija superior clara con logo, enlaces (*Servicios*, *Proyectos*, *Nosotros*, *Mi cuenta*), botón *Mi cotización* con contador ámbar y menú hamburguesa móvil. **Pendiente:** conectar contador al estado real del carrito `[Listo]`
- **02 Hero Principal (`src/components/Hero.tsx`):** Imagen `hero-obra.png` responsiva a pantalla completa en móvil y escritorio, titular *"Hacemos bien lo que imaginas."*, OGUC/SEC, CTAs, sello **JMNC** (arriba derecha en móvil, abajo derecha en escritorio), guía *"Desliza para explorar"* apuntando a `#servicios` y franja blanca de 3 pilares bajo el pliegue `[Listo]`
- **03 Catálogo de Servicios (`src/components/ServicesCatalog.tsx`, `src/data/services.ts`):** Selector rápido *"¿Qué necesitas hacer?"*, filtros por categoría (`Todos`, `Construcción`, `Hogar inteligente`, `Instalaciones`, `Muebles`, `Terminaciones`) y 5 tarjetas cotizables en grilla `2 + 3` con imágenes locales en `public/servicios/`. **Pendiente:** conectar `onAddToQuote` al modal/panel lateral de cotización y hacer limpieza menor/commit en `feature/catalogo-servicios` `[En progreso]`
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
| 2026-12-24 | `feature/catalogo-servicios` | UI / Catálogo y Hero | `public/servicios/*.png`, `src/data/services.ts`, `src/components/ServicesCatalog.tsx`, `src/app/page.tsx`, `src/components/Hero.tsx`, `memory-bank/MAPA_PROYECTO.md` | Catálogo de 5 servicios (grilla `2 + 3`, selector rápido y filtros con categoría `Muebles`), imágenes en `public/servicios/` (sin los `*.svg` base en `public/`), conexión en `page.tsx` y guía de scroll del `Hero` apuntando a `#servicios` |