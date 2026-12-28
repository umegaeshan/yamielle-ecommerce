import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'
import { ArrowUpRight, Flower2 } from 'lucide-react'

function CategoryCard({ category, index = 0 }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        delay: reduceMotion ? 0 : index * 0.15,
      }}
    >

      <Link
        to={`/shop?category=${category.slug}`}
        className="group block rounded-card
          focus-visible:ring-2
          focus-visible:ring-brand-burgundy"
      >

        {/* Category Image */}
        <div className="relative flex aspect-[4/5]
          items-center justify-center overflow-hidden
          rounded-card bg-brand-blush/40">

          {category.image ? (
            <img
              src={category.image}
              alt={category.name}
              loading="lazy"
              className="h-full w-full object-contain p-5
                transition-transform duration-700
                motion-safe:group-hover:scale-110"
            />
          ) : (
            <Flower2
              size={72}
              strokeWidth={1}
              aria-hidden="true"
              className="text-brand-rose"
            />
          )}

          <div className="absolute bottom-4 right-4
            flex h-11 w-11 items-center justify-center
            rounded-full bg-white text-brand-burgundy
            transition-colors duration-300
            group-hover:bg-brand-burgundy
            group-hover:text-white">

            <ArrowUpRight size={20} />

          </div>

        </div>

        {/* Category Information */}
        <div className="mt-5">

          <h3 className="font-display text-2xl
            text-brand-burgundy">

            {category.name}

          </h3>

          <p className="mt-2 text-sm text-brand-muted">
            {category.description}
          </p>

        </div>

      </Link>

    </motion.article>
  )
}

export default CategoryCard