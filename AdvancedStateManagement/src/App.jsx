import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import TaskManager from "./components/TaskManager";
import ProductCatalog from "./components/ProductCatalog";
import ShoppingCart from "./components/ShoppingCart";

function App() {
  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        <Dashboard />

        <div className="content-grid">
          <TaskManager />
          <ProductCatalog />
        </div>

        <ShoppingCart />

        <footer>
          <p>
            © 2026 StateFlow | Advanced React State Management
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;