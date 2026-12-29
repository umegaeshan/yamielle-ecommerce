import { Link } from 'react-router'

import { productCategories } from '../../constants/productCategories'
import { policyLinks } from '../../constants/storePolicies'

const currentYear = new Date().getFullYear()

const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Wishlist', path: '/wishlist' },
    { name: 'Shopping Cart', path: '/cart' },
    { name: 'Build a Bouquet', path: '/bouquet-builder' },
    { name: 'Custom Orders', path: '/custom-order' },
]

function Footer() {
    return (
        <footer className="bg-brand-ink text-brand-ivory">

            <div className="mx-auto max-w-7xl
                px-6 pb-8 pt-16">

                {/* Main Footer Grid */}
                <div className="grid gap-10
                    sm:grid-cols-2 lg:grid-cols-4">

                    {/* Column 01 - Brand Information */}
                    <div>

                        <Link
                            to="/"
                            className="font-display text-3xl
                                tracking-widest text-brand-ivory"
                        >
                            YAMIELLE
                        </Link>

                        <p className="mt-2 text-sm
                            text-brand-blush">
                            Handmade with Love
                        </p>

                        <p className="mt-5 max-w-xs text-sm
                            leading-relaxed text-brand-ivory/70">

                            Thoughtfully handcrafted gifts,
                            flowers and beautiful keepsakes
                            for life's special moments.

                        </p>

                    </div>

                    {/* Column 02 - Quick Links */}
                    <nav aria-label="Footer navigation">

                        <h2 className="mb-5 font-display
                            text-xl text-brand-ivory">
                            Explore
                        </h2>

                        <ul className="space-y-3">

                            {quickLinks.map(item => (

                                <li key={item.path}>

                                    <Link
                                        to={item.path}
                                        className="text-sm
                                            text-brand-ivory/70
                                            transition-colors
                                            hover:text-brand-blush"
                                    >
                                        {item.name}
                                    </Link>

                                </li>

                            ))}

                        </ul>

                    </nav>

                    {/* Column 03 - Collections */}
                    <nav aria-label="Product collections">

                        <h2 className="mb-5 font-display
                            text-xl text-brand-ivory">
                            Collections
                        </h2>

                        <ul className="space-y-3">

                            {productCategories.map(category => (

                                <li key={category.id}>

                                    <Link
                                        to={`/shop?category=${category.slug}`}
                                        className="text-sm
                                            text-brand-ivory/70
                                            transition-colors
                                            hover:text-brand-blush"
                                    >
                                        {category.name}
                                    </Link>

                                </li>

                            ))}

                        </ul>

                    </nav>

                    {/* Column 04 - Customer Support */}
                    <nav aria-label="Customer support">

                        <h2 className="mb-5 font-display
                            text-xl text-brand-ivory">

                            Customer Support

                        </h2>

                        <ul className="space-y-3">

                            {policyLinks.map(item => (

                                <li key={item.path}>

                                    <Link
                                        to={item.path}
                                        className="text-sm
                                            text-brand-ivory/70
                                            transition-colors
                                            hover:text-brand-blush"
                                    >
                                        {item.name}
                                    </Link>

                                </li>

                            ))}

                        </ul>

                    </nav>

                </div>

                {/* Footer Bottom */}
                <div className="mt-12 flex flex-wrap
                    items-center justify-between gap-4
                    border-t border-white/10 pt-6">

                    <p className="text-xs text-brand-ivory/60">

                       © {currentYear} YAMIELLE.
                        All rights reserved.

                    </p>

                    <p className="font-display text-sm
                        italic text-brand-blush">

                        Craft · Create · Smile

                    </p>

                </div>

            </div>

        </footer>
    )
}

export default Footer