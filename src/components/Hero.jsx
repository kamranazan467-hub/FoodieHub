import { useState, useEffect } from "react";
import { ArrowRight, Clock, Star, ChevronLeft, ChevronRight } from "lucide-react";

function Hero() {
  const foods = [
    {
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900",
      name: "Delicious Pizza",
      rating: "4.9/5",
      reviews: "Customer Favorite"
    },
    {
      image: "https://images.squarespace-cdn.com/content/v1/5e30460055680a70283efb71/1776080929108-I0HBSAO9E5TR77X7TS9M/Img1101.jpg",
      name: "Juicy Burger",
      rating: "4.8/5",
      reviews: "Best Seller"
    },
{
  name: "Spicy Pasta",
  image: "https://myhomemaderecipe.com/assets/images/Classic-Penne-all-Arrabbiata-with-Spicy-Tomato-Sauce-hero.jpg",
  rating: "4.9/5",
  badge: "Spicy Favorite"
}
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % foods.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + foods.length) % foods.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-container">

        <div className="hero-content">

          <span className="hero-tag">
            <Star size={16} fill="currentColor" />
            Fresh Food, Happy Life
          </span>

          <h1>
            Delicious Food
            <br />
            <span>Delivered To</span>
            <br />
            Your Doorstep!
          </h1>

          <p>
            Discover amazing flavors, explore our delicious menu
            and enjoy freshly prepared meals delivered straight
            to your home.
          </p>

          <div className="hero-buttons">
            <a href="#menu" className="primary-btn">
              Explore Menu
              <ArrowRight size={19} />
            </a>

            <a href="#categories" className="secondary-btn">
              View Categories
            </a>
          </div>

          <div className="hero-features">
            <div>
              <Clock size={20} />
              <span>Fast Delivery</span>
            </div>

            <div>
              <Star size={20} />
              <span>Quality Food</span>
            </div>
          </div>

        </div>

        <div className="hero-image">

          <img
            key={current}
            src={foods[current].image}
            alt={foods[current].name}
            className="hero-slider-img"
          />

          <div className="hero-floating-card">
            <span>
              ⭐ {foods[current].rating}
            </span>
            <p>{foods[current].reviews}</p>
          </div>

          <div className="hero-food-name">
            {foods[current].name}
          </div>

          <button
            className="slider-arrow slider-prev"
            onClick={prevSlide}
            aria-label="Previous image"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            className="slider-arrow slider-next"
            onClick={nextSlide}
            aria-label="Next image"
          >
            <ChevronRight size={22} />
          </button>

          <div className="slider-dots">
            {foods.map((food, index) => (
              <button
                key={index}
                className={current === index ? "active" : ""}
                onClick={() => setCurrent(index)}
                aria-label={`Show ${food.name}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;