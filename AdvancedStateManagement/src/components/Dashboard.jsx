import { useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <section className="dashboard">
      <div className="welcome-section">
        <div>
          <span className="eyebrow">OVERVIEW</span>

          <h1>
            Welcome back, {user ? user.name : "Guest"}!
          </h1>

          <p>
            Manage your tasks, explore products and
            organize your application state.
          </p>
        </div>

        <div className="welcome-icon">✦</div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>Authentication</span>
          <h2>{user ? "Active" : "Guest"}</h2>
          <p>Managed using Context API</p>
        </div>

        <div className="stat-card">
          <span>Shopping Cart</span>
          <h2>{totalItems}</h2>
          <p>Managed using Redux Toolkit</p>
        </div>

        <div className="stat-card">
          <span>State Architecture</span>
          <h2>3 Modules</h2>
          <p>Context + Reducer + Redux</p>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;