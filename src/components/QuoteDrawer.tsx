"use client";

import { useCallback, useEffect, useState } from "react";
import type { QuoteItem } from "@/types/quote";

interface QuoteDrawerProps {
  items: QuoteItem[];
  isModalOpen: boolean;
  onClose: () => void;
  onEdit: (item: QuoteItem) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function QuoteDrawer({
  items,
  isModalOpen,
  onClose,
  onEdit,
  onRemove,
  onClear,
}: QuoteDrawerProps) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [showNextStepNote, setShowNextStepNote] = useState(false);

  const handleClose = useCallback(() => {
    setConfirmClear(false);
    setShowNextStepNote(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !isModalOpen) {
        handleClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleClose, isModalOpen]);

  function handleConfirmClear() {
    onClear();
    setConfirmClear(false);
    setShowNextStepNote(false);
  }

  return (
    <div
      className="fixed inset-0 z-[55] flex justify-end bg-black/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-drawer-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleClose();
        }
      }}
    >
      <aside className="flex h-full w-full flex-col bg-jmnc-white shadow-2xl sm:max-w-[440px]">
        {/* Encabezado */}
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-6 py-5">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-jmnc-amber" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Resumen editable
              </span>
            </div>
            <h2
              id="quote-drawer-title"
              className="mt-2 text-2xl font-bold tracking-tight text-jmnc-dark"
            >
              Mi cotización ({items.length})
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              {items.length === 0
                ? "Agrega los servicios que necesites desde el catálogo."
                : "Puedes editar o eliminar cada servicio antes de continuar."}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar mi cotización"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-zinc-200 text-jmnc-dark transition hover:border-zinc-400 hover:bg-jmnc-light"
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
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {/* Lista de tarjetas o estado vacío */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-jmnc-light text-jmnc-amber">
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                  <rect width="6" height="4" x="9" y="3" rx="1" />
                </svg>
              </div>
              <p className="mt-4 text-sm font-bold text-jmnc-dark">
                Tu cotización está vacía
              </p>
              <p className="mt-1.5 max-w-[260px] text-xs leading-relaxed text-zinc-500">
                Elige uno o más servicios del catálogo para armar tu solicitud
                sin compromiso.
              </p>
              <a
                href="#servicios"
                onClick={handleClose}
                className="mt-5 inline-flex items-center gap-2 rounded-sm bg-jmnc-dark px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-jmnc-steel"
              >
                <span>Explorar servicios</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="rounded-sm border border-zinc-200 bg-jmnc-white p-4 transition hover:border-zinc-300"
                >
                  {/* Fila superior: número + categoría + acciones */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-sm bg-jmnc-dark px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                        {item.serviceNumber}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                        {item.serviceCategory}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmClear(false);
                          onEdit(item);
                        }}
                        aria-label={`Editar ${item.serviceTitle}`}
                        title="Editar servicio"
                        className="flex h-7 w-7 items-center justify-center rounded-sm border border-zinc-200 text-zinc-600 transition hover:border-jmnc-amber hover:text-jmnc-amber"
                      >
                        <svg
                          className="h-3.5 w-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
                          <path d="m15 5 4 4" />
                        </svg>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Eliminar ${item.serviceTitle}`}
                        title="Eliminar servicio"
                        className="flex h-7 w-7 items-center justify-center rounded-sm border border-zinc-200 text-zinc-600 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                      >
                        <svg
                          className="h-3.5 w-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M3 6h18" />
                          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                          <line x1="10" x2="10" y1="11" y2="17" />
                          <line x1="14" x2="14" y1="11" y2="17" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Título */}
                  <h3 className="mt-2.5 text-base font-bold tracking-tight text-jmnc-dark">
                    {item.serviceTitle}
                  </h3>

                  {/* Opción elegida */}
                  {item.selectedOption ? (
                    <p className="mt-1.5 flex items-start gap-2 text-xs text-zinc-700">
                      <svg
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-jmnc-amber"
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
                      <span>{item.selectedOption}</span>
                    </p>
                  ) : null}

                  {/* Medidas o visita en terreno */}
                  {item.wantsVisit ? (
                    <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-sm bg-jmnc-light px-2.5 py-1 text-[11px] font-medium text-jmnc-dark">
                      <svg
                        className="h-3.5 w-3.5 shrink-0 text-jmnc-amber"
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
                      <span>Prefiere visita en terreno</span>
                    </p>
                  ) : item.measurements ? (
                    <p className="mt-2 text-xs text-zinc-600">
                      <span className="font-semibold text-jmnc-dark">
                        Medidas:
                      </span>{" "}
                      {item.measurements}
                    </p>
                  ) : null}

                  {/* Notas */}
                  {item.notes ? (
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-500">
                      {item.notes}
                    </p>
                  ) : null}

                  {/* Miniaturas de fotos */}
                  {item.photos.length > 0 ? (
                    <div className="mt-3 border-t border-zinc-100 pt-2.5">
                      <p className="mb-1.5 text-[11px] font-medium text-zinc-500">
                        {item.photos.length === 1
                          ? "1 foto adjunta"
                          : `${item.photos.length} fotos adjuntas`}
                      </p>
                      <div className="flex gap-1.5">
                        {item.photos.map((photo) => (
                          <div
                            key={photo.id}
                            className="h-11 w-11 overflow-hidden rounded-sm border border-zinc-200 bg-jmnc-light"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={photo.previewUrl}
                              alt={photo.file.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Pie fijo con acciones */}
        {items.length > 0 ? (
          <div className="border-t border-zinc-200 bg-jmnc-white px-6 py-4 space-y-3">
            {showNextStepNote ? (
              <p className="rounded-sm border border-jmnc-amber/40 bg-jmnc-light px-3 py-2 text-xs text-jmnc-dark">
                Próximo paso: formulario{" "}
                <strong>&ldquo;Un último paso — Tus datos&rdquo;</strong>{" "}
                (sección 09). Por ahora tu lista queda guardada temporalmente en
                memoria.
              </p>
            ) : null}

            <button
              type="button"
              onClick={() => setShowNextStepNote(true)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-jmnc-amber px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-600"
            >
              <span>Continuar con mis datos</span>
              <span aria-hidden="true">→</span>
            </button>

            <div className="flex items-center justify-between gap-3 pt-0.5 text-xs">
              <a
                href="#servicios"
                onClick={handleClose}
                className="font-medium text-jmnc-dark transition hover:text-jmnc-amber"
              >
                + Agregar otro servicio
              </a>

              {confirmClear ? (
                <div className="flex items-center gap-2">
                  <span className="text-zinc-500">¿Vaciar todo?</span>
                  <button
                    type="button"
                    onClick={handleConfirmClear}
                    className="font-semibold text-red-600 transition hover:text-red-700"
                  >
                    Confirmar
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="font-medium text-zinc-500 transition hover:text-jmnc-dark"
                  >
                    Cancelar
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="font-medium text-zinc-500 transition hover:text-red-600"
                >
                  Vaciar lista
                </button>
              )}
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}