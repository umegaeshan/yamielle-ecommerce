const demoOrders = [
    {
        id: 'YML-DEMO-001',
        createdAt: '29 Dec 2026',
        status: 'preparing',

        deliveryMethod: 'courier',
        deliveryLabel: 'Courier Delivery',

        paymentMethod: 'Cash on Delivery',
        paymentStatus: 'Unpaid',

        deliveryFee: 350,

        items: [
            {
                id: 'demo-item-1',
                name: 'Blush Lily Bouquet',
                price: 2450,
                quantity: 1,

                personalization: {
                    flowerColor: 'Pink',
                    ribbonColor: 'Burgundy',
                    giftMessage: 'Made especially for you!',
                },
            },
        ],
    },

    {
        id: 'YML-DEMO-002',
        createdAt: '28 Dec 2026',
        status: 'ready_for_pickup',

        deliveryMethod: 'pickup',
        deliveryLabel: 'Store Pickup',

        paymentMethod: 'Bank Transfer',
        paymentStatus: 'Pending',

        deliveryFee: 0,

        items: [
            {
                id: 'demo-item-2',
                name: 'Handmade Gift Charm',
                price: 850,
                quantity: 2,

                personalization: {
                    ribbonColor: 'Pink',
                },
            },
        ],
    },
]

export const previewOrders = import.meta.env.DEV
    ? demoOrders
    : []

export function getOrderSubtotal(order) {
    return order.items.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    )
}

export function getOrderTotal(order) {
    return getOrderSubtotal(order) + order.deliveryFee
}