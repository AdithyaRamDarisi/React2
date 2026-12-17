import React from "react";
import { ShoppingCart } from "lucide-react";

const ProductItem = ({ product, onAddToCart }) => {

    console.log("Rendering Product:", product.name);

    return (
        <div className="product-card">

            <div className="product-image">
                <span>{product.icon}</span>
            </div>

            <div className="product-details">

                <h3>{product.name}</h3>

                <p>{product.category}</p>

                <h2>${product.price}</h2>

                <button onClick={() => onAddToCart(product)}>
                    <ShoppingCart size={16} />
                    Add to Cart
                </button>

            </div>

        </div>
    );
};

export default React.memo(ProductItem);