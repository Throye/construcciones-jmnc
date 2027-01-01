"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PROJECTS, type ProjectItem } from "@/data/projects";

const DRAG_THRESHOLD_PX = 6;
// Parte en la tarjeta central (03 cuando hay 5) para mostrar vecinas en ambos lados.
// Si prefieres partir en la 01, cambia esta constante a 0.
const INITIAL_INDEX =
  PROJECTS.length >= 3 ? Math.floor(PROJECTS.length / 2) : 0;

interface DragState {
  pointerId: number;
  startX: number;
  startScrollLeft: number;
  moved: boolean;
}

function ProjectMedia({ project }: { project: ProjectItem }) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-jmnc-steel px-6 text-center">
        <svg
          className="h-9 w-9 text-jmnc-amber/80"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
        </svg>
        <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-jmnc-amber">
          Foto {project.number} pendiente
        </p>
        <p className="mt-1.5 text-xs text-zinc-400">
          Guarda la imagen en{" "}
          <span className="font-mono text-zinc-200">public{project.image}</span>
        </p>
      </div>
    );
  }

  return (
    <Image
      src={project.image}
      alt={project.imageAlt}
      fill
      draggable={false}
      sizes="(max-width: 639px) 76vw, (max-width: 1023px) 60vw, 720px"
      onError={() => setHasError(true)}
      className="object-cover object-center transition duration-500 motion-reduce:transition-none group-hover:scale-[1.03]"
    />
  );
}

