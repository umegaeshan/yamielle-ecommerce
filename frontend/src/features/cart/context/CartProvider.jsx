import { useEffect, useState } from 'react'

import { CartContext } from './CartContext'
import { products } from '../../products/data/products'

import {
    normalizePersonalization,
    getCartLineId,
} from '../../products/utils/personalization'

const STORAGE_KEY = 'yamielle-cart-v1'

function getProductQuantity(items, productId) {
    return items.reduce(
        (total, item) =>
            item.productId === productId
                ? total + item.quantity
                : total,
        0
    )
}

function loadCart() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || '[]'
        )

        if (!Array.isArray(saved)) {
            return []
        }

        const restored = []

        for (const item of saved) {
            const product = products.find(
                p => p.id === item?.productId
            )

            if (
                !product ||
                !Number.isInteger(item.quantity) ||
                item.quantity <= 0
            ) {
                continue
            }

            const personalization =
                normalizePersonalization(
                    product,
                    item.personalization
                )

            const lineId = getCartLineId(
                product.id,
                personalization
            )

            const remaining = Math.max(
                0,
                product.stock -
                    getProductQuantity(restored, product.id)
            )

            const quantity = Math.min(
                item.quantity,
                remaining
            )

            if (quantity <= 0) {
                continue
            }

            const existing = restored.find(
                line => line.lineId === lineId
            )

            if (existing) {
                existing.quantity += quantity
            } else {
                restored.push({
                    lineId,
                    productId: product.id,
                    quantity,
                    personalization,
                })
            }
        }

        return restored

    } catch {
        return []
    }
}

function CartProvider({ children }) {

    const [cart, setCart] = useState(loadCart)

    useEffect(() => {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(cart)
            )
        } catch {
            console.warn('Unable to save cart locally')
        }
    }, [cart])

    function addToCart(
        productId,
        quantity = 1,
        options = {}
    ) {
        const product = products.find(
            item => item.id === productId
        )

        if (
            !product ||
            product.stock <= 0 ||
            !Number.isInteger(quantity) ||
            quantity <= 0
        ) {
            return
        }

        const personalization =
            normalizePersonalization(product, options)

        const lineId = getCartLineId(
            productId,
            personalization
        )

        setCart(previous => {
            const remaining = Math.max(
                0,
                product.stock -
                    getProductQuantity(previous, productId)
            )

            const quantityToAdd = Math.min(
                quantity,
                remaining
            )

            if (quantityToAdd <= 0) {
                return previous
            }

            const existing = previous.find(
                item => item.lineId === lineId
            )

            if (existing) {
                return previous.map(item =>
                    item.lineId === lineId
                        ? {
                            ...item,
                            quantity:
                                item.quantity + quantityToAdd,
                        }
                        : item
                )
            }

            return [
                ...previous,
                {
                    lineId,
                    productId,
                    quantity: quantityToAdd,
                    personalization,
                },
            ]
        })
    }

    function removeFromCart(lineId) {
        setCart(previous =>
            previous.filter(
                item => item.lineId !== lineId
            )
        )
    }

    function updateQuantity(lineId, quantity) {
        if (!Number.isInteger(quantity)) {
            return
        }

        setCart(previous => {
            const line = previous.find(
                item => item.lineId === lineId
            )

            if (!line) {
                return previous
            }

            const product = products.find(
                item => item.id === line.productId
            )

            if (!product || product.stock <= 0) {
                return previous
            }

            const otherQuantity =
                getProductQuantity(
                    previous,
                    line.productId
                ) - line.quantity

            const maxQuantity =
                product.stock - otherQuantity

            if (maxQuantity < 1) {
                return previous
            }

            const validQuantity = Math.max(
                1,
                Math.min(quantity, maxQuantity)
            )

            return previous.map(item =>
                item.lineId === lineId
                    ? {
                        ...item,
                        quantity: validQuantity,
                    }
                    : item
            )
        })
    }

    const cartItems = cart
        .map(item => {
            const product = products.find(
                p => p.id === item.productId
            )

            if (!product) {
                return null
            }

            const otherQuantity =
                getProductQuantity(
                    cart,
                    item.productId
                ) - item.quantity

            return {
                ...item,
                product,
                maxQuantity: product.stock - otherQuantity,
            }
        })
        .filter(Boolean)

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    )

    const subtotal = cartItems.reduce(
        (total, item) =>
            total + item.product.price * item.quantity,
        0
    )

    return (
        <CartContext.Provider
            value={{
                cartItems,
                cartCount,
                subtotal,
                addToCart,
                removeFromCart,
                updateQuantity,
            }}
        >
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider