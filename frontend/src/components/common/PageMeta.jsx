import { useEffect } from 'react'
import { useLocation } from 'react-router'

import { products } from '../../features/products/data/products'

const pageMetadata = {
    '/': 'Handmade with Love',
    '/shop': 'Shop Handmade Gifts',
    '/bouquet-builder': 'Create Your Own Bouquet',
    '/custom-order': 'Request a Custom Order',
    '/about': 'Our Story',
    '/contact': 'Contact Us',
    '/faq': 'Frequently Asked Questions',
    '/cart': 'Shopping Cart',
    '/checkout': 'Checkout',
    '/wishlist': 'My Wishlist',
    '/login': 'Sign In',
    '/register': 'Create Account',
    '/forgot-password': 'Reset Password',
    '/account': 'My Account',
    '/account/profile': 'My Profile',
    '/account/orders': 'My Orders',
}

const defaultDescription =
    'Discover handcrafted flower bouquets, personalized gifts and keepsakes from YAMIELLE.'

function PageMeta() {
    const { pathname } = useLocation()

    useEffect(() => {
        let title = pageMetadata[pathname] || 'Page Not Found'

        let description = defaultDescription

        if (pathname.startsWith('/products/')) {
            const slug = pathname.split('/')[2]

            const product = products.find(
                item => item.slug === slug
            )

            if (product) {
                title = product.name

                description =
                    product.description || defaultDescription
            } else {
                title = 'Product Not Found'
            }
        }

        if (pathname.startsWith('/policies/')) {
            title = 'Store Policies'
        }

        if (pathname.startsWith('/account/orders/')) {
            title = 'Order Details'
        }

        document.title = `${title} | YAMIELLE`

        const meta = document.querySelector(
            'meta[name="description"]'
        )

        if (meta) {
            meta.setAttribute('content', description)
        }

    }, [pathname])

    return null
}

export default PageMeta