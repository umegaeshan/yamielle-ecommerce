import { useState } from 'react'
import { Link } from 'react-router'

import AuthField from '../features/auth/components/AuthField'
import Button from '../components/ui/Button'

function Register() {
    const [error, setError] = useState('')
    const [notice, setNotice] = useState('')

    function handleSubmit(event) {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)

        setError('')
        setNotice('')

        if (
            formData.get('password') !==
            formData.get('confirmPassword')
        ) {
            setError('Passwords do not match.')
            return
        }

        setNotice(
            'Registration UI validated. Account creation is not connected yet.'
        )
    }

    return (
        <div>

            <h1 className="font-display text-5xl
                text-brand-burgundy">

                Create an Account.

            </h1>

            <p className="mt-3 text-brand-muted">
                Discover a more personal gifting experience.
            </p>

            <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-5"
            >

                <AuthField
                    label="Full Name"
                    name="fullName"
                    autoComplete="name"
                    required
                />

                <AuthField
                    label="Email Address"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                />

                <AuthField
                    label="Password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    required
                />

                <AuthField
                    label="Confirm Password"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    required
                />

                {error && (

                    <p role="alert"
                        className="text-sm text-red-700">

                        {error}

                    </p>

                )}

                <Button
                    type="submit"
                    className="w-full">

                    Create Account

                </Button>

                {notice && (

                    <p role="status"
                        className="rounded-lg bg-brand-blush/40
                            p-4 text-sm text-brand-muted">

                        {notice}

                    </p>

                )}

            </form>

            <p className="mt-8 text-center text-sm
                text-brand-muted">

                Already have an account?{' '}

                <Link
                    to="/login"
                    className="font-medium text-brand-burgundy">

                    Sign In

                </Link>

            </p>

        </div>
    )
}

export default Register