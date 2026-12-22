# AGENTS.md — Construcciones JMNC

## 1. Contexto del Proyecto
- **Marca comercial:** Construcciones JMNC (*"Diseño · Oficio · Estructura"*)
- **Razón social:** Construcciones JMNC E.I.R.L.
- **Tipo:** Plataforma web de **catálogo cotizable** (los visitantes exploran servicios y arman su lista de cotización sin registro previo; crean cuenta solo al final para enviar la solicitud).
- **Alcance v1:** Sin estimador automático de precios, sin configurador 3D, sin `v0-cms`.

## 2. Stack Tecnológico Oficial (Lista Cerrada)
No instalar dependencias ni frameworks fuera de esta lista sin aprobación explícita.
- **Lenguajes y estilos:** TypeScript, JavaScript, JSX/TSX, CSS, Tailwind CSS 4, fuentes Geist y Geist Mono.
- **Framework y plataforma:** Next.js 16 (App Router), React 19, Node.js, **pnpm** (gestor único), Vercel + Vercel Analytics.
- **UI e íconos:** shadcn, Base UI, Lucide React, `class-variance-authority`, `clsx`, `tailwind-merge`, `tw-animate-css`.
- **Datos y Auth:** Supabase (`@supabase/supabase-js`, `@supabase/ssr` — PostgreSQL, Auth, Storage).
- **Validación y correos:** Zod (cliente y servidor), Resend (envío desde servidor).
- **Herramientas:** PostCSS, `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`.

## 3. Identidad Visual
- **Fondos claros:** `#FFFFFF`, `#F4F4F5`
- **Oscuros / contraste / footer:** `#121212`, `#27272A`
- **Acento (CTAs, contadores, íconos activos):** `#D97706` (ámbar industrial)
- **Tipografías:** Geist y Geist Mono

## 4. Seguridad Obligatoria
1. **RLS activo** en todas las tablas de Supabase (`catalog_items` solo lectura pública; usuarios ven/crean solo sus propias cotizaciones).
2. **Claves privadas solo en servidor:** `service_role` de Supabase y API Key de Resend van únicamente en `.env.local` y Vercel, nunca con prefijo `NEXT_PUBLIC_`.
3. **Validación de archivos en servidor:** Solo `.jpg`, `.png`, `.webp`, máximo 4 imágenes, 5 MB cada una.
4. **Anti-spam:** Campo *honeypot* o Cloudflare Turnstile en formularios públicos.
5. **Manejo de errores:** `try/catch` devolviendo mensajes genéricos al usuario; detalle técnico solo en logs de servidor.

## 5. Flujo de Trabajo y Gitflow
- **Ramas:** `main` (producción, sin commits directos), `develop` (integración), `feature/*` (trabajo nuevo).
- **Commits:** Usar Conventional Commits (`chore:`, `feat:`, `fix:`, `docs:`, `refactor:`).
- **Antes de tocar código:** Leer `MAPA_PROYECTO.md` para ir directo al archivo correcto.
- **Al cerrar un cambio estructural:** Actualizar `MAPA_PROYECTO.md` (rutas, estado y tabla de últimos cambios) antes del commit.
- **Ritmo:** Avanzar paso a paso, un archivo o sección a la vez.
