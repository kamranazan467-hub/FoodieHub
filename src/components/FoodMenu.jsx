
import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import FoodCard from "./FoodCard";

function FoodMenu({
  foods,
  addToCart,
  activeCategory,
  search
}) {
  const [sortBy, setSortBy] = useState("default");

  const filteredFoods = useMemo(() => {
    let result = foods.filter((food) => {
      const matchesCategory =
        activeCategory === "All" ||
        food.category === activeCategory;

      const matchesSearch =
        food.name.toLowerCase().includes(search.toLowerCase()) ||
        food.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (sortBy === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [foods, activeCategory, search, sortBy]);

  return (
    <section className="menu-section" id="menu">

      <div className="section-heading">
        <span>Our Delicious Menu</span>
        <h2>Explore Our Popular Dishes</h2>
        <p>Fresh ingredients, amazing taste and affordable prices.</p>
      </div>

      <div className="menu-toolbar">

        <p>
          Showing <strong>{filteredFoods.length}</strong> products
        </p>

        <div className="sort-box">
          <SlidersHorizontal size={18} />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Default Sorting</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>

      </div>

      {filteredFoods.length > 0 ? (
        <div className="food-grid">
          {filteredFoods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              addToCart={addToCart}
            />
          ))}
        </div>
      ) : (
        <div className="empty-products">
          <h3>No Food Found!</h3>
          <p>Try searching for another food or category.</p>
        </div>
      )}

    </section>
  );
}

export default FoodMenu;
