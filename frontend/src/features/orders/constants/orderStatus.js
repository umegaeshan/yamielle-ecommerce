export const orderStatuses = {
    pending: {
        label: 'Pending',
        description: 'Waiting for order confirmation.',
        color: 'bg-amber-100 text-amber-800',
    },

    confirmed: {
        label: 'Confirmed',
        description: 'Your order has been accepted.',
        color: 'bg-blue-100 text-blue-800',
    },

    preparing: {
        label: 'Preparing',
        description: 'Your handmade items are being prepared.',
        color: 'bg-purple-100 text-purple-800',
    },

    shipped: {
        label: 'Shipped',
        description: 'Your package is on its way.',
        color: 'bg-indigo-100 text-indigo-800',
    },

    delivered: {
        label: 'Delivered',
        description: 'Your order has been delivered.',
        color: 'bg-green-100 text-green-800',
    },

    ready_for_pickup: {
        label: 'Ready for Pickup',
        description: 'Your order is ready to be collected.',
        color: 'bg-blue-100 text-blue-800',
    },

    collected: {
        label: 'Collected',
        description: 'Your order has been collected.',
        color: 'bg-green-100 text-green-800',
    },

    cancelled: {
        label: 'Cancelled',
        description: 'This order has been cancelled.',
        color: 'bg-red-100 text-red-800',
    },
}

export function getOrderSteps(deliveryMethod) {
    if (deliveryMethod === 'pickup') {
        return [
            'pending',
            'confirmed',
            'preparing',
            'ready_for_pickup',
            'collected',
        ]
    }

    return [
        'pending',
        'confirmed',
        'preparing',
        'shipped',
        'delivered',
    ]
}