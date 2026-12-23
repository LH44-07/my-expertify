import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FiMenu, FiX, FiMoon, FiSun, FiUser } from 'react-icons/fi'
import logo from '../assets/logo.png'
import { categories } from '../data'

const links = [
  { label: 'Find Experts', to: '/experts' },
  { label: 'Find Work', to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'About', to: '/about' },
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(
    document.documentElement.getAttribute('data-theme') || 'light'
  )
  const location = useLocation()

  // close the mobile menu after moving to another page
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  // apply the theme to the page and remember the choice
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('expertify-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark')

  return (
    <header className="site-header">
      <div className="header-top">
        <div className="container header-grid">
          <Link to="/" className="logo" aria-label="My Expertify home">
            <img src={logo} alt="My Expertify" />
          </Link>

          <div className="header-actions">
            <Link to="/post-project" className="top-link desktop-only">
              Post a Project
            </Link>

            <button
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>

            <Link to="/login" className="top-link desktop-only">
              Log In
            </Link>
            <Link to="/signup" className="signup-box desktop-only">
              <FiUser /> Sign Up
            </Link>

            <button
              className="icon-btn menu-toggle"
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>

          <nav className={open ? 'main-nav nav-open' : 'main-nav'} aria-label="Main">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to}>
                {link.label}
              </NavLink>
            ))}

            {/* these three are only shown inside the mobile menu */}
            <div className="nav-extra">
              <Link to="/post-project">Post a Project</Link>
              <Link to="/login">Log In</Link>
              <Link to="/signup">Sign Up</Link>
            </div>
          </nav>
        </div>
      </div>

      <div className="subnav">
        <div className="container subnav-inner">
          <Link to="/experts">All Experts</Link>
          {categories.map((category) => (
            <Link key={category} to={`/experts?search=${encodeURIComponent(category)}`}>
              {category}
            </Link>
          ))}
        </div>
      </div>
    </header>
  )
}

export default Navbar
