import { Link } from 'react-router'
import { Package, ShoppingBag } from 'lucide-react'

import OrderCard from '../../features/orders/components/OrderCard'

import { previewOrders } from '../../features/orders/data/demoOrders'

function AccountOrders() {
    return (
        <section
            className="rounded-card bg-white
                p-6 shadow-soft sm:p-8"
        >

            {/* Heading */}
            <div className="flex items-center gap-3">

                <Package
                    size={26}
                    className="text-brand-burgundy"
                />

                <h2
                    className="font-display text-3xl
                        text-brand-burgundy"
                >
                    My Orders
                </h2>

            </div>

            <p className="mt-3 text-sm text-brand-muted">
                View your purchases and track their progress.
            </p>

            {previewOrders.length > 0 ? (
                <div className="mt-8 space-y-5">

                    <p
                        className="rounded-lg bg-brand-blush/30
                            p-4 text-sm text-brand-burgundy"
                    >
                        Development preview. These are sample orders,
                        not actual purchases.
                    </p>

                    {previewOrders.map(order => (
                        <OrderCard
                            key={order.id}
                            order={order}
                        />
                    ))}

                </div>
            ) : (
                <div
                    className="mt-8 flex min-h-80 flex-col
                        items-center justify-center
                        rounded-card border border-dashed
                        border-brand-blush px-6 py-12 text-center"
                >

                    <ShoppingBag
                        size={50}
                        strokeWidth={1.3}
                        className="text-brand-burgundy"
                    />

                    <h3
                        className="mt-6 font-display text-2xl
                            text-brand-burgundy"
                    >
                        Your order history is empty
                    </h3>

                    <p className="mt-3 text-sm text-brand-muted">
                        Your purchases will appear here.
                    </p>

                    <Link
                        to="/shop"
                        className="mt-7 rounded-button
                            bg-brand-burgundy px-7 py-3
                            text-sm font-medium text-white"
                    >
                        Start Shopping
                    </Link>

                </div>
            )}

        </section>
    )
}

export default AccountOrders