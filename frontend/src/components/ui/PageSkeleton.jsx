function PageSkeleton() {
    return (
        <section
            aria-busy="true"
            aria-label="Loading page"
            className="mx-auto max-w-7xl px-6 py-16"
        >

            <div className="animate-pulse motion-reduce:animate-none">

                {/* Heading */}
                <div
                    className="h-10 w-64 max-w-full
                        rounded-lg bg-brand-blush/60"
                />

                <div
                    className="mt-4 h-4 w-96 max-w-full
                        rounded bg-brand-blush/40"
                />

                {/* Content Skeletons */}
                <div
                    className="mt-10 grid gap-6
                        sm:grid-cols-2 lg:grid-cols-3"
                >

                    {Array.from({ length: 6 }, (_, index) => (
                        <div
                            key={index}
                            className="rounded-card
                                bg-white p-4 shadow-soft"
                        >

                            <div
                                className="aspect-square rounded-xl
                                    bg-brand-blush/40"
                            />

                            <div
                                className="mt-4 h-5 w-3/4
                                    rounded bg-brand-blush/60"
                            />

                            <div
                                className="mt-3 h-4 w-1/2
                                    rounded bg-brand-blush/40"
                            />

                            <div
                                className="mt-5 h-11
                                    rounded-button bg-brand-blush/50"
                            />

                        </div>
                    ))}

                </div>

            </div>

        </section>
    )
}

export default PageSkeleton