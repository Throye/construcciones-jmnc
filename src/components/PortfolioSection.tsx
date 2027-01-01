"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PROJECTS, type ProjectItem } from "@/data/projects";

const DRAG_THRESHOLD_PX = 6;
const SETTLE_DEBOUNCE_MS = 160;
const RESIZE_DEBOUNCE_MS = 150;

const TOTAL_PROJECTS = PROJECTS.length;
const IS_LOOPING = TOTAL_PROJECTS >= 2;
// Parte en la tarjeta central (03 cuando hay 5) para mostrar vecinas en ambos lados.
// Si prefieres partir en la 01, cambia esta constante a 0.
const INITIAL_REAL_INDEX =
  TOTAL_PROJECTS >= 3 ? Math.floor(TOTAL_PROJECTS / 2) : 0;
const INITIAL_SLOT = IS_LOOPING
  ? TOTAL_PROJECTS + INITIAL_REAL_INDEX
  : INITIAL_REAL_INDEX;

interface CarouselSlide {
  slotIndex: number;
  copyIndex: number;
  realIndex: number;
  project: ProjectItem;
  isClone: boolean;
}

const CAROUSEL_SLIDES: CarouselSlide[] = (IS_LOOPING ? [0, 1, 2] : [1]).flatMap(
  (copyIndex) =>
    PROJECTS.map((project, realIndex) => ({
      slotIndex: IS_LOOPING
        ? copyIndex * TOTAL_PROJECTS + realIndex
        : realIndex,
      copyIndex,
      realIndex,
      project,
      isClone: copyIndex !== 1,
    })),
);

function toRealIndex(slotIndex: number): number {
  return ((slotIndex % TOTAL_PROJECTS) + TOTAL_PROJECTS) % TOTAL_PROJECTS;
}

interface DragState {
  pointerId: number;
  startX: number;
  startScrollLeft: number;
  moved: boolean;
}

function ProjectMedia({
  project,
  hasError,
  isClone,
  onError,
}: {
  project: ProjectItem;
  hasError: boolean;
  isClone: boolean;
  onError: (projectId: string) => void;
}) {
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
      alt={isClone ? "" : project.imageAlt}
      fill
      draggable={false}
      sizes="(max-width: 639px) 76vw, (max-width: 1023px) 60vw, 720px"
      onError={() => onError(project.id)}
      className="object-cover object-center transition duration-500 motion-reduce:transition-none group-hover:scale-[1.03]"
    />
  );
}

