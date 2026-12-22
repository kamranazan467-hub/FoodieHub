
import {
  Pizza,
  Sandwich,
  Coffee,
  Cake,
  Utensils,
  Drumstick
} from "lucide-react";

const categories = [
  { id: 1, name: "All", icon: Utensils },
  { id: 2, name: "Burgers", icon: Sandwich },
  { id: 3, name: "Pizza", icon: Pizza },
  { id: 4, name: "Fast Food", icon: Drumstick },
  { id: 5, name: "Desserts", icon: Cake },
  { id: 6, name: "Drinks", icon: Coffee }
];

function CategoryList({ activeCategory, setActiveCategory }) {
  return (
    <section className="categories-section" id="categories">

      <div className="section-heading">
        <span>Our Categories</span>
        <h2>Explore Our Food Categories</h2>
        <p>Choose your favorite food category.</p>
      </div>

      <div className="category-list">

        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <button
              key={category.id}
              className={`category-card ${
                activeCategory === category.name ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category.name)}
            >
              <Icon size={30} />
              <span>{category.name}</span>
            </button>
          );
        })}

      </div>
    </section>
  );
}

export default CategoryList;
