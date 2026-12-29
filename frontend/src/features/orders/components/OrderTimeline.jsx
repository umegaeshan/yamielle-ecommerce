import {
    Check,
    Circle,
    XCircle,
} from 'lucide-react'

import {
    orderStatuses,
    getOrderSteps,
} from '../constants/orderStatus'

function OrderTimeline({
    status,
    deliveryMethod,
}) {
    const steps = getOrderSteps(deliveryMethod)

    const currentIndex = steps.indexOf(status)

    if (status === 'cancelled') {
        return (
            <div
                className="flex items-start gap-3
                    rounded-lg bg-red-50 p-5 text-red-800"
            >

                <XCircle size={24} className="shrink-0" />

                <div>
                    <h3 className="font-medium">
                        Order Cancelled
                    </h3>

                    <p className="mt-1 text-sm">
                        This order is no longer being processed.
                    </p>
                </div>

            </div>
        )
    }

    if (currentIndex === -1) {
        return (
            <p className="text-sm text-brand-muted">
                Tracking information is currently unavailable.
            </p>
        )
    }

    return (
        <ol className="space-y-0">

            {steps.map((step, index) => {
                const completed = index < currentIndex

                const current = index === currentIndex

                const active = completed || current

                const config = orderStatuses[step]

                return (
                    <li
                        key={step}
                        aria-current={current ? 'step' : undefined}
                        className="relative flex gap-4 pb-9 last:pb-0"
                    >

                        {/* Connecting Line */}
                        {index < steps.length - 1 && (
                            <div
                                aria-hidden="true"
                                className={`absolute bottom-0
                                    left-5 top-10 w-px ${
                                        completed
                                            ? 'bg-brand-burgundy'
                                            : 'bg-brand-blush'
                                    }`}
                            />
                        )}

                        {/* Status Circle */}
                        <div
                            className={`relative z-10 flex
                                h-10 w-10 shrink-0 items-center
                                justify-center rounded-full ${
                                    active
                                        ? 'bg-brand-burgundy text-white'
                                        : 'border border-brand-blush bg-brand-ivory text-brand-muted'
                                }`}
                        >

                            {completed ? (
                                <Check size={19} />
                            ) : (
                                <Circle
                                    size={current ? 17 : 13}
                                    fill={
                                        current
                                            ? 'currentColor'
                                            : 'none'
                                    }
                                />
                            )}

                        </div>

                        {/* Status Description */}
                        <div className="min-w-0 flex-1 pt-1">

                            <div
                                className="flex flex-wrap
                                    items-center gap-2"
                            >

                                <h3
                                    className={`font-medium ${
                                        active
                                            ? 'text-brand-burgundy'
                                            : 'text-brand-muted'
                                    }`}
                                >
                                    {config.label}
                                </h3>

                                {current && (
                                    <span
                                        className="rounded-full
                                            bg-brand-blush/50
                                            px-3 py-1 text-xs
                                            text-brand-burgundy"
                                    >
                                        Current Status
                                    </span>
                                )}

                            </div>

                            <p
                                className="mt-2 text-sm
                                    text-brand-muted"
                            >
                                {config.description}
                            </p>

                        </div>

                    </li>
                )
            })}

        </ol>
    )
}

export default OrderTimeline