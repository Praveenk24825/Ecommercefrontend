import { useEffect, useState, useContext } from "react";
import { FaStar, FaStarHalfAlt, FaRegStar, FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";
import { CartContext } from "../context/CartContext";

function StarRating({ rating, onRate }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <FaStar
          key={i}
          className={`cursor-pointer ${
            i < (hovered ?? rating) ? "text-yellow-500" : "text-gray-300"
          }`}
          onMouseEnter={() => setHovered(i + 1)}
          onMouseLeave={() => setHovered(null)}
          onClick={() => onRate(i + 1)}
        />
      ))}
    </div>
  );
}

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    // Generate 100 products with images and ratings
    const fakeProducts = Array.from({ length: 100 }, (_, i) => ({
      _id: (i + 1).toString(),
      name: `Premium Product ${i + 1}`,
      price: (Math.random() * 500 + 10).toFixed(2),
      description: `High-quality product ${i + 1} with amazing features for daily use.`,
      image: `https://picsum.photos/seed/product${i + 1}/400/400`,
      countInStock: Math.floor(Math.random() * 100),
      rating: (Math.random() * 5).toFixed(1),
      size: i % 8 === 0 ? "large" : i % 4 === 0 ? "medium" : "small",
    }));

    setTimeout(() => {
      setProducts(fakeProducts);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="p-8 bg-gradient-to from-gray-50 to-gray-100 min-h-screen">
      <h1 className="text-3xl md:text-4xl font-bold mb-10 text-gray-900 text-center">
        Our Top Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 auto-rows-fr">
        {products.map((p) => (
          <div
            key={p._id}
            onClick={() => navigate(`/products/${p._id}`)}
            className={`bg-white rounded-2xl shadow-md hover:shadow-xl transition-transform transform hover:-translate-y-1 cursor-pointer overflow-hidden flex flex-col ${
              p.size === "large"
                ? "md:col-span-2 md:row-span-2"
                : p.size === "medium"
                ? "md:col-span-2"
                : ""
            }`}
          >
            {/* Product Image */}
            <div
              className={`bg-gray-50 p-4 flex justify-center items-center ${
                p.size === "large"
                  ? "h-72"
                  : p.size === "medium"
                  ? "h-56"
                  : "h-48"
              }`}
            >
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* Product Info */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              <h2 className="text-gray-900 font-bold text-lg md:text-xl mb-2 line-clamp-2">
                {p.name}
              </h2>

              <p className="text-gray-600 text-sm md:text-base mb-2 line-clamp-3">
                {p.description}
              </p>

              <div className="flex items-center justify-between mt-2">
                <span className="text-yellow-600 font-bold text-lg md:text-xl">
                  ${p.price}
                </span>
                {p.countInStock > 0 ? (
                  <span className="text-green-600 text-sm font-semibold">In Stock</span>
                ) : (
                  <span className="text-red-600 text-sm font-semibold">Out of Stock</span>
                )}
              </div>

              {/* Rating */}
              <StarRating
                rating={parseFloat(p.rating)}
                onRate={(newRating) =>
                  console.log(`Rated ${p.name} with ${newRating} stars`)
                }
              />

              {/* Add to Cart */}
              {p.countInStock > 0 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent navigation
                    addToCart(p);
                  }}
                  className="mt-3 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-lg flex items-center justify-center gap-2 transition"
                >
                  <FaShoppingCart /> Add to Cart
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
