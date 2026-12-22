
import { useState } from "react";
import { X, CheckCircle } from "lucide-react";

function Checkout({
  isOpen,
  onClose,
  cart,
  totalPrice,
  clearCart
}) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "Cash on Delivery"
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) return;

    const order = {
      ...formData,
      items: cart,
      total: totalPrice,
      date: new Date().toISOString()
    };

    const previousOrders = JSON.parse(
      localStorage.getItem("foodiehub-orders") || "[]"
    );

    localStorage.setItem(
      "foodiehub-orders",
      JSON.stringify([...previousOrders, order])
    );

    setOrderPlaced(true);
    clearCart();
  };

  const finishOrder = () => {
    setOrderPlaced(false);
    setFormData({
      name: "",
      phone: "",
      address: "",
      payment: "Cash on Delivery"
    });
    onClose();
  };

  return (
    <div className="checkout-overlay">

      <div className="checkout-modal">

        <button
          className="checkout-close"
          onClick={onClose}
          aria-label="Close checkout"
        >
          <X />
        </button>

        {orderPlaced ? (
          <div className="order-success">
            <CheckCircle size={65} />
            <h2>Order Placed Successfully!</h2>
            <p>Thank you for ordering from FoodieHub.</p>
            <button onClick={finishOrder}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <h2>Complete Your Order</h2>
            <p className="checkout-description">
              Enter your delivery details below.
            </p>

            <form onSubmit={handleSubmit}>

              <label>Full Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />

              <label>Phone Number</label>
              <input
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="03XXXXXXXXX"
                pattern="03[0-9]{9}"
                title="Enter a valid 11-digit Pakistani mobile number"
                required
              />

              <label>Delivery Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your complete address"
                required
              />

              <label>Payment Method</label>
              <select
                name="payment"
                value={formData.payment}
                onChange={handleChange}
              >
                <option>Cash on Delivery</option>
                <option>Bank Transfer (Demo)</option>
              </select>

              <div className="checkout-total">
                <span>Total Amount</span>
                <strong>Rs. {totalPrice.toLocaleString("en-PK")}</strong>
              </div>

              <button type="submit" className="place-order-btn">
                Place Order
              </button>

            </form>
          </>
        )}

      </div>
    </div>
  );
}

export default Checkout;
