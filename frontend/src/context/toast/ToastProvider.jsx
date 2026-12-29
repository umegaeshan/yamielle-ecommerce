import {
    useCallback,
    useRef,
    useState,
} from 'react'

import { AnimatePresence } from 'motion/react'

import { ToastContext } from './ToastContext'
import Toast from '../../components/ui/Toast'

function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([])

    const nextId = useRef(0)

    const dismiss = useCallback(id => {
        setToasts(previous =>
            previous.filter(toast => toast.id !== id)
        )
    }, [])

    const notify = useCallback((message, type = 'info') => {
        const id = ++nextId.current

        setToasts(previous => [
            ...previous.slice(-3),
            {
                id,
                message,
                type,
            },
        ])

        return id
    }, [])

    return (
        <ToastContext.Provider value={{ notify, dismiss }}>

            {children}

            <div
                className="pointer-events-none fixed
                    inset-x-4 bottom-5 z-[100]
                    flex flex-col gap-3
                    sm:left-auto sm:right-5 sm:w-96"
            >

                <AnimatePresence>

                    {toasts.map(toast => (
                        <Toast
                            key={toast.id}
                            toast={toast}
                            onDismiss={dismiss}
                        />
                    ))}

                </AnimatePresence>

            </div>

        </ToastContext.Provider>
    )
}

export default ToastProvider