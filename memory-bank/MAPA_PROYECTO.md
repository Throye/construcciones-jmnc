# MAPA_PROYECTO.md — Construcciones JMNC

**Estado actual:** Inicio desde cero (solo existe `README.md` en el repo).  
**Última actualización:** 2026-12-22

> **Regla:** No pegar bloques de código aquí. Solo rutas, responsabilidades y estado (`[Por crear]`, `[En progreso]`, `[Listo]`).

## 1. Estructura Actual del Repositorio
- `README.md` — Documentación base del proyecto `[Listo]`
- `AGENTS.md` — Reglas, stack cerrado y convenciones `[Por guardar en PC]`
- `memory-bank/MAPA_PROYECTO.md` — Este mapa `[Por guardar en PC]`
- `.gitignore` — Excluir `.env*`, `node_modules/`, `.next/` `[Por crear]`

## 2. Identidad y Estilos Globales
- `src/app/layout.tsx` — Layout raíz, fuentes Geist / Geist Mono, metadata y Vercel Analytics `[Por crear]`
- `src/app/globals.css` — Tailwind CSS 4 y tokens de paleta (`#FFFFFF`, `#F4F4F5`, `#121212`, `#27272A`, `#D97706`) `[Por crear]`

## 3. Secciones Públicas y Catálogo (UI)
- **01 Navbar:** Logo, enlaces (*Servicios*, *Proyectos*, *Nosotros*, *Mi cuenta*), botón *Mi cotización* con contador ámbar `[Por crear]`
- **02 Hero Principal:** Imagen de obra, titular *"Hacemos bien lo que imaginas."*, OGUC/SEC, CTAs y 3 pilares `[Por crear]`
- **03 Catálogo de Servicios:** Buscador, filtros por categoría y 5 tarjetas cotizables (Construcción, Domótica, Electricidad/Gasfitería, Muebles, Pisos/Terminaciones) `[Por crear]`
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
