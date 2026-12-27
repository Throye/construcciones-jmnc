import type { ServiceItem } from "@/data/services";

export interface QuotePhoto {
  id: string;
  file: File;
  previewUrl: string;
}

export interface QuoteItem {
  id: string;
  serviceId: string;
  serviceNumber: string;
  serviceTitle: string;
  serviceCategory: ServiceItem["category"];
  selectedOption: string;
  measurements: string;
  wantsVisit: boolean;
  notes: string;
  photos: QuotePhoto[];
}