import { useDispatch, useSelector } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart
} from "../redux/cartSlice";

function ShoppingCart() {
  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const dispatch = useDispatch();

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <span className="eyebrow">GLOBAL STATE</span>
          <h2>Shopping Cart</h2>
          <p>Your selected products.</p>
        </div>

        <span className="count-badge">
          {totalItems} Items
        </span>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-state cart-empty">
          <span>🛒</span>
          <h3>Your cart is empty</h3>
          <p>Add products from the catalog.</p>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-product-icon">
                  {item.icon}
                </div>

                <div className="cart-product-info">
                  <h3>{item.name}</h3>
                  <p>₹{item.price.toLocaleString("en-IN")}</p>
                </div>

                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      dispatch(decreaseQuantity(item.id))
                    }
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      dispatch(increaseQuantity(item.id))
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  className="delete-btn"
                  onClick={() =>
                    dispatch(removeFromCart(item.id))
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div>
              <span>Total Products</span>
              <strong>{totalItems}</strong>
            </div>

            <div className="total-price">
              <span>Total Amount</span>
              <strong>
                ₹{totalPrice.toLocaleString("en-IN")}
              </strong>
            </div>

            <button
              className="clear-btn"
              onClick={() => dispatch(clearCart())}
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default ShoppingCart;