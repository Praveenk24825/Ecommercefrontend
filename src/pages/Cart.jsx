import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { FaTrashAlt } from "react-icons/fa";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);

  // Ensure price is a number
  const total = cart.reduce((sum, p) => sum + (Number(p.price) || 0) * p.quantity, 0);

  if (cart.length === 0)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-xl text-gray-500 font-semibold">
          🛒 Your cart is empty.
        </p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-purple-700">Your Cart</h1>

        <div className="space-y-4">
          {cart.map((p) => (
            <div
              key={p._id}
              className="bg-white flex flex-col md:flex-row items-center md:justify-between p-4 rounded-xl shadow hover:shadow-lg transition"
            >
              <div className="flex items-center space-x-4 w-full md:w-2/3">
                <img
                  src={p.image || p.imageUrl}
                  alt={p.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div>
                  <h2 className="font-semibold text-lg">{p.name}</h2>
                  <p className="text-gray-500">${Number(p.price).toFixed(2)}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 mt-4 md:mt-0">
                <input
                  type="number"
                  className="w-20 border rounded-lg p-1 text-center focus:outline-none focus:ring-2 focus:ring-purple-400"
                  value={p.quantity}
                  min={1}
                  onChange={(e) =>
                    updateQuantity(p._id, Number(e.target.value))
                  }
                />
                <span className="font-bold text-purple-600">
                  ${(Number(p.price) * p.quantity).toFixed(2)}
                </span>
                <button
                  onClick={() => removeFromCart(p._id)}
                  className="text-red-500 hover:text-red-700 transition"
                >
                  <FaTrashAlt />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col md:flex-row justify-between items-center bg-white p-4 rounded-xl shadow">
          <h2 className="text-2xl font-bold text-purple-700">
            Total: ${total.toFixed(2)}
          </h2>
          <button className="mt-4 md:mt-0 bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 transition font-semibold">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
