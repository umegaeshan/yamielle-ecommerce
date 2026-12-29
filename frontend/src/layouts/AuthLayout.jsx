import { Link, Outlet } from 'react-router'
import { ArrowLeft } from 'lucide-react'

import bouquet from '../assets/images/hero-bouquet.png'

function AuthLayout() {
    return (
        <main className="grid min-h-screen
            bg-brand-ivory lg:grid-cols-2">

            {/* Authentication Form Area */}
            <section className="flex flex-col px-6
                py-8 sm:px-12">

                <div className="flex items-center
                    justify-between gap-4">

                    <Link
                        to="/"
                        className="font-display text-xl
                            tracking-widest text-brand-burgundy">

                        YAMIELLE

                    </Link>

                    <Link
                        to="/shop"
                        className="inline-flex items-center
                            gap-2 text-sm text-brand-muted">

                        <ArrowLeft size={16} />
                        Back to Shop

                    </Link>

                </div>

                <div className="mx-auto flex w-full
                    max-w-md flex-1 flex-col
                    justify-center py-12">

                    <Outlet />

                </div>

            </section>

            {/* Brand Visual */}
            <section className="hidden flex-col
                items-center justify-center
                bg-brand-blush/60 p-16 lg:flex">

                <img
                    src={bouquet}
                    alt=""
                    className="max-h-[60vh] w-full
                        max-w-lg object-contain"
                />

                <h2 className="mt-8 font-display
                    text-4xl text-brand-burgundy">

                    Handmade with Love.

                </h2>

                <p className="mt-4 text-brand-muted">
                    Craft · Create · Smile
                </p>

            </section>

        </main>
    )
}

export default AuthLayout