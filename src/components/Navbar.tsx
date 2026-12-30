"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuote } from "@/components/QuoteProvider";

const ENLACES = [
  { href: "#servicios", label: "Servicios" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#nosotros", label: "Nosotros" },
];

export function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { itemCount, openDrawer } = useQuote();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-200 bg-jmnc-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setMenuAbierto(false)}
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-jmnc-dark text-jmnc-amber">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z" />
              <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" />
              <path d="M4 15v-3a8 8 0 0 1 16 0v3" />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-jmnc-dark">
              Construcciones
            </span>
            <span className="text-lg font-extrabold tracking-tight text-jmnc-amber">
              JMNC
            </span>
            <span className="text-[8px] font-medium uppercase tracking-[0.2em] text-zinc-500">
              Obra · Diseño · Confianza
            </span>
          </div>
        </Link>

        {/* Enlaces escritorio */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-jmnc-dark md:ml-auto md:mr-8 md:flex">
          {ENLACES.map((enlace) => (
            <a
              key={enlace.href}
              href={enlace.href}
              className="transition hover:text-jmnc-amber"
            >
              {enlace.label}
            </a>
          ))}
          <a
            href="#mi-cuenta"
            className="inline-flex items-center gap-1.5 transition hover:text-jmnc-amber"
          >
            <svg
              className="h-4 w-4 text-zinc-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            Mi cuenta
          </a>
        </nav>

        {/* Botón Mi cotización (escritorio) */}
        <button
          type="button"
          onClick={openDrawer}
          aria-label={`Abrir mi cotización (${itemCount} servicios)`}
          className="hidden items-center gap-2.5 rounded-md bg-jmnc-light px-4 py-2 text-sm font-medium text-jmnc-dark transition hover:bg-zinc-200 md:inline-flex"
        >
          <span>Mi cotización</span>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-jmnc-amber px-1.5 text-xs font-bold text-white">
            {itemCount}
          </span>
        </button>

        {/* Botón hamburguesa (móvil) */}
        <button
          type="button"
          onClick={() => setMenuAbierto((prev) => !prev)}
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuAbierto}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-jmnc-dark transition hover:bg-jmnc-light md:hidden"
        >
          {menuAbierto ? (
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* Menú desplegable (móvil) */}
      {menuAbierto && (
        <div className="border-t border-zinc-200 bg-jmnc-white px-4 pb-5 pt-3 shadow-sm md:hidden">
          <nav className="flex flex-col gap-1 text-sm font-medium text-jmnc-dark">
            {ENLACES.map((enlace) => (
              <a
                key={enlace.href}
                href={enlace.href}
                onClick={() => setMenuAbierto(false)}
                className="rounded-md px-3 py-2.5 transition hover:bg-jmnc-light hover:text-jmnc-amber"
              >
                {enlace.label}
              </a>
            ))}
            <a
              href="#mi-cuenta"
              onClick={() => setMenuAbierto(false)}
              className="inline-flex items-center gap-2 rounded-md px-3 py-2.5 transition hover:bg-jmnc-light hover:text-jmnc-amber"
            >
              <svg
                className="h-4 w-4 text-zinc-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              Mi cuenta
            </a>
          </nav>

          <button
            type="button"
            onClick={() => {
              setMenuAbierto(false);
              openDrawer();
            }}
            aria-label={`Abrir mi cotización (${itemCount} servicios)`}
            className="mt-3 flex w-full items-center justify-center gap-2.5 rounded-md bg-jmnc-light px-4 py-2.5 text-sm font-medium text-jmnc-dark transition hover:bg-zinc-200"
          >
            <span>Mi cotización</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-jmnc-amber px-1.5 text-xs font-bold text-white">
              {itemCount}
            </span>
          </button>
        </div>
      )}
    </header>
  );
}