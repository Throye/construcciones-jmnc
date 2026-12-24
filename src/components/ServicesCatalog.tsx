"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
  type ServiceItem,
} from "@/data/services";

type FilterableCategory = Exclude<ServiceCategory, "Todos">;

interface ServicesCatalogProps {
  onAddToQuote?: (service: ServiceItem) => void;
}

function ServiceCard({
  service,
  onAddToQuote,
}: {
  service: ServiceItem;
  onAddToQuote?: (service: ServiceItem) => void;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden bg-jmnc-white">
      {/* Imagen con badge de número y categoría */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-jmnc-light">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 768px) 84vw, (max-width: 1024px) 46vw, 33vw"
          className="object-cover object-center transition duration-500 group-hover:scale-105"
        />

        <span className="absolute left-3 top-3 rounded-sm bg-jmnc-dark/90 px-2 py-1 font-mono text-xs font-semibold text-white">
          {service.number}
        </span>

        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-sm bg-jmnc-white/95 px-2.5 py-1 text-xs font-semibold text-jmnc-dark shadow-sm backdrop-blur-[2px]">
          <span className="h-1.5 w-1.5 rounded-full bg-jmnc-amber" />
          {service.category}
        </span>
      </div>

      {/* Contenido */}
      <div className="flex flex-1 flex-col pt-5">
        <h3 className="text-xl font-bold tracking-tight text-jmnc-dark">
          {service.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
          {service.description}
        </p>

        <ul className="mt-4 space-y-2 border-t border-zinc-100 pt-4 text-sm text-zinc-700">
          {service.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <svg
                className="mt-0.5 h-4 w-4 shrink-0 text-jmnc-amber"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={() => onAddToQuote?.(service)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-jmnc-dark transition hover:text-jmnc-amber"
          >
            <span>Agregar a mi cotización</span>
            <span
              className="text-jmnc-amber transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function ServicesCatalog({ onAddToQuote }: ServicesCatalogProps) {
  const [selectedCategories, setSelectedCategories] = useState<
    FilterableCategory[]
  >([]);
  const [selectedServiceId, setSelectedServiceId] = useState<string>("");

  const filteredServices = useMemo(() => {
    if (selectedServiceId) {
      return SERVICES.filter((s) => s.id === selectedServiceId);
    }
    if (selectedCategories.length === 0) {
      return SERVICES;
    }
    return SERVICES.filter((s) => selectedCategories.includes(s.category));
  }, [selectedCategories, selectedServiceId]);

  const handleCategoryClick = (category: ServiceCategory) => {
    setSelectedServiceId("");

    if (category === "Todos") {
      setSelectedCategories([]);
      return;
    }

    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category],
    );
  };

  const handleSelectChange = (value: string) => {
    setSelectedServiceId(value);
    if (value) {
      setSelectedCategories([]);
    }
  };

  const isAllBentoLayout =
    !selectedServiceId &&
    selectedCategories.length === 0 &&
    filteredServices.length === 5;

  return (
    <section
      id="servicios"
      className="scroll-mt-16 bg-jmnc-white py-18 sm:py-8 lg:pt-4 lg:pb-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabecera de sección */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-jmnc-amber" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Nuestros servicios
              </span>
            </div>
            <h2 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-jmnc-dark sm:text-5xl">
              Un buen proyecto
              <br />
              parte por conversar.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-zinc-600 sm:text-base">
            Cuéntanos qué quieres resolver. No necesitas saber medidas ni
            términos técnicos: te ayudamos a ordenar la idea.
          </p>
        </div>

        {/* Selector (solo escritorio) y filtros (scroll horizontal en móvil/tablet) */}
        <div className="mt-8 flex flex-col gap-4 lg:mt-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="hidden lg:block lg:w-72">
            <label htmlFor="service-quick-select" className="sr-only">
              ¿Qué necesitas hacer?
            </label>
            <select
              id="service-quick-select"
              value={selectedServiceId}
              onChange={(e) => handleSelectChange(e.target.value)}
              className="w-full rounded-sm border border-zinc-200 bg-jmnc-white px-3.5 py-2.5 text-sm text-jmnc-dark outline-none transition focus:border-jmnc-amber focus:ring-2 focus:ring-jmnc-amber/20"
            >
              <option value="">¿Qué necesitas hacer?</option>
              {SERVICES.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.number} · {service.title}
                </option>
              ))}
            </select>
          </div>

          <div
            className="-mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0"
            role="group"
            aria-label="Filtrar servicios por categoría"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive =
                !selectedServiceId &&
                (category === "Todos"
                  ? selectedCategories.length === 0
                  : selectedCategories.includes(category));

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleCategoryClick(category)}
                  className={`shrink-0 whitespace-nowrap rounded-sm border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? "border-jmnc-dark bg-jmnc-dark text-white"
                      : "border-zinc-200 bg-jmnc-white text-zinc-700 hover:border-zinc-400 hover:text-jmnc-dark"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Móvil y tablet: carrusel horizontal con snap */}
        <div
          className="-mx-4 mt-8 flex snap-x snap-mandatory scroll-pl-6 gap-5 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:[scrollbar-width:auto] md:[-ms-overflow-style:auto] md:[&::-webkit-scrollbar]:block md:[&::-webkit-scrollbar]:h-2 md:[&::-webkit-scrollbar-thumb]:rounded-full md:[&::-webkit-scrollbar-thumb]:bg-zinc-300 md:[&::-webkit-scrollbar-track]:bg-zinc-100 sm:-mx-6 sm:px-6 lg:hidden"
          aria-label="Carrusel de servicios"
        >
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="w-[84%] shrink-0 snap-start sm:w-[68%] md:w-[46%]"
            >
              <ServiceCard service={service} onAddToQuote={onAddToQuote} />
            </div>
          ))}
        </div>

        {/* Escritorio: grilla 2 + 3 (Todos) o 3 columnas (filtrado) */}
        <div className="hidden lg:block">
          {isAllBentoLayout ? (
            <div className="mt-10 space-y-10">
              <div className="grid grid-cols-2 gap-8">
                {filteredServices.slice(0, 2).map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    onAddToQuote={onAddToQuote}
                  />
                ))}
              </div>

              <div className="grid grid-cols-3 gap-8">
                {filteredServices.slice(2, 5).map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    onAddToQuote={onAddToQuote}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-3 gap-8">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onAddToQuote={onAddToQuote}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}