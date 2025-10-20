import { create } from "zustand";

type Store = {
  activeCategorySlug: string | null;
  setCategory: (slug: string | null) => void;
};

export const useCategoryFilter = create<Store>((set) => ({
  activeCategorySlug: null,
  setCategory: (slug) => set({ activeCategorySlug: slug }),
}));
