import { useEffect, useRef, useState } from 'react'

import {
    Link,
    NavLink,
    useLocation,
} from 'react-router'

import {
    Menu,
    X,
    ShoppingBag,
    Heart,
    UserRound,
} from 'lucide-react'

import SearchForm from './SearchForm'

import { useCart } from '../../features/cart/context/CartContext'
import { useWishlist } from '../../features/wishlist/context/WishlistContext'

import logo from '../../assets/images/yamielle-logo.png'

const navigation = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
]

const mobileNavigation = [
    ...navigation,
    { name: 'Wishlist', path: '/wishlist' },
    { name: 'Cart', path: '/cart' },
    { name: 'My Account', path: '/login' },
]

function Header() {
    const dialogRef = useRef(null)
    const [menuOpen, setMenuOpen] = useState(false)

    const location = useLocation()

    const { cartCount } = useCart()
    const { wishlistCount } = useWishlist()

    // Open mobile menu
    function openMenu() {
        if (dialogRef.current && !dialogRef.current.open) {
            dialogRef.current.showModal()
            setMenuOpen(true)
        }
    }

    // Close mobile menu
    function closeMenu() {
        if (dialogRef.current?.open) {
            dialogRef.current.close()
        }
    }

    // Close menu after navigation
    useEffect(() => {
        if (dialogRef.current?.open) {
            dialogRef.current.close()
        }
    }, [location.pathname, location.search])

    // Close mobile menu when switching to desktop
    useEffect(() => {
        const media = window.matchMedia(
            '(min-width: 1280px)'
        )

        function handleResize(event) {
            if (
                event.matches &&
                dialogRef.current?.open
            ) {
                dialogRef.current.close()
            }
        }

        media.addEventListener('change', handleResize)

        return () => {
            media.removeEventListener('change', handleResize)
        }
    }, [])

    return (
        <header
            className="sticky top-0 z-50 border-b
                border-brand-blush bg-white/95 backdrop-blur-md"
        >
            <div
                className="mx-auto flex min-h-20 max-w-7xl
                    items-center justify-between gap-3 px-4 sm:px-6"
            >

                {/* Brand Logo */}
                <Link
                    to="/"
                    className="flex min-w-0 items-center gap-2 sm:gap-3"
                >
                    <img
                        src={logo}
                        alt=""
                        className="h-10 w-10 shrink-0 rounded-full
                            object-cover sm:h-14 sm:w-14"
                    />

                    <div className="min-w-0">

                        <span
                            className="font-display text-sm
                                tracking-wider text-brand-burgundy
                                sm:text-lg"
                        >
                            YAMIELLE
                        </span>

                        <p
                            className="hidden text-xs
                                text-brand-muted sm:block"
                        >
                            Handmade with Love
                        </p>

                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav
                    aria-label="Main navigation"
                    className="hidden items-center gap-8 xl:flex"
                >
                    {navigation.map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/'}
                            className={({ isActive }) =>
                                `text-sm transition-colors ${
                                    isActive
                                        ? 'font-semibold text-brand-burgundy'
                                        : 'text-brand-muted hover:text-brand-burgundy'
                                }`
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

                {/* Header Actions */}
                <div
                    className="flex shrink-0 items-center
                        gap-3 sm:gap-4"
                >

                    {/* Search */}
                    <div className="hidden xl:block">
                        <SearchForm />
                    </div>

                    {/* Customer Account */}
                    <Link
                        to="/login"
                        aria-label="Sign in to your account"
                        className="hidden items-center
                            text-brand-burgundy xl:inline-flex"
                    >
                        <UserRound size={23} />
                    </Link>

                    {/* Wishlist */}
                    <Link
                        to="/wishlist"
                        aria-label={`Wishlist, ${wishlistCount} items`}
                        className="relative inline-flex shrink-0
                            items-center text-brand-burgundy"
                    >
                        <Heart size={23} />

                        {wishlistCount > 0 && (
                            <span
                                aria-hidden="true"
                                className="absolute -right-2 -top-2
                                    flex h-5 min-w-5 items-center
                                    justify-center rounded-full
                                    bg-brand-burgundy px-1
                                    text-[10px] font-medium text-white"
                            >
                                {wishlistCount}
                            </span>
                        )}
                    </Link>

                    {/* Shopping Cart */}
                    <Link
                        to="/cart"
                        aria-label={`Shopping cart, ${cartCount} items`}
                        className="relative inline-flex shrink-0
                            items-center text-brand-burgundy"
                    >
                        <ShoppingBag size={23} />

                        {cartCount > 0 && (
                            <span
                                aria-hidden="true"
                                className="absolute -right-2 -top-2
                                    flex h-5 min-w-5 items-center
                                    justify-center rounded-full
                                    bg-brand-burgundy px-1
                                    text-[10px] font-medium text-white"
                            >
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    {/* Mobile Menu */}
                    <button
                        type="button"
                        onClick={openMenu}
                        aria-label="Open navigation menu"
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        className="cursor-pointer
                            text-brand-burgundy xl:hidden"
                    >
                        <Menu size={26} />
                    </button>

                </div>

            </div>

            {/* Mobile Navigation Drawer */}
            <dialog
                ref={dialogRef}
                id="mobile-menu"
                aria-labelledby="mobile-menu-title"
                onClose={() => setMenuOpen(false)}
                onClick={event => {
                    if (event.target === event.currentTarget) {
                        closeMenu()
                    }
                }}
                className="mobile-drawer"
            >
                <div className="min-h-full p-6">

                    {/* Drawer Heading */}
                    <div
                        className="mb-10 flex
                            items-center justify-between"
                    >
                        <h2
                            id="mobile-menu-title"
                            className="font-display text-2xl
                                text-brand-burgundy"
                        >
                            Menu
                        </h2>

                        <button
                            type="button"
                            onClick={closeMenu}
                            aria-label="Close navigation menu"
                            className="cursor-pointer
                                text-brand-burgundy"
                        >
                            <X size={26} />
                        </button>
                    </div>

                    {/* Mobile Search */}
                    <SearchForm onNavigate={closeMenu} />

                    {/* Mobile Navigation */}
                    <nav
                        aria-label="Mobile navigation"
                        className="mt-8 flex flex-col gap-2"
                    >
                        {mobileNavigation.map(item => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === '/'}
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                    `rounded-lg px-4 py-4 ${
                                        isActive
                                            ? 'bg-brand-blush text-brand-burgundy'
                                            : 'text-brand-muted hover:bg-brand-ivory'
                                    }`
                                }
                            >
                                {item.name}
                            </NavLink>
                        ))}
                    </nav>

                </div>
            </dialog>

        </header>
    )
}

export default Header