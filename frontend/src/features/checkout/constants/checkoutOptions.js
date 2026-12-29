export const deliveryOptions = [
    {
        id: 'courier',
        name: 'Courier Delivery',
        description: 'Islandwide courier delivery.',
        requiresAddress: true,
    },
    {
        id: 'local',
        name: 'Local Delivery',
        description: 'Delivery within available local areas.',
        requiresAddress: true,
    },
    {
        id: 'pickup',
        name: 'Store Pickup',
        description: 'Collect your order from our pickup location.',
        requiresAddress: false,
    },
]

export const paymentOptions = [
    {
        id: 'cod',
        name: 'Cash on Delivery',
        description: 'Pay when your order is delivered.',
        deliveryMethods: ['courier', 'local'],
    },
    {
        id: 'bank-transfer',
        name: 'Bank Transfer',
        description: 'Pay directly through a bank transfer.',
        deliveryMethods: ['courier', 'local', 'pickup'],
    },
    {
        id: 'payhere',
        name: 'Pay Online with PayHere',
        description: 'Secure online payment.',
        deliveryMethods: ['courier', 'local', 'pickup'],
    },
]