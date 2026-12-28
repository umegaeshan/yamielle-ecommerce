import { useParams, Link } from 'react-router'
import { products } from '../features/products/data/products'
import { formatPrice } from '../utils/formatPrice'

import { useCart } from '../features/cart/context/CartContext'
import Button from '../components/ui/Button'

function ProductDetails() {
    const { slug } = useParams()
    const { cartItems, addToCart } = useCart()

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

    const quantityInCart = cartItems.find(
        item => item.product.id === product.id
    )?.quantity || 0

    const stockLimitReached =
        quantityInCart >= product.stock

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

                <div className="mt-8">

                    <Button
                        disabled={stockLimitReached}
                        onClick={() => addToCart(product.id)}
                    >
                        {product.stock === 0
                            ? 'Out of Stock'
                            : stockLimitReached
                                ? 'Stock Limit Reached'
                                : 'Add to Cart'}
                    </Button>

                    {quantityInCart > 0 && (
                        <p className="mt-4 text-brand-muted">
                            {quantityInCart} item(s) in your cart
                        </p>
                    )}

                    {quantityInCart > 0 && (
                        <Link
                            to="/cart"
                            className="mt-3 inline-block
        text-brand-burgundy underline"
                        >
                            View Cart
                        </Link>
                    )}

                </div>

            </div>

        </main>
    )
}

export default ProductDetails