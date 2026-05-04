import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

export const useItemsStore = create(devtools((set, get) => ({
  products: [],
  loading: false,
  error: null,
  selectedItem: null,

  fetchItems: async (page = 1, perPage = 10) => {
    set({ loading: true, error: null })
    try {
      const res = await fetch(`https://dummyjson.com/products?limit=${perPage}&skip=${(page - 1) * perPage}`)
      const data = await res.json()
      set({ products: data.products, loading: false })
      return data.total
    } catch {
      set({ error: 'Ошибка загрузки', loading: false })
      return 0
    }
  },

  fetchById: async (id) => {
    try {
      const res = await fetch(`https://dummyjson.com/products/${id}`)
      if (!res.ok) throw new Error()
      const data = await res.json()
      set({ selectedItem: data })
      return data
    } catch {
      return null
    }
  },

  addItem: (item) => set(state => ({
    products: [{ ...item, id: Date.now() }, ...state.products]
  })),

  updateItem: (item) => set(state => ({
    products: state.products.map(p => p.id === item.id ? item : p)
  })),

  deleteItem: (id) => set(state => ({
    products: state.products.filter(p => p.id !== id)
  })),
}), { name: 'ItemsStore' }))