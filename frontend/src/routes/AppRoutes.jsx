import { Routes, Route } from 'react-router'

// Layouts
import MainLayout from '../layouts/MainLayout'
import AuthLayout from '../layouts/AuthLayout'
import AccountLayout from '../layouts/AccountLayout'

// Storefront Pages
import Home from '../pages/Home'
import Shop from '../pages/Shop'
import ProductDetails from '../pages/ProductDetails'
import Cart from '../pages/Cart'
import Wishlist from '../pages/Wishlist'
import Checkout from '../pages/Checkout'

// Information Pages
import About from '../pages/About'
import Contact from '../pages/Contact'
import FAQ from '../pages/FAQ'
import PolicyPage from '../pages/PolicyPage'

// Authentication Pages
import Login from '../pages/Login'
import Register from '../pages/Register'
import ForgotPassword from '../pages/ForgotPassword'

// Account Pages
import AccountOverview from '../pages/account/AccountOverview'
import AccountProfile from '../pages/account/AccountProfile'
import AccountOrders from '../pages/account/AccountOrders'


import OrderDetails from '../pages/account/OrderDetails'

import BouquetBuilder from '../pages/BouquetBuilder'

import CustomOrder from '../pages/CustomOrder'


function AppRoutes() {
    return (
        <Routes>

            {/* Customer Storefront */}
            <Route path="/" element={<MainLayout />}>

                <Route index element={<Home />} />

                <Route path="shop" element={<Shop />} />

                <Route
                    path="products/:slug"
                    element={<ProductDetails />}
                />

                <Route path="cart" element={<Cart />} />

                <Route
                    path="checkout"
                    element={<Checkout />}
                />

                <Route
                    path="wishlist"
                    element={<Wishlist />}
                />

                <Route path="about" element={<About />} />

                <Route path="contact" element={<Contact />} />

                <Route path="faq" element={<FAQ />} />

                <Route
                    path="policies/:policySlug"
                    element={<PolicyPage />}
                />

                <Route
                    path="bouquet-builder"
                    element={<BouquetBuilder />}
                />

                <Route
                    path="custom-order"
                    element={<CustomOrder />}
                />

                {/* Customer Account Preview */}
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

                {/* Authentication Routes */}
                <Route element={<AuthLayout />}>

                    <Route path="login" element={<Login />} />

                    <Route
                        path="register"
                        element={<Register />}
                    />

                    <Route
                        path="forgot-password"
                        element={<ForgotPassword />}
                    />

                </Route>
            </Route>

        </Routes>
    )
}

export default AppRoutes