import { useSearchParams } from 'react-router'

import ProductCard from '../features/products/components/ProductCard'
import ShopFilters from '../features/products/components/ShopFilters'

import { products } from '../features/products/data/products'
import { filterProducts } from '../features/products/utils/filterProducts'

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()

  // Read current filters from URL
  const filters = {
    category: searchParams.get('category') || '',
    query: searchParams.get('q') || '',
    priceRange: searchParams.get('price') || '',
    stockOnly: searchParams.get('stock') === 'in',
    sort: searchParams.get('sort') || 'featured',
  }

  // Apply filters
  const filteredProducts = filterProducts(
    products,
    filters
  )

  // Update a single filter
  function updateFilter(key, value) {
    const nextParams = new URLSearchParams(searchParams)

    if (value) {
      nextParams.set(key, value)
    } else {
      nextParams.delete(key)
    }

    setSearchParams(nextParams)
  }

  // Clear filters and search
  function resetFilters() {
    setSearchParams({})
  }

  return (
    <main className="min-h-screen bg-brand-ivory">

      {/* Page Heading */}
      <section className="bg-brand-blush/30
        px-6 py-16 text-center">

        <h1 className="font-display text-5xl
          text-brand-burgundy sm:text-6xl">

          Our Collection

        </h1>

        <p className="mt-4 text-brand-muted">
          Discover handcrafted creations made with love.
        </p>

      </section>

      <div className="mx-auto grid max-w-7xl gap-8
        px-6 py-12 lg:grid-cols-[260px_1fr]">

        {/* Filters */}
        <div className="self-start lg:sticky lg:top-24">

          <ShopFilters
            filters={filters}
            onFilterChange={updateFilter}
            onReset={resetFilters}
          />

        </div>

        {/* Product Results */}
        <section className="min-w-0">

          <div className="mb-6 flex flex-wrap
            items-center justify-between gap-4">

            <p className="text-sm text-brand-muted">
              {filteredProducts.length} products found
            </p>

            {/* Sorting */}
            <label className="flex items-center gap-3 text-sm">

              Sort by:

              <select
                value={filters.sort}
                onChange={event =>
                  updateFilter('sort', event.target.value)
                }
                className="rounded-lg border border-brand-blush
                  bg-white p-3 text-brand-ink"
              >
                <option value="featured">
                  Featured
                </option>

                <option value="price-asc">
                  Price: Low to High
                </option>

                <option value="price-desc">
                  Price: High to Low
                </option>

                <option value="name-asc">
                  Name: A to Z
                </option>

              </select>

            </label>

          </div>

          {filters.query && (
            <p className="mb-6 text-brand-muted">
              Search results for "{filters.query}"
            </p>
          )}

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (

            <div className="grid grid-cols-1 gap-6
              sm:grid-cols-2 xl:grid-cols-3">

              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}

            </div>

          ) : (

            <div className="rounded-card bg-white
              p-12 text-center">

              <h2 className="font-display text-3xl
                text-brand-burgundy">

                No Products Found

              </h2>

              <p className="mt-4 text-brand-muted">
                Try changing your search or filters.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 cursor-pointer rounded-button
                  bg-brand-burgundy px-6 py-3 text-white"
              >
                Clear Filters
              </button>

            </div>

          )}

        </section>

      </div>

    </main>
  )
}

export default Shop