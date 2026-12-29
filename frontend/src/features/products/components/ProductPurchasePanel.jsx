import { useState } from 'react'
import { Link } from 'react-router'
import { ShoppingBag } from 'lucide-react'

import Button from '../../../components/ui/Button'
import QuantitySelector from '../../../components/ui/QuantitySelector'
import { useCart } from '../../cart/context/CartContext'
import ProductPersonalization from './ProductPersonalization'

function ProductPurchasePanel({ product }) {
    const { cartItems, addToCart } = useCart()

    const [quantity, setQuantity] = useState(1)

    const [personalization, setPersonalization] = useState({
        flowerColor: '',
        ribbonColor: '',
        giftMessage: '',
    })

    function updatePersonalization(field, value) {
        setPersonalization(previous => ({
            ...previous,
            [field]: value,
        }))
    }

    const quantityInCart = cartItems.reduce(
        (total, item) =>
            item.product.id === product.id
                ? total + item.quantity
                : total,
        0
    )

    const availableStock = Math.max(
        0,
        product.stock - quantityInCart
    )

    const selectedQuantity = Math.min(
        quantity,
        availableStock
    )

    function handleAddToCart() {
        if (selectedQuantity <= 0) {
            return
        }

        addToCart(
            product.id,
            selectedQuantity,
            personalization
        )

        setQuantity(1)
    }

    return (
         <div className="mt-8 space-y-5">

        {/* Personalization */}
        <ProductPersonalization
            product={product}
            value={personalization}
            onChange={updatePersonalization}
        />

        {/* Quantity Selector */}
        {availableStock > 0 && (

            <div>

                <p className="mb-3 text-sm font-medium">
                    Quantity
                </p>

                <QuantitySelector
                    value={selectedQuantity}
                    max={availableStock}
                    onChange={setQuantity}
                />

                <p className="mt-2 text-xs text-brand-muted">
                    {availableStock} available to add
                </p>

            </div>

        )}


            <Button
                onClick={handleAddToCart}
                disabled={availableStock === 0}
                className="flex w-full items-center
          justify-center gap-3"
            >

                <ShoppingBag size={20} />

                {product.stock === 0
                    ? 'Out of Stock'
                    : availableStock === 0
                        ? 'Stock Limit Reached'
                        : 'Add to Cart'}

            </Button>

            {quantityInCart > 0 && (

                <div className="rounded-lg bg-brand-blush/40 p-4">

                    <p className="text-sm text-brand-burgundy">
                        {quantityInCart} item(s) already in your cart.
                    </p>

                    <Link
                        to="/cart"
                        className="mt-2 inline-block
              text-sm text-brand-burgundy underline"
                    >
                        View Cart
                    </Link>

                </div>

            )}

        </div>
    )
}

export default ProductPurchasePanel