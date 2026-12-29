function ProductPersonalization({
    product,
    value,
    onChange,
}) {
    const config = product.personalization

    if (!config) {
        return null
    }

    const inputClass =
        'w-full rounded-lg border border-brand-blush ' +
        'bg-white p-3 text-sm text-brand-ink'

    return (
        <section className="space-y-5 rounded-card
            border border-brand-blush bg-white p-5">

            <h2 className="font-display text-2xl
                text-brand-burgundy">
                Make It Yours
            </h2>

            {/* Flower Color */}
            {config.flowerColors?.length > 0 && (

                <label className="block">

                    <span className="mb-2 block text-sm
                        font-medium">
                        Flower Color
                    </span>

                    <select
                        value={value.flowerColor}
                        onChange={event =>
                            onChange(
                                'flowerColor',
                                event.target.value
                            )
                        }
                        className={inputClass}
                    >

                        <option value="">
                            Original Design
                        </option>

                        {config.flowerColors.map(color => (
                            <option key={color} value={color}>
                                {color}
                            </option>
                        ))}

                    </select>

                </label>

            )}

            {/* Ribbon Color */}
            {config.ribbonColors?.length > 0 && (

                <label className="block">

                    <span className="mb-2 block text-sm
                        font-medium">
                        Ribbon Color
                    </span>

                    <select
                        value={value.ribbonColor}
                        onChange={event =>
                            onChange(
                                'ribbonColor',
                                event.target.value
                            )
                        }
                        className={inputClass}
                    >

                        <option value="">
                            Original Design
                        </option>

                        {config.ribbonColors.map(color => (
                            <option key={color} value={color}>
                                {color}
                            </option>
                        ))}

                    </select>

                </label>

            )}

            {/* Gift Message */}
            {config.giftMessage && (

                <label className="block">

                    <span className="mb-2 block text-sm
                        font-medium">
                        Personalized Gift Message
                    </span>

                    <textarea
                        value={value.giftMessage}
                        onChange={event =>
                            onChange(
                                'giftMessage',
                                event.target.value
                            )
                        }
                        maxLength={100}
                        rows={3}
                        placeholder="Write a special message..."
                        className={inputClass}
                    />

                    <p className="mt-2 text-right
                        text-xs text-brand-muted">

                        {value.giftMessage.length}/100

                    </p>

                </label>

            )}

        </section>
    )
}

export default ProductPersonalization