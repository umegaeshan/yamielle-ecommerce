import { Link } from 'react-router'

import {
    Package,
    ArrowRight,
} from 'lucide-react'

import { formatPrice } from '../../../utils/formatPrice'

import { orderStatuses } from '../constants/orderStatus'
import { getOrderTotal } from '../data/demoOrders'

export function OrderStatusBadge({ status }) {
    const config = orderStatuses[status]

    return (
        <span
            className={`inline-flex rounded-full
                px-3 py-1 text-xs font-medium ${
                    config?.color || 'bg-gray-100 text-gray-700'
                }`}
        >
            {config?.label || 'Unknown'}
        </span>
    )
}

function OrderCard({ order }) {
    const itemCount = order.items.reduce(
        (total, item) => total + item.quantity,
        0
    )

    return (
        <article
            className="rounded-card border
                border-brand-blush bg-white p-5
                transition-shadow hover:shadow-soft"
        >

            {/* Order Header */}
            <div
                className="flex flex-wrap items-start
                    justify-between gap-4"
            >

                <div>

                    <p className="text-xs text-brand-muted">
                        Order Number
                    </p>

                    <h3
                        className="mt-1 font-display
                            text-xl text-brand-burgundy"
                    >
                        #{order.id}
                    </h3>

                </div>

                <OrderStatusBadge status={order.status} />

            </div>

            {/* Order Information */}
            <div
                className="mt-5 grid gap-4
                    border-y border-brand-blush
                    py-5 sm:grid-cols-3"
            >

                <div>
                    <p className="text-xs text-brand-muted">
                        Order Date
                    </p>

                    <p className="mt-1 text-sm font-medium">
                        {order.createdAt}
                    </p>
                </div>

                <div>
                    <p className="text-xs text-brand-muted">
                        Delivery Method
                    </p>

                    <p className="mt-1 text-sm font-medium">
                        {order.deliveryLabel}
                    </p>
                </div>

                <div>
                    <p className="text-xs text-brand-muted">
                        Total
                    </p>

                    <p
                        className="mt-1 font-medium
                            text-brand-burgundy"
                    >
                        {formatPrice(getOrderTotal(order))}
                    </p>
                </div>

            </div>

            {/* Card Footer */}
            <div
                className="mt-5 flex flex-wrap
                    items-center justify-between gap-4"
            >

                <div
                    className="flex items-center gap-2
                        text-sm text-brand-muted"
                >

                    <Package size={18} />

                    {itemCount} item(s)

                </div>

                <Link
                    to={`/account/orders/${order.id}`}
                    className="inline-flex items-center
                        gap-2 rounded-button border
                        border-brand-burgundy px-5 py-2
                        text-sm text-brand-burgundy
                        hover:bg-brand-blush/30"
                >

                    View Details

                    <ArrowRight size={16} />

                </Link>

            </div>

        </article>
    )
}

export default OrderCard