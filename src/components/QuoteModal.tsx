"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ServiceItem } from "@/data/services";
import type { QuoteItem, QuotePhoto } from "@/types/quote";

const MAX_PHOTOS = 4;
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];

function createId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

interface QuoteModalProps {
  service: ServiceItem;
  initialItem?: QuoteItem;
  onClose: () => void;
  onSave: (item: QuoteItem) => void;
}

export function QuoteModal({
  service,
  initialItem,
  onClose,
  onSave,
}: QuoteModalProps) {
  const isEditing = Boolean(initialItem);

  const [selectedOption, setSelectedOption] = useState<string>(
    initialItem?.selectedOption ?? service.highlights[0] ?? "",
  );
  const [measurements, setMeasurements] = useState<string>(
    initialItem?.measurements ?? "",
  );
  const [wantsVisit, setWantsVisit] = useState<boolean>(
    initialItem?.wantsVisit ?? false,
  );
  const [notes, setNotes] = useState<string>(initialItem?.notes ?? "");
  const [photos, setPhotos] = useState<QuotePhoto[]>(initialItem?.photos ?? []);
  const [photoError, setPhotoError] = useState<string>("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const initialPhotoIds = useMemo(
    () => new Set((initialItem?.photos ?? []).map((photo) => photo.id)),
    [initialItem],
  );

  // Cerrar sin guardar: limpia solo los previews nuevos para no romper fotos guardadas
  const handleCancel = useCallback(() => {
    photos.forEach((photo) => {
      if (!initialPhotoIds.has(photo.id)) {
        URL.revokeObjectURL(photo.previewUrl);
      }
    });
    onClose();
  }, [initialPhotoIds, onClose, photos]);

  // Cerrar con Escape y bloquear scroll del fondo
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        handleCancel();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleCancel]);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const incoming = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (incoming.length === 0) return;

    setPhotoError("");

    const remainingSlots = MAX_PHOTOS - photos.length;
    if (remainingSlots <= 0) {
      setPhotoError(`Solo puedes adjuntar hasta ${MAX_PHOTOS} imágenes.`);
      return;
    }

    const errors: string[] = [];
    const accepted: QuotePhoto[] = [];

    for (const file of incoming) {
      if (!ALLOWED_MIME_TYPES.includes(file.type)) {
        errors.push(`"${file.name}" no es JPG, PNG ni WEBP.`);
        continue;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        errors.push(`"${file.name}" supera los 5 MB.`);
        continue;
      }
      if (accepted.length >= remainingSlots) {
        errors.push(`Se alcanzó el límite máximo de ${MAX_PHOTOS} imágenes.`);
        break;
      }

      accepted.push({
        id: createId(),
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    if (accepted.length > 0) {
      setPhotos((prev) => [...prev, ...accepted]);
    }
    if (errors.length > 0) {
      setPhotoError(errors[0]);
    }
  }

  function handleRemovePhoto(photoToRemove: QuotePhoto) {
    setPhotoError("");
    if (!initialPhotoIds.has(photoToRemove.id)) {
      URL.revokeObjectURL(photoToRemove.previewUrl);
    }
    setPhotos((prev) => prev.filter((photo) => photo.id !== photoToRemove.id));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Si estamos editando y el usuario quitó una foto previa, liberamos su URL al guardar
    const finalPhotoIds = new Set(photos.map((photo) => photo.id));
    (initialItem?.photos ?? []).forEach((prevPhoto) => {
      if (!finalPhotoIds.has(prevPhoto.id)) {
        URL.revokeObjectURL(prevPhoto.previewUrl);
      }
    });

    const quoteItem: QuoteItem = {
      id: initialItem?.id ?? createId(),
      serviceId: service.id,
      serviceNumber: service.number,
      serviceTitle: service.title,
      serviceCategory: service.category,
      selectedOption,
      measurements: wantsVisit ? "" : measurements.trim(),
      wantsVisit,
      notes: notes.trim(),
      photos,
    };

    onSave(quoteItem);
  }

  const fileStatusText =
    photos.length === 0
      ? "No se eligieron archivos"
      : photos.length === 1
        ? "1 imagen adjunta"
        : `${photos.length} imágenes adjuntas`;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleCancel();
        }
      }}
    >
      <div className="relative max-h-[92vh] w-full max-w-[540px] overflow-y-auto rounded-sm bg-jmnc-white p-6 shadow-2xl sm:p-8">
        {/* Botón cerrar */}
        <button
          type="button"
          onClick={handleCancel}
          aria-label="Cerrar ventana"
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-sm border border-zinc-200 text-jmnc-dark transition hover:border-zinc-400 hover:bg-jmnc-light"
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

        {/* Encabezado */}
        <div className="pr-10">
          <div className="flex items-center gap-2.5">
            <span className="h-[2px] w-6 bg-jmnc-amber" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
              {isEditing ? "Editar servicio" : "Agregar servicio"}
            </span>
          </div>

          <h2
            id="quote-modal-title"
            className="mt-3 text-2xl font-bold tracking-tight text-jmnc-dark sm:text-3xl"
          >
            {service.title}
          </h2>

          <p className="mt-1.5 text-xs leading-relaxed text-zinc-500 sm:text-sm">
            Elige lo que mejor describe tu necesidad. Puedes agregar más
            detalles si quieres.
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {/* Opciones del servicio (highlights) */}
          <fieldset>
            <legend className="text-xs font-bold text-jmnc-dark sm:text-sm">
              ¿Qué necesitas resolver?
            </legend>

            <div className="mt-2.5 space-y-2">
              {service.highlights.map((option) => {
                const isSelected = selectedOption === option;

                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-sm border px-3.5 py-3 text-xs transition sm:text-sm ${
                      isSelected
                        ? "border-jmnc-amber bg-jmnc-white text-jmnc-dark"
                        : "border-zinc-200 bg-jmnc-white text-zinc-700 hover:border-zinc-300"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="service-option"
                        value={option}
                        checked={isSelected}
                        onChange={() => setSelectedOption(option)}
                        className="sr-only"
                      />
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          isSelected
                            ? "border-jmnc-amber"
                            : "border-zinc-400"
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected ? (
                          <span className="h-2 w-2 rounded-full bg-jmnc-amber" />
                        ) : null}
                      </span>
                      <span className={isSelected ? "font-medium" : ""}>
                        {option}
                      </span>
                    </span>

                    {isSelected ? (
                      <svg
                        className="h-4 w-4 shrink-0 text-jmnc-amber"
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
                    ) : null}
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Medidas aproximadas */}
          <div>
            <label
              htmlFor="quote-measurements"
              className="block text-xs font-bold text-jmnc-dark sm:text-sm"
            >
              Medidas aproximadas
            </label>
            <span className="mt-0.5 block text-[11px] text-zinc-500">
              Opcional
            </span>
            <input
              id="quote-measurements"
              type="text"
              value={measurements}
              onChange={(event) => setMeasurements(event.target.value)}
              disabled={wantsVisit}
              placeholder="Ej.: cocina de 3 x 2 metros"
              className="mt-2 w-full rounded-sm border border-zinc-200 bg-jmnc-white px-3.5 py-2.5 text-sm text-jmnc-dark outline-none transition placeholder:text-zinc-400 focus:border-jmnc-amber focus:ring-2 focus:ring-jmnc-amber/20 disabled:cursor-not-allowed disabled:bg-zinc-50 disabled:text-zinc-400"
            />
          </div>

          {/* Casilla de visita técnica */}
          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-sm bg-jmnc-light px-3.5 py-3 transition hover:bg-zinc-200/70">
            <span className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={wantsVisit}
                onChange={(event) => setWantsVisit(event.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded-sm border-zinc-400 accent-jmnc-amber"
              />
              <span>
                <span className="block text-xs font-bold text-jmnc-dark">
                  No sé las medidas / prefiero una visita
                </span>
                <span className="mt-0.5 block text-[11px] text-zinc-500">
                  Podemos evaluar el espacio contigo en terreno.
                </span>
              </span>
            </span>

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
          </label>

          {/* Notas adicionales */}
          <div>
            <label
              htmlFor="quote-notes"
              className="block text-xs font-bold text-jmnc-dark sm:text-sm"
            >
              Cuéntanos algo más
            </label>
            <span className="mt-0.5 block text-[11px] text-zinc-500">
              Opcional
            </span>
            <textarea
              id="quote-notes"
              rows={3}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="¿Qué resultado esperas? ¿Hay algo que debamos saber?"
              className="mt-2 w-full resize-y rounded-sm border border-zinc-200 bg-jmnc-white px-3.5 py-2.5 text-sm text-jmnc-dark outline-none transition placeholder:text-zinc-400 focus:border-jmnc-amber focus:ring-2 focus:ring-jmnc-amber/20"
            />
          </div>

          {/* Adjuntar fotos */}
          <div>
            <div className="rounded-sm border border-dashed border-zinc-300 px-3.5 py-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <span
                    className="mt-0.5 text-base font-medium leading-none text-jmnc-amber"
                    aria-hidden="true"
                  >
                    +
                  </span>
                  <div>
                    <p className="text-xs font-bold text-jmnc-dark">
                      Adjuntar fotos
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-500">
                      Opcional · Máx. 4 imágenes, 5 MB cada una
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-zinc-500">
                  <input
                    ref={fileInputRef}
                    id="quote-photos"
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                    multiple
                    onChange={handleFileChange}
                    className="sr-only"
                    disabled={photos.length >= MAX_PHOTOS}
                  />
                  <label
                    htmlFor="quote-photos"
                    className={`cursor-pointer rounded-sm border border-zinc-300 bg-jmnc-light px-2.5 py-1 font-medium text-jmnc-dark transition hover:bg-zinc-200 ${
                      photos.length >= MAX_PHOTOS
                        ? "pointer-events-none opacity-50"
                        : ""
                    }`}
                  >
                    Elegir archivos
                  </label>
                  <span className="max-w-[130px] truncate">
                    {fileStatusText}
                  </span>
                </div>
              </div>

              {photoError ? (
                <p className="mt-2 text-xs font-medium text-red-600">
                  {photoError}
                </p>
              ) : null}

              {photos.length > 0 ? (
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {photos.map((photo) => (
                    <div
                      key={photo.id}
                      className="group relative aspect-square overflow-hidden rounded-sm border border-zinc-200 bg-jmnc-light"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.previewUrl}
                        alt={photo.file.name}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(photo)}
                        aria-label={`Quitar ${photo.file.name}`}
                        className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-sm bg-jmnc-dark/80 text-white transition hover:bg-jmnc-dark"
                      >
                        <svg
                          className="h-3 w-3"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M18 6 6 18" />
                          <path d="m6 6 12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {/* Botón principal */}
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-jmnc-amber px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-amber-600"
          >
            <span>
              {isEditing ? "Guardar cambios" : "Agregar a mi cotización"}
            </span>
            <span aria-hidden="true">→</span>
          </button>
        </form>
      </div>
    </div>
  );
}