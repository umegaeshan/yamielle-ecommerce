import { Link } from 'react-router'
import { ShoppingBag, LockKeyhole } from 'lucide-react'

import { formatPrice } from '../../../utils/formatPrice'

function CheckoutOrderSummary({
    cartItems,
    subtotal,
    deliveryMethod,
}) {
    const isPickup = deliveryMethod === 'pickup'

    return (
        <aside
            className="h-fit rounded-card bg-white
                p-6 shadow-soft lg:sticky lg:top-28"
        >
            <div className="flex items-center justify-between">

                <h2
                    className="font-display text-2xl
                        text-brand-burgundy"
                >
                    Order Summary
                </h2>

                <Link
                    to="/cart"
                    className="text-sm text-brand-burgundy underline"
                >
                    Edit Cart
                </Link>

            </div>

            {/* Products */}
            <div className="mt-6 space-y-5">

                {cartItems.map(({
                    lineId,
                    product,
                    quantity,
                    personalization,
                }) => (
                    <article
                        key={lineId}
                        className="flex gap-3
                            border-b border-brand-blush/60 pb-5"
                    >

                        <div
                            className="flex h-20 w-20 shrink-0
                                items-center justify-center
                                overflow-hidden rounded-lg
                                bg-brand-blush/30"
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

                        <div className="min-w-0 flex-1">

                            <h3
                                className="font-medium
                                    text-brand-ink"
                            >
                                {product.name}
                            </h3>

                            <p className="mt-1 text-sm text-brand-muted">
                                Quantity: {quantity}
                            </p>

                            <div
                                className="mt-2 space-y-1
                                    text-xs text-brand-muted"
                            >

                                {personalization?.flowerColor && (
                                    <p>
                                        Flower: {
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
                                        Message: {
                                            personalization.giftMessage
                                        }
                                    </p>
                                )}

                            </div>

                            <p
                                className="mt-2 font-medium
                                    text-brand-burgundy"
                            >
                                {formatPrice(
                                    product.price * quantity
                                )}
                            </p>

                        </div>

                    </article>
                ))}

            </div>

            {/* Pricing */}
            <div className="mt-6 space-y-3 text-sm">

                <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                </div>

                <div className="flex justify-between gap-2">

                    <span>Delivery</span>

                    <span className="text-brand-muted">
                        {isPickup ? 'Free' : 'To be confirmed'}
                    </span>

                </div>

            </div>

            <div
                className="mt-6 flex justify-between
                    border-t border-brand-blush
                    pt-5 font-semibold"
            >
                <span>
                    {isPickup ? 'Estimated Total' : 'Subtotal'}
                </span>

                <span className="text-brand-burgundy">
                    {formatPrice(subtotal)}
                </span>
            </div>

            {!isPickup && (
                <p className="mt-3 text-xs text-brand-muted">
                    Delivery charges will be confirmed before
                    the order is placed.
                </p>
            )}

            <button
                type="submit"
                className="mt-6 w-full cursor-pointer
                    rounded-button bg-brand-burgundy
                    px-6 py-4 font-medium text-white
                    transition-colors
                    hover:bg-brand-burgundy-dark"
            >
                Review Order
            </button>

            <div
                className="mt-4 flex items-center justify-center
                    gap-2 text-xs text-brand-muted"
            >
                <LockKeyhole size={14} />

                <span>No payment is collected in this preview.</span>
            </div>

        </aside>
    )
}

export default CheckoutOrderSummary