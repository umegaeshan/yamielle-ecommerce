import { useEffect } from 'react'

import {
    motion,
    useReducedMotion,
} from 'motion/react'

import {
    CheckCircle2,
    AlertCircle,
    Info,
    X,
} from 'lucide-react'

const toastStyles = {
    success: {
        icon: CheckCircle2,
        color: 'bg-green-100 text-green-700',
    },

    error: {
        icon: AlertCircle,
        color: 'bg-red-100 text-red-700',
    },

    info: {
        icon: Info,
        color: 'bg-brand-blush/50 text-brand-burgundy',
    },
}

function Toast({ toast, onDismiss }) {
    const reduceMotion = useReducedMotion()

    const config = toastStyles[toast.type] || toastStyles.info

    const Icon = config.icon

    useEffect(() => {
        const timer = window.setTimeout(() => {
            onDismiss(toast.id)
        }, 4500)

        return () => {
            window.clearTimeout(timer)
        }
    }, [toast.id, onDismiss])

    return (
        <motion.div
            layout={!reduceMotion}
            initial={{
                opacity: 0,
                x: reduceMotion ? 0 : 30,
            }}
            animate={{
                opacity: 1,
                x: 0,
            }}
            exit={{
                opacity: 0,
                x: reduceMotion ? 0 : 30,
            }}
            transition={{
                duration: reduceMotion ? 0 : 0.25,
            }}
            className="pointer-events-auto flex
                items-start gap-3 rounded-xl
                border border-brand-blush
                bg-white p-4 shadow-luxury"
        >

            <div
                className={`flex h-10 w-10 shrink-0
                    items-center justify-center
                    rounded-full ${config.color}`}
            >
                <Icon size={21} />
            </div>

            <p
                role={toast.type === 'error' ? 'alert' : 'status'}
                className="flex-1 pt-2 text-sm
                    font-medium text-brand-ink"
            >
                {toast.message}
            </p>

            <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => onDismiss(toast.id)}
                className="cursor-pointer text-brand-muted
                    hover:text-brand-burgundy"
            >
                <X size={18} />
            </button>

        </motion.div>
    )
}

export default Toast