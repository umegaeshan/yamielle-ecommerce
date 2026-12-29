import { Link, useOutletContext } from 'react-router'

import {
    Package,
    Heart,
    ShoppingBag,
    UserRound,
    ArrowUpRight,
} from 'lucide-react'

import OrderCard from '../../features/orders/components/OrderCard'

import { previewOrders } from '../../features/orders/data/demoOrders'

import { useCart } from '../../features/cart/context/CartContext'

import { useWishlist } from '../../features/wishlist/context/WishlistContext'

function AccountOverview() {
    const { profile } = useOutletContext()

    const { cartCount } = useCart()
    const { wishlistCount } = useWishlist()

    const accountStats = [
        {
            title: previewOrders.length > 0
                ? 'Demo Orders'
                : 'My Orders',

            value: previewOrders.length,
            icon: Package,
            path: '/account/orders',
        },
        {
            title: 'Wishlist',
            value: wishlistCount,
            icon: Heart,
            path: '/wishlist',
        },
        {
            title: 'Cart Items',
            value: cartCount,
            icon: ShoppingBag,
            path: '/cart',
        },
        {
            title: 'My Profile',
            value: 'Edit',
            icon: UserRound,
            path: '/account/profile',
        },
    ]

    return (
        <div className="space-y-8">

            {/* Welcome Card */}
            <section
                className="rounded-card bg-linear-to-br
                    from-brand-blush/70 to-brand-ivory
                    p-8 sm:p-10"
            >

                <p
                    className="text-xs uppercase
                        tracking-widest text-brand-burgundy"
                >
                    Handmade with Love
                </p>

                <h2
                    className="mt-4 font-display text-3xl
                        text-brand-burgundy sm:text-4xl"
                >
                    {profile.fullName
                        ? `Welcome, ${profile.fullName}`
                        : 'Welcome to YAMIELLE'}
                </h2>

                <p
                    className="mt-4 max-w-lg
                        text-sm leading-relaxed text-brand-muted"
                >
                    Manage your account, revisit your favourite
                    creations and discover something special.
                </p>

                <Link
                    to="/shop"
                    className="mt-6 inline-flex items-center gap-2
                        rounded-button bg-brand-burgundy
                        px-6 py-3 text-sm text-white
                        transition-colors
                        hover:bg-brand-burgundy-dark"
                >
                    Explore Collection
                    <ArrowUpRight size={16} />
                </Link>

            </section>

            {/* Account Overview Cards */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                {accountStats.map(item => {
                    const Icon = item.icon

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className="group rounded-card bg-white
                                p-5 shadow-soft transition-all
                                hover:-translate-y-1 hover:shadow-luxury"
                        >

                            <div className="flex items-center justify-between">

                                <div
                                    className="flex h-11 w-11
                                        items-center justify-center
                                        rounded-xl bg-brand-blush/40"
                                >

                                    <Icon
                                        size={22}
                                        className="text-brand-burgundy"
                                    />

                                </div>

                                <ArrowUpRight
                                    size={16}
                                    className="text-brand-muted
                                        transition-colors
                                        group-hover:text-brand-burgundy"
                                />

                            </div>

                            <p
                                className="mt-5 font-display
                                    text-3xl text-brand-burgundy"
                            >
                                {item.value}
                            </p>

                            <p className="mt-1 text-sm text-brand-muted">
                                {item.title}
                            </p>

                        </Link>
                    )
                })}

            </div>

            {/* Recent Orders */}
            {/* Recent Orders */}
            <section
                className="rounded-card bg-white
        p-6 shadow-soft sm:p-8"
            >

                <div
                    className="flex flex-wrap items-center
            justify-between gap-3"
                >
                    <h2
                        className="font-display text-2xl
                text-brand-burgundy"
                    >
                        Recent Orders
                    </h2>

                    <Link
                        to="/account/orders"
                        className="text-sm text-brand-burgundy underline"
                    >
                        View All Orders
                    </Link>
                </div>

                {previewOrders.length > 0 ? (
                    <div className="mt-6 space-y-4">

                        <p className="text-xs text-brand-muted">
                            Development demo orders
                        </p>

                        {previewOrders.slice(0, 2).map(order => (
                            <OrderCard
                                key={order.id}
                                order={order}
                            />
                        ))}

                    </div>
                ) : (
                    <div className="py-12 text-center">

                        <Package
                            size={50}
                            className="mx-auto text-brand-burgundy"
                            strokeWidth={1}
                        />

                        <h3
                            className="mt-5 font-display text-xl
                    text-brand-burgundy"
                        >
                            No orders yet
                        </h3>

                        <p className="mt-2 text-sm text-brand-muted">
                            Your order history will appear here.
                        </p>

                    </div>
                )}

            </section>

        </div>
    )
}

export default AccountOverview