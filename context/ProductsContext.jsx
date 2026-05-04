import { createContext, useContext } from 'react'
import { useItemsStore } from '../store/useItemsStore'

const ProductsContext = createContext(null)

export function ProductsProvider({ children }) {
  const { products, loading, error, fetchItems, fetchById, addItem, updateItem, deleteItem, selectedItem } = useItemsStore()

  return (
    <ProductsContext.Provider value={{
      products,
      loading,
      error,
      selectedItem,
      fetchEntities: fetchItems,
      fetchById,
      getById: (id) => products.find(p => p.id === id) ?? null,
      addEntity: addItem,
      updateEntity: updateItem,
      deleteEntity: deleteItem,
    }}>
      {children}
    </ProductsContext.Provider>
  )
}

export function useProducts() {
  return useContext(ProductsContext)
}