import Image from "next/image";

const PILARES = [
  {
    titulo: "De la idea a la obra",
    descripcion: "Te guiamos en cada etapa",
    icono: (
      <svg
        className="h-5 w-5 text-jmnc-amber"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
        <path d="m14.5 12.5 2-2" />
        <path d="m11.5 9.5 2-2" />
        <path d="m8.5 6.5 2-2" />
        <path d="m17.5 15.5 2-2" />
      </svg>
    ),
  },
  {
    titulo: "Trabajo responsable",
    descripcion: "Calidad y seguridad primero",
    icono: (
      <svg
        className="h-5 w-5 text-jmnc-amber"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    titulo: "Trato directo",
    descripcion: "Personas reales, respuestas claras",
    icono: (
      <svg
        className="h-5 w-5 text-jmnc-amber"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      </svg>
    ),
  },
];

export function Hero() {
  return (
    <section className="mt-16 flex w-full flex-col sm:h-[calc(100dvh-4rem)] sm:min-h-[520px]">
      {/* Bloque superior: foto a pantalla completa en móvil; se adapta al alto restante en tablet/PC */}
      <div className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-between overflow-hidden bg-jmnc-dark text-white sm:min-h-0 sm:flex-1">
        <Image
          src="/hero-obra.png"
          alt="Obra de construcción y remodelación de Construcciones JMNC"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Degradado lateral para legibilidad */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />

        {/* Sello JMNC (arriba derecha solo en móvil) */}
        <div className="relative z-10 flex w-full justify-end px-5 pt-7 sm:hidden">
          <div className="flex flex-col items-end text-right">
            <span className="text-4xl font-extrabold leading-none tracking-tight text-jmnc-amber">
              JMNC
            </span>
            <span className="mt-1.5 text-[10px] font-semibold uppercase leading-tight tracking-[0.2em] text-white/90">
              Construimos
              <br />
              contigo
            </span>
          </div>
        </div>

        {/* Contenido principal */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-8 sm:px-6 sm:py-[clamp(1rem,3dvh,2.5rem)] lg:px-8">
          <div className="mb-4 flex items-center gap-3 sm:mb-[clamp(0.5rem,1.8dvh,1rem)]">
            <span className="h-[2px] w-7 bg-jmnc-amber" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-100">
              Constructora · Santiago, Chile
            </span>
          </div>

          <h1 className="max-w-2xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-[clamp(2.5rem,min(6vw,8.5dvh),4.5rem)]">
            Hacemos bien
            <br />
            lo que imaginas.
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-200 sm:mt-[clamp(0.75rem,2.2dvh,1.25rem)] sm:text-[clamp(0.95rem,2.2dvh,1.125rem)]">
            Construcción, remodelación y soluciones a medida, con personas que
            se hacen cargo de cada detalle.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 sm:mt-[clamp(1rem,3dvh,2rem)]">
            <a
              href="#servicios"
              className="inline-flex items-center gap-2 rounded-sm bg-jmnc-amber px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-600 sm:py-[clamp(0.55rem,1.4dvh,0.75rem)]"
            >
              <span>Explorar servicios</span>
              <span aria-hidden="true">↓</span>
            </a>
            <a
              href="#cotizar"
              className="inline-flex items-center gap-2 rounded-sm border border-white/50 bg-black/15 px-6 py-3 text-sm font-semibold text-white backdrop-blur-[2px] transition hover:bg-white/15 sm:py-[clamp(0.55rem,1.4dvh,0.75rem)]"
            >
              <span>Solicitar cotización</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <p className="mt-6 flex max-w-sm items-start gap-2 text-xs leading-relaxed text-zinc-200/90 sm:mt-[clamp(0.75rem,2.2dvh,1.5rem)]">
            <svg
              className="mt-0.5 h-4 w-4 shrink-0 text-jmnc-amber"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <span>
              Planificación responsable considerando OGUC y exigencias SEC
              aplicables a cada proyecto.
            </span>
          </p>
        </div>

        {/* Pie del Hero: guía de scroll (izquierda en móvil) + sello flotante abajo derecha en tablet/PC */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-end justify-start px-5 pb-6 sm:pointer-events-none sm:absolute sm:inset-x-0 sm:bottom-0 sm:justify-end sm:px-6 sm:pb-[clamp(0.75rem,2.5dvh,1.5rem)] lg:px-8">
          <div className="flex flex-col items-start sm:pointer-events-auto sm:items-end sm:text-right">
            <span className="hidden text-4xl font-extrabold leading-none tracking-tight text-jmnc-amber sm:block sm:text-[clamp(2rem,5.5dvh,3rem)]">
              JMNC
            </span>
            <span className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90 sm:block">
              Construimos contigo
            </span>
            <a
              href="#servicios"
              className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-200/90 transition hover:text-white sm:mt-2"
            >
              <span>Desliza para explorar</span>
              <span className="text-jmnc-amber" aria-hidden="true">
                ↓
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Franja blanca inferior de 3 pilares */}
      <div
        id="pilares"
        className="w-full shrink-0 border-b border-zinc-200 bg-jmnc-white"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-zinc-200 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          {PILARES.map((pilar) => (
            <div
              key={pilar.titulo}
              className="flex items-center gap-3.5 py-5 sm:justify-center sm:px-6 sm:py-[clamp(0.75rem,2dvh,1.25rem)]"
            >
              <div className="shrink-0">{pilar.icono}</div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-jmnc-dark">
                  {pilar.titulo}
                </span>
                <span className="text-xs text-zinc-500">
                  {pilar.descripcion}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}