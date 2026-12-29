import { motion, useReducedMotion } from 'motion/react'
import { Flower2, Heart, Gift } from 'lucide-react'

const features = [
    {
        icon: Flower2,
        title: 'Handmade with Care',
        description:
            'Thoughtfully handcrafted creations with attention to every little detail.',
    },
    {
        icon: Heart,
        title: 'Make It Yours',
        description:
            'Personalize selected creations to make your gift even more meaningful.',
    },
    {
        icon: Gift,
        title: 'Meaningful Gifts',
        description:
            'Discover beautiful gifts and keepsakes for life’s special moments.',
    },
]

function WhyChooseYamielle() {
    const reduceMotion = useReducedMotion()

    return (
        <section className="bg-brand-white py-section">

            <div className="mx-auto max-w-7xl px-6">

                {/* Section Heading */}
                <div className="mb-14 text-center">

                    <h2 className="font-display text-4xl
                        text-brand-burgundy sm:text-5xl">

                        The YAMIELLE Difference

                    </h2>

                    <p className="mx-auto mt-4 max-w-xl
                        text-brand-muted">

                        Beautiful creations that make
                        everyday moments more meaningful.

                    </p>

                </div>

                {/* Brand Features */}
                <div className="grid gap-10 md:grid-cols-3">

                    {features.map((feature, index) => {
                        const Icon = feature.icon

                        return (
                            <motion.div
                                key={feature.title}
                                initial={
                                    reduceMotion
                                        ? false
                                        : { opacity: 0, y: 25 }
                                }
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: reduceMotion ? 0 : 0.6,
                                    delay: reduceMotion ? 0 : index * 0.15,
                                }}
                                className="text-center"
                            >

                                <div className="mx-auto mb-6 flex
                                    h-20 w-20 items-center
                                    justify-center rounded-full
                                    bg-brand-blush/50
                                    text-brand-burgundy">

                                    <Icon
                                        size={34}
                                        strokeWidth={1.4}
                                    />

                                </div>

                                <h3 className="font-display text-2xl
                                    text-brand-burgundy">

                                    {feature.title}

                                </h3>

                                <p className="mx-auto mt-4 max-w-xs
                                    leading-relaxed text-brand-muted">

                                    {feature.description}

                                </p>

                            </motion.div>
                        )
                    })}

                </div>

            </div>

        </section>
    )
}

export default WhyChooseYamielle