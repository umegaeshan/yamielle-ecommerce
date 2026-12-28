import { Link } from 'react-router'

import ProductCard from '../../products/components/ProductCard'
import { products } from '../../products/data/products'

function FeaturedProducts() {
  const featuredProducts = products.filter(
    product => product.featured
  )

  return (
    <section className="bg-brand-ivory py-section">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-12 text-center">

          <h2 className="font-display text-4xl
            text-brand-burgundy sm:text-5xl">
            Featured Creations
          </h2>

          <p className="mt-4 text-brand-muted">
            Discover our handcrafted favourites.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-8
          sm:grid-cols-2 lg:grid-cols-3">

          {featuredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

        <div className="mt-12 text-center">

          <Link
            to="/shop"
            className="inline-block rounded-button
              border border-brand-burgundy px-8 py-3
              text-brand-burgundy transition-colors
              hover:bg-brand-burgundy hover:text-white"
          >
            View All Products
          </Link>

        </div>

      </div>

    </section>
  )
}

export default FeaturedProducts