import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="brand">
        <span className="brand-icon">S</span>
        <div>
          <h2>StateFlow</h2>
          <small>Management Studio</small>
        </div>
      </div>

      <div className="nav-right">
        <span className="status">
          <span className="status-dot"></span>
          System Online
        </span>

        {user && (
          <div className="user-info">
            <div className="avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>

            <span>{user.name}</span>

            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;