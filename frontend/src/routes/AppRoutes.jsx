import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router'

// Layouts
import MainLayout from '../layouts/MainLayout'
import AuthLayout from '../layouts/AuthLayout'
import AccountLayout from '../layouts/AccountLayout'

// Common Components
import ScrollToTop from '../components/common/ScrollToTop'
import PageMeta from '../components/common/PageMeta'
import PageSkeleton from '../components/ui/PageSkeleton'

// Storefront Pages
import Home from '../pages/Home'
import ProductDetails from '../pages/ProductDetails'
import Cart from '../pages/Cart'
import Wishlist from '../pages/Wishlist'

// Information Pages
import About from '../pages/About'
import Contact from '../pages/Contact'
import FAQ from '../pages/FAQ'
import PolicyPage from '../pages/PolicyPage'
import NotFound from '../pages/NotFound'

// Authentication Pages
import Login from '../pages/Login'
import Register from '../pages/Register'
import ForgotPassword from '../pages/ForgotPassword'

// Account Pages
import AccountOverview from '../pages/account/AccountOverview'
import AccountProfile from '../pages/account/AccountProfile'
import AccountOrders from '../pages/account/AccountOrders'
import OrderDetails from '../pages/account/OrderDetails'

// Lazy Loaded Pages
const Shop = lazy(() => import('../pages/Shop'))

const Checkout = lazy(() => import('../pages/Checkout'))

const BouquetBuilder = lazy(
    () => import('../pages/BouquetBuilder')
)

const CustomOrder = lazy(
    () => import('../pages/CustomOrder')
)

// Reusable Loading Boundary
function LazyPage({ children }) {
    return (
        <Suspense fallback={<PageSkeleton />}>
            {children}
        </Suspense>
    )
}

function AppRoutes() {
    return (
        <>

            <ScrollToTop />
            <PageMeta />

            <Routes>

                {/* Customer Storefront */}
                <Route path="/" element={<MainLayout />}>

                    <Route
                        index
                        element={<Home />}
                    />

                    <Route
                        path="shop"
                        element={
                            <LazyPage>
                                <Shop />
                            </LazyPage>
                        }
                    />

                    <Route
                        path="products/:slug"
                        element={<ProductDetails />}
                    />

                    <Route
                        path="cart"
                        element={<Cart />}
                    />

                    <Route
                        path="checkout"
                        element={
                            <LazyPage>
                                <Checkout />
                            </LazyPage>
                        }
                    />

                    <Route
                        path="wishlist"
                        element={<Wishlist />}
                    />

                    {/* Information Pages */}
                    <Route
                        path="about"
                        element={<About />}
                    />

                    <Route
                        path="contact"
                        element={<Contact />}
                    />

                    <Route
                        path="faq"
                        element={<FAQ />}
                    />

                    <Route
                        path="policies/:policySlug"
                        element={<PolicyPage />}
                    />

                    {/* Bouquet Builder */}
                    <Route
                        path="bouquet-builder"
                        element={
                            <LazyPage>
                                <BouquetBuilder />
                            </LazyPage>
                        }
                    />

                    {/* Custom Orders */}
                    <Route
                        path="custom-order"
                        element={
                            <LazyPage>
                                <CustomOrder />
                            </LazyPage>
                        }
                    />

                    {/* Customer Account */}
                    <Route
                        path="account"
                        element={<AccountLayout />}
                    >

                        <Route
                            index
                            element={<AccountOverview />}
                        />

                        <Route
                            path="profile"
                            element={<AccountProfile />}
                        />

                        <Route
                            path="orders"
                            element={<AccountOrders />}
                        />

                        <Route
                            path="orders/:orderId"
                            element={<OrderDetails />}
                        />

                    </Route>

                    {/* 404 Page */}
                    <Route
                        path="*"
                        element={<NotFound />}
                    />

                </Route>

                {/* Authentication Routes */}
                <Route element={<AuthLayout />}>

                    <Route
                        path="login"
                        element={<Login />}
                    />

                    <Route
                        path="register"
                        element={<Register />}
                    />

                    <Route
                        path="forgot-password"
                        element={<ForgotPassword />}
                    />

                </Route>

            </Routes>

        </>
    )
}

export default AppRoutes