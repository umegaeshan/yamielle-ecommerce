import { Link, useParams } from 'react-router'

import { storePolicies } from '../constants/storePolicies'

function PolicyPage() {
    const { policySlug } = useParams()

    const policy = Object.hasOwn(storePolicies, policySlug)
        ? storePolicies[policySlug]
        : null

    if (!policy) {
        return (
            <main className="flex min-h-[60vh]
                flex-col items-center justify-center
                px-6 text-center">

                <h1 className="font-display text-4xl
                    text-brand-burgundy">

                    Page Not Found

                </h1>

                <Link
                    to="/"
                    className="mt-6 text-brand-burgundy underline"
                >
                    Back to Home
                </Link>

            </main>
        )
    }

    return (
        <main className="bg-brand-ivory">

            {/* Policy Heading */}
            <section className="bg-brand-blush/40
                px-6 py-16 text-center">

                <h1 className="font-display text-5xl
                    text-brand-burgundy">

                    {policy.title}

                </h1>

                <p className="mt-4 text-brand-muted">

                    {policy.description}

                </p>

            </section>

            <article className="mx-auto max-w-3xl
                px-6 py-12">

                {/* Draft Notice */}
                <div className="mb-10 rounded-card border
                    border-brand-gold/40 bg-white p-5">

                    <p className="font-medium
                        text-brand-burgundy">

                        Development Draft

                    </p>

                    <p className="mt-2 text-sm
                        text-brand-muted">

                        This policy is not yet finalized.
                        The approved policy will be published
                        before the store launches.

                    </p>

                </div>

                {/* Policy Sections */}
                <div className="space-y-8">

                    {policy.sections.map(section => (

                        <section key={section.title}>

                            <h2 className="font-display text-2xl
                                text-brand-burgundy">

                                {section.title}

                            </h2>

                            <p className="mt-3 leading-relaxed
                                text-brand-muted">

                                {section.content}

                            </p>

                        </section>

                    ))}

                </div>

                <Link
                    to="/contact"
                    className="mt-10 inline-block
                        text-brand-burgundy underline"
                >

                    Contact Us for more information

                </Link>

            </article>

        </main>
    )
}

export default PolicyPage