
import { useState } from "react";
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  Utensils
} from "lucide-react";

function Navbar({ totalItems, onCartClick, search, setSearch }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="nav-container">

        {/* Logo */}
        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-icon">
            <Utensils size={25} />
          </span>
          Foodie<span>Hub</span>
        </a>

        {/* Navigation Links */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#menu" onClick={closeMenu}>Our Menu</a>
          <a href="#categories" onClick={closeMenu}>Categories</a>
          <a href="#about" onClick={closeMenu}>About Us</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        {/* Search, Cart and Mobile Menu */}
        <div className="nav-actions">

          <div className="nav-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search food..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button
            className="cart-button"
            onClick={onCartClick}
            aria-label="Open shopping cart"
          >
            <ShoppingCart size={22} />
            <span className="cart-count">{totalItems}</span>
          </button>

          {/* Mobile Hamburger Button */}
          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>
      </div>
    </header>
  );
}

export default Navbar;
