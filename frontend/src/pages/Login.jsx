import { useState } from 'react'
import { Link } from 'react-router'

import AuthField from '../features/auth/components/AuthField'
import Button from '../components/ui/Button'

function Login() {
    const [notice, setNotice] = useState('')

    function handleSubmit(event) {
        event.preventDefault()

        setNotice(
            'Authentication is not connected yet. This is a UI preview.'
        )
    }

    return (
        <div>

            <h1 className="font-display text-5xl
                text-brand-burgundy">

                Welcome Back.

            </h1>

            <p className="mt-3 text-brand-muted">
                Sign in to your YAMIELLE account.
            </p>

            <form
                onSubmit={handleSubmit}
                className="mt-10 space-y-5"
            >

                <AuthField
                    label="Email Address"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    required
                />

                <AuthField
                    label="Password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    required
                />

                <div className="text-right">

                    <Link
                        to="/forgot-password"
                        className="text-sm text-brand-burgundy
                            hover:underline">

                        Forgot Password?

                    </Link>

                </div>

                <Button
                    type="submit"
                    className="w-full">

                    Sign In

                </Button>

                {notice && (

                    <p
                        role="status"
                        className="rounded-lg bg-brand-blush/40
                            p-4 text-sm text-brand-muted">

                        {notice}

                    </p>

                )}

            </form>

            <p className="mt-8 text-center text-sm
                text-brand-muted">

                New to YAMIELLE?{' '}

                <Link
                    to="/register"
                    className="font-medium text-brand-burgundy
                        hover:underline">

                    Create an Account

                </Link>

            </p>

        </div>
    )
}

export default Login