import { Routes, Route } from 'react-router'
import ProductDetails from '../pages/ProductDetails'
import Cart from '../pages/Cart'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import Shop from '../pages/Shop'
import Wishlist from '../pages/Wishlist'
import About from '../pages/About'
import Contact from '../pages/Contact'
import FAQ from '../pages/FAQ'
import PolicyPage from '../pages/PolicyPage'

function AppRoutes() {
    return (
        <Routes>

            <Route path="/" element={<MainLayout />}>

                <Route index element={<Home />} />

                <Route path="shop" element={<Shop />} />

                <Route
                    path="products/:slug"
                    element={<ProductDetails />}
                />
                <Route path="cart" element={<Cart />} />

                <Route path="wishlist" element={<Wishlist />} />

                <Route path="about" element={<About />} />

                <Route path="contact" element={<Contact />} />

                <Route path="faq" element={<FAQ />} />

                <Route
                    path="policies/:policySlug"
                    element={<PolicyPage />}
                />


            </Route>

        </Routes>
    )
}

export default AppRoutes