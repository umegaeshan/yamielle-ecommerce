import { Link } from 'react-router'
import { Heart } from 'lucide-react'

import { useWishlist } from '../features/wishlist/context/WishlistContext'
import ProductCard from '../features/products/components/ProductCard'

function Wishlist() {

  const {
    wishlistProducts,
    wishlistCount,
  } = useWishlist()

  if (wishlistCount === 0) {
    return (
      <main className="flex min-h-[70vh] flex-col
        items-center justify-center px-6 text-center">

        <Heart
          size={64}
          strokeWidth={1}
          className="mb-6 text-brand-burgundy"
        />

        <h1 className="font-display text-4xl
          text-brand-burgundy">

          Your Wishlist

        </h1>

        <p className="mt-4 text-brand-muted">
          Save the creations you love.
        </p>

        <Link
          to="/shop"
          className="mt-8 rounded-button
            bg-brand-burgundy px-8 py-3 text-white"
        >
          Explore Collection
        </Link>

      </main>
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">

      <h1 className="font-display text-5xl
        text-brand-burgundy">

        Your Wishlist

      </h1>

      <p className="mt-4 text-brand-muted">
        {wishlistCount} saved product(s)
      </p>

      <div className="mt-12 grid grid-cols-1
        gap-8 sm:grid-cols-2 lg:grid-cols-3">

        {wishlistProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

    </main>
  )
}

export default Wishlist