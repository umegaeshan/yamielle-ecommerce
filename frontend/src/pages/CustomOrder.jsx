import { useState } from 'react'
import { Link, useLocation } from 'react-router'

import {
    Flower2,
    FileText,
    CheckCircle2,
} from 'lucide-react'

import BouquetPreview from '../features/bouquet/components/BouquetPreview'

import { flowerOptions } from '../features/bouquet/data/bouquetOptions'

import {
    normalizeBouquetDesign,
    calculateAdvance,
} from '../features/custom-orders/utils/quotation'

import {
    quotationConfig,
    customOrderTypes,
} from '../features/custom-orders/constants/quotationConfig'

import { formatPrice } from '../utils/formatPrice'

const inputClass = `
    mt-2 w-full rounded-lg border
    border-brand-blush bg-white px-4 py-3
    text-sm text-brand-ink outline-none
    focus:border-brand-burgundy
    focus:ring-2 focus:ring-brand-blush
`

function OrderField({
    label,
    name,
    type = 'text',
    ...props
}) {
    return (
        <label className="block">

            <span className="text-sm font-medium">
                {label}
            </span>

            <input
                name={name}
                type={type}
                className={inputClass}
                {...props}
            />

        </label>
    )
}

function CustomOrder() {
    const location = useLocation()

    const bouquet = normalizeBouquetDesign(
        location.state?.bouquet
    )

    const [review, setReview] = useState(null)

    const advanceEstimate = bouquet
        ? calculateAdvance(bouquet.estimatedPrice)
        : null

    const [minDate] = useState(() => {
        const today = new Date()

        return [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, '0'),
            String(today.getDate()).padStart(2, '0'),
        ].join('-')
    })

    function handleSubmit(event) {
        event.preventDefault()

        const data = new FormData(event.currentTarget)

        setReview({
            fullName: data.get('fullName').trim(),
            email: data.get('email').trim(),
            phone: data.get('phone').trim(),

            orderType: bouquet
                ? 'Custom Bouquet'
                : data.get('orderType'),

            occasion: data.get('occasion').trim(),

            preferredDate: data.get('preferredDate'),

            budget: data.get('budget')
                ? Number(data.get('budget'))
                : null,

            description: data.get('description').trim(),
        })
    }

    return (
        <main className="mx-auto max-w-7xl px-6 py-12">

            {/* Page Heading */}
            <div className="mb-10 text-center">

                <Flower2
                    size={30}
                    className="mx-auto text-brand-burgundy"
                />

                <h1
                    className="mt-5 font-display text-4xl
                        text-brand-burgundy sm:text-5xl"
                >
                    Request a Custom Order
                </h1>

                <p
                    className="mx-auto mt-4 max-w-xl
                        text-brand-muted"
                >
                    Tell us about your special creation.
                    A quotation will be required before
                    production can begin.
                </p>

            </div>

            <div
                className="grid items-start gap-8
                    lg:grid-cols-[1.5fr_1fr]"
            >

                {/* Request Form */}
                <form
                    onSubmit={handleSubmit}
                    onChange={() => setReview(null)}
                    className="space-y-6"
                >

                    {/* Customer Details */}
                    <section
                        className="rounded-card bg-white
                            p-6 shadow-soft"
                    >

                        <h2
                            className="font-display text-2xl
                                text-brand-burgundy"
                        >
                            Contact Information
                        </h2>

                        <div className="mt-6 grid gap-5">

                            <OrderField
                                label="Full Name"
                                name="fullName"
                                autoComplete="name"
                                required
                            />

                            <OrderField
                                label="Email Address"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                            />

                            <OrderField
                                label="Phone Number"
                                name="phone"
                                type="tel"
                                autoComplete="tel"
                                required
                            />

                        </div>

                    </section>

                    {/* Order Requirements */}
                    <section
                        className="rounded-card bg-white
                            p-6 shadow-soft"
                    >

                        <h2
                            className="font-display text-2xl
                                text-brand-burgundy"
                        >
                            Order Requirements
                        </h2>

                        <div className="mt-6 space-y-5">

                            {bouquet ? (
                                <div
                                    className="rounded-lg
                                        bg-brand-blush/30 p-4"
                                >

                                    <p
                                        className="text-sm font-medium
                                            text-brand-burgundy"
                                    >
                                        Custom Bouquet Design Attached
                                    </p>

                                    <p
                                        className="mt-2 text-xs
                                            text-brand-muted"
                                    >
                                        Your flower selections and
                                        finishing touches are included.
                                    </p>

                                </div>
                            ) : (
                                <label className="block">

                                    <span className="text-sm font-medium">
                                        Order Type
                                    </span>

                                    <select
                                        name="orderType"
                                        className={inputClass}
                                        defaultValue=""
                                        required
                                    >

                                        <option value="" disabled>
                                            Select an order type
                                        </option>

                                        {customOrderTypes.map(type => (
                                            <option key={type} value={type}>
                                                {type}
                                            </option>
                                        ))}

                                    </select>

                                </label>
                            )}

                            <OrderField
                                label="Occasion (Optional)"
                                name="occasion"
                                placeholder="Birthday, anniversary..."
                            />

                            <div className="grid gap-5 sm:grid-cols-2">

                                <OrderField
                                    label="Preferred Date (Optional)"
                                    name="preferredDate"
                                    type="date"
                                    min={minDate}
                                />

                                <OrderField
                                    label="Budget in LKR (Optional)"
                                    name="budget"
                                    type="number"
                                    min={1}
                                    step={1}
                                    placeholder="5000"
                                />

                            </div>

                            <label className="block">

                                <span className="text-sm font-medium">
                                    Special Requirements
                                </span>

                                <textarea
                                    name="description"
                                    rows={5}
                                    maxLength={
                                        quotationConfig.maxDescriptionLength
                                    }
                                    placeholder="Describe your custom creation..."
                                    className={inputClass}
                                    required={!bouquet}
                                />

                            </label>

                        </div>

                    </section>

                    {/* Request Review Button */}
                    <button
                        type="submit"
                        className="w-full cursor-pointer
                            rounded-button bg-brand-burgundy
                            px-6 py-4 font-medium text-white
                            hover:bg-brand-burgundy-dark"
                    >
                        Review Quotation Request
                    </button>

                    {/* Preview Result */}
                    {review && (
                        <section
                            role="status"
                            className="rounded-card border
                                border-brand-blush bg-white p-6"
                        >

                            <div className="flex items-center gap-3">

                                <CheckCircle2
                                    size={24}
                                    className="text-brand-burgundy"
                                />

                                <h2
                                    className="font-display text-2xl
                                        text-brand-burgundy"
                                >
                                    Review Your Request
                                </h2>

                            </div>

                            <div
                                className="mt-5 space-y-2
                                    break-words text-sm text-brand-muted"
                            >

                                <p>Name: {review.fullName}</p>
                                <p>Email: {review.email}</p>
                                <p>Phone: {review.phone}</p>
                                <p>Order Type: {review.orderType}</p>

                                {review.occasion && (
                                    <p>Occasion: {review.occasion}</p>
                                )}

                                {review.preferredDate && (
                                    <p>
                                        Preferred Date: {
                                            review.preferredDate
                                        }
                                    </p>
                                )}

                                {review.budget && (
                                    <p>
                                        Budget: {
                                            formatPrice(review.budget)
                                        }
                                    </p>
                                )}

                                {review.description && (
                                    <p>
                                        Requirements: {
                                            review.description
                                        }
                                    </p>
                                )}

                            </div>

                            <p
                                className="mt-5 rounded-lg
                                    bg-brand-blush/30 p-4
                                    text-sm text-brand-burgundy"
                            >
                                Preview only. Your request has not
                                been sent to YAMIELLE.
                            </p>

                        </section>
                    )}

                </form>

                {/* Quotation Summary */}
                <aside
                    className="space-y-6 lg:sticky lg:top-28"
                >

                    <section
                        className="rounded-card bg-white
                            p-6 shadow-soft"
                    >

                        <div className="flex items-center gap-3">

                            <FileText
                                size={24}
                                className="text-brand-burgundy"
                            />

                            <h2
                                className="font-display text-2xl
                                    text-brand-burgundy"
                            >
                                Design Summary
                            </h2>

                        </div>

                        {bouquet ? (
                            <>

                                <div className="mt-6">

                                    <BouquetPreview
                                        quantities={bouquet.quantities}
                                        flowerColor={bouquet.flowerColor.hex}
                                        wrappingColor={bouquet.wrapping.hex}
                                        ribbonColor={bouquet.ribbon.hex}
                                    />

                                </div>

                                <div className="mt-5 space-y-3 text-sm">

                                    {flowerOptions
                                        .filter(flower =>
                                            bouquet.quantities[flower.id] > 0
                                        )
                                        .map(flower => (
                                            <div
                                                key={flower.id}
                                                className="flex justify-between"
                                            >

                                                <span>{flower.name}</span>

                                                <span>
                                                    × {
                                                        bouquet.quantities[flower.id]
                                                    }
                                                </span>

                                            </div>
                                        ))}

                                    <div className="border-t border-brand-blush pt-4">

                                        <p>
                                            Flower Colour: {
                                                bouquet.flowerColor.name
                                            }
                                        </p>

                                        <p className="mt-2">
                                            Wrapping: {
                                                bouquet.wrapping.name
                                            }
                                        </p>

                                        <p className="mt-2">
                                            Ribbon: {
                                                bouquet.ribbon.name
                                            }
                                        </p>

                                        {bouquet.giftMessage && (
                                            <p className="mt-2 break-words">
                                                Message: {
                                                    bouquet.giftMessage
                                                }
                                            </p>
                                        )}

                                    </div>

                                </div>

                                <div
                                    className="mt-6 space-y-4
                                        border-t border-brand-blush pt-5"
                                >

                                    <div
                                        className="flex justify-between
                                            font-semibold text-brand-burgundy"
                                    >
                                        <span>Builder Estimate</span>

                                        <span>
                                            {formatPrice(
                                                bouquet.estimatedPrice
                                            )}
                                        </span>
                                    </div>

                                    <div className="flex justify-between text-sm">

                                        <span>
                                            Illustrative Advance ({
                                                advanceEstimate.percentage
                                            }%)
                                        </span>

                                        <span>
                                            {formatPrice(
                                                advanceEstimate.advance
                                            )}
                                        </span>

                                    </div>

                                    <div className="flex justify-between text-sm">

                                        <span>Illustrative Balance</span>

                                        <span>
                                            {formatPrice(
                                                advanceEstimate.balance
                                            )}
                                        </span>

                                    </div>

                                </div>

                                <p
                                    className="mt-4 text-xs
                                        text-brand-muted"
                                >
                                    Final quotation, availability and
                                    advance payment require approval.
                                    Delivery charges are excluded.
                                </p>

                            </>
                        ) : (
                            <div className="mt-6">

                                <p className="text-sm text-brand-muted">
                                    Pricing will depend on your materials,
                                    customization and order requirements.
                                </p>

                                <Link
                                    to="/bouquet-builder"
                                    className="mt-5 inline-block
                                        text-sm text-brand-burgundy underline"
                                >
                                    Create a Bouquet Instead
                                </Link>

                            </div>
                        )}

                    </section>

                </aside>

            </div>

        </main>
    )
}

export default CustomOrder