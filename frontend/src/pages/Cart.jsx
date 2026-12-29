import { Link } from 'react-router'

import {
    ShoppingBag,
    Minus,
    Plus,
    Trash2,
} from 'lucide-react'

import { useCart } from '../features/cart/context/CartContext'
import { formatPrice } from '../utils/formatPrice'

import { useToast } from '../context/toast/ToastContext'

function Cart() {
    const {
        cartItems,
        cartCount,
        subtotal,
        removeFromCart,
        updateQuantity,
    } = useCart()

    const { notify } = useToast()

    // Empty Cart
    if (cartItems.length === 0) {
        return (
            <main
                className="flex min-h-[70vh] flex-col
                    items-center justify-center px-6 text-center"
            >
                <ShoppingBag
                    size={60}
                    strokeWidth={1}
                    className="mb-6 text-brand-burgundy"
                />

                <h1
                    className="font-display text-4xl
                        text-brand-burgundy"
                >
                    Your Cart
                </h1>

                <p className="mt-4 text-brand-muted">
                    Your cart is currently empty.
                </p>

                <Link
                    to="/shop"
                    className="mt-8 rounded-button
                        bg-brand-burgundy px-8 py-3 text-white
                        transition-colors hover:bg-brand-burgundy-dark"
                >
                    Continue Shopping
                </Link>

            </main>
        )
    }

    return (
        <main className="mx-auto max-w-7xl px-6 py-16">

            {/* Page Heading */}
            <h1
                className="font-display text-4xl
                    text-brand-burgundy sm:text-5xl"
            >
                Your Cart
            </h1>

            <p className="mt-3 text-brand-muted">
                {cartCount} item(s)
            </p>

            <div
                className="mt-10 grid gap-8
                    lg:grid-cols-[2fr_1fr]"
            >

                {/* Cart Products */}
                <div className="space-y-4">

                    {cartItems.map(({
                        lineId,
                        product,
                        quantity,
                        personalization,
                        maxQuantity,
                    }) => (
                        <article
                            key={lineId}
                            className="flex flex-wrap items-center
                                gap-4 rounded-card bg-white
                                p-4 shadow-soft"
                        >

                            {/* Product Image */}
                            <div
                                className="flex h-24 w-24 shrink-0
                                    items-center justify-center
                                    overflow-hidden rounded-lg
                                    bg-brand-blush/40"
                            >
                                {product.image ? (
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="h-full w-full
                                            object-contain"
                                    />
                                ) : (
                                    <ShoppingBag
                                        className="text-brand-burgundy"
                                    />
                                )}
                            </div>

                            {/* Product Information */}
                            <div className="min-w-36 flex-1">

                                <Link to={`/products/${product.slug}`}>
                                    <h2
                                        className="font-display text-xl
                                            text-brand-burgundy"
                                    >
                                        {product.name}
                                    </h2>
                                </Link>

                                <p
                                    className="mt-1 text-sm
                                        text-brand-muted"
                                >
                                    {formatPrice(product.price)}
                                </p>

                                {/* Personalization Details */}
                                <div
                                    className="mt-3 space-y-1
                                        text-xs text-brand-muted"
                                >

                                    {personalization?.flowerColor && (
                                        <p>
                                            Flower Color: {
                                                personalization.flowerColor
                                            }
                                        </p>
                                    )}

                                    {personalization?.ribbonColor && (
                                        <p>
                                            Ribbon: {
                                                personalization.ribbonColor
                                            }
                                        </p>
                                    )}

                                    {personalization?.giftMessage && (
                                        <p className="break-words">
                                            Gift Message: {
                                                personalization.giftMessage
                                            }
                                        </p>
                                    )}

                                </div>

                                {/* Quantity Controls */}
                                <div
                                    className="mt-4 inline-flex
                                        items-center gap-4 rounded-full
                                        border border-brand-blush
                                        px-3 py-2"
                                >

                                    <button
                                        type="button"
                                        aria-label={`Decrease ${product.name} quantity`}
                                        disabled={quantity <= 1}
                                        onClick={() =>
                                            updateQuantity(
                                                lineId,
                                                quantity - 1
                                            )
                                        }
                                        className="cursor-pointer
                                            disabled:cursor-not-allowed
                                            disabled:opacity-30"
                                    >
                                        <Minus size={16} />
                                    </button>

                                    <span>{quantity}</span>

                                    <button
                                        type="button"
                                        aria-label={`Increase ${product.name} quantity`}
                                        disabled={quantity >= maxQuantity}
                                        onClick={() =>
                                            updateQuantity(
                                                lineId,
                                                quantity + 1
                                            )
                                        }
                                        className="cursor-pointer
                                            disabled:cursor-not-allowed
                                            disabled:opacity-30"
                                    >
                                        <Plus size={16} />
                                    </button>

                                </div>

                                {quantity >= maxQuantity && (
                                    <p
                                        className="mt-2 text-xs
                                            text-brand-muted"
                                    >
                                        Stock limit reached
                                    </p>
                                )}

                            </div>

                            {/* Product Total & Remove */}
                            <div className="ml-auto text-right">

                                <p className="font-medium text-brand-ink">
                                    {formatPrice(
                                        product.price * quantity
                                    )}
                                </p>

                                <button
                                    type="button"
                                    aria-label={`Remove ${product.name}`}
                                    onClick={() => {
                                        removeFromCart(lineId)
                                        notify('Item removed from your cart.', 'info')
                                    }}
                                    className="mt-4 cursor-pointer
                                        text-brand-burgundy
                                        transition-colors
                                        hover:text-brand-burgundy-dark"
                                >
                                    <Trash2 size={18} />
                                </button>

                            </div>

                        </article>
                    ))}

                </div>

                {/* Order Summary */}
                <aside
                    className="h-fit rounded-card
                        bg-white p-6 shadow-soft"
                >

                    <h2
                        className="font-display text-2xl
                            text-brand-burgundy"
                    >
                        Order Summary
                    </h2>

                    <div className="mt-6 flex justify-between">
                        <span>Subtotal</span>

                        <span>
                            {formatPrice(subtotal)}
                        </span>
                    </div>

                    <div
                        className="mt-6 flex justify-between
                            border-t border-brand-blush
                            pt-5 font-semibold"
                    >
                        <span>Cart Total</span>

                        <span>
                            {formatPrice(subtotal)}
                        </span>
                    </div>

                    <p className="mt-4 text-sm text-brand-muted">
                        Delivery charges will be calculated at checkout.
                    </p>

                    <Link
                        to="/checkout"
                        className="mt-6 block w-full
        rounded-button bg-brand-burgundy
        px-6 py-4 text-center font-medium
        text-white transition-colors
        hover:bg-brand-burgundy-dark"
                    >
                        Proceed to Checkout
                    </Link>

                    <Link
                        to="/shop"
                        className="mt-6 block text-center
                            text-brand-burgundy underline"
                    >
                        Continue Shopping
                    </Link>

                </aside>

            </div>

        </main>
    )
}

export default Cart