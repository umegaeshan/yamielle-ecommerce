import { useParams, Link } from 'react-router'

import { products } from '../features/products/data/products'
import { formatPrice } from '../utils/formatPrice'

import ProductGallery from '../features/products/components/ProductGallery'
import ProductPurchasePanel from '../features/products/components/ProductPurchasePanel'

function ProductDetails() {
    const { slug } = useParams()

    // Find selected product
    const product = products.find(
        item => item.slug === slug
    )

    // Product Not Found
    if (!product) {
        return (
            <main className="flex min-h-[65vh] flex-col
                items-center justify-center
                bg-brand-ivory px-6 text-center">

                <h1 className="font-display text-4xl
                    text-brand-burgundy">
                    Product Not Found
                </h1>

                <p className="mt-4 text-brand-muted">
                    The product you are looking for is unavailable.
                </p>

                <Link
                    to="/shop"
                    className="mt-8 rounded-button
                        bg-brand-burgundy px-6 py-3
                        text-brand-white
                        hover:bg-brand-burgundy-dark"
                >
                    Back to Shop
                </Link>

            </main>
        )
    }

    return (
        <main className="min-h-screen bg-brand-ivory">

            <div className="mx-auto max-w-7xl px-6 py-12">

                {/* Breadcrumb Navigation */}
                <nav
                    aria-label="Breadcrumb"
                    className="mb-10 flex flex-wrap items-center
                        gap-2 text-sm text-brand-muted"
                >

                    <Link
                        to="/"
                        className="hover:text-brand-burgundy"
                    >
                        Home
                    </Link>

                    <span aria-hidden="true">/</span>

                    <Link
                        to="/shop"
                        className="hover:text-brand-burgundy"
                    >
                        Shop
                    </Link>

                    <span aria-hidden="true">/</span>

                    <span
                        aria-current="page"
                        className="text-brand-burgundy"
                    >
                        {product.name}
                    </span>

                </nav>

                {/* Product Details Layout */}
                <div className="grid items-start gap-12
                    md:grid-cols-2">

                    {/* Product Image Gallery */}
                    <ProductGallery
                        key={product.id}
                        product={product}
                    />

                    {/* Product Information */}
                    <div className="min-w-0">

                        <p className="mb-4 text-xs font-medium
                            uppercase tracking-[0.25em]
                            text-brand-muted">
                            Handmade Collection
                        </p>

                        {/* Product Name */}
                        <h1 className="font-display text-4xl
                            leading-tight text-brand-burgundy
                            lg:text-5xl">

                            {product.name}

                        </h1>

                        {/* Product Price */}
                        <p className="mt-5 text-2xl
                            font-medium text-brand-ink">

                            {formatPrice(product.price)}

                        </p>

                        {/* Stock Status */}
                        <p className={`mt-5 inline-flex
                            items-center gap-2 rounded-full
                            px-3 py-1 text-sm font-medium ${
                                product.stock > 0
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-brand-blush text-brand-burgundy'
                            }`}>

                            <span
                                aria-hidden="true"
                                className={`h-2 w-2 rounded-full ${
                                    product.stock > 0
                                        ? 'bg-green-600'
                                        : 'bg-brand-burgundy'
                                }`}
                            />

                            {product.stock > 0
                                ? 'In Stock'
                                : 'Out of Stock'}

                        </p>

                        {/* Product Description */}
                        <div className="mt-8 border-t
                            border-brand-blush pt-6">

                            <h2 className="font-display text-2xl
                                text-brand-burgundy">

                                About This Product

                            </h2>

                            <p className="mt-4 leading-relaxed
                                text-brand-muted">

                                {product.description}

                            </p>

                        </div>

                        {/* Quantity Selector & Add to Cart */}
                        <ProductPurchasePanel
                            key={product.id}
                            product={product}
                        />

                    </div>

                </div>

            </div>

        </main>
    )
}

export default ProductDetails