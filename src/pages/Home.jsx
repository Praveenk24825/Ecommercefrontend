import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-full p-10 bg-gradient-to from-purple-400 via-pink-400 to-red-400 text-white">
      <h1 className="text-5xl font-bold mb-5 text-shadow-lg">Welcome to E-Shop</h1>
      <p className="mb-6 text-xl text-white/90">Your one-stop online shop for amazing products.</p>
      <Link
        to="/products"
        className="bg-white text-purple-600 font-bold px-6 py-3 rounded shadow-lg hover:bg-purple-600 hover:text-white transition"
      >
        Shop Now
      </Link>
    </div>
  );
}
