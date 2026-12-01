import { createContext, useContext, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])
  const [toast, setToast] = useState('')

  function addToCart(product) {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id)
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })

    setToast('Guardado en carrito')
    setTimeout(() => {
      setToast('')
    }, 2000)
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, totalItems, toast }}>
      {children}
      {toast && (
        <div
          className="position-fixed bottom-0 end-0 m-3 px-4 py-2 bg-success text-white rounded shadow"
          style={{ zIndex: 9999 }}
        >
          {toast}
        </div>
      )}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)