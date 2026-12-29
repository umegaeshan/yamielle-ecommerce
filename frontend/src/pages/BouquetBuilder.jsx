import { useState } from 'react'

import {
    Plus,
    Minus,
    RotateCcw,
    Flower2,
} from 'lucide-react'

import BouquetPreview from '../features/bouquet/components/BouquetPreview'

import { Link } from 'react-router'

import {
    flowerOptions,
    flowerColors,
    wrappingOptions,
    ribbonOptions,
    bouquetConfig,
} from '../features/bouquet/data/bouquetOptions'

import {
    calculateBouquetPrice,
    getFlowerCount,
} from '../features/bouquet/utils/calculateBouquetPrice'

import { formatPrice } from '../utils/formatPrice'

import { useToast } from '../context/toast/ToastContext'

const initialQuantities = {
    rose: 3,
    tulip: 2,
    daisy: 1,
}

const { notify } = useToast()

// Reusable Color Picker
function ColorPicker({
    label,
    options,
    selected,
    onChange,
}) {
    return (
        <fieldset>

            <legend className="font-medium text-brand-ink">
                {label}
            </legend>

            <div className="mt-3 flex flex-wrap gap-3">

                {options.map(option => (
                    <button
                        key={option.name}
                        type="button"
                        title={option.name}
                        aria-label={`${label}: ${option.name}`}
                        aria-pressed={selected.hex === option.hex}
                        onClick={() => onChange(option)}
                        style={{
                            backgroundColor: option.hex,
                        }}
                        className={`h-10 w-10 cursor-pointer
                            rounded-full border transition-all ${selected.hex === option.hex
                                ? 'scale-110 border-brand-burgundy ring-2 ring-brand-burgundy ring-offset-2'
                                : 'border-brand-blush hover:scale-110'
                            }`}
                    />
                ))}

            </div>

            <p className="mt-3 text-xs text-brand-muted">
                Selected: {selected.name}
            </p>

        </fieldset>
    )
}

