import React, { useMemo } from "react";
import ProductItem from "./ProductItem";

const ProductList = ({
    products,
    searchTerm,
    category,
    onAddToCart
}) => {

    const filteredProducts = useMemo(() => {

        console.log("Filtering Products...");

        return products.filter((product) => {

            const matchesSearch = product.name
                .toLowerCase()
                .includes(searchTerm.toLowerCase());

            const matchesCategory =
                category === "All" ||
                product.category === category;

            return matchesSearch && matchesCategory;

        });

    }, [products, searchTerm, category]);

    return (

        <div className="product-grid">

            {filteredProducts.length > 0 ? (

                filteredProducts.map((product) => (

                    <ProductItem
                        key={product.id}
                        product={product}
                        onAddToCart={onAddToCart}
                    />

                ))

            ) : (

                <p className="no-products">
                    No products found.
                </p>

            )}

        </div>

    );
};

export default ProductList;