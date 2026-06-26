import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ProductFilters } from "@/types";

interface FilterState {
  filters: ProductFilters;
  setFilter: <K extends keyof ProductFilters>(key: K, value: ProductFilters[K]) => void;
  resetFilters: () => void;
}

const defaultFilters: ProductFilters = {
  sort: "newest",
  page: 1,
  limit: 12,
};

export const useFilterStore = create<FilterState>()(
  persist(
    (set) => ({
      filters: defaultFilters,
      setFilter: (key, value) =>
        set((state) => ({
          filters: { ...state.filters, [key]: value, page: key === "page" ? value as number : 1 },
        })),
      resetFilters: () => set({ filters: defaultFilters }),
    }),
    { name: "filter-storage" }
  )
);
