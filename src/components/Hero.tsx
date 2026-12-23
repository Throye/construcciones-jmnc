import Image from "next/image";

const PILARES = [
  {
    titulo: "De la idea a la obra",
    subtitulo: "Te guiamos en cada etapa",
    icono: (
      <svg
        className="h-5 w-5 shrink-0 text-jmnc-amber"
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
    subtitulo: "Calidad y seguridad primero",
    icono: (
      <svg
        className="h-5 w-5 shrink-0 text-jmnc-amber"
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
    subtitulo: "Personas reales, respuestas claras",
    icono: (
      <svg
        className="h-5 w-5 shrink-0 text-jmnc-amber"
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
    <section className="mt-16 flex min-h-[calc(100dvh-4rem)] w-full flex-col">
      {/* Bloque superior: Foto a pantalla completa con contenido */}
      <div className="relative flex flex-1 flex-col justify-between overflow-hidden bg-jmnc-dark text-white">
        <Image
          src="/hero-obra.png"
          alt="Obra de construcción y remodelación de Construcciones JMNC"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Degradado lateral */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />

        {/* Contenido principal */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-7 bg-jmnc-amber" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-100">
              Constructora · Santiago, Chile
            </span>
          </div>

          <h1 className="max-w-2xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Hacemos bien
            <br />
            lo que imaginas.
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-200 sm:text-lg">
            Construcción, remodelación y soluciones a medida, con personas que
            se hacen cargo de cada detalle.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#servicios"
              className="inline-flex items-center gap-2 rounded-sm bg-jmnc-amber px-6 py-3 text-sm font-semibold text-white transition hover:bg-amber-600"
            >
              <span>Explorar servicios</span>
              <span aria-hidden="true">↓</span>
            </a>
            <a
              href="#cotizar"
              className="inline-flex items-center gap-2 rounded-sm border border-white/50 bg-black/15 px-6 py-3 text-sm font-semibold text-white backdrop-blur-[2px] transition hover:bg-white/15"
            >
              <span>Solicitar cotización</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <p className="mt-6 flex max-w-sm items-start gap-2 text-xs leading-relaxed text-zinc-200/90">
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

        {/* Sello inferior derecho y guía de scroll */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-end justify-end px-4 pb-6 sm:px-6 lg:px-8">
          <div className="flex flex-col items-end text-right">
            <span className="text-4xl font-extrabold leading-none tracking-tight text-jmnc-amber sm:text-5xl">
              JMNC
            </span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90">
              Construimos contigo
            </span>
            <a
              href="#servicios"
              className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-200/90 transition hover:text-white"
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
      <div className="w-full border-b border-zinc-200 bg-jmnc-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-zinc-200 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          {PILARES.map((pilar) => (
            <div
              key={pilar.titulo}
              className="flex items-center gap-3.5 py-5 sm:justify-center sm:px-6"
            >
              {pilar.icono}
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-jmnc-dark">
                  {pilar.titulo}
                </span>
                <span className="text-xs text-zinc-500">{pilar.subtitulo}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}