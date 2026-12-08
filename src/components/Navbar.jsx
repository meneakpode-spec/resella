
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  UserRound
} from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">

      {/* LOGO */}
      <Link to="/" className="brand" onClick={closeMenu}>
        <span className="brand-mark">R</span>
        <span>
          RESELLA<span className="brand-dot">.</span>
        </span>
      </Link>

      {/* DESKTOP NAVIGATION */}
      <nav className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/marketplace">
          Marketplace
        </NavLink>

        <Link to="/#categories">
          Categories
        </Link>

        <NavLink to="/wanted">
          Wanted Board
        </NavLink>
      </nav>

      {/* NAVIGATION ACTIONS */}
      <div className="nav-actions">

        <Link
          to="/marketplace"
          className="icon-button"
          aria-label="Search products"
          title="Search"
        >
          <Search size={20} />
        </Link>

        <Link
          to="/favourites"
          className="icon-button"
          aria-label="Favourites"
          title="Favourites"
        >
          <Heart size={20} />
        </Link>

        <Link
          to="/cart"
          className="icon-button"
          aria-label="Shopping cart"
          title="Shopping cart"
        >
          <ShoppingBag size={20} />
        </Link>

        {/* THEME SWITCHER */}
        <ThemeToggle />

        <Link to="/login" className="login-button">
          <UserRound size={16} />
          Sign in
        </Link>

        <Link to="/sell" className="sell-button">
          Start Selling
        </Link>

      </div>

      {/* MOBILE MENU BUTTON */}
      <button
        type="button"
        className="mobile-menu"
        onClick={() => setMenuOpen((previous) => !previous)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <nav className="mobile-dropdown">

          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/marketplace" onClick={closeMenu}>
            Marketplace
          </NavLink>

          <Link to="/#categories" onClick={closeMenu}>
            Categories
          </Link>

          <NavLink to="/wanted" onClick={closeMenu}>
            Wanted Board
          </NavLink>

          <NavLink to="/swap" onClick={closeMenu}>
            Swap
          </NavLink>

          <NavLink to="/favourites" onClick={closeMenu}>
            Favourites
          </NavLink>

          <NavLink to="/cart" onClick={closeMenu}>
            Shopping Cart
          </NavLink>

          <NavLink to="/account" onClick={closeMenu}>
            My Account
          </NavLink>

          <Link
            to="/login"
            onClick={closeMenu}
          >
            Sign in
          </Link>

          <Link
            to="/sell"
            className="mobile-sell-button"
            onClick={closeMenu}
          >
            Start Selling
          </Link>

          <div className="mobile-theme-toggle">
            <span>Appearance</span>
            <ThemeToggle />
          </div>

        </nav>
      )}

    </header>
  );
}

export default Navbar;
