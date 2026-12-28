import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'

import bouquet from '../../../assets/images/hero-bouquet.png'

function HeroSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative isolate overflow-hidden bg-brand-ivory">

      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0
          h-125 w-125 rounded-full bg-brand-blush/60 blur-3xl"
      />

      <div className="relative mx-auto grid min-h-[80svh]
        max-w-7xl items-center gap-8 px-6 py-16
        md:grid-cols-2 lg:py-20">

        {/* Hero Text */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.9 }}
          className="relative z-10"
        >

          <h1 className="font-display text-5xl leading-[1.1]
            text-brand-burgundy sm:text-6xl lg:text-7xl">
            Made by Hand.
            <span className="block">Given with Love.</span>
          </h1>

          <p className="mt-6 max-w-md text-lg
            leading-relaxed text-brand-muted">
            Handcrafted flowers, charming gifts and
            beautiful keepsakes for life's special moments.
          </p>

          <Link
            to="/shop"
            className="group mt-8 inline-flex items-center gap-3
              rounded-button bg-brand-burgundy px-7 py-4
              text-brand-white transition-colors duration-300
              hover:bg-brand-burgundy-dark
              focus-visible:ring-2 focus-visible:ring-brand-burgundy
              focus-visible:ring-offset-2"
          >
            Explore Collection

            <ArrowRight
              size={18}
              className="transition-transform duration-300
                motion-safe:group-hover:translate-x-1"
            />

          </Link>

        </motion.div>

        {/* Cinematic Product Showcase */}
        <div className="relative mx-auto flex aspect-square
          w-full max-w-140 items-center justify-center">

          {/* Soft Pink Background */}
          <motion.div
            aria-hidden="true"
            initial={reduceMotion ? false : { scale: 0.85 }}
            animate={{ scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 1.4 }}
            className="absolute inset-[15%] rounded-full
              bg-brand-blush/70"
          />

          {/* Decorative Gold Ring */}
          <div
            aria-hidden="true"
            className="absolute inset-[10%] rounded-full
              border border-brand-gold/40"
          />

          {/* Bouquet Entrance Animation */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, scale: 0.9, y: 40 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 1.2 }}
            className="relative z-10 w-full"
          >

            <motion.img
              src={bouquet}
              alt="Handcrafted pink and lavender floral bouquet"
              fetchPriority="high"
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -12, scale: 1.04, rotate: -2 }
              }
              transition={{
                type: 'spring',
                stiffness: 120,
                damping: 18,
              }}
              className="w-full select-none object-contain
                drop-shadow-2xl"
            />

          </motion.div>

        </div>

      </div>
    </section>
  )
}

export default HeroSection