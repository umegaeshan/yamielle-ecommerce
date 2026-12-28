import { Link, NavLink } from 'react-router'
import logo from '../../assets/images/yamielle-logo.png'

function Header() {
  const navigation = [
    { label: 'Home', path: '/' },
    { label: 'Shop', path: '/shop' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-brand-blush bg-white/90 backdrop-blur-md">

      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">

        <Link to="/" className="flex items-center gap-3">

          <img
            src={logo}
            alt=""
            className="h-12 w-12 rounded-full object-cover sm:h-14 sm:w-14"
          />

          <div>
            <span className="font-display text-lg tracking-widest text-brand-burgundy sm:text-xl">
              YAMIELLE
            </span>

            <p className="hidden text-xs text-brand-muted sm:block">
              Handmade with Love
            </p>
          </div>

        </Link>

        <nav className="flex items-center gap-4 sm:gap-8">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `text-sm transition-colors ${
                  isActive
                    ? 'font-semibold text-brand-burgundy'
                    : 'text-brand-muted hover:text-brand-burgundy'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

      </div>
    </header>
  )
}

export default Header