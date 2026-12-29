import { productCategories } from '../../../constants/productCategories'

function ShopFilters({
  filters,
  onFilterChange,
  onReset,
}) {
  const selectClass =
    'mt-2 w-full rounded-lg border border-brand-blush ' +
    'bg-brand-ivory p-3 text-sm text-brand-ink'

  return (
    <aside className="rounded-card bg-white p-6 shadow-soft">

      <div className="flex items-center justify-between">

        <h2 className="font-display text-2xl
          text-brand-burgundy">
          Filters
        </h2>

        <button
          type="button"
          onClick={onReset}
          className="cursor-pointer text-sm
            text-brand-burgundy underline"
        >
          Clear All
        </button>

      </div>

      <div className="mt-6 grid gap-6
        sm:grid-cols-2 lg:grid-cols-1">

        {/* Category Filter */}
        <label className="text-sm font-medium">

          Category

          <select
            value={filters.category}
            onChange={event =>
              onFilterChange('category', event.target.value)
            }
            className={selectClass}
          >
            <option value="">All Categories</option>

            {productCategories.map(category => (
              <option
                key={category.id}
                value={category.slug}
              >
                {category.name}
              </option>
            ))}

          </select>

        </label>

        {/* Price Filter */}
        <label className="text-sm font-medium">

          Price Range

          <select
            value={filters.priceRange}
            onChange={event =>
              onFilterChange('price', event.target.value)
            }
            className={selectClass}
          >
            <option value="">All Prices</option>
            <option value="under-1000">
              Under Rs. 1,000
            </option>
            <option value="1000-2500">
              Rs. 1,000 - 2,500
            </option>
            <option value="over-2500">
              Over Rs. 2,500
            </option>
          </select>

        </label>

        {/* Availability Filter */}
        <label className="flex cursor-pointer
          items-center gap-3 text-sm">

          <input
            type="checkbox"
            checked={filters.stockOnly}
            onChange={event =>
              onFilterChange(
                'stock',
                event.target.checked ? 'in' : ''
              )
            }
            className="h-4 w-4 accent-brand-burgundy"
          />

          In Stock Only

        </label>

      </div>

    </aside>
  )
}

export default ShopFilters