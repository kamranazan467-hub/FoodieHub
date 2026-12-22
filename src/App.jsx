
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategoryList from "./components/CategoryList";
import FoodMenu from "./components/FoodMenu";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Footer from "./components/Footer";

import foods from "./data/foods";
import useCart from "./hooks/useCart";

function App() {
  // Category state
  const [activeCategory, setActiveCategory] = useState("All");

  // Search state
  const [search, setSearch] = useState("");

  // Cart visibility
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Checkout visibility
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Custom Cart Hook
  const {
    cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice
  } = useCart();

  // Open checkout
  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="app">

      {/* Navigation */}
      <Navbar
        totalItems={totalItems}
        onCartClick={() => setIsCartOpen(true)}
        search={search}
        setSearch={setSearch}
      />

      <main>

        {/* Homepage Hero */}
        <Hero />

        {/* Food Categories */}
        <CategoryList
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        {/* Food Products */}
        <FoodMenu
          foods={foods}
          addToCart={addToCart}
          activeCategory={activeCategory}
          search={search}
        />

        {/* About Section */}
        <section className="about-section" id="about">
          <div className="about-content">
            <span>About FoodieHub</span>
            <h2>Good Food, Great Moments!</h2>
            <p>
              FoodieHub is your destination for delicious food.
              We bring together amazing flavors, fresh ingredients
              and convenient online food ordering.
              Explore our menu and enjoy your favorite meals
              from the comfort of your home.
            </p>
            <a href="#menu" className="primary-btn">
              Order Your Favorite Food
            </a>
          </div>
        </section>

      </main>

      {/* Shopping Cart */}
      <Cart
        cart={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
        removeFromCart={removeFromCart}
        totalPrice={totalPrice}
        onCheckout={handleCheckout}
      />

      {/* Checkout */}
      <Checkout
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        totalPrice={totalPrice}
        clearCart={clearCart}
      />

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default App;
