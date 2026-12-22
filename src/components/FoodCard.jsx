
import {
  ShoppingCart,
  Star,
  Clock,
  Heart
} from "lucide-react";

function FoodCard({ food, addToCart }) {
  return (
    <article className="food-card">

      <div className="food-image">

        <img
          src={food.image}
          alt={food.name}
          loading="lazy"
        />

        {food.popular && (
          <span className="popular-badge">
            Popular
          </span>
        )}

        <button
          className="favorite-button"
          aria-label={`Favorite ${food.name}`}
          onClick={(e) => e.currentTarget.classList.toggle("liked")}
        >
          <Heart size={20} />
        </button>

      </div>

      <div className="food-details">

        <div className="food-meta">
          <span>{food.category}</span>

          <span className="food-rating">
            <Star size={15} fill="currentColor" />
            {food.rating}
          </span>
        </div>

        <h3>{food.name}</h3>

        <p>{food.description}</p>

        <div className="food-bottom">

          <div className="food-price">
            <strong>Rs. {food.price.toLocaleString("en-PK")}</strong>

            <span>
              <Clock size={14} />
              {food.time}
            </span>
          </div>

          <button
            className="add-cart-btn"
            onClick={() => addToCart(food)}
            aria-label={`Add ${food.name} to cart`}
          >
            <ShoppingCart size={19} />
            Add
          </button>

        </div>

      </div>
    </article>
  );
}

export default FoodCard;
