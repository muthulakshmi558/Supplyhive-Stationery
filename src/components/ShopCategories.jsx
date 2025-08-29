import React, { useState } from "react";
import { categories, allProducts } from "../data/products";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const priceRanges = [
  { label: "Rs. 50-100", min: 50, max: 100 },
  { label: "Rs. 100-200", min: 100, max: 200 },
  { label: "Rs. 200-300", min: 200, max: 300 },
  { label: "Rs. 300-500", min: 300, max: 500 },
];

const ShopCategories = () => {
  // ✅ Hooks first
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const { addToCart } = useCart();  // must be here
  const navigate = useNavigate();

  // ✅ Function after hooks
  const handleAddToCart = (product) => {
    addToCart(product);   // add to cart
    navigate("/cart");    // navigate to cart page
  };

  const filteredProducts = allProducts.filter((product) => {
    let matchCategory = selectedCategory ? product.category === selectedCategory : true;
    let matchPrice = selectedPrice ? product.price >= selectedPrice.min && product.price <= selectedPrice.max : true;
    return matchCategory && matchPrice;
  });

  return (
    <div className="w-[98%] bg-white mx-auto flex font-roboto">
      {/* Sidebar */}
      <aside className="w-64 bg-white min-h-screen p-5 rounded-r-2xl space-y-6 shadow-lg">
        {/* Categories Box */}
        <div className="bg-[#F0F6FF] p-4 rounded-xl shadow-md">
          <h2 className="text-xl font-bold text-[#097AFA] mb-4">Categories</h2>
          <ul className="space-y-2">
            {categories.map((cat, idx) => (
              <li
                key={idx}
                className={`cursor-pointer p-2 rounded-lg transition ${
                  selectedCategory === cat
                    ? "bg-[#097AFA] text-white font-semibold"
                    : "text-black hover:bg-[#7AABF5] hover:text-white"
                }`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </li>
            ))}
          </ul>
        </div>

        {/* Price Filter Box */}
        <div className="bg-[#F0F6FF] p-4 rounded-xl shadow-md">
          <h2 className="text-xl font-bold text-[#097AFA] mb-4">Filter by Price</h2>
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-black">
              <input
                type="radio"
                name="priceRange"
                checked={selectedPrice === null}
                onChange={() => setSelectedPrice(null)}
              />
              <span>All Prices</span>
            </label>

            {priceRanges.map((range, idx) => (
              <label key={idx} className="flex items-center space-x-2 text-black">
                <input
                  type="radio"
                  name="priceRange"
                  checked={selectedPrice?.label === range.label}
                  onChange={() => setSelectedPrice(range)}
                />
                <span>{range.label}</span>
              </label>
            ))}
          </div>
        </div>
      </aside>

      {/* Products Section */}
      <main className="flex-1 p-6 min-h-screen">
        <h1 className="text-2xl font-bold mb-4 text-[#097AFA]">Shop Products</h1>
        {filteredProducts.length === 0 ? (
          <p className="text-gray-600">No products found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white border p-4 rounded-xl shadow-md text-center transition hover:shadow-lg"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-40 object-cover rounded-md mb-4"
                />
                <h3 className="font-bold text-lg">{product.name}</h3>
                <p className="text-gray-700 text-xl font-bold">Rs. {product.price}</p>
                <p className="text-yellow-500">{"⭐".repeat(Math.floor(product.rating))}</p>
                <button
                  className="mt-3 bg-[#097AFA] text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                  onClick={() => handleAddToCart(product)} // ✅ use handler here
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default ShopCategories;
