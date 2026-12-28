import { useEffect, useRef, useState } from 'react'

import { Link, NavLink, useLocation } from 'react-router'
import SearchForm from './SearchForm'
import logo from '../../assets/images/yamielle-logo.png'
import { useCart } from '../../features/cart/context/CartContext'
import { Menu, X, ShoppingBag, Heart } from 'lucide-react'
import { useWishlist } from '../../features/wishlist/context/WishlistContext'

const navigation = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
]

function Header() {
    const dialogRef = useRef(null)
    const [menuOpen, setMenuOpen] = useState(false)
    const { cartCount } = useCart()
    const location = useLocation()
    const { wishlistCount } = useWishlist()

    function openMenu() {
        if (dialogRef.current && !dialogRef.current.open) {
            dialogRef.current.showModal()
            setMenuOpen(true)
        }
    }

    function closeMenu() {
        dialogRef.current?.close()
    }

    // Close menu after navigation
    useEffect(() => {
        dialogRef.current?.close()
    }, [location.pathname, location.search])

    // Close mobile menu when screen becomes desktop
    useEffect(() => {
        const media = window.matchMedia('(min-width: 1024px)')

        function handleResize(event) {
            if (event.matches) {
                dialogRef.current?.close()
            }
        }

        media.addEventListener('change', handleResize)

        return () => {
            media.removeEventListener('change', handleResize)
        }
    }, [])

    return (
        <header className="sticky top-0 z-50 border-b
      border-brand-blush bg-white/95 backdrop-blur-md">

            <div className="mx-auto flex min-h-20 max-w-7xl
        items-center justify-between gap-4 px-4 sm:px-6">

                {/* Brand Logo */}
                <Link to="/" className="flex items-center gap-3">

                    <img
                        src={logo}
                        alt=""
                        className="h-12 w-12 rounded-full
              object-cover sm:h-14 sm:w-14"
                    />

                    <div>
                        <span className="font-display text-lg
              tracking-widest text-brand-burgundy">

                            YAMIELLE

                        </span>

                        <p className="hidden text-xs
              text-brand-muted sm:block">

                            Handmade with Love

                        </p>
                    </div>

                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-8 lg:flex">

                    {navigation.map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/'}
                            className={({ isActive }) =>
                                `text-sm transition-colors ${isActive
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
                <div className="flex items-center gap-4">

                    <div className="hidden lg:block">
                        <SearchForm />
                    </div>

                    <Link
                        to="/wishlist"
                        aria-label={`Wishlist, ${wishlistCount} products`}
                        className="relative hidden text-brand-burgundy sm:inline-flex"
                    >

                        <Heart size={23} />

                        {wishlistCount > 0 && (
                            <span
                                aria-hidden="true"
                                className="absolute -right-2 -top-2
                                flex h-5 min-w-5 items-center justify-center
                                rounded-full bg-brand-burgundy px-1
                                text-[10px] text-white"
                            >
                                {wishlistCount}
                            </span>
                        )}

                    </Link>

                    <Link
                        to="/cart"
                        aria-label={`Shopping cart, ${cartCount} items`}
                        className="relative text-brand-burgundy"
                    >

                        <ShoppingBag size={23} />

                        {cartCount > 0 && (
                            <span
                                aria-hidden="true"
                                className="absolute -right-2 -top-2
        flex h-5 min-w-5 items-center justify-center
        rounded-full bg-brand-burgundy px-1
        text-[10px] font-medium text-white"
                            >
                                {cartCount}
                            </span>
                        )}

                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={openMenu}
                        aria-label="Open navigation menu"
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        className="cursor-pointer text-brand-burgundy
              lg:hidden"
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

                    <div className="mb-10 flex items-center
            justify-between">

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
                            className="cursor-pointer text-brand-burgundy"
                        >
                            <X size={26} />
                        </button>

                    </div>

                    <SearchForm onNavigate={closeMenu} />

                    <nav className="mt-8 flex flex-col gap-2">

                        {[
                            ...navigation,
                            { name: 'Cart', path: '/cart' },
                        ].map(item => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === '/'}
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                    `rounded-lg px-4 py-4 ${isActive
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