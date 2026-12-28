import { useEffect, useState } from 'react'

import { WishlistContext } from './WishlistContext'
import { products } from '../../products/data/products'

const STORAGE_KEY = 'yamielle-wishlist-v1'

function loadWishlist() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || '[]'
    )

    if (!Array.isArray(saved)) {
      return []
    }

    return [...new Set(saved)].filter(id =>
      products.some(product => product.id === id)
    )

  } catch {
    return []
  }
}

function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(loadWishlist)

  // Save when wishlist changes
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(wishlist)
      )
    } catch {
      console.warn('Unable to save wishlist locally')
    }
  }, [wishlist])

  // Add or remove product
  function toggleWishlist(productId) {

    const productExists = products.some(
      product => product.id === productId
    )

    if (!productExists) {
      return
    }

    setWishlist(previous =>
      previous.includes(productId)
        ? previous.filter(id => id !== productId)
        : [...previous, productId]
    )
  }

  // Check product status
  function isWishlisted(productId) {
    return wishlist.includes(productId)
  }

  // Remove directly
  function removeFromWishlist(productId) {
    setWishlist(previous =>
      previous.filter(id => id !== productId)
    )
  }

  const wishlistProducts = products.filter(
    product => wishlist.includes(product.id)
  )

  const wishlistCount = wishlistProducts.length

  return (
    <WishlistContext.Provider
      value={{
        wishlistProducts,
        wishlistCount,
        toggleWishlist,
        removeFromWishlist,
        isWishlisted,
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export default WishlistProvider