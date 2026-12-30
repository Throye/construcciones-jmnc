"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { SERVICES, type ServiceItem } from "@/data/services";
import type { QuoteItem } from "@/types/quote";
import { QuoteDrawer } from "@/components/QuoteDrawer";
import { QuoteModal } from "@/components/QuoteModal";

type ModalState =
  | { mode: "add"; service: ServiceItem }
  | { mode: "edit"; service: ServiceItem; item: QuoteItem }
  | null;

interface QuoteContextValue {
  items: QuoteItem[];
  itemCount: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  openAddModal: (service: ServiceItem) => void;
  openEditModal: (item: QuoteItem) => void;
  removeItem: (id: string) => void;
  clearItems: () => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [modalState, setModalState] = useState<ModalState>(null);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const openAddModal = useCallback((service: ServiceItem) => {
    setModalState({ mode: "add", service });
  }, []);

  const openEditModal = useCallback((item: QuoteItem) => {
    const service = SERVICES.find((s) => s.id === item.serviceId);
    if (!service) return;
    setModalState({ mode: "edit", service, item });
  }, []);

  const closeModal = useCallback(() => setModalState(null), []);

  const saveItem = useCallback((savedItem: QuoteItem) => {
    setItems((prev) => {
      const exists = prev.some((existing) => existing.id === savedItem.id);
      return exists
        ? prev.map((existing) =>
            existing.id === savedItem.id ? savedItem : existing,
          )
        : [...prev, savedItem];
    });
    setModalState(null);
    setIsDrawerOpen(true);
  }, []);

  const removeItem = useCallback(
    (id: string) => {
      const target = items.find((item) => item.id === id);
      if (target) {
        target.photos.forEach((photo) => URL.revokeObjectURL(photo.previewUrl));
      }
      setItems((prev) => prev.filter((item) => item.id !== id));
    },
    [items],
  );

  const clearItems = useCallback(() => {
    items.forEach((item) => {
      item.photos.forEach((photo) => URL.revokeObjectURL(photo.previewUrl));
    });
    setItems([]);
  }, [items]);

  const value = useMemo<QuoteContextValue>(
    () => ({
      items,
      itemCount: items.length,
      openDrawer,
      closeDrawer,
      openAddModal,
      openEditModal,
      removeItem,
      clearItems,
    }),
    [
      items,
      openDrawer,
      closeDrawer,
      openAddModal,
      openEditModal,
      removeItem,
      clearItems,
    ],
  );

  return (
    <QuoteContext.Provider value={value}>
      {children}

      {isDrawerOpen ? (
        <QuoteDrawer
          items={items}
          isModalOpen={Boolean(modalState)}
          onClose={closeDrawer}
          onEdit={openEditModal}
          onRemove={removeItem}
          onClear={clearItems}
        />
      ) : null}

      {modalState ? (
        <QuoteModal
          key={
            modalState.mode === "edit"
              ? `edit-${modalState.item.id}`
              : `add-${modalState.service.id}`
          }
          service={modalState.service}
          initialItem={modalState.mode === "edit" ? modalState.item : undefined}
          onClose={closeModal}
          onSave={saveItem}
        />
      ) : null}
    </QuoteContext.Provider>
  );
}

export function useQuote(): QuoteContextValue {
  const context = useContext(QuoteContext);
  if (!context) {
    throw new Error("useQuote debe usarse dentro de <QuoteProvider>.");
  }
  return context;
}