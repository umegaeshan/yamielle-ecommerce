import { Link } from 'react-router'

import BrandStory from '../features/home/components/BrandStory'
import WhyChooseYamielle from '../features/home/components/WhyChooseYamielle'

function About() {
    return (
        <main className="bg-brand-ivory">

            {/* Page Hero */}
            <section className="bg-brand-blush/40
                px-6 py-24 text-center">

                <p className="mb-5 text-xs uppercase
                    tracking-[0.3em] text-brand-burgundy">

                    Our Story

                </p>

                <h1 className="font-display text-5xl
                    text-brand-burgundy sm:text-7xl">

                    The Beauty of Handmade.

                </h1>

                <p className="mx-auto mt-6 max-w-2xl
                    text-lg leading-relaxed text-brand-muted">

                    Creating meaningful gifts,
                    one little detail at a time.

                </p>

            </section>

            <BrandStory />

            <WhyChooseYamielle />

            {/* Explore Collection */}
            <section className="px-6 py-section text-center">

                <h2 className="font-display text-4xl
                    text-brand-burgundy">

                    Find Something Meaningful

                </h2>

                <p className="mt-4 text-brand-muted">

                    Explore our handcrafted collections.

                </p>

                <Link
                    to="/shop"
                    className="mt-8 inline-block rounded-button
                        bg-brand-burgundy px-8 py-4
                        text-white hover:bg-brand-burgundy-dark"
                >

                    Discover Our Collection

                </Link>

            </section>

        </main>
    )
}

export default About