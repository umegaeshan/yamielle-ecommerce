function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}) {
  const variants = {
    primary:
      'bg-brand-burgundy text-brand-white hover:bg-brand-burgundy-dark',

    secondary:
      'bg-brand-blush text-brand-burgundy-dark hover:bg-brand-blush/80',

    outline:
      'border border-brand-burgundy text-brand-burgundy hover:bg-brand-blush/30',
  }

  return (
    <button
      type={type}
      className={`
        rounded-button
        px-6 py-3
        font-medium
        cursor-pointer
        transition-colors duration-300
        focus-visible:ring-2
        focus-visible:ring-brand-burgundy
        focus-visible:ring-offset-2
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button