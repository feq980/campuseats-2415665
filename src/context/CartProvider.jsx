import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

// Owns the cart and the orders, and shares them with every component inside it.
export function CartProvider({ children }) {
  const [cart, setCart] = useLocalStorage('campuseats-cart', []) // { item, qty }

  function addToCart(item) {
    setCart((prev) => {
      const existing = prev.find((line) => line.item.id === item.id)
      if (existing) {
        return prev.map((line) =>
          line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line
        )
      }
      return [...prev, { item, qty: 1 }]
    })
  }

  function changeQty(itemId, delta) {
    // TODO: copy your Week 3 handleChangeQty body here 
    // (map with qty delta, then filter qty > 0)
    setCart((prev) =>
      prev
        .map((line) =>
          line.item.id === itemId ? { ...line, qty: line.qty + delta } : line
        )
        .filter((line) => line.qty > 0)
    )
  }

  function clearCart() {
  setCart([])
  }

  function removeFromCart(itemId) {
    // TODO: copy your Week 3 handleRemove body here
    setCart((prev) => prev.filter((line) => line.item.id !== itemId))
  }

  const count = cart.reduce((sum, line) => sum + line.qty, 0)
  
  // TODO: const total = ...
  const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)

  const value = {
    cart,
    count,
    total,
    addToCart,
    changeQty,
    removeFromCart,
    clearCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}