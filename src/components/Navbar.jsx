import { Link, useNavigate } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { FaShoppingCart, FaUser, FaUserShield, FaHome } from "react-icons/fa";

export default function Navbar() {
  const { cart, clearCart } = useContext(CartContext); // <-- get clearCart
  const [menuOpen, setMenuOpen] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [adminInfo, setAdminInfo] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setUserInfo(localStorage.getItem("userInfo") ? JSON.parse(localStorage.getItem("userInfo")) : null);
    setAdminInfo(localStorage.getItem("adminInfo") ? JSON.parse(localStorage.getItem("adminInfo")) : null);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    localStorage.removeItem("adminInfo");
    setUserInfo(null);
    setAdminInfo(null);
    clearCart();          // <-- clear cart on logout
    setMenuOpen(false);   // close mobile menu if open
    navigate("/login");   // redirect to login page
  };

  const cartCount = Array.isArray(cart) ? cart.length : 0;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo / Home */}
        <Link to="/" className="flex items-center text-2xl font-bold text-purple-600 hover:text-purple-800 transition">
          <FaHome className="mr-2" /> E-Shop
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6 font-semibold text-gray-700">
          <Link to="/" className="hover:text-purple-600 transition">Home</Link>
          <Link to="/products" className="hover:text-purple-600 transition">Products</Link>
          <Link to="/cart" className="flex items-center hover:text-purple-600 transition relative">
            <FaShoppingCart className="mr-1" /> Cart
            {cartCount > 0 && (
              <span className="ml-1 bg-purple-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">{cartCount}</span>
            )}
          </Link>

          {userInfo && !adminInfo && (
            <>
              <Link to="/user/account" className="hover:text-purple-600 transition">{userInfo.name}</Link>
              <button onClick={handleLogout} className="hover:text-red-500 transition font-medium">Logout</button>
            </>
          )}

          {adminInfo && !userInfo && (
            <>
              <Link to="/admin/dashboard" className="hover:text-purple-600 transition">{adminInfo.name}</Link>
              <button onClick={handleLogout} className="hover:text-red-500 transition font-medium">Logout</button>
            </>
          )}

          {!userInfo && !adminInfo && (
            <>
              <Link to="/login" className="flex items-center hover:text-purple-600 transition"><FaUser className="mr-1" /> Login</Link>
              <Link to="/register" className="hover:text-purple-600 transition">Register</Link>
              <Link to="/admin/login" className="flex items-center hover:text-purple-600 transition"><FaUserShield className="mr-1" /> Admin Login</Link>
              <Link to="/admin/register" className="hover:text-purple-600 transition">Admin Register</Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)} className="focus:outline-none">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-purple-50 px-4 pb-4 space-y-3 font-semibold text-gray-700">
          <Link to="/" className="block hover:text-purple-600 transition">Home</Link>
          <Link to="/products" className="block hover:text-purple-600 transition">Products</Link>
          <Link to="/cart" className="block hover:text-purple-600 transition">Cart ({cartCount})</Link>

          {userInfo && !adminInfo && (
            <>
              <Link to="/user/account" className="block hover:text-purple-600 transition">{userInfo.name}</Link>
              <button onClick={handleLogout} className="block hover:text-red-500 transition">Logout</button>
            </>
          )}

          {adminInfo && !userInfo && (
            <>
              <Link to="/admin/dashboard" className="block hover:text-purple-600 transition">{adminInfo.name}</Link>
              <button onClick={handleLogout} className="block hover:text-red-500 transition">Logout</button>
            </>
          )}

          {!userInfo && !adminInfo && (
            <>
              <Link to="/login" className="block hover:text-purple-600 transition">Login</Link>
              <Link to="/register" className="block hover:text-purple-600 transition">Register</Link>
              <Link to="/admin/login" className="block hover:text-purple-600 transition">Admin Login</Link>
              <Link to="/admin/register" className="block hover:text-purple-600 transition">Admin Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
