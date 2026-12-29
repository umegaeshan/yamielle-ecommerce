import { useState } from 'react'
import { Link } from 'react-router'

import AuthField from '../features/auth/components/AuthField'
import Button from '../components/ui/Button'

function ForgotPassword() {
    const [notice, setNotice] = useState('')

    function handleSubmit(event) {
        event.preventDefault()

        setNotice(
            'Password recovery is not connected yet. No email has been sent.'
        )
    }

    return (
        <div>

            <h1 className="font-display text-4xl
                text-brand-burgundy">

                Forgot Password?

            </h1>

            <p className="mt-4 leading-relaxed
                text-brand-muted">

                Enter your email address to recover
                access to your account.

            </p>

            <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-5"
            >

                <AuthField
                    label="Email Address"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                />

                <Button
                    type="submit"
                    className="w-full">

                    Reset Password

                </Button>

                {notice && (

                    <p role="status"
                        className="rounded-lg bg-brand-blush/40
                            p-4 text-sm text-brand-muted">

                        {notice}

                    </p>

                )}

            </form>

            <Link
                to="/login"
                className="mt-8 inline-block
                    text-sm text-brand-burgundy">

                Back to Sign In

            </Link>

        </div>
    )
}

export default ForgotPassword