import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-white">E-Shop</h2>
          <p className="text-gray-400 text-sm">Your one-stop shop for amazing products.</p>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-white">Quick Links</h3>
          <ul className="space-y-1 text-gray-400 text-sm">
            <li><a href="/" className="hover:text-yellow-400 transition">Home</a></li>
            <li><a href="/products" className="hover:text-yellow-400 transition">Products</a></li>
            <li><a href="/cart" className="hover:text-yellow-400 transition">Cart</a></li>
            <li><a href="/login" className="hover:text-yellow-400 transition">Contact</a></li>
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-white">Follow Us</h3>
          <div className="flex space-x-4 text-gray-400">
            <a href="#" className="hover:text-yellow-400 transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-yellow-400 transition"><FaTwitter /></a>
            <a href="#" className="hover:text-yellow-400 transition"><FaInstagram /></a>
            <a href="#" className="hover:text-yellow-400 transition"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} E-Shop. All rights reserved.
      </div>
    </footer>
  );
}
