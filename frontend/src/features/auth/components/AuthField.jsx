import { useId, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

function AuthField({
    label,
    type = 'text',
    name,
    autoComplete,
    ...props
}) {
    const id = useId()
    const [visible, setVisible] = useState(false)

    const isPassword = type === 'password'

    return (
        <div>

            <label
                htmlFor={id}
                className="mb-2 block text-sm
                    font-medium text-brand-ink"
            >
                {label}
            </label>

            <div className="relative">

                <input
                    id={id}
                    name={name}
                    type={isPassword && visible
                        ? 'text'
                        : type}
                    autoComplete={autoComplete}
                    className={`w-full rounded-lg border
                        border-brand-blush bg-white px-4 py-3
                        text-sm outline-none
                        focus:border-brand-burgundy ${
                            isPassword ? 'pr-12' : ''
                        }`}
                    {...props}
                />

                {isPassword && (

                    <button
                        type="button"
                        onClick={() => setVisible(previous => !previous)}
                        aria-label={visible
                            ? 'Hide password'
                            : 'Show password'}
                        className="absolute right-4 top-1/2
                            -translate-y-1/2 text-brand-muted"
                    >

                        {visible
                            ? <EyeOff size={19} />
                            : <Eye size={19} />}

                    </button>

                )}

            </div>

        </div>
    )
}

export default AuthField