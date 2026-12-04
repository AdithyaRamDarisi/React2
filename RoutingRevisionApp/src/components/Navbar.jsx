import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">

      <h2 className="logo">ReactFlow</h2>

      <div className="nav-links">

        <NavLink to="/">Home</NavLink>

        <NavLink to="/about">About</NavLink>

        <NavLink to="/contact">Contact</NavLink>

        <NavLink to="/users">Users</NavLink>

        {user ? (
          <>
            <NavLink to="/dashboard">Dashboard</NavLink>

            <NavLink to="/profile">Profile</NavLink>

            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}

      </div>

    </nav>
  );
}

export default Navbar;