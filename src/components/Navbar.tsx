import Link from "next/link";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-zinc-200 bg-jmnc-white">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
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

        {/* Enlaces */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-jmnc-dark md:flex">
          <a href="#servicios" className="transition hover:text-jmnc-amber">
            Servicios
          </a>
          <a href="#proyectos" className="transition hover:text-jmnc-amber">
            Proyectos
          </a>
          <a href="#nosotros" className="transition hover:text-jmnc-amber">
            Nosotros
          </a>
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

        {/* Botón Mi cotización */}
        <button
          type="button"
          className="inline-flex items-center gap-2.5 rounded-md bg-jmnc-light px-4 py-2 text-sm font-medium text-jmnc-dark transition hover:bg-zinc-200"
        >
          <span>Mi cotización</span>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-jmnc-amber px-1.5 text-xs font-bold text-white">
            0
          </span>
        </button>
      </div>
    </header>
  );
}