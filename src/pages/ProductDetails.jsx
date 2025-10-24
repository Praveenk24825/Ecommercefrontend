import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaStar } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import Loader from "../components/Loader";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState("");
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    // Simulate fetching product with multiple images
    const fakeProduct = {
      _id: id,
      name: `Premium Product ${id}`,
      price: (Math.random() * 500 + 10).toFixed(2),
      description: `High quality, durable, and perfect for your lifestyle. This product ${id} is a must-have!`,
      images: [
        `https://picsum.photos/seed/${id}a/500/500`,
        `https://picsum.photos/seed/${id}b/500/500`,
        `https://picsum.photos/seed/${id}c/500/500`,
        `https://picsum.photos/seed/${id}d/500/500`,
      ],
      countInStock: Math.floor(Math.random() * 50),
      rating: (Math.random() * 5).toFixed(1),
      numReviews: Math.floor(Math.random() * 100),
    };

    setTimeout(() => {
      setProduct(fakeProduct);
      setSelectedImage(fakeProduct.images[0]);
      setLoading(false);
    }, 800);
  }, [id]);

  if (loading) return <Loader />;
  if (!product) return <p className="p-5 text-center">Product not found</p>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen flex justify-center">
      <div className="bg-white rounded-xl shadow-xl max-w-6xl w-full flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left: Product Images */}
        <div className="lg:w-1/2 p-6 flex flex-col items-center">
          <img
            src={selectedImage}
            alt={product.name}
            className="w-full h-96 object-contain rounded-xl shadow-md mb-4"
          />
          <div className="flex gap-3">
            {product.images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`thumb-${idx}`}
                className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 ${
                  img === selectedImage
                    ? "border-yellow-500"
                    : "border-gray-200"
                }`}
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="lg:w-1/2 p-6 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center mt-3">
              {Array.from({ length: 5 }, (_, i) => (
                <FaStar
                  key={i}
                  className={i < Math.round(product.rating) ? "text-yellow-500" : "text-gray-300"}
                />
              ))}
              <span className="ml-2 text-gray-600 text-sm">
                {product.numReviews} reviews
              </span>
            </div>

            <p className="text-gray-700 mt-4">{product.description}</p>

            <div className="mt-4 flex items-center gap-6">
              <span className="text-3xl font-bold text-yellow-600">${product.price}</span>
              {product.countInStock > 0 ? (
                <span className="text-green-600 font-semibold">In Stock</span>
              ) : (
                <span className="text-red-600 font-semibold">Out of Stock</span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-col md:flex-row gap-4">
            <button
              onClick={() => addToCart(product)}
              disabled={product.countInStock === 0}
              className={`flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition ${
                product.countInStock === 0 && "bg-gray-400 cursor-not-allowed"
              }`}
            >
              <FaShoppingCart /> Add to Cart
            </button>
            <button className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg flex items-center justify-center gap-2 transition">
              <FaHeart /> Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
