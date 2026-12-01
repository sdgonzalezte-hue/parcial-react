import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { initialProducts } from './products.js'
import { productsApi } from './api.js'

const ProductsContext = createContext(null)

// Estado global de los productos conectado al backend (/api/products).
export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const refreshProducts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await productsApi.getAll()
      setProducts(data)
    } catch (err) {
      setError(err.message)
      setProducts(initialProducts)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshProducts()
  }, [refreshProducts])

  const createProduct = async (payload) => {
    const created = await productsApi.create(payload)
    setProducts((prev) => [...prev, created])
    return created
  }

  const updateProduct = async (id, payload) => {
    const updated = await productsApi.update(id, payload)
    setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)))
    return updated
  }

  const deleteProduct = async (id) => {
    await productsApi.remove(id)
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  return (
    <ProductsContext.Provider
      value={{
        products,
        setProducts,
        loading,
        error,
        refreshProducts,
        createProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </ProductsContext.Provider>
  )
}

export const useProducts = () => useContext(ProductsContext)
