"use client";

import { ServicesCatalog } from "@/components/ServicesCatalog";
import { useQuote } from "@/components/QuoteProvider";

export function QuoteCatalogSection() {
  const { openAddModal } = useQuote();

  return <ServicesCatalog onAddToQuote={openAddModal} />;
}
