import {
    flowerOptions,
    bouquetConfig,
} from '../data/bouquetOptions'

export function calculateBouquetPrice(quantities) {
    const flowerTotal = flowerOptions.reduce(
        (total, flower) =>
            total + flower.price * (quantities[flower.id] || 0),
        0
    )

    return (
        flowerTotal +
        bouquetConfig.wrappingPrice +
        bouquetConfig.ribbonPrice
    )
}

export function getFlowerCount(quantities) {
    return flowerOptions.reduce(
        (total, flower) =>
            total + (quantities[flower.id] || 0),
        0
    )
}