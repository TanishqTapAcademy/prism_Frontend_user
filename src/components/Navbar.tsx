import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import PrismLogo from '../assets/prism-logo.svg'

interface NavLink {
  label: string
  href: string
}

const navLinks: NavLink[] = [
 
]

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()
  
  // Hide login button on auth pages
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup'

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl">
      <div className="navbar-glass rounded-full px-5 py-2.5 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <img
            src={PrismLogo}
            alt="Prism"
            className="w-7 h-7 transition-transform duration-300 group-hover:scale-110"
          />
          <span className="font-semibold text-lg tracking-tight text-white">
            PRISM
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="text-sm font-medium text-[#71717a] hover:text-white transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA Button - Hidden on auth pages */}
        {!isAuthPage && (
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="hidden md:inline-flex px-5 py-2 rounded-full text-sm font-semibold bg-[#6633ff] text-white hover:bg-[#5525dd] transition-colors duration-200"
            >
              Login
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && !isAuthPage && (
        <div className="md:hidden mt-3 navbar-glass rounded-2xl p-4 animate-fade-in">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-sm font-medium text-[#71717a] hover:text-white transition-colors py-2 px-3 rounded-lg hover:bg-white/5"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <hr className="border-white/[0.08] my-2" />
            <Link
              to="/login"
              className="px-5 py-2.5 rounded-full text-sm font-semibold text-center bg-[#6633ff] text-white hover:bg-[#5525dd] transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
