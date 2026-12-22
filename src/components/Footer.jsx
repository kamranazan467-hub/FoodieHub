
import {
  Utensils,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">

        <div className="footer-about">
          <a href="#home" className="logo footer-logo">
            <Utensils size={27} />
            Foodie<span>Hub</span>
          </a>

          <p>
            Bringing delicious food and happiness to your
            doorstep. Fresh meals, amazing flavors and fast delivery.
          </p>

          <div className="social-links">
            <a href="#contact" aria-label="Instagram">IG</a>
            <a href="#contact" aria-label="Twitter">X</a>
            <a href="#contact" aria-label="GitHub">GH</a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#menu">Our Menu</a>
          <a href="#categories">Categories</a>
          <a href="#about">About Us</a>
        </div>

        <div className="footer-links">
          <h3>Popular Categories</h3>
          <a href="#menu">Burgers</a>
          <a href="#menu">Pizza</a>
          <a href="#menu">Fast Food</a>
          <a href="#menu">Desserts</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p><MapPin size={18} /> Karachi, Pakistan</p>
          <p><Phone size={18} /> +92 318 2731265</p>
          <p><Mail size={18} /> hello@foodiehub.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} FoodieHub. All Rights Reserved.
        </p>
        <p>Made with ❤️ for food lovers.</p>
      </div>
    </footer>
  );
}

export default Footer;
