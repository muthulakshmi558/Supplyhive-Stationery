// components/FeaturedProducts.jsx
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext"; // ✅ import cart context

// 🖼️ Images
import calcImg from "../assets/images/pencil.png";
import scaleImg from "../assets/images/notes.png";
import notebookImg from "../assets/images/notebookpencil.png";

const FeaturedProducts = () => {
  const { addToCart } = useCart();  // ✅ context hook
  const navigate = useNavigate();   // ✅ navigation hook

  // 📦 Product List
  const products = [
    {
      id: 1,
      title: "Scientific Calculator",
      price: 50,
      offer: "Buy a pack of 10 @ Rs. 249",
      image: calcImg,
    },
    {
      id: 2,
      title: "Geometry Tools",
      price: 50,
      offer: "Buy 3 or more @ Rs. 101.20",
      image: scaleImg,
    },
    {
      id: 3,
      title: "Stationery Kit",
      price: 50,
      offer: "Buy 3 or more @ Rs. 101.20",
      image: notebookImg,
    },
  ];

  // ✅ handle add to cart + navigate
  const handleAddToCart = (product) => {
    addToCart(product);
    navigate("/cart"); // go to cart page after adding
  };

  return (
    <section className="w-full py-12 px-6 bg-white">
      <div className="max-w-7xl mx-auto text-center mb-8">
        <h2 className="text-2xl font-bold">Featured Products</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-[#7AABF5] rounded-lg shadow-lg flex flex-col items-center overflow-hidden"
          >
            {/* Product Image */}
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-48 object-cover"
            />

            {/* Info */}
            <div className="p-4 text-center flex-1 flex flex-col">
              <h3 className="text-md font-semibold">{item.title}</h3>

              {/* Stars */}
              <p className="text-yellow-400 my-2">★★★★★</p>

              {/* Price */}
              <p className="text-black font-bold">Rs. {item.price}</p>
              <p className="text-black text-sm font-semibold">{item.offer}</p>
              <br />

              {/* Button */}
              <button
                onClick={() => handleAddToCart(item)}
                className="mt-auto bg-white text-black font-medium px-6 py-2 rounded-lg hover:bg-gray-200 transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;