export function PortfolioSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dragStateRef = useRef<DragState | null>(null);
  const suppressClickRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const clickTimerRef = useRef<number | null>(null);
  const didInitScrollRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(INITIAL_INDEX);
  const [isDragging, setIsDragging] = useState(false);

  const findClosestIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return INITIAL_INDEX;

    const trackRect = track.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;

    let closest = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, index) => {
      if (!slide) return;
      const rect = slide.getBoundingClientRect();
      const slideCenter = rect.left + rect.width / 2;
      const distance = Math.abs(slideCenter - trackCenter);

      if (distance < minDistance) {
        minDistance = distance;
        closest = index;
      }
    });

    return closest;
  }, []);

  const scrollToIndex = useCallback(
    (index: number, behavior: ScrollBehavior = "smooth") => {
      const track = trackRef.current;
      const slide = slideRefs.current[index];
      if (!track || !slide) return;

      const trackRect = track.getBoundingClientRect();
      const slideRect = slide.getBoundingClientRect();
      const delta =
        slideRect.left +
        slideRect.width / 2 -
        (trackRect.left + trackRect.width / 2);

      if (behavior === "auto") {
        track.scrollLeft = track.scrollLeft + delta;
      } else {
        track.scrollTo({
          left: track.scrollLeft + delta,
          behavior: "smooth",
        });
      }

      setActiveIndex(index);
    },
    [],
  );

  // Posiciona el carrusel en el proyecto inicial al montar (sin animación brusca)
  useEffect(() => {
    if (didInitScrollRef.current) return;
    didInitScrollRef.current = true;
    scrollToIndex(INITIAL_INDEX, "auto");
  }, [scrollToIndex]);

  // Limpieza de frame y temporizador al desmontar
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      if (clickTimerRef.current !== null) {
        window.clearTimeout(clickTimerRef.current);
      }
    };
  }, []);

  const handleScroll = () => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      const closest = findClosestIndex();
      setActiveIndex((prev) => (prev === closest ? prev : closest));
      rafRef.current = null;
    });
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    // En móvil y tablet dejamos actuar el deslizamiento táctil nativo
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    const track = trackRef.current;
    if (!track) return;

    dragStateRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: track.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    const track = trackRef.current;
    if (!state || !track || event.pointerId !== state.pointerId) return;

    const dx = event.clientX - state.startX;

    if (!state.moved && Math.abs(dx) > DRAG_THRESHOLD_PX) {
      state.moved = true;
      setIsDragging(true);
      if (typeof track.setPointerCapture === "function") {
        track.setPointerCapture(event.pointerId);
      }
    }

    if (state.moved) {
      track.scrollLeft = state.startScrollLeft - dx;
    }
  };

  const finishMouseDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    const track = trackRef.current;
    if (!state || event.pointerId !== state.pointerId) return;

    if (
      track &&
      typeof track.hasPointerCapture === "function" &&
      track.hasPointerCapture(event.pointerId)
    ) {
      track.releasePointerCapture(event.pointerId);
    }

    const wasMoved = state.moved;
    dragStateRef.current = null;
    setIsDragging(false);

    if (wasMoved) {
      suppressClickRef.current = true;
      if (clickTimerRef.current !== null) {
        window.clearTimeout(clickTimerRef.current);
      }
      clickTimerRef.current = window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);

      const closest = findClosestIndex();
      scrollToIndex(closest, "smooth");
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToIndex(Math.max(0, activeIndex - 1));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToIndex(Math.min(PROJECTS.length - 1, activeIndex + 1));
    }
  };

  const handleSideCardClick = (index: number) => {
    if (suppressClickRef.current) return;
    scrollToIndex(index, "smooth");
  };

  const currentNumber = String(activeIndex + 1).padStart(2, "0");
  const totalNumber = String(PROJECTS.length).padStart(2, "0");

  return (
    <section
      id="proyectos"
      className="scroll-mt-16 overflow-x-clip bg-jmnc-dark py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Cabecera */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-jmnc-amber" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Proyectos realizados
              </span>
            </div>
            <h2 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
              Obras que hablan
              <br />
              por nuestro trabajo.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end lg:text-right">
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400 sm:text-base">
              Desliza o arrastra para recorrer nuestros trabajos destacados.
            </p>
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm tracking-wider text-zinc-400">
                <strong className="text-jmnc-amber">{currentNumber}</strong> /{" "}
                {totalNumber}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollToIndex(Math.max(0, activeIndex - 1))}
                  disabled={activeIndex === 0}
                  aria-label="Proyecto anterior"
                  className="flex h-9 w-9 items-center justify-center rounded-sm border border-zinc-700 bg-jmnc-steel/60 text-white transition hover:border-jmnc-amber hover:text-jmnc-amber disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-zinc-700 disabled:hover:text-white"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    scrollToIndex(
                      Math.min(PROJECTS.length - 1, activeIndex + 1),
                    )
                  }
                  disabled={activeIndex === PROJECTS.length - 1}
                  aria-label="Siguiente proyecto"
                  className="flex h-9 w-9 items-center justify-center rounded-sm border border-zinc-700 bg-jmnc-steel/60 text-white transition hover:border-jmnc-amber hover:text-jmnc-amber disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-zinc-700 disabled:hover:text-white"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Carrusel centrado a ancho completo (permite que se asomen las tarjetas vecinas) */}
      <div
        role="region"
        aria-roledescription="carrusel"
        aria-label="Galería de proyectos destacados"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="mt-10 outline-none focus-visible:ring-2 focus-visible:ring-jmnc-amber/60 focus-visible:ring-inset sm:mt-12"
      >
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishMouseDrag}
          onPointerCancel={finishMouseDrag}
          onDragStart={(event) => event.preventDefault()}
          className={`flex w-full select-none items-center gap-3 overflow-x-auto px-[calc(50%-var(--card-w)/2)] py-4 [scrollbar-width:none] [-ms-overflow-style:none] [--card-w:76vw] sm:gap-6 sm:py-6 sm:[--card-w:60vw] lg:gap-8 lg:[--card-w:min(54vw,720px)] [&::-webkit-scrollbar]:hidden ${
            isDragging
              ? "cursor-grabbing snap-none"
              : "cursor-grab snap-x snap-mandatory"
          }`}
        >
          {PROJECTS.map((project, index) => {
            const isActive = index === activeIndex;

            return (
              <div
                key={project.id}
                ref={(el) => {
                  slideRefs.current[index] = el;
                }}
                className="w-[var(--card-w)] shrink-0 snap-center"
              >
                <article
                  aria-current={isActive ? "true" : undefined}
                  className={`group relative overflow-hidden rounded-sm border bg-jmnc-steel transition-[transform,opacity,border-color] duration-300 ease-out motion-reduce:transition-none ${
                    isActive
                      ? "scale-100 border-zinc-600/80 opacity-100 shadow-2xl"
                      : "scale-[0.88] border-zinc-800 opacity-50 hover:opacity-75"
                  }`}
                >
                  {/* Imagen principal (16:10 igual que el catálogo de servicios) */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-jmnc-steel">
                    <ProjectMedia project={project} />

                    {/* Degradado inferior sutil para mantener contraste */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                    <span className="absolute left-3 top-3 rounded-sm bg-jmnc-dark/90 px-2 py-1 font-mono text-xs font-semibold text-white">
                      {project.number}
                    </span>

                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-sm bg-jmnc-dark/85 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-[2px]">
                      <span className="h-1.5 w-1.5 rounded-full bg-jmnc-amber" />
                      {project.category}
                    </span>
                  </div>

                  {/* Pie breve de la tarjeta */}
                  <div className="px-5 py-4 sm:px-6 sm:py-5">
                    <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {project.summary}
                    </p>
                  </div>

                  {/* En tarjetas laterales, hacer clic las trae directo al centro */}
                  {!isActive ? (
                    <button
                      type="button"
                      onClick={() => handleSideCardClick(index)}
                      aria-label={`Ver proyecto ${project.number}: ${project.title}`}
                      className="absolute inset-0 z-10 cursor-pointer"
                    />
                  ) : null}
                </article>
              </div>
            );
          })}
        </div>

        {/* Indicadores de posición */}
        <div
          className="mt-4 flex items-center justify-center gap-2 sm:mt-6"
          aria-label="Seleccionar proyecto"
        >
          {PROJECTS.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => scrollToIndex(index, "smooth")}
                aria-label={`Ir al proyecto ${project.number}`}
                aria-current={isActive ? "true" : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                  isActive
                    ? "w-8 bg-jmnc-amber"
                    : "w-2 bg-white/25 hover:bg-white/50"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}