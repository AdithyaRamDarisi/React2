import { useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, login, logout } = useAuth();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <div className="brand">
        <div className="brand-icon">A</div>

        <div>
          <h2>StateFlow</h2>
          <span>Management Studio</span>
        </div>
      </div>

      <div className="nav-actions">
        <div className="nav-cart">
          🛒 Cart
          <span>{totalItems}</span>
        </div>

        {user ? (
          <>
            <span className="user-name">
              {user.name}
            </span>

            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <button className="login-btn" onClick={login}>
            Login
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;