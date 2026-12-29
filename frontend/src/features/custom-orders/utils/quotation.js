import {
    flowerOptions,
    flowerColors,
    wrappingOptions,
    ribbonOptions,
    bouquetConfig,
} from '../../bouquet/data/bouquetOptions'

import {
    calculateBouquetPrice,
    getFlowerCount,
} from '../../bouquet/utils/calculateBouquetPrice'

import {
    quotationConfig,
} from '../constants/quotationConfig'

// Validate Bouquet Design
export function normalizeBouquetDesign(design) {
    if (!design || typeof design !== 'object') {
        return null
    }

    const quantities = {}

    for (const flower of flowerOptions) {
        const quantity = design.quantities?.[flower.id]

        if (
            !Number.isInteger(quantity) ||
            quantity < 0
        ) {
            return null
        }

        quantities[flower.id] = quantity
    }

    const flowerCount = getFlowerCount(quantities)

    if (
        flowerCount < bouquetConfig.minFlowers ||
        flowerCount > bouquetConfig.maxFlowers
    ) {
        return null
    }

    const flowerColor = flowerColors.find(
        item => item.hex === design.flowerColor?.hex
    )

    const wrapping = wrappingOptions.find(
        item => item.hex === design.wrapping?.hex
    )

    const ribbon = ribbonOptions.find(
        item => item.hex === design.ribbon?.hex
    )

    if (!flowerColor || !wrapping || !ribbon) {
        return null
    }

    return {
        quantities,
        flowerColor,
        wrapping,
        ribbon,

        giftMessage:
            typeof design.giftMessage === 'string'
                ? design.giftMessage.trim().slice(0, 100)
                : '',

        estimatedPrice: calculateBouquetPrice(quantities),
    }
}

// Calculate Advance
export function calculateAdvance(
    total,
    percentage = quotationConfig.defaultAdvancePercentage
) {
    if (
        !Number.isFinite(total) ||
        total < 0 ||
        !Number.isFinite(percentage) ||
        percentage < 0 ||
        percentage > 100
    ) {
        return null
    }

    const totalCents = Math.round(total * 100)

    const advanceCents = Math.round(
        totalCents * percentage / 100
    )

    return {
        advance: advanceCents / 100,
        balance: (totalCents - advanceCents) / 100,
        percentage,
    }
}