function BouquetBuilder() {
    const [quantities, setQuantities] = useState(
        initialQuantities
    )

    const [flowerColor, setFlowerColor] = useState(
        flowerColors[0]
    )

    const [wrapping, setWrapping] = useState(
        wrappingOptions[0]
    )

    const [ribbon, setRibbon] = useState(
        ribbonOptions[0]
    )

    const [giftMessage, setGiftMessage] = useState('')

    const [reviewed, setReviewed] = useState(false)

    const flowerCount = getFlowerCount(quantities)

    const total = calculateBouquetPrice(quantities)

    const validDesign =
        flowerCount >= bouquetConfig.minFlowers &&
        flowerCount <= bouquetConfig.maxFlowers

    // Change flower quantity
    function updateQuantity(id, change) {
        setQuantities(previous => {
            const currentCount = getFlowerCount(previous)

            if (
                change > 0 &&
                currentCount >= bouquetConfig.maxFlowers
            ) {
                return previous
            }

            return {
                ...previous,
                [id]: Math.max(
                    0,
                    previous[id] + change
                ),
            }
        })

        setReviewed(false)
    }

    // Reset design
    function resetDesign() {
        setQuantities(initialQuantities)
        setFlowerColor(flowerColors[0])
        setWrapping(wrappingOptions[0])
        setRibbon(ribbonOptions[0])
        setGiftMessage('')
        setReviewed(false)
    }

    return (
        <main className="mx-auto max-w-7xl px-6 py-12">

            {/* Page Heading */}
            <div className="mb-12 text-center">

                <Flower2
                    size={28}
                    className="mx-auto text-brand-burgundy"
                />

                <h1
                    className="mt-5 font-display text-4xl
                        text-brand-burgundy sm:text-6xl"
                >
                    Create Your Own Bouquet
                </h1>

                <p
                    className="mx-auto mt-4 max-w-xl
                        text-brand-muted"
                >
                    Choose your favourite handmade flowers,
                    colours and finishing touches.
                </p>

            </div>

            <div
                className="grid items-start gap-10
                    lg:grid-cols-[1fr_1fr]"
            >

                {/* Live Preview */}
                <div className="lg:sticky lg:top-28">

                    <BouquetPreview
                        quantities={quantities}
                        flowerColor={flowerColor.hex}
                        wrappingColor={wrapping.hex}
                        ribbonColor={ribbon.hex}
                    />

                    <p
                        className="mt-4 text-center
                            text-xs text-brand-muted"
                    >
                        Illustrated preview. Actual handmade
                        appearance may vary.
                    </p>

                    <button
                        type="button"
                        onClick={resetDesign}
                        className="mx-auto mt-5 flex
                            cursor-pointer items-center
                            gap-2 text-sm text-brand-burgundy"
                    >
                        <RotateCcw size={16} />

                        Reset Design
                    </button>

                </div>

                {/* Customization Panel */}
                <div className="space-y-6">

                    {/* Flowers */}
                    <section
                        className="rounded-card bg-white
                            p-6 shadow-soft"
                    >

                        <h2
                            className="font-display text-2xl
                                text-brand-burgundy"
                        >
                            Choose Your Flowers
                        </h2>

                        <p className="mt-2 text-sm text-brand-muted">
                            {flowerCount} / {bouquetConfig.maxFlowers}
                            {' '}flowers selected
                        </p>

                        <div className="mt-6 space-y-4">

                            {flowerOptions.map(flower => (
                                <div
                                    key={flower.id}
                                    className="flex flex-wrap
                                        items-center justify-between
                                        gap-4 rounded-xl
                                        border border-brand-blush p-4"
                                >

                                    <div>

                                        <p className="font-medium">
                                            {flower.name}
                                        </p>

                                        <p
                                            className="mt-1 text-sm
                                                text-brand-muted"
                                        >
                                            {formatPrice(flower.price)}
                                            {' '}per stem
                                        </p>

                                    </div>

                                    <div
                                        className="flex items-center
                                            gap-4 rounded-full
                                            border border-brand-blush
                                            px-3 py-2"
                                    >

                                        <button
                                            type="button"
                                            aria-label={`Remove ${flower.name}`}
                                            disabled={
                                                quantities[flower.id] === 0
                                            }
                                            onClick={() =>
                                                updateQuantity(
                                                    flower.id,
                                                    -1
                                                )
                                            }
                                            className="cursor-pointer
                                                text-brand-burgundy
                                                disabled:opacity-30"
                                        >
                                            <Minus size={17} />
                                        </button>

                                        <span>
                                            {quantities[flower.id]}
                                        </span>

                                        <button
                                            type="button"
                                            aria-label={`Add ${flower.name}`}
                                            disabled={
                                                flowerCount >=
                                                bouquetConfig.maxFlowers
                                            }
                                            onClick={() =>
                                                updateQuantity(
                                                    flower.id,
                                                    1
                                                )
                                            }
                                            className="cursor-pointer
                                                text-brand-burgundy
                                                disabled:opacity-30"
                                        >
                                            <Plus size={17} />
                                        </button>

                                    </div>

                                </div>
                            ))}

                        </div>

                    </section>

                    {/* Color and Styling */}
                    <section
                        className="space-y-7 rounded-card
                            bg-white p-6 shadow-soft"
                    >

                        <h2
                            className="font-display text-2xl
                                text-brand-burgundy"
                        >
                            Style Your Bouquet
                        </h2>

                        <ColorPicker
                            label="Rose and Tulip Colour"
                            options={flowerColors}
                            selected={flowerColor}
                            onChange={option => {
                                setFlowerColor(option)
                                setReviewed(false)
                            }}
                        />

                        <ColorPicker
                            label="Wrapping Colour"
                            options={wrappingOptions}
                            selected={wrapping}
                            onChange={option => {
                                setWrapping(option)
                                setReviewed(false)
                            }}
                        />

                        <ColorPicker
                            label="Ribbon Colour"
                            options={ribbonOptions}
                            selected={ribbon}
                            onChange={option => {
                                setRibbon(option)
                                setReviewed(false)
                            }}
                        />

                    </section>

                    {/* Gift Message */}
                    <section
                        className="rounded-card bg-white
                            p-6 shadow-soft"
                    >

                        <label
                            htmlFor="gift-message"
                            className="font-display text-2xl
                                text-brand-burgundy"
                        >
                            Gift Message
                        </label>

                        <textarea
                            id="gift-message"
                            value={giftMessage}
                            maxLength={100}
                            rows={4}
                            onChange={event => {
                                setGiftMessage(event.target.value)
                                setReviewed(false)
                            }}
                            placeholder="Write something special..."
                            className="mt-5 w-full rounded-xl
                                border border-brand-blush
                                p-4 outline-none
                                focus:border-brand-burgundy"
                        />

                        <p className="mt-2 text-right text-xs text-brand-muted">
                            {giftMessage.length}/100
                        </p>

                    </section>

                    {/* Price Summary */}
                    <section
                        className="rounded-card bg-white
                            p-6 shadow-soft"
                    >

                        <h2
                            className="font-display text-2xl
                                text-brand-burgundy"
                        >
                            Your Bouquet
                        </h2>

                        <div className="mt-5 space-y-3 text-sm">

                            {flowerOptions
                                .filter(flower =>
                                    quantities[flower.id] > 0
                                )
                                .map(flower => (
                                    <div
                                        key={flower.id}
                                        className="flex justify-between"
                                    >

                                        <span>
                                            {flower.name} × {
                                                quantities[flower.id]
                                            }
                                        </span>

                                        <span>
                                            {formatPrice(
                                                flower.price *
                                                quantities[flower.id]
                                            )}
                                        </span>

                                    </div>
                                ))}

                            <div className="flex justify-between">
                                <span>Wrapping</span>
                                <span>
                                    {formatPrice(
                                        bouquetConfig.wrappingPrice
                                    )}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Ribbon</span>
                                <span>
                                    {formatPrice(
                                        bouquetConfig.ribbonPrice
                                    )}
                                </span>
                            </div>

                        </div>

                        <div
                            className="mt-6 flex justify-between
                                border-t border-brand-blush pt-5
                                font-semibold text-brand-burgundy"
                        >

                            <span>Estimated Price</span>

                            <span>{formatPrice(total)}</span>

                        </div>

                        <p className="mt-3 text-xs text-brand-muted">
                            Preview pricing only. Final price
                            and availability require confirmation.
                        </p>

                        {!validDesign && (
                            <p className="mt-4 text-sm text-red-700">
                                Please select at least {
                                    bouquetConfig.minFlowers
                                } flowers.
                            </p>
                        )}

                        <button
                            type="button"
                            disabled={!validDesign}
                            onClick={() => {
                                setReviewed(true)

                                notify(
                                    'Your bouquet design is ready to review!',
                                    'success'
                                )
                            }}
                            className="mt-6 w-full cursor-pointer
                                rounded-button bg-brand-burgundy
                                px-6 py-4 font-medium text-white
                                hover:bg-brand-burgundy-dark
                                disabled:cursor-not-allowed
                                disabled:opacity-40"
                        >
                            Review My Bouquet
                        </button>

                        {reviewed && (
                            <div
                                role="status"
                                className="mt-5 rounded-lg
                                    bg-brand-blush/30 p-4
                                    text-sm text-brand-burgundy"
                            >

                                <p className="font-medium">
                                    Your bouquet design is ready to review.
                                </p>

                                <div className="mt-3 space-y-1">

                                    <p>Flowers: {flowerCount}</p>

                                    <p>
                                        Wrapping: {wrapping.name}
                                    </p>

                                    <p>
                                        Ribbon: {ribbon.name}
                                    </p>

                                    {giftMessage && (
                                        <p className="break-words">
                                            Message: {giftMessage}
                                        </p>
                                    )}

                                </div>

                                <p className="mt-3">
                                    No order has been placed.
                                </p>

                                <Link
                                    to="/custom-order"
                                    state={{
                                        bouquet: {
                                            quantities,
                                            flowerColor,
                                            wrapping,
                                            ribbon,
                                            giftMessage,
                                        },
                                    }}
                                    className="mt-5 block rounded-button
                                    bg-brand-burgundy px-6 py-3
                                    text-center font-medium text-white
                                    hover:bg-brand-burgundy-dark"
                                >
                                    Continue to Quotation
                                </Link>

                            </div>
                        )}

                    </section>

                </div>

            </div>

        </main>
    )
}

export default BouquetBuilder