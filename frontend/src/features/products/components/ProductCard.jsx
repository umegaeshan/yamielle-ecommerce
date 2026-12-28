import { useWishlist } from '../../wishlist/context/WishlistContext'
import { Link } from 'react-router'
import { Heart, ImageIcon } from 'lucide-react'


import { formatPrice } from '../../../utils/formatPrice'

function ProductCard({ product }) {
    const { isWishlisted, toggleWishlist } = useWishlist()

    const saved = isWishlisted(product.id)

    const isInStock = product.stock > 0

    return (
        <article className="group overflow-hidden
      rounded-card bg-brand-white">

            <div className="relative">

                <Link
                    to={`/products/${product.slug}`}
                    className="block overflow-hidden rounded-card"
                >

                    <div className="flex aspect-[4/5] items-center justify-center bg-brand-blush/30">

                        {product.image ? (
                            <img
                                src={product.image}
                                alt={product.name}
                                loading="lazy"
                                className="h-full w-full object-contain p-5
                                transition-transform duration-700
                                motion-safe:group-hover:scale-105"
                            />
                        ) : (
                            <ImageIcon
                                size={48}
                                strokeWidth={1}
                                className="text-brand-rose"
                                aria-hidden="true"
                            />
                        )}

                    </div>

                </Link>

                {/* Wishlist Button */}
                <button
                    type="button"
                    aria-pressed={saved}
                    aria-label={
                        saved
                            ? `Remove ${product.name} from wishlist`
                            : `Add ${product.name} to wishlist`
                    }
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute right-4 top-4 flex h-10 w-10
                    cursor-pointer items-center justify-center
                    rounded-full bg-white shadow-soft"
                >

                    <Heart
                        size={20}
                        className={
                            saved
                                ? 'fill-brand-burgundy text-brand-burgundy'
                                : 'text-brand-burgundy'
                        }
                    />

                </button>
            </div>

            {/* Product Information */}
            <div className="p-4">

                <p className={`mb-2 text-xs font-medium ${isInStock
                        ? 'text-brand-green'
                        : 'text-brand-burgundy'
                    }`}>

                    {isInStock ? 'In Stock' : 'Out of Stock'}

                </p>

                <Link to={`/products/${product.slug}`}>

                    <h3 className="font-display text-xl
            text-brand-burgundy">

                        {product.name}

                    </h3>

                </Link>

                <p className="mt-2 font-medium text-brand-ink">
                    {formatPrice(product.price)}
                </p>

            </div>

        </article>
    )
}

export default ProductCard