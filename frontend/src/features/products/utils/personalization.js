export function normalizePersonalization(product, values = {}) {
    const config = product.personalization || {}

    return {
        flowerColor: config.flowerColors?.includes(
            values?.flowerColor
        )
            ? values.flowerColor
            : '',

        ribbonColor: config.ribbonColors?.includes(
            values?.ribbonColor
        )
            ? values.ribbonColor
            : '',

        giftMessage:
            config.giftMessage &&
            typeof values?.giftMessage === 'string'
                ? values.giftMessage.trim().slice(0, 100)
                : '',
    }
}

export function getCartLineId(productId, personalization) {
    return JSON.stringify([
        productId,
        personalization.flowerColor,
        personalization.ribbonColor,
        personalization.giftMessage,
    ])
}