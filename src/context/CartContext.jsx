import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext(null)

// Read the saved cart so it survives a page refresh
const loadCart = () => {
  try {
    return JSON.parse(localStorage.getItem('cart')) || []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart)

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product) => {
    const { id, title, price, thumbnail } = product // destructuring
    setCart((items) => {
      const existing = items.find((item) => item.id === id)
      if (existing) {
        return items.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      return [...items, { id, title, price, thumbnail, quantity: 1 }] // spread
    })
  }

  const changeQuantity = (id, amount) => {
    setCart((items) =>
      items
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + amount } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  const removeFromCart = (id) => setCart((items) => items.filter((item) => item.id !== id))

  const clearCart = () => setCart([])

  const totalItems = cart.reduce((sum, { quantity }) => sum + quantity, 0)
  const totalPrice = cart.reduce((sum, { price, quantity }) => sum + price * quantity, 0)

  const value = { cart, addToCart, changeQuantity, removeFromCart, clearCart, totalItems, totalPrice }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
