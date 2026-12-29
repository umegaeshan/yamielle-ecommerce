export const faqItems = [
    {
        question: 'Can I personalize my order?',
        answer:
            'Selected products support flower colors, ribbon colors and personalized gift messages.',
    },
    {
        question: 'How can I save my favourite products?',
        answer:
            'Select the heart icon on a product to add it to your wishlist.',
    },
    {
        question: 'Can I order multiple quantities?',
        answer:
            'You can select quantities according to the available stock shown on the product page.',
    },
    {
        question: 'What are the delivery charges?',
        answer:
            'Delivery rates and service areas will be confirmed before the store launches.',
    },
    {
        question: 'Can I request a custom order?',
        answer:
            'A custom order inquiry form is available for preview on the Contact page. Inquiry submission will be enabled before launch.',
    },
]

export const storePolicies = {
    shipping: {
        title: 'Shipping Policy',
        description: 'Delivery and order fulfillment information.',
        sections: [
            {
                title: 'Delivery Areas',
                content:
                    'Service areas will be confirmed before the store launches.',
            },
            {
                title: 'Delivery Charges',
                content:
                    'Delivery charges and calculation methods are to be confirmed.',
            },
            {
                title: 'Processing and Delivery Times',
                content:
                    'Processing times for ready-made and personalized products are to be confirmed.',
            },
        ],
    },

    returns: {
        title: 'Returns Policy',
        description: 'Returns, cancellations and replacement information.',
        sections: [
            {
                title: 'Returns and Replacements',
                content:
                    'The eligibility conditions and request process will be finalized before launch.',
            },
            {
                title: 'Personalized Products',
                content:
                    'The applicable conditions for personalized orders are to be confirmed.',
            },
            {
                title: 'Order Cancellations',
                content:
                    'Order cancellation procedures will be published before orders are accepted.',
            },
        ],
    },

    privacy: {
        title: 'Privacy Policy',
        description: 'Information about data handling and privacy.',
        sections: [
            {
                title: 'Browser Storage',
                content:
                    'The current development version stores cart and wishlist information locally in your browser.',
            },
            {
                title: 'Contact Form',
                content:
                    'The current contact form provides an inquiry preview without sending the message to a server.',
            },
            {
                title: 'Production Data Handling',
                content:
                    'Data collection, retention, security and customer privacy practices will be finalized before launch.',
            },
        ],
    },
}

export const policyLinks = [
    { name: 'FAQs', path: '/faq' },
    { name: 'Shipping Policy', path: '/policies/shipping' },
    { name: 'Returns Policy', path: '/policies/returns' },
    { name: 'Privacy Policy', path: '/policies/privacy' },
]