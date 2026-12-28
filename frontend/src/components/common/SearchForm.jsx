import { Search } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router'

function SearchForm({ onNavigate }) {
  const navigate = useNavigate()
  const location = useLocation()

  const currentQuery =
    new URLSearchParams(location.search).get('q') || ''

  function handleSearch(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    const query = String(
      formData.get('q') || ''
    ).trim()

    if (query) {
      navigate(`/shop?q=${encodeURIComponent(query)}`)
    } else {
      navigate('/shop')
    }

    onNavigate?.()
  }

  return (
    <form
      onSubmit={handleSearch}
      role="search"
      className="flex items-center gap-2
        rounded-full border border-brand-blush
        bg-brand-ivory px-4 py-2"
    >

      <input
        key={location.search}
        type="search"
        name="q"
        defaultValue={currentQuery}
        placeholder="Search products"
        aria-label="Search products"
        className="w-full min-w-0 bg-transparent
          text-sm text-brand-ink outline-none
          placeholder:text-brand-muted"
      />

      <button
        type="submit"
        aria-label="Submit search"
        className="cursor-pointer text-brand-burgundy"
      >
        <Search size={18} />
      </button>

    </form>
  )
}

export default SearchForm