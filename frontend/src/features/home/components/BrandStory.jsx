import { useRef } from 'react'

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react'

import bouquet from '../../../assets/images/hero-bouquet.png'

function BrandStory() {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    [-30, 30]
  )

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden
        bg-brand-burgundy py-section"
    >

      <div className="mx-auto grid max-w-7xl
        items-center gap-12 px-6 md:grid-cols-2">

        {/* Parallax Visual */}
        <div className="relative overflow-hidden
          rounded-[2rem] bg-brand-burgundy-dark">

          <div
            aria-hidden="true"
            className="absolute inset-[15%] rounded-full
              border border-brand-gold/50"
          />

          <motion.img
            src={bouquet}
            alt="Beautiful handcrafted floral bouquet"
            loading="lazy"
            style={{
              y: reduceMotion ? 0 : imageY,
            }}
            className="relative mx-auto aspect-[4/5]
              w-full max-w-md object-contain p-14"
          />

        </div>

        {/* Story Content */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, x: 30 }
          }
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
          }}
        >

          <p className="mb-5 text-xs uppercase
            tracking-[0.3em] text-brand-blush">
            Our Story
          </p>

          <h2 className="font-display text-4xl
            leading-tight text-brand-ivory
            sm:text-5xl lg:text-6xl">

            Every Creation Carries a Little Love.

          </h2>

          <p className="mt-6 text-lg leading-relaxed
            text-brand-ivory/80">

            YAMIELLE celebrates the beauty of handmade
            creations through thoughtful flowers, gifts
            and keepsakes.

          </p>

          <p className="mt-4 leading-relaxed
            text-brand-ivory/80">

            Every little detail is part of creating
            something meaningful for the people you love.

          </p>

          <p className="mt-8 font-display text-2xl
            italic text-brand-blush">

            Craft · Create · Smile

          </p>

        </motion.div>

      </div>

    </section>
  )
}

export default BrandStory