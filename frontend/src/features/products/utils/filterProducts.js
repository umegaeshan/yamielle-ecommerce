export function filterProducts(products, filters) {
  const {
    category = '',
    query = '',
    priceRange = '',
    stockOnly = false,
    sort = 'featured',
  } = filters

  const searchQuery = query.trim().toLowerCase()

  const filtered = products.filter(product => {

    const matchesCategory =
      !category || product.category === category

    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery) ||
      product.description.toLowerCase().includes(searchQuery)

    const matchesStock =
      !stockOnly || product.stock > 0

    let matchesPrice = true

    switch (priceRange) {
      case 'under-1000':
        matchesPrice = product.price < 1000
        break

      case '1000-2500':
        matchesPrice =
          product.price >= 1000 &&
          product.price <= 2500
        break

      case 'over-2500':
        matchesPrice = product.price > 2500
        break

      default:
        matchesPrice = true
    }

    return (
      matchesCategory &&
      matchesSearch &&
      matchesStock &&
      matchesPrice
    )
  })

  switch (sort) {
    case 'price-asc':
      return filtered.sort((a, b) => a.price - b.price)

    case 'price-desc':
      return filtered.sort((a, b) => b.price - a.price)

    case 'name-asc':
      return filtered.sort((a, b) =>
        a.name.localeCompare(b.name)
      )

    default:
      return filtered.sort((a, b) =>
        Number(b.featured) - Number(a.featured)
      )
  }
}