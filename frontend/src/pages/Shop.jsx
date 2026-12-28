import { Link, useSearchParams } from 'react-router'
import { productCategories } from '../constants/productCategories'
import ProductCard from '../features/products/components/ProductCard'
import { products } from '../features/products/data/products'



function Shop() {
    const [searchParams] = useSearchParams()

    const selectedSlug = searchParams.get('category')

    const selectedCategory = productCategories.find(
        category => category.slug === selectedSlug
    )

    const searchQuery = (
  searchParams.get('q') || ''
).trim().toLowerCase()

const filteredProducts = products.filter(product => {

  const matchesCategory =
    !selectedCategory ||
    product.category === selectedCategory.slug

  const matchesSearch =
    product.name.toLowerCase().includes(searchQuery) ||
    product.description.toLowerCase().includes(searchQuery)

  return matchesCategory && matchesSearch
})

    return (
        <main className="min-h-[65vh] bg-brand-ivory px-6 py-16">

            <div className="mx-auto max-w-7xl">

                <h1 className="text-center font-display
          text-5xl text-brand-burgundy">

                    {selectedCategory?.name || 'Our Collection'}

                </h1>

                <div className="mt-10 flex flex-wrap
          justify-center gap-3">

                    <Link
                        to="/shop"
                        className={`rounded-button px-5 py-3 text-sm ${!selectedCategory
                                ? 'bg-brand-burgundy text-white'
                                : 'bg-brand-blush text-brand-burgundy'
                            }`}
                    >
                        All Products
                    </Link>

                    {productCategories.map(category => (
                        <Link
                            key={category.id}
                            to={`/shop?category=${category.slug}`}
                            className={`rounded-button px-5 py-3 text-sm ${selectedCategory?.id === category.id
                                    ? 'bg-brand-burgundy text-white'
                                    : 'bg-brand-blush text-brand-burgundy'
                                }`}
                        >
                            {category.name}
                        </Link>
                    ))}

                </div>

                <div className="mt-12 grid grid-cols-1 gap-8
  sm:grid-cols-2 lg:grid-cols-3">

                    {filteredProducts.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}

                </div>

                {filteredProducts.length === 0 && (
                    <p className="mt-16 text-center text-brand-muted">
                        No products found in this collection.
                    </p>
                )}

            </div>
        </main>
    )
}

export default Shop