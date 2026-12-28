import { Routes, Route } from 'react-router'
import ProductDetails from '../pages/ProductDetails'

import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import Shop from '../pages/Shop'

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


            </Route>

        </Routes>
    )
}

export default AppRoutes