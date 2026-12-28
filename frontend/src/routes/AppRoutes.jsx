import { Routes, Route } from 'react-router'
import ProductDetails from '../pages/ProductDetails'
import Cart from '../pages/Cart'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import Shop from '../pages/Shop'
import Wishlist from '../pages/Wishlist'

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


            </Route>

        </Routes>
    )
}

export default AppRoutes