import React, { useState, useCallback } from "react";

import ProductList from "../components/ProductList";

import {
    Search,
    ShoppingBag
} from "lucide-react";

const Products = () => {

    const [searchTerm, setSearchTerm] = useState("");

    const [category, setCategory] = useState("All");

    const [cart, setCart] = useState([]);

    const products = [

        {
            id: 1,
            name: "MacBook Pro",
            category: "Electronics",
            price: 1999,
            icon: "💻"
        },

        {
            id: 2,
            name: "Wireless Headphones",
            category: "Electronics",
            price: 199,
            icon: "🎧"
        },

        {
            id: 3,
            name: "Smart Watch",
            category: "Accessories",
            price: 299,
            icon: "⌚"
        },

        {
            id: 4,
            name: "Running Shoes",
            category: "Fashion",
            price: 120,
            icon: "👟"
        },

        {
            id: 5,
            name: "Gaming Mouse",
            category: "Electronics",
            price: 89,
            icon: "🖱️"
        },

        {
            id: 6,
            name: "Backpack",
            category: "Fashion",
            price: 75,
            icon: "🎒"
        }

    ];

    const handleAddToCart = useCallback((product) => {

        setCart((previousCart) => [
            ...previousCart,
            product
        ]);

    }, []);

    return (

        <div className="page-content">

            <div className="page-heading">

                <div>
                    <h1>Products</h1>
                    <p>Manage and explore your products.</p>
                </div>

                <div className="cart-indicator">
                    <ShoppingBag size={20} />
                    Cart: {cart.length}
                </div>

            </div>

            <div className="product-controls">

                <div className="search-box">

                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(event) =>
                            setSearchTerm(event.target.value)
                        }
                    />

                </div>

                <select
                    value={category}
                    onChange={(event) =>
                        setCategory(event.target.value)
                    }
                >

                    <option value="All">All Categories</option>

                    <option value="Electronics">Electronics</option>

                    <option value="Fashion">Fashion</option>

                    <option value="Accessories">Accessories</option>

                </select>

            </div>

            <ProductList
                products={products}
                searchTerm={searchTerm}
                category={category}
                onAddToCart={handleAddToCart}
            />

        </div>

    );
};

export default Products;