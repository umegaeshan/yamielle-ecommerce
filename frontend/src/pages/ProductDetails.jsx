import { useParams, Link } from 'react-router'
import { products } from '../features/products/data/products'
import { formatPrice } from '../utils/formatPrice'

function ProductDetails() {
  const { slug } = useParams()

  const product = products.find(
    item => item.slug === slug
  )

  if (!product) {
    return (
      <main className="p-16 text-center">
        <h1 className="text-3xl">Product not found</h1>

        <Link to="/shop" className="text-brand-burgundy">
          Back to Shop
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto grid max-w-7xl
      gap-12 px-6 py-16 md:grid-cols-2">

      {product.image ? (
        <img
          src={product.image}
          alt={product.name}
          className="w-full rounded-card bg-brand-blush/30"
        />
      ) : (
        <div className="flex aspect-square
          items-center justify-center rounded-card
          bg-brand-blush/30 text-brand-muted">
          Product image coming soon
        </div>
      )}

      <div>

        <h1 className="font-display text-5xl
          text-brand-burgundy">
          {product.name}
        </h1>

        <p className="mt-5 text-2xl">
          {formatPrice(product.price)}
        </p>

        <p className="mt-6 text-brand-muted">
          {product.description}
        </p>

        <p className="mt-4 font-medium">
          {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
        </p>

      </div>

    </main>
  )
}

export default ProductDetails