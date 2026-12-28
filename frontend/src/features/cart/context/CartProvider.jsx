import { useEffect, useState } from 'react'

import { CartContext } from './CartContext'
import { products } from '../../products/data/products'

const STORAGE_KEY = 'yamielle-cart-v1'

// Restore saved cart
function loadCart() {
  try {
    const savedCart = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '[]'
    )

    if (!Array.isArray(savedCart)) {
      return []
    }

    const validItems = new Map()

    for (const item of savedCart) {
      const product = products.find(
        product => product.id === item?.productId
      )

      if (
        product &&
        product.stock > 0 &&
        Number.isInteger(item?.quantity) &&
        item.quantity > 0
      ) {
        validItems.set(product.id, {
          productId: product.id,
          quantity: Math.min(
            item.quantity,
            product.stock
          ),
        })
      }
    }

    return [...validItems.values()]

  } catch {
    return []
  }
}

function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart)

  // Save cart when state changes
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(cart)
      )
    } catch {
      console.warn('Unable to save cart locally')
    }
  }, [cart])

  // Add product
  function addToCart(productId) {
    const product = products.find(
      product => product.id === productId
    )

    if (!product || product.stock <= 0) {
      return
    }

    setCart(previous => {
      const existing = previous.find(
        item => item.productId === productId
      )

      if (existing) {
        return previous.map(item =>
          item.productId === productId
            ? {
                ...item,
                quantity: Math.min(
                  item.quantity + 1,
                  product.stock
                ),
              }
            : item
        )
      }

      return [
        ...previous,
        {
          productId,
          quantity: 1,
        },
      ]
    })
  }

  // Remove product
  function removeFromCart(productId) {
    setCart(previous =>
      previous.filter(
        item => item.productId !== productId
      )
    )
  }

  // Update quantity
  function updateQuantity(productId, quantity) {
    const product = products.find(
      product => product.id === productId
    )

    if (
      !product ||
      product.stock <= 0 ||
      !Number.isInteger(quantity)
    ) {
      return
    }

    const validQuantity = Math.max(
      1,
      Math.min(quantity, product.stock)
    )

    setCart(previous =>
      previous.map(item =>
        item.productId === productId
          ? { ...item, quantity: validQuantity }
          : item
      )
    )
  }

  // Combine cart data with product data
  const cartItems = cart
    .map(item => ({
      product: products.find(
        product => product.id === item.productId
      ),
      quantity: item.quantity,
    }))
    .filter(item => item.product)

  // Derived values
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        subtotal,
        addToCart,
        removeFromCart,
        updateQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider