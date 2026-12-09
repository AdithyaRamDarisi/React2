import { useDispatch, useSelector } from "react-redux";

import {
  addToCart,
  removeFromCart,
  decreaseQuantity,
  clearCart,
} from "../features/cart/cartSlice";

const products = [
  {
    id: 1,
    name: "MacBook Pro",
    price: 149999,
    category: "Electronics",
    icon: "💻",
  },
  {
    id: 2,
    name: "Wireless Headphones",
    price: 4999,
    category: "Accessories",
    icon: "🎧",
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 8999,
    category: "Wearables",
    icon: "⌚",
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 3499,
    category: "Accessories",
    icon: "⌨️",
  },
];

function ShoppingCart() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">REDUX TOOLKIT</p>
          <h2>Shopping Cart</h2>
          <p className="muted">
            Manage products using global state.
          </p>
        </div>

        <span className="count-badge">
          {totalItems} Items
        </span>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="product-icon">
              {product.icon}
            </div>

            <span className="product-category">
              {product.category}
            </span>

            <h3>{product.name}</h3>

            <p className="product-price">
              ₹{product.price.toLocaleString("en-IN")}
            </p>

            <button
              className="add-btn"
              onClick={() => dispatch(addToCart(product))}
            >
              + Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="cart-title">
          <h3>Your Cart</h3>

          {cartItems.length > 0 && (
            <button
              className="clear-btn"
              onClick={() => dispatch(clearCart())}
            >
              Clear Cart
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <p className="empty-message">
            Your shopping cart is empty.
          </p>
        ) : (
          <>
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <div>
                  <strong>{item.name}</strong>

                  <p>
                    ₹{item.price.toLocaleString("en-IN")} ×{" "}
                    {item.quantity}
                  </p>
                </div>

                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      dispatch(decreaseQuantity(item.id))
                    }
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => dispatch(addToCart(item))}
                  >
                    +
                  </button>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      dispatch(removeFromCart(item.id))
                    }
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}

            <div className="total-price">
              <span>Total Amount</span>

              <strong>
                ₹{totalPrice.toLocaleString("en-IN")}
              </strong>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default ShoppingCart;