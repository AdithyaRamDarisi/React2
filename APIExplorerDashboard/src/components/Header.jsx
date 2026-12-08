function Header() {
  return (
    <header className="header">
      <div>
        <h2>API<span>Explorer</span></h2>
        <p>Real-time API Integration Dashboard</p>
      </div>

      <div className="status">
        <span></span>
        API Integration Active
      </div>
    </header>
  );
}

export default Header;