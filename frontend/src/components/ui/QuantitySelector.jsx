import { Minus, Plus } from 'lucide-react'

function QuantitySelector({
  value,
  max,
  onChange,
}) {
  return (
    <div className="inline-flex items-center gap-5
      rounded-button border border-brand-blush px-4 py-3">

      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        className="cursor-pointer text-brand-burgundy
          disabled:cursor-not-allowed disabled:opacity-30"
      >
        <Minus size={18} />
      </button>

      <span className="min-w-5 text-center font-medium">
        {value}
      </span>

      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className="cursor-pointer text-brand-burgundy
          disabled:cursor-not-allowed disabled:opacity-30"
      >
        <Plus size={18} />
      </button>

    </div>
  )
}

export default QuantitySelector