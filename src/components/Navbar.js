import React from 'react'
import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar__brand">
        <Link to="/" className="navbar__logo">
          HadiStore
        </Link>
      </div>



      <nav className="navbar__nav" aria-label="Primary navigation">
        <NavLink to="/" className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}>
          Home
        </NavLink>
        <NavLink to="/shop" className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}>
          Shop
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}>
          About
        </NavLink>
        <NavLink to="/contact" className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}>
          Contact
        </NavLink>
        <button type="button" className="navbar__dropdown">
          Categories <span className="navbar__dropdown-icon">▾</span>
        </button>
      </nav>

      <div className="navbar__search-group">
        <div className="navbar__search">
          <input type="search" placeholder="Search products, brands..." />
          <button type="button">Search</button>
        </div>
      </div>

      <div className="navbar__actions">
        <button type="button" className="icon-button" aria-label="Favorites">
          ♥
        </button>
        <button type="button" className="icon-button" aria-label="Cart">
          🛒
        </button>
      </div>
    </header>
  )
}

export default Navbar
