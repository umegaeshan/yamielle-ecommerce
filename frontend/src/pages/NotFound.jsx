import { Link } from 'react-router'
import { Flower2, ArrowLeft } from 'lucide-react'

function NotFound() {
    return (
        <main
            className="flex min-h-[70vh] flex-col
                items-center justify-center
                px-6 py-16 text-center"
        >

            <Flower2
                size={64}
                strokeWidth={1.2}
                className="text-brand-burgundy"
            />

            <p
                className="mt-6 text-sm uppercase
                    tracking-widest text-brand-burgundy"
            >
                404 — Page Not Found
            </p>

            <h1
                className="mt-5 font-display text-4xl
                    text-brand-burgundy sm:text-6xl"
            >
                Oops! A petal went missing.
            </h1>

            <p
                className="mt-5 max-w-md
                    leading-relaxed text-brand-muted"
            >
                The page you are looking for may have moved
                or no longer exists.
            </p>

            <div
                className="mt-8 flex flex-wrap
                    justify-center gap-4"
            >

                <Link
                    to="/"
                    className="inline-flex items-center
                        gap-2 rounded-button bg-brand-burgundy
                        px-7 py-3 text-white
                        hover:bg-brand-burgundy-dark"
                >

                    <ArrowLeft size={16} />

                    Back to Home

                </Link>

                <Link
                    to="/shop"
                    className="rounded-button border
                        border-brand-burgundy px-7 py-3
                        text-brand-burgundy
                        hover:bg-brand-blush/30"
                >
                    Explore Collection
                </Link>

            </div>

        </main>
    )
}

export default NotFound