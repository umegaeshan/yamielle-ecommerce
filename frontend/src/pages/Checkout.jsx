import { useState } from 'react'
import { Link } from 'react-router'

import {
    ArrowLeft,
    ShoppingBag,
    CheckCircle2,
} from 'lucide-react'

import { useCart } from '../features/cart/context/CartContext'

import CheckoutOrderSummary from '../features/checkout/components/CheckoutOrderSummary'

import {
    deliveryOptions,
    paymentOptions,
} from '../features/checkout/constants/checkoutOptions'

const inputClass = `
    mt-2 w-full rounded-lg border
    border-brand-blush bg-white px-4 py-3
    text-sm text-brand-ink outline-none
    transition-colors
    focus:border-brand-burgundy
    focus:ring-2 focus:ring-brand-blush
`

// Reusable Checkout Field
function CheckoutField({
    label,
    name,
    type = 'text',
    ...props
}) {
    return (
        <label className="block">

            <span className="text-sm font-medium text-brand-ink">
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

// Reusable Selection Card
function SelectionCard({
    name,
    option,
    selected,
    onChange,
}) {
    return (
        <label
            className={`flex cursor-pointer items-start
                gap-3 rounded-xl border p-4
                transition-colors ${
                    selected
                        ? 'border-brand-burgundy bg-brand-blush/20'
                        : 'border-brand-blush bg-white'
                }`}
        >

            <input
                type="radio"
                name={name}
                value={option.id}
                checked={selected}
                onChange={() => onChange(option.id)}
                required
                className="mt-1 accent-brand-burgundy"
            />

            <div>

                <p className="font-medium text-brand-ink">
                    {option.name}
                </p>

                <p className="mt-1 text-sm text-brand-muted">
                    {option.description}
                </p>

            </div>

        </label>
    )
}

function Checkout() {
    const {
        cartItems,
        subtotal,
    } = useCart()

    const [deliveryMethod, setDeliveryMethod] = useState('courier')

    const [paymentMethod, setPaymentMethod] = useState('')

    const [review, setReview] = useState(null)

    const selectedDelivery = deliveryOptions.find(
        option => option.id === deliveryMethod
    )

    const requiresAddress = selectedDelivery?.requiresAddress

    const availablePayments = paymentOptions.filter(
        option => option.deliveryMethods.includes(deliveryMethod)
    )

    // Update delivery and validate payment selection
    function handleDeliveryChange(method) {
        setDeliveryMethod(method)

        const paymentStillAvailable = paymentOptions.some(
            option =>
                option.id === paymentMethod &&
                option.deliveryMethods.includes(method)
        )

        if (!paymentStillAvailable) {
            setPaymentMethod('')
        }

        setReview(null)
    }

    // Frontend Order Review
    function handleSubmit(event) {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)

        const selectedPayment = availablePayments.find(
            option => option.id === paymentMethod
        )

        if (!selectedPayment) {
            return
        }

        setReview({
            customer: formData.get('fullName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            address: requiresAddress
                ? [
                    formData.get('address'),
                    formData.get('city'),
                    formData.get('district'),
                ].filter(Boolean).join(', ')
                : 'Store Pickup',
            delivery: selectedDelivery.name,
            payment: selectedPayment.name,
        })
    }

    // Empty Cart Protection
    if (cartItems.length === 0) {
        return (
            <main
                className="flex min-h-[65vh] flex-col
                    items-center justify-center px-6 text-center"
            >

                <ShoppingBag
                    size={60}
                    strokeWidth={1}
                    className="text-brand-burgundy"
                />

                <h1
                    className="mt-6 font-display text-4xl
                        text-brand-burgundy"
                >
                    Your cart is empty
                </h1>

                <p className="mt-4 text-brand-muted">
                    Add something special before checking out.
                </p>

                <Link
                    to="/shop"
                    className="mt-8 rounded-button
                        bg-brand-burgundy px-8 py-3 text-white"
                >
                    Explore Collection
                </Link>

            </main>
        )
    }

    return (
        <main className="mx-auto max-w-7xl px-6 py-12">

            {/* Back to Cart */}
            <Link
                to="/cart"
                className="mb-8 inline-flex items-center
                    gap-2 text-sm text-brand-burgundy"
            >
                <ArrowLeft size={16} />
                Back to Cart
            </Link>

            {/* Page Heading */}
            <h1
                className="font-display text-4xl
                    text-brand-burgundy sm:text-5xl"
            >
                Checkout
            </h1>

            <p className="mt-3 text-brand-muted">
                Complete your details to prepare your order.
            </p>

            {/* Checkout Form */}
            <form
                onSubmit={handleSubmit}
                onChange={() => setReview(null)}
                className="mt-10 grid items-start
                    gap-8 lg:grid-cols-[1.5fr_1fr]"
            >

                <div className="space-y-6">

                    {/* Contact Information */}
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

                            <CheckoutField
                                label="Full Name"
                                name="fullName"
                                placeholder="Enter your full name"
                                autoComplete="name"
                                required
                            />

                            <CheckoutField
                                label="Email Address"
                                name="email"
                                type="email"
                                placeholder="you@example.com"
                                autoComplete="email"
                                required
                            />

                            <CheckoutField
                                label="Phone Number"
                                name="phone"
                                type="tel"
                                placeholder="07X XXX XXXX"
                                autoComplete="tel"
                                required
                            />

                        </div>

                    </section>

                    {/* Delivery Method */}
                    <section
                        className="rounded-card bg-white
                            p-6 shadow-soft"
                    >

                        <fieldset>

                            <legend
                                className="font-display text-2xl
                                    text-brand-burgundy"
                            >
                                Delivery Method
                            </legend>

                            <div className="mt-6 space-y-3">

                                {deliveryOptions.map(option => (
                                    <SelectionCard
                                        key={option.id}
                                        name="deliveryMethod"
                                        option={option}
                                        selected={
                                            deliveryMethod === option.id
                                        }
                                        onChange={handleDeliveryChange}
                                    />
                                ))}

                            </div>

                        </fieldset>

                    </section>

                    {/* Conditional Address Form */}
                    {requiresAddress && (
                        <section
                            className="rounded-card bg-white
                                p-6 shadow-soft"
                        >

                            <h2
                                className="font-display text-2xl
                                    text-brand-burgundy"
                            >
                                Delivery Address
                            </h2>

                            <div className="mt-6 grid gap-5">

                                <CheckoutField
                                    label="Street Address"
                                    name="address"
                                    placeholder="House number and street"
                                    autoComplete="street-address"
                                    required
                                />

                                <div className="grid gap-5 sm:grid-cols-2">

                                    <CheckoutField
                                        label="City"
                                        name="city"
                                        placeholder="Your city"
                                        autoComplete="address-level2"
                                        required
                                    />

                                    <CheckoutField
                                        label="District"
                                        name="district"
                                        placeholder="Your district"
                                        autoComplete="address-level1"
                                        required
                                    />

                                </div>

                                <CheckoutField
                                    label="Postal Code (Optional)"
                                    name="postalCode"
                                    autoComplete="postal-code"
                                />

                            </div>

                        </section>
                    )}

                    {/* Payment Method */}
                    <section
                        className="rounded-card bg-white
                            p-6 shadow-soft"
                    >

                        <fieldset>

                            <legend
                                className="font-display text-2xl
                                    text-brand-burgundy"
                            >
                                Payment Method
                            </legend>

                            <div className="mt-6 space-y-3">

                                {availablePayments.map(option => (
                                    <SelectionCard
                                        key={option.id}
                                        name="paymentMethod"
                                        option={option}
                                        selected={
                                            paymentMethod === option.id
                                        }
                                        onChange={setPaymentMethod}
                                    />
                                ))}

                            </div>

                        </fieldset>

                        {paymentMethod === 'bank-transfer' && (
                            <p
                                className="mt-4 rounded-lg
                                    bg-brand-blush/20 p-4 text-sm
                                    text-brand-muted"
                            >
                                Bank details and payment instructions
                                will be provided when order processing
                                is available.
                            </p>
                        )}

                        {paymentMethod === 'payhere' && (
                            <p
                                className="mt-4 rounded-lg
                                    bg-brand-blush/20 p-4 text-sm
                                    text-brand-muted"
                            >
                                Online payment is not connected yet.
                                No payment will be collected.
                            </p>
                        )}

                    </section>

                    {/* Order Notes */}
                    <section
                        className="rounded-card bg-white
                            p-6 shadow-soft"
                    >

                        <label>

                            <span
                                className="font-display text-2xl
                                    text-brand-burgundy"
                            >
                                Order Notes
                            </span>

                            <textarea
                                name="notes"
                                rows={4}
                                maxLength={500}
                                placeholder="Any special instructions? (Optional)"
                                className={inputClass}
                            />

                        </label>

                    </section>

                    {/* Local Review Result */}
                    {review && (
                        <section
                            role="status"
                            className="rounded-card border
                                border-brand-blush bg-white p-6"
                        >

                            <div className="flex items-center gap-3">

                                <CheckCircle2
                                    className="text-brand-green"
                                    size={25}
                                />

                                <h2
                                    className="font-display text-xl
                                        text-brand-burgundy"
                                >
                                    Review Your Details
                                </h2>

                            </div>

                            <div
                                className="mt-4 space-y-2
                                    break-words text-sm text-brand-muted"
                            >
                                <p>Name: {review.customer}</p>
                                <p>Email: {review.email}</p>
                                <p>Phone: {review.phone}</p>
                                <p>Address: {review.address}</p>
                                <p>Delivery: {review.delivery}</p>
                                <p>Payment: {review.payment}</p>
                            </div>

                            <p
                                className="mt-4 text-sm font-medium
                                    text-brand-burgundy"
                            >
                                Preview only. Your order has not
                                been placed and no payment was collected.
                            </p>

                        </section>
                    )}

                </div>

                {/* Order Summary */}
                <CheckoutOrderSummary
                    cartItems={cartItems}
                    subtotal={subtotal}
                    deliveryMethod={deliveryMethod}
                />

            </form>

        </main>
    )
}

export default Checkout