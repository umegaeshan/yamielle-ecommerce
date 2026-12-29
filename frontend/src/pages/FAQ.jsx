import { Link } from 'react-router'
import { ChevronDown } from 'lucide-react'

import { faqItems } from '../constants/storePolicies'

function FAQ() {
    return (
        <main className="min-h-[70vh] bg-brand-ivory">

            {/* Page Heading */}
            <div className="bg-brand-blush/40
                px-6 py-16 text-center">

                <h1 className="font-display text-5xl
                    text-brand-burgundy">

                    Frequently Asked Questions

                </h1>

                <p className="mt-4 text-brand-muted">
                    Find answers to common questions.
                </p>

            </div>

            <div className="mx-auto max-w-3xl
                space-y-4 px-6 py-section">

                {faqItems.map(item => (

                    <details
                        key={item.question}
                        className="group rounded-card border
                            border-brand-blush bg-white p-5"
                    >

                        <summary className="flex cursor-pointer
                            list-none items-center justify-between
                            gap-4 font-medium text-brand-burgundy
                            [&::-webkit-details-marker]:hidden">

                            {item.question}

                            <ChevronDown
                                size={20}
                                className="shrink-0
                                    motion-safe:transition-transform
                                    group-open:rotate-180"
                            />

                        </summary>

                        <p className="mt-4 leading-relaxed
                            text-brand-muted">

                            {item.answer}

                        </p>

                    </details>

                ))}

                <div className="pt-8 text-center">

                    <h2 className="font-display text-2xl
                        text-brand-burgundy">
                        Still Have a Question?
                    </h2>

                    <Link
                        to="/contact"
                        className="mt-5 inline-block rounded-button
                            bg-brand-burgundy px-6 py-3
                            text-white"
                    >
                        Contact Us
                    </Link>

                </div>

            </div>

        </main>
    )
}

export default FAQ