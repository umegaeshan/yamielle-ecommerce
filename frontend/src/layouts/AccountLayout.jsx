import { useState } from 'react'
import { NavLink, Outlet, Link } from 'react-router'

import {
    LayoutDashboard,
    UserRound,
    Package,
    Heart,
    ShoppingBag,
} from 'lucide-react'

const accountNavigation = [
    {
        name: 'Overview',
        path: '/account',
        icon: LayoutDashboard,
    },
    {
        name: 'My Profile',
        path: '/account/profile',
        icon: UserRound,
    },
    {
        name: 'My Orders',
        path: '/account/orders',
        icon: Package,
    },
    {
        name: 'Wishlist',
        path: '/wishlist',
        icon: Heart,
    },
    {
        name: 'Shopping Cart',
        path: '/cart',
        icon: ShoppingBag,
    },
]

function AccountLayout() {
    const [profile, setProfile] = useState({
        fullName: '',
        email: '',
        phone: '',
    })

    return (
        <section className="mx-auto max-w-7xl px-6 py-12">

            {/* Page Heading */}
            <div className="mb-10">

                <h1
                    className="font-display text-4xl
                        text-brand-burgundy sm:text-5xl"
                >
                    My Account
                </h1>

                <p className="mt-3 text-brand-muted">
                    Manage your profile and shopping activity.
                </p>

                <p
                    className="mt-3 text-xs
                        font-medium text-brand-burgundy"
                >
                    Account preview — not signed in
                </p>

            </div>

            <div
                className="grid items-start gap-8
                    lg:grid-cols-[260px_1fr]"
            >

                {/* Account Sidebar */}
                <aside
                    className="rounded-card bg-white
                        p-5 shadow-soft lg:sticky lg:top-28"
                >

                    {/* Customer Information */}
                    <div
                        className="flex flex-col items-center
                            border-b border-brand-blush
                            pb-6 text-center"
                    >

                        <div
                            className="flex h-20 w-20
                                items-center justify-center
                                rounded-full bg-brand-blush/60"
                        >

                            <UserRound
                                size={36}
                                strokeWidth={1.5}
                                className="text-brand-burgundy"
                            />

                        </div>

                        <h2
                            className="mt-4 font-display
                                text-xl text-brand-burgundy"
                        >
                            {profile.fullName || 'YAMIELLE Customer'}
                        </h2>

                        <p className="mt-1 text-xs text-brand-muted">
                            Customer Account
                        </p>

                    </div>

                    {/* Account Navigation */}
                    <nav
                        aria-label="Account navigation"
                        className="mt-5 flex flex-col gap-2"
                    >

                        {accountNavigation.map(item => {
                            const Icon = item.icon

                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end={item.path === '/account'}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3
                                        rounded-lg px-4 py-3 text-sm
                                        transition-colors ${
                                            isActive
                                                ? 'bg-brand-blush/50 font-medium text-brand-burgundy'
                                                : 'text-brand-muted hover:bg-brand-ivory'
                                        }`
                                    }
                                >

                                    <Icon size={19} />

                                    {item.name}

                                </NavLink>
                            )
                        })}

                    </nav>

                    <div
                        className="mt-5 border-t
                            border-brand-blush pt-5"
                    >

                        <Link
                            to="/login"
                            className="block text-center text-sm
                                text-brand-burgundy underline"
                        >
                            Return to Sign In
                        </Link>

                    </div>

                </aside>

                {/* Dynamic Account Content */}
                <div className="min-w-0">

                    <Outlet
                        context={{
                            profile,
                            setProfile,
                        }}
                    />

                </div>

            </div>

        </section>
    )
}

export default AccountLayout