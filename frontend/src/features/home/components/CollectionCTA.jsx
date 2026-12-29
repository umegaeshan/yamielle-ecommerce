import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'

import { motion, useReducedMotion } from 'motion/react'

function CollectionCTA() {
    const reduceMotion = useReducedMotion()

    return (
        <section className="relative overflow-hidden
            bg-brand-blush/60 px-6 py-24">

            {/* Decorative Accents */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute
                    -left-24 -top-24 h-72 w-72 rounded-full
                    border border-brand-gold/30"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute
                    -bottom-24 -right-24 h-72 w-72
                    rounded-full border border-brand-gold/30"
            />

            <motion.div
                initial={
                    reduceMotion
                        ? false
                        : { opacity: 0, y: 30 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                    duration: reduceMotion ? 0 : 0.8,
                }}
                className="relative mx-auto max-w-3xl
                    text-center"
            >

                <h2 className="font-display text-4xl
                    leading-tight text-brand-burgundy
                    sm:text-6xl">

                    Find a Gift Worth Giving.

                </h2>

                <p className="mx-auto mt-6 max-w-lg
                    text-lg text-brand-muted">

                    Discover something beautiful,
                    personal and thoughtfully handmade.

                </p>

                <Link
                    to="/shop"
                    className="mt-8 inline-flex items-center
                        gap-3 rounded-button bg-brand-burgundy
                        px-8 py-4 font-medium text-white
                        transition-colors
                        hover:bg-brand-burgundy-dark"
                >

                    Shop the Collection

                    <ArrowRight size={18} />

                </Link>

            </motion.div>

        </section>
    )
}

export default CollectionCTA