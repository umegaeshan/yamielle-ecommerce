import { Component } from 'react'
import { AlertCircle, RefreshCw } from 'lucide-react'

class ErrorBoundary extends Component {
    constructor(props) {
        super(props)

        this.state = {
            hasError: false,
        }
    }

    static getDerivedStateFromError() {
        return {
            hasError: true,
        }
    }

    componentDidCatch(error, info) {
        if (import.meta.env.DEV) {
            console.error('Application error:', error, info)
        }
    }

    render() {
        if (this.state.hasError) {
            return (
                <main
                    className="flex min-h-screen flex-col
                        items-center justify-center
                        bg-brand-ivory px-6 text-center"
                >

                    <AlertCircle
                        size={60}
                        strokeWidth={1.2}
                        className="text-brand-burgundy"
                    />

                    <h1
                        className="mt-6 font-display
                            text-4xl text-brand-burgundy"
                    >
                        Something went wrong
                    </h1>

                    <p
                        className="mt-4 max-w-md
                            text-brand-muted"
                    >
                        We couldn't load this page.
                        Please refresh and try again.
                    </p>

                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="mt-7 inline-flex
                            cursor-pointer items-center gap-2
                            rounded-button bg-brand-burgundy
                            px-7 py-3 text-white"
                    >

                        <RefreshCw size={18} />

                        Try Again

                    </button>

                </main>
            )
        }

        return this.props.children
    }
}

export default ErrorBoundary