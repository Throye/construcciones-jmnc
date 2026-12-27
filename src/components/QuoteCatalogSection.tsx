"use client";

import { useState } from "react";
import { ServicesCatalog } from "@/components/ServicesCatalog";
import { QuoteModal } from "@/components/QuoteModal";
import type { ServiceItem } from "@/data/services";
import type { QuoteItem } from "@/types/quote";

export function QuoteCatalogSection() {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [lastAddedTitle, setLastAddedTitle] = useState<string | null>(null);

  function handleSaveQuoteItem(item: QuoteItem) {
    setQuoteItems((prev) => {
      const exists = prev.some((existing) => existing.id === item.id);
      return exists
        ? prev.map((existing) => (existing.id === item.id ? item : existing))
        : [...prev, item];
    });
    setLastAddedTitle(item.serviceTitle);
    setActiveService(null);
  }

  return (
    <>
      <ServicesCatalog onAddToQuote={(service) => setActiveService(service)} />

      {activeService ? (
        <QuoteModal
          key={activeService.id}
          service={activeService}
          onClose={() => setActiveService(null)}
          onSave={handleSaveQuoteItem}
        />
      ) : null}

      {/* Aviso temporal mientras construimos el menú lateral "Mi cotización" */}
      {lastAddedTitle ? (
        <div className="fixed bottom-5 left-5 z-40 flex items-center gap-3 rounded-sm border border-jmnc-amber/40 bg-jmnc-dark px-4 py-3 text-xs text-white shadow-lg">
          <span>
            Agregaste <strong className="text-jmnc-amber">{lastAddedTitle}</strong>
            {" · "}
            {quoteItems.length} en tu cotización
          </span>
          <button
            type="button"
            onClick={() => setLastAddedTitle(null)}
            aria-label="Cerrar aviso"
            className="text-zinc-400 transition hover:text-white"
          >
            ✕
          </button>
        </div>
      ) : null}
    </>
  );
}