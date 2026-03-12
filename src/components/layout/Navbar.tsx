import { NavLink } from 'react-router-dom'
import { useCartStore } from '../../store/cartStore'

export function Navbar() {
  const items = useCartStore((s) => s.items)
  const toggleCart = useCartStore((s) => s.toggleCart)

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <nav className="bg-stone-900 text-white sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <NavLink to="/" className="font-serif text-xl tracking-wide text-amber-400 hover:text-amber-300 transition-colors">
            Gallery POS
          </NavLink>

          {/* Nav links */}
          <div className="hidden sm:flex items-center gap-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive ? 'bg-stone-700 text-white' : 'text-stone-300 hover:bg-stone-700 hover:text-white'
                }`
              }
            >
              Catalog
            </NavLink>
            <NavLink
              to="/sales"
              className={({ isActive }) =>
                `px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive ? 'bg-stone-700 text-white' : 'text-stone-300 hover:bg-stone-700 hover:text-white'
                }`
              }
            >
              Sales
            </NavLink>
            <NavLink
              to="/inventory"
              className={({ isActive }) =>
                `px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive ? 'bg-stone-700 text-white' : 'text-stone-300 hover:bg-stone-700 hover:text-white'
                }`
              }
            >
              Inventory
            </NavLink>
          </div>

          {/* Cart button */}
          <button
            onClick={toggleCart}
            className="relative flex items-center gap-2 px-4 py-2 rounded-md bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium transition-colors"
            aria-label={`Cart (${cartCount} items)`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-white text-amber-700 text-xs font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile nav */}
        <div className="sm:hidden flex gap-1 pb-2">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                isActive ? 'bg-stone-700 text-white' : 'text-stone-300 hover:bg-stone-700 hover:text-white'
              }`
            }
          >
            Catalog
          </NavLink>
          <NavLink
            to="/sales"
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                isActive ? 'bg-stone-700 text-white' : 'text-stone-300 hover:bg-stone-700 hover:text-white'
              }`
            }
          >
            Sales
          </NavLink>
          <NavLink
            to="/inventory"
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                isActive ? 'bg-stone-700 text-white' : 'text-stone-300 hover:bg-stone-700 hover:text-white'
              }`
            }
          >
            Inventory
          </NavLink>
        </div>
      </div>
    </nav>
  )
}
