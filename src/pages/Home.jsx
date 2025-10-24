import { Link } from "react-router-dom";
import {
  FaLaptop,
  FaMobileAlt,
  FaHeadphones,
  FaTshirt,
  FaCamera,
  FaGamepad,
  FaBook,
  FaCouch,
} from "react-icons/fa";

export default function Home() {
  const categories = [
    { name: "Laptops", icon: <FaLaptop />, link: "/products?category=laptops" },
    { name: "Mobiles", icon: <FaMobileAlt />, link: "/products?category=mobiles" },
    { name: "Accessories", icon: <FaHeadphones />, link: "/products?category=accessories" },
    { name: "Fashion", icon: <FaTshirt />, link: "/products?category=fashion" },
    { name: "Cameras", icon: <FaCamera />, link: "/products?category=cameras" },
    { name: "Gaming", icon: <FaGamepad />, link: "/products?category=gaming" },
    { name: "Books", icon: <FaBook />, link: "/products?category=books" },
    { name: "Furniture", icon: <FaCouch />, link: "/products?category=furniture" },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-b from-white to-purple-50 px-6 py-12">
      {/* Hero Section */}
      <div className="text-center max-w-4xl">
        <h1 className="text-6xl md:text-7xl font-extrabold mb-6 text-purple-700 drop-shadow-lg">
          Welcome to <span className="text-purple-900">E-Shop</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-700 mb-10">
          Discover top-quality products across electronics, fashion, accessories, gaming, books, furniture, and much more!
        </p>
        <Link
          to="/products"
          className="inline-block bg-purple-700 text-white font-bold px-8 py-4 rounded-lg shadow-lg hover:bg-purple-800 transition duration-300"
        >
          Shop Now
        </Link>
      </div>

      {/* Product Categories Grid */}
      <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 w-full max-w-6xl">
        {categories.map((cat) => (
          <Link
            key={cat.name}
            to={cat.link}
            className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transform transition duration-300 flex flex-col items-center justify-center text-center"
          >
            <div className="text-5xl text-purple-600 mb-4">{cat.icon}</div>
            <h2 className="font-semibold text-purple-700 text-lg">{cat.name}</h2>
          </Link>
        ))}
      </div>

      {/* Features Section */}
      <div className="mt-20 max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
        <div className="p-6 bg-purple-50 rounded-xl shadow-lg hover:scale-105 transform transition duration-300">
          <h3 className="text-2xl font-bold text-purple-700 mb-2">Fast Delivery</h3>
          <p className="text-gray-600">Get your orders delivered in record time, right to your doorstep.</p>
        </div>
        <div className="p-6 bg-purple-50 rounded-xl shadow-lg hover:scale-105 transform transition duration-300">
          <h3 className="text-2xl font-bold text-purple-700 mb-2">Best Prices</h3>
          <p className="text-gray-600">Enjoy competitive pricing and exclusive deals across all categories.</p>
        </div>
        <div className="p-6 bg-purple-50 rounded-xl shadow-lg hover:scale-105 transform transition duration-300">
          <h3 className="text-2xl font-bold text-purple-700 mb-2">Customer Support</h3>
          <p className="text-gray-600">24/7 dedicated support to help you with your shopping experience.</p>
        </div>
      </div>

      {/* Footer Highlight */}
      <div className="mt-24 text-center">
        <p className="text-gray-600 italic text-lg">
          E-Shop – Where quality meets convenience. Explore, shop, and enjoy!
        </p>
      </div>
    </div>
  );
}