export function PortfolioSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dragStateRef = useRef<DragState | null>(null);
  const activeSlotRef = useRef(INITIAL_SLOT);
  const isInteractingRef = useRef(false);
  const isNormalizingRef = useRef(false);
  const suppressClickRef = useRef(false);
  const scrollRafRef = useRef<number | null>(null);
  const normalizeRafRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);
  const clickTimerRef = useRef<number | null>(null);
  const resizeTimerRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(INITIAL_REAL_INDEX);
  const [isDragging, setIsDragging] = useState(false);
  const [failedIds, setFailedIds] = useState<Set<string>>(() => new Set());

  const handleImageError = useCallback((projectId: string) => {
    setFailedIds((prev) => {
      if (prev.has(projectId)) return prev;
      const next = new Set(prev);
      next.add(projectId);
      return next;
    });
  }, []);

  const getPeriodPx = useCallback(() => {
    if (!IS_LOOPING) return 0;
    const first = slideRefs.current[0];
    const secondSetFirst = slideRefs.current[TOTAL_PROJECTS];
    if (!first || !secondSetFirst) return 0;
    return secondSetFirst.offsetLeft - first.offsetLeft;
  }, []);

  const getSlotCenterScrollLeft = useCallback((slotIndex: number) => {
    const track = trackRef.current;
    const slide = slideRefs.current[slotIndex];
    if (!track || !slide) return 0;

    const trackRect = track.getBoundingClientRect();
    const slideRect = slide.getBoundingClientRect();
    return (
      track.scrollLeft +
      (slideRect.left + slideRect.width / 2) -
      (trackRect.left + trackRect.width / 2)
    );
  }, []);

  const findClosestSlotIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return INITIAL_SLOT;

    const trackRect = track.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;

    let closest = activeSlotRef.current;
    let minDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, slotIndex) => {
      if (!slide) return;
      const rect = slide.getBoundingClientRect();
      const slideCenter = rect.left + rect.width / 2;
      const distance = Math.abs(slideCenter - trackCenter);

      if (distance < minDistance) {
        minDistance = distance;
        closest = slotIndex;
      }
    });

    return closest;
  }, []);

  // Salto instantáneo sin interferencia de scroll-snap
  const jumpScrollToLeft = useCallback(
    (nextLeft: number, afterFrame?: () => void) => {
      const track = trackRef.current;
      if (!track) return;

      isNormalizingRef.current = true;
      track.style.scrollSnapType = "none";
      track.scrollLeft = nextLeft;
      track.getBoundingClientRect();

      if (normalizeRafRef.current !== null) {
        window.cancelAnimationFrame(normalizeRafRef.current);
      }

      normalizeRafRef.current = window.requestAnimationFrame(() => {
        if (trackRef.current) {
          trackRef.current.style.scrollSnapType = "";
        }
        isNormalizingRef.current = false;
        normalizeRafRef.current = null;
        afterFrame?.();
      });
    },
    [],
  );

  const scrollToSlot = useCallback(
    (slotIndex: number, behavior: ScrollBehavior = "smooth") => {
      const track = trackRef.current;
      if (!track) return;

      const targetLeft = getSlotCenterScrollLeft(slotIndex);
      activeSlotRef.current = slotIndex;
      setActiveIndex(toRealIndex(slotIndex));

      if (behavior === "auto") {
        jumpScrollToLeft(targetLeft);
      } else {
        track.scrollTo({
          left: targetLeft,
          behavior: "smooth",
        });
      }
    },
    [getSlotCenterScrollLeft, jumpScrollToLeft],
  );

  // Si el usuario quedó sobre una copia lateral, reubica silenciosamente al centro
  const normalizePosition = useCallback(() => {
    if (!IS_LOOPING || isInteractingRef.current || isNormalizingRef.current) {
      return;
    }

    const track = trackRef.current;
    if (!track) return;

    const closestSlot = findClosestSlotIndex();
    activeSlotRef.current = closestSlot;

    if (closestSlot >= TOTAL_PROJECTS && closestSlot < TOTAL_PROJECTS * 2) {
      return;
    }

    const normalizedSlot = TOTAL_PROJECTS + toRealIndex(closestSlot);
    const shiftPx =
      getSlotCenterScrollLeft(normalizedSlot) -
      getSlotCenterScrollLeft(closestSlot);

    activeSlotRef.current = normalizedSlot;
    jumpScrollToLeft(track.scrollLeft + shiftPx);
  }, [findClosestSlotIndex, getSlotCenterScrollLeft, jumpScrollToLeft]);

  const scheduleSettle = useCallback(
    (delayMs: number = SETTLE_DEBOUNCE_MS) => {
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
      settleTimerRef.current = window.setTimeout(() => {
        settleTimerRef.current = null;
        normalizePosition();
      }, delayMs);
    },
    [normalizePosition],
  );

  // Posiciona el carrusel en la copia central al montar
  useEffect(() => {
    if (TOTAL_PROJECTS === 0) return;
    jumpScrollToLeft(getSlotCenterScrollLeft(INITIAL_SLOT));
    activeSlotRef.current = INITIAL_SLOT;
  }, [getSlotCenterScrollLeft, jumpScrollToLeft]);

  // Escucha scrollend (cuando está disponible) y reajusta centrado al redimensionar
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleScrollEnd = () => {
      if (isInteractingRef.current || isNormalizingRef.current) return;
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
      normalizePosition();
    };

    const handleResize = () => {
      if (resizeTimerRef.current !== null) {
        window.clearTimeout(resizeTimerRef.current);
      }
      resizeTimerRef.current = window.setTimeout(() => {
        resizeTimerRef.current = null;
        if (isInteractingRef.current || isNormalizingRef.current) return;
        const targetSlot = IS_LOOPING
          ? TOTAL_PROJECTS + toRealIndex(activeSlotRef.current)
          : activeSlotRef.current;
        activeSlotRef.current = targetSlot;
        jumpScrollToLeft(getSlotCenterScrollLeft(targetSlot));
      }, RESIZE_DEBOUNCE_MS);
    };

    track.addEventListener("scrollend", handleScrollEnd);
    window.addEventListener("resize", handleResize);

    return () => {
      track.removeEventListener("scrollend", handleScrollEnd);
      window.removeEventListener("resize", handleResize);
    };
  }, [getSlotCenterScrollLeft, jumpScrollToLeft, normalizePosition]);

  // Limpieza de frames y temporizadores al desmontar
  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
      if (normalizeRafRef.current !== null) {
        window.cancelAnimationFrame(normalizeRafRef.current);
      }
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
      if (clickTimerRef.current !== null) {
        window.clearTimeout(clickTimerRef.current);
      }
      if (resizeTimerRef.current !== null) {
        window.clearTimeout(resizeTimerRef.current);
      }
    };
  }, []);

  if (TOTAL_PROJECTS === 0) return null;

  const stepBy = (direction: -1 | 1) => {
    if (!IS_LOOPING) return;
    const track = trackRef.current;
    if (!track) return;

    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }

    const currentSlot = findClosestSlotIndex();
    const isOutsideMiddle =
      currentSlot < TOTAL_PROJECTS || currentSlot >= TOTAL_PROJECTS * 2;
    const nextCandidate = currentSlot + direction;
    const hitsEdge =
      nextCandidate < 1 || nextCandidate > CAROUSEL_SLIDES.length - 2;

    if (isOutsideMiddle || hitsEdge) {
      const normalizedSlot = TOTAL_PROJECTS + toRealIndex(currentSlot);
      const shiftPx =
        getSlotCenterScrollLeft(normalizedSlot) -
        getSlotCenterScrollLeft(currentSlot);
      const targetSlot = normalizedSlot + direction;

      activeSlotRef.current = normalizedSlot;
      jumpScrollToLeft(track.scrollLeft + shiftPx, () => {
        scrollToSlot(targetSlot, "smooth");
        scheduleSettle(450);
      });
      return;
    }

    scrollToSlot(nextCandidate, "smooth");
    scheduleSettle(450);
  };

  const handleDotClick = (targetRealIndex: number) => {
    if (!IS_LOOPING) {
      scrollToSlot(targetRealIndex, "smooth");
      return;
    }

    const currentSlot = findClosestSlotIndex();
    const candidates = [
      targetRealIndex,
      TOTAL_PROJECTS + targetRealIndex,
      TOTAL_PROJECTS * 2 + targetRealIndex,
    ];

    let bestSlot = candidates[1];
    let minDistance = Math.abs(bestSlot - currentSlot);

    for (const candidate of candidates) {
      const distance = Math.abs(candidate - currentSlot);
      if (distance < minDistance) {
        minDistance = distance;
        bestSlot = candidate;
      }
    }

    scrollToSlot(bestSlot, "smooth");
    scheduleSettle(500);
  };

  const handleScroll = () => {
    if (isNormalizingRef.current) return;

    if (scrollRafRef.current === null) {
      scrollRafRef.current = window.requestAnimationFrame(() => {
        const closestSlot = findClosestSlotIndex();
        activeSlotRef.current = closestSlot;
        const real = toRealIndex(closestSlot);
        setActiveIndex((prev) => (prev === real ? prev : real));
        scrollRafRef.current = null;
      });
    }

    if (!isInteractingRef.current) {
      scheduleSettle();
    }
  };

  const handleTouchStart = () => {
    isInteractingRef.current = true;
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
  };

  const handleTouchEnd = () => {
    isInteractingRef.current = false;
    scheduleSettle(180);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    // En móvil y tablet dejamos actuar el deslizamiento táctil nativo
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    const track = trackRef.current;
    if (!track) return;

    isInteractingRef.current = true;
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }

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
      const periodPx = getPeriodPx();
      let nextScrollLeft = state.startScrollLeft - dx;

      // Envoltura en tiempo real si el usuario arrastra hasta cerca del borde físico
      if (IS_LOOPING && periodPx > 0) {
        const maxScroll = track.scrollWidth - track.clientWidth;
        const edgeMargin = periodPx * 0.35;

        if (nextScrollLeft < edgeMargin) {
          nextScrollLeft += periodPx;
          state.startScrollLeft += periodPx;
        } else if (nextScrollLeft > maxScroll - edgeMargin) {
          nextScrollLeft -= periodPx;
          state.startScrollLeft -= periodPx;
        }
      }

      track.scrollLeft = nextScrollLeft;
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
    isInteractingRef.current = false;
    setIsDragging(false);

    if (wasMoved) {
      suppressClickRef.current = true;
      if (clickTimerRef.current !== null) {
        window.clearTimeout(clickTimerRef.current);
      }
      clickTimerRef.current = window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);

      const closestSlot = findClosestSlotIndex();
      scrollToSlot(closestSlot, "smooth");
      scheduleSettle(450);
    } else {
      scheduleSettle();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepBy(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepBy(1);
    }
  };

  const handleSideCardClick = (slotIndex: number) => {
    if (suppressClickRef.current) return;
    scrollToSlot(slotIndex, "smooth");
    scheduleSettle(450);
  };

  const currentNumber = String(activeIndex + 1).padStart(2, "0");
  const totalNumber = String(TOTAL_PROJECTS).padStart(2, "0");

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
                  onClick={() => stepBy(-1)}
                  disabled={!IS_LOOPING}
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
                  onClick={() => stepBy(1)}
                  disabled={!IS_LOOPING}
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

      {/* Carrusel infinito centrado */}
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
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishMouseDrag}
          onPointerCancel={finishMouseDrag}
          onDragStart={(event) => event.preventDefault()}
          className={`relative flex w-full select-none items-center gap-3 overflow-x-auto px-[calc(50%-var(--card-w)/2)] py-4 [scrollbar-width:none] [-ms-overflow-style:none] [--card-w:76vw] sm:gap-6 sm:py-6 sm:[--card-w:60vw] lg:gap-8 lg:[--card-w:min(54vw,720px)] [&::-webkit-scrollbar]:hidden ${
            isDragging
              ? "cursor-grabbing snap-none"
              : "cursor-grab snap-x snap-mandatory"
          }`}
        >
          {CAROUSEL_SLIDES.map((slide) => {
            const { project, slotIndex, realIndex, copyIndex, isClone } = slide;
            // Se compara por proyecto real para evitar parpadeos al reubicar copias
            const isActive = realIndex === activeIndex;

            return (
              <div
                key={`${copyIndex}-${project.id}`}
                ref={(el) => {
                  slideRefs.current[slotIndex] = el;
                }}
                aria-hidden={isClone || undefined}
                className="w-[var(--card-w)] shrink-0 snap-center"
              >
                <article
                  aria-current={!isClone && isActive ? "true" : undefined}
                  className={`group relative overflow-hidden rounded-sm border bg-jmnc-steel transition-[transform,opacity,border-color] duration-300 ease-out motion-reduce:transition-none ${
                    isActive
                      ? "scale-100 border-zinc-600/80 opacity-100 shadow-2xl"
                      : "scale-[0.88] border-zinc-800 opacity-50 hover:opacity-75"
                  }`}
                >
                  {/* Imagen principal (16:10 igual que el catálogo de servicios) */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-jmnc-steel">
                    <ProjectMedia
                      project={project}
                      hasError={failedIds.has(project.id)}
                      isClone={isClone}
                      onError={handleImageError}
                    />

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
                      tabIndex={isClone ? -1 : 0}
                      onClick={() => handleSideCardClick(slotIndex)}
                      aria-label={
                        isClone
                          ? undefined
                          : `Ver proyecto ${project.number}: ${project.title}`
                      }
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
                onClick={() => handleDotClick(index)}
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