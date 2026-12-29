import { Link, useParams } from 'react-router'

import {
    ArrowLeft,
    Package,
    Truck,
    CreditCard,
} from 'lucide-react'

import OrderTimeline from '../../features/orders/components/OrderTimeline'

import { OrderStatusBadge } from '../../features/orders/components/OrderCard'

import {
    previewOrders,
    getOrderSubtotal,
    getOrderTotal,
} from '../../features/orders/data/demoOrders'

import { formatPrice } from '../../utils/formatPrice'

function OrderDetails() {
    const { orderId } = useParams()

    const order = previewOrders.find(
        item => item.id === orderId
    )

    // Invalid Order Protection
    if (!order) {
        return (
            <section
                className="rounded-card bg-white
                    p-12 text-center shadow-soft"
            >

                <Package
                    size={50}
                    className="mx-auto text-brand-burgundy"
                />

                <h2
                    className="mt-5 font-display
                        text-3xl text-brand-burgundy"
                >
                    Order Not Found
                </h2>

                <p className="mt-3 text-brand-muted">
                    This order is unavailable.
                </p>

                <Link
                    to="/account/orders"
                    className="mt-6 inline-block
                        text-brand-burgundy underline"
                >
                    Back to My Orders
                </Link>

            </section>
        )
    }

    return (
        <div className="space-y-6">

            {/* Back Link */}
            <Link
                to="/account/orders"
                className="inline-flex items-center
                    gap-2 text-sm text-brand-burgundy"
            >
                <ArrowLeft size={17} />

                Back to My Orders
            </Link>

            {/* Order Heading */}
            <section className="rounded-card bg-white p-6 shadow-soft">

                <p
                    className="mb-3 text-xs font-medium
                        text-brand-burgundy"
                >
                    Development Demo Order
                </p>

                <div
                    className="flex flex-wrap
                        items-start justify-between gap-4"
                >

                    <div>

                        <h2
                            className="font-display text-3xl
                                text-brand-burgundy"
                        >
                            Order #{order.id}
                        </h2>

                        <p className="mt-2 text-sm text-brand-muted">
                            Order Date: {order.createdAt}
                        </p>

                    </div>

                    <OrderStatusBadge status={order.status} />

                </div>

            </section>

            {/* Tracking */}
            <section
                className="rounded-card bg-white
                    p-6 shadow-soft"
            >

                <h2
                    className="mb-8 font-display text-2xl
                        text-brand-burgundy"
                >
                    Order Tracking
                </h2>

                <OrderTimeline
                    status={order.status}
                    deliveryMethod={order.deliveryMethod}
                />

            </section>

            {/* Delivery and Payment */}
            <div className="grid gap-5 sm:grid-cols-2">

                <section className="rounded-card bg-white p-6 shadow-soft">

                    <Truck
                        size={24}
                        className="text-brand-burgundy"
                    />

                    <h3
                        className="mt-4 font-display text-xl
                            text-brand-burgundy"
                    >
                        Delivery Method
                    </h3>

                    <p className="mt-3 text-sm text-brand-muted">
                        {order.deliveryLabel}
                    </p>

                </section>

                <section className="rounded-card bg-white p-6 shadow-soft">

                    <CreditCard
                        size={24}
                        className="text-brand-burgundy"
                    />

                    <h3
                        className="mt-4 font-display text-xl
                            text-brand-burgundy"
                    >
                        Payment Information
                    </h3>

                    <p className="mt-3 text-sm text-brand-muted">
                        {order.paymentMethod}
                    </p>

                    <p className="mt-1 text-sm text-brand-muted">
                        Status: {order.paymentStatus}
                    </p>

                </section>

            </div>

            {/* Ordered Products */}
            <section className="rounded-card bg-white p-6 shadow-soft">

                <h2
                    className="font-display text-2xl
                        text-brand-burgundy"
                >
                    Order Items
                </h2>

                <div className="mt-6 divide-y divide-brand-blush">

                    {order.items.map(item => (
                        <article
                            key={item.id}
                            className="flex flex-wrap
                                justify-between gap-4 py-5"
                        >

                            <div className="min-w-0 flex-1">

                                <h3
                                    className="font-display text-lg
                                        text-brand-burgundy"
                                >
                                    {item.name}
                                </h3>

                                <p className="mt-2 text-sm text-brand-muted">
                                    {formatPrice(item.price)} × {item.quantity}
                                </p>

                                <div
                                    className="mt-3 space-y-1
                                        break-words text-xs
                                        text-brand-muted"
                                >

                                    {item.personalization?.flowerColor && (
                                        <p>
                                            Flower: {
                                                item.personalization.flowerColor
                                            }
                                        </p>
                                    )}

                                    {item.personalization?.ribbonColor && (
                                        <p>
                                            Ribbon: {
                                                item.personalization.ribbonColor
                                            }
                                        </p>
                                    )}

                                    {item.personalization?.giftMessage && (
                                        <p>
                                            Gift Message: {
                                                item.personalization.giftMessage
                                            }
                                        </p>
                                    )}

                                </div>

                            </div>

                            <p className="font-medium text-brand-ink">
                                {formatPrice(item.price * item.quantity)}
                            </p>

                        </article>
                    ))}

                </div>

                {/* Order Total */}
                <div
                    className="mt-5 space-y-3
                        border-t border-brand-blush pt-5"
                >

                    <div className="flex justify-between text-sm">
                        <span>Subtotal</span>

                        <span>
                            {formatPrice(getOrderSubtotal(order))}
                        </span>
                    </div>

                    <div className="flex justify-between text-sm">
                        <span>Delivery</span>

                        <span>
                            {formatPrice(order.deliveryFee)}
                        </span>
                    </div>

                    <div
                        className="flex justify-between
                            border-t border-brand-blush
                            pt-4 font-semibold text-brand-burgundy"
                    >
                        <span>Total</span>

                        <span>
                            {formatPrice(getOrderTotal(order))}
                        </span>
                    </div>

                </div>

            </section>

        </div>
    )
}

export default OrderDetails