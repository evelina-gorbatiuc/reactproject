import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

export const useFiltersStore = create(devtools(persist((set) => ({
  search: '',
  category: '',
  minPrice: '',
  maxPrice: '',
  sortBy: '',
  page: 1,
  perPage: 10,

  setSearch: (search) => set({ search, page: 1 }),
  setCategory: (category) => set({ category, page: 1 }),
  setMinPrice: (minPrice) => set({ minPrice, page: 1 }),
  setMaxPrice: (maxPrice) => set({ maxPrice, page: 1 }),
  setSortBy: (sortBy) => set({ sortBy, page: 1 }),
  setPage: (page) => set({ page }),
  setPerPage: (perPage) => set({ perPage, page: 1 }),
  reset: () => set({ search: '', category: '', minPrice: '', maxPrice: '', sortBy: '', page: 1 }),

}), { name: 'filters-storage' }), { name: 'FiltersStore' }))