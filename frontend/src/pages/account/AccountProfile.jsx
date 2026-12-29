import { useState } from 'react'
import { useOutletContext } from 'react-router'

import { UserRound, CheckCircle2 } from 'lucide-react'

const fieldClass = `
    mt-2 w-full rounded-lg border
    border-brand-blush bg-white px-4 py-3
    text-sm text-brand-ink outline-none
    focus:border-brand-burgundy
    focus:ring-2 focus:ring-brand-blush
`

function AccountProfile() {
    const { profile, setProfile } = useOutletContext()

    const [saved, setSaved] = useState(false)

    function handleSubmit(event) {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)

        setProfile({
            fullName: formData.get('fullName').trim(),
            email: formData.get('email').trim(),
            phone: formData.get('phone').trim(),
        })

        setSaved(true)
    }

    return (
        <section
            className="rounded-card bg-white
                p-6 shadow-soft sm:p-8"
        >

            {/* Heading */}
            <div className="flex items-center gap-3">

                <UserRound
                    size={26}
                    className="text-brand-burgundy"
                />

                <h2
                    className="font-display text-3xl
                        text-brand-burgundy"
                >
                    My Profile
                </h2>

            </div>

            <p className="mt-3 text-sm text-brand-muted">
                Edit your personal information.
            </p>

            {/* Profile Form */}
            <form
                onSubmit={handleSubmit}
                onChange={() => setSaved(false)}
                className="mt-8 max-w-xl space-y-6"
            >

                {/* Full Name */}
                <label className="block">

                    <span className="text-sm font-medium">
                        Full Name
                    </span>

                    <input
                        type="text"
                        name="fullName"
                        defaultValue={profile.fullName}
                        autoComplete="name"
                        placeholder="Enter your full name"
                        className={fieldClass}
                        required
                    />

                </label>

                {/* Email */}
                <label className="block">

                    <span className="text-sm font-medium">
                        Email Address
                    </span>

                    <input
                        type="email"
                        name="email"
                        defaultValue={profile.email}
                        autoComplete="email"
                        placeholder="you@example.com"
                        className={fieldClass}
                        required
                    />

                </label>

                {/* Phone */}
                <label className="block">

                    <span className="text-sm font-medium">
                        Phone Number
                    </span>

                    <input
                        type="tel"
                        name="phone"
                        defaultValue={profile.phone}
                        autoComplete="tel"
                        placeholder="07X XXX XXXX"
                        className={fieldClass}
                    />

                </label>

                {/* Save Profile Preview */}
                <button
                    type="submit"
                    className="cursor-pointer rounded-button
                        bg-brand-burgundy px-8 py-3
                        font-medium text-white transition-colors
                        hover:bg-brand-burgundy-dark"
                >
                    Update Profile Preview
                </button>

                {saved && (
                    <div
                        role="status"
                        className="flex items-start gap-3
                            rounded-lg bg-brand-blush/30 p-4"
                    >

                        <CheckCircle2
                            size={20}
                            className="shrink-0 text-brand-burgundy"
                        />

                        <p className="text-sm text-brand-burgundy">
                            Profile preview updated for this session.
                            No changes have been saved to a server.
                        </p>

                    </div>
                )}

            </form>

        </section>
    )
}

export default AccountProfile