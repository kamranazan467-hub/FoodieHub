
import { ShoppingCart, Search, Menu, Utensils } from "lucide-react";

function Navbar({ totalItems, onCartClick, search, setSearch }) {
  return (
    <header className="navbar">
      <div className="nav-container">

        <a href="#" className="logo">
          <span className="logo-icon">
            <Utensils size={25} />
          </span>
          Foodie<span>Hub</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#menu">Our Menu</a>
          <a href="#categories">Categories</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </nav>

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

          <button className="mobile-menu" aria-label="Menu">
            <Menu size={25} />
          </button>
        </div>

      </div>
    </header>
  );
}

export default Navbar;
