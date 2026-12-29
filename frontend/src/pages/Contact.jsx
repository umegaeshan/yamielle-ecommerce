import { useState } from 'react'
import { Flower2, Package, MessageCircle } from 'lucide-react'

const inquiryTypes = [
    {
        icon: Flower2,
        title: 'Custom Orders',
        description: 'Discuss your personalized handmade creations.',
    },
    {
        icon: Package,
        title: 'Order Inquiries',
        description: 'Questions about your existing orders.',
    },
    {
        icon: MessageCircle,
        title: 'General Inquiries',
        description: 'Learn more about our products and collections.',
    },
]

function Contact() {
    const [preview, setPreview] = useState(null)
    const [error, setError] = useState('')

    const inputClass =
        'mt-2 w-full rounded-lg border border-brand-blush ' +
        'bg-brand-ivory px-4 py-3 text-sm text-brand-ink ' +
        'focus:border-brand-burgundy focus:outline-none'

    function handleSubmit(event) {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)

        const inquiry = {
            name: String(formData.get('name') || '').trim(),
            email: String(formData.get('email') || '').trim(),
            type: String(formData.get('type') || ''),
            message: String(formData.get('message') || '').trim(),
        }

        if (!inquiry.name || !inquiry.email || !inquiry.message) {
            setError('Please complete all required fields.')
            setPreview(null)
            return
        }

        setError('')
        setPreview(inquiry)
    }

    return (
        <main className="bg-brand-ivory">

            {/* Page Heading */}
            <section className="bg-brand-blush/40
                px-6 py-20 text-center">

                <h1 className="font-display text-5xl
                    text-brand-burgundy sm:text-6xl">

                    Let's Create Something Beautiful.

                </h1>

                <p className="mt-5 text-brand-muted">

                    Have a question or an idea for a custom gift?

                </p>

            </section>

            <div className="mx-auto grid max-w-6xl
                items-start gap-12 px-6 py-section
                md:grid-cols-2">

                {/* Contact Information */}
                <section>

                    <h2 className="font-display text-4xl
                        text-brand-burgundy">

                        Get in Touch

                    </h2>

                    <div className="mt-10 space-y-8">

                        {inquiryTypes.map(item => {
                            const Icon = item.icon

                            return (
                                <div
                                    key={item.title}
                                    className="flex items-start gap-4"
                                >

                                    <div className="flex h-14 w-14
                                        shrink-0 items-center
                                        justify-center rounded-full
                                        bg-brand-blush text-brand-burgundy">

                                        <Icon size={24} />

                                    </div>

                                    <div>

                                        <h3 className="font-display
                                            text-xl text-brand-burgundy">

                                            {item.title}

                                        </h3>

                                        <p className="mt-2 text-sm
                                            text-brand-muted">

                                            {item.description}

                                        </p>

                                    </div>

                                </div>
                            )
                        })}

                    </div>

                </section>

                {/* Contact Form */}
                <section className="rounded-card bg-white
                    p-6 shadow-soft sm:p-8">

                    <h2 className="font-display text-3xl
                        text-brand-burgundy">
                        Your Inquiry
                    </h2>

                    <form
                        onSubmit={handleSubmit}
                        className="mt-8 space-y-5"
                    >

                        <label className="block text-sm font-medium">

                            Full Name

                            <input
                                name="name"
                                type="text"
                                autoComplete="name"
                                required
                                maxLength={100}
                                className={inputClass}
                            />

                        </label>

                        <label className="block text-sm font-medium">

                            Email Address

                            <input
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className={inputClass}
                            />

                        </label>

                        <label className="block text-sm font-medium">

                            Inquiry Type

                            <select
                                name="type"
                                required
                                className={inputClass}
                            >

                                <option value="Product Inquiry">
                                    Product Inquiry
                                </option>

                                <option value="Custom Order">
                                    Custom Order
                                </option>

                                <option value="Existing Order">
                                    Existing Order
                                </option>

                                <option value="Other">
                                    Other
                                </option>

                            </select>

                        </label>

                        <label className="block text-sm font-medium">

                            Your Message

                            <textarea
                                name="message"
                                required
                                rows={5}
                                maxLength={1000}
                                className={inputClass}
                            />

                        </label>

                        {error && (
                            <p role="alert"
                                className="text-sm text-red-700">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="w-full cursor-pointer
                                rounded-button bg-brand-burgundy
                                px-6 py-4 text-white
                                hover:bg-brand-burgundy-dark"
                        >

                            Preview Inquiry

                        </button>

                    </form>

                    {preview && (

                        <div
                            role="status"
                            className="mt-6 rounded-lg
                                bg-brand-blush/40 p-5"
                        >

                            <h3 className="font-medium
                                text-brand-burgundy">
                                Inquiry Preview
                            </h3>

                            <p className="mt-2 text-sm">
                                Type: {preview.type}
                            </p>

                            <p className="mt-2 break-words
                                text-sm text-brand-muted">

                                {preview.message}

                            </p>

                            <p className="mt-4 text-xs
                                text-brand-muted">

                                Preview only. Your message
                                has not been sent.

                            </p>

                        </div>

                    )}

                </section>

            </div>

        </main>
    )
}

export default Contact