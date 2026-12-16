import { useDispatch } from "react-redux";

import { addToCart } from "../redux/cartSlice";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 2499,
    icon: "🎧"
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Accessories",
    price: 3999,
    icon: "⌚"
  },
  {
    id: 3,
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: 2999,
    icon: "⌨️"
  },
  {
    id: 4,
    name: "Laptop Backpack",
    category: "Lifestyle",
    price: 1499,
    icon: "🎒"
  }
];

function ProductCatalog() {
  const dispatch = useDispatch();

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <span className="eyebrow">REDUX TOOLKIT</span>
          <h2>Product Catalog</h2>
          <p>Explore products and add them to your cart.</p>
        </div>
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

            <div className="product-bottom">
              <strong>
                ₹{product.price.toLocaleString("en-IN")}
              </strong>

              <button
                className="primary-btn"
                onClick={() =>
                  dispatch(addToCart(product))
                }
              >
                Add +
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductCatalog;