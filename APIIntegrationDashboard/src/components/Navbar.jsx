function Navbar({ activeTab, setActiveTab }) {

  return (

    <nav className="navbar">

      <div className="logo">
        <span>API</span> Explorer
      </div>

      <div className="nav-links">

        <button
          className={activeTab === "users" ? "active" : ""}
          onClick={() => setActiveTab("users")}
        >
          Users
        </button>

        <button
          className={activeTab === "posts" ? "active" : ""}
          onClick={() => setActiveTab("posts")}
        >
          Posts
        </button>

      </div>

    </nav>

  );

}

export default Navbar;