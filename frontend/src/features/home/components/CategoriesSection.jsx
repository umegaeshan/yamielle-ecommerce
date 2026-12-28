import CategoryCard from './CategoryCard'
import { productCategories } from '../../../constants/productCategories'

function CategoriesSection() {
  return (
    <section className="bg-brand-white py-section">

      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <div className="mb-12 text-center">

          <h2 className="font-display text-4xl
            text-brand-burgundy sm:text-5xl">

            Discover Our Collections

          </h2>

          <p className="mt-4 text-brand-muted">
            Find something thoughtfully made for
            every special moment.
          </p>

        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 gap-8
          sm:grid-cols-2 lg:grid-cols-3">

          {productCategories.map((category, index) => (
            <CategoryCard
              key={category.id}
              category={category}
              index={index}
            />
          ))}

        </div>

      </div>

    </section>
  )
}

export default CategoriesSection