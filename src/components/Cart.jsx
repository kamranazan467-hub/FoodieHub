
import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingBag
} from "lucide-react";

function Cart({
  cart,
  isOpen,
  onClose,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  totalPrice,
  onCheckout
}) {
  if (!isOpen) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>

      <div
        className="cart-panel"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="cart-header">
          <h2>
            <ShoppingBag size={23} />
            Your Cart
          </h2>

          <button onClick={onClose} aria-label="Close cart">
            <X size={24} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={55} />
            <h3>Your Cart is Empty</h3>
            <p>Add some delicious food to get started!</p>
            <button onClick={onClose}>Explore Menu</button>
          </div>
        ) : (
          <>
            <div className="cart-items">

              {cart.map((item) => (
                <div className="cart-item" key={item.id}>

                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <h4>{item.name}</h4>

                    <strong>
                      Rs. {(item.price * item.quantity).toLocaleString("en-PK")}
                    </strong>

                    <div className="quantity-controls">

                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={15} />
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={15} />
                      </button>

                    </div>
                  </div>

                  <button
                    className="remove-item"
                    onClick={() => removeFromCart(item.id)}
                    aria-label="Remove item"
                  >
                    <Trash2 size={19} />
                  </button>

                </div>
              ))}

            </div>

            <div className="cart-footer">

              <div className="cart-total">
                <span>Subtotal</span>
                <strong>Rs. {totalPrice.toLocaleString("en-PK")}</strong>
              </div>

              <button
                className="checkout-btn"
                onClick={onCheckout}
              >
                Proceed to Checkout
              </button>

            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default Cart;
