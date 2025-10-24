import { useState, useEffect } from "react";
import { API } from "../api/api";
import AdminProductForm from "./AdminProductForm";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const [search, setSearch] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await API.get("/api/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await API.delete(`/api/products/${id}`, {
        headers: { Authorization: `Bearer ${JSON.parse(localStorage.getItem("adminInfo")).token}` }
      });
      fetchProducts();
    } catch {
      alert("Delete failed!");
    }
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <h1 className="text-4xl font-extrabold text-purple-600 mb-2 text-center">
        Admin Dashboard
      </h1>
      <div className="h-1 w-32 bg-gradient-to from-purple-500 to-pink-500 mx-auto rounded-full mb-8"></div>

      {/* Search Bar */}
      <div className="max-w-md mx-auto mb-8">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
        />
      </div>

      {/* Product Form */}
      <div className="max-w-3xl mx-auto mb-10">
        <AdminProductForm
          fetchProducts={fetchProducts}
          editingProduct={editingProduct}
          setEditingProduct={setEditingProduct}
        />
      </div>

      {/* Products Grid */}
      {loading ? (
        <p className="text-center text-gray-500 text-lg">Loading products...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
            <div
              key={p._id}
              className="bg-white rounded-xl shadow-md hover:shadow-2xl hover:scale-105 transition p-4 flex flex-col"
            >
              <img
                src={p.imageUrl}
                alt={p.name}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h3 className="font-bold text-lg mb-1 text-gray-800">{p.name}</h3>
              <p className="text-purple-600 font-semibold mb-1">${p.price}</p>
              <span
                className={`px-2 py-1 rounded-full text-xs font-semibold mb-4 ${
                  p.countInStock > 10
                    ? "bg-green-100 text-green-800"
                    : p.countInStock > 0
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {p.countInStock > 0 ? `In Stock: ${p.countInStock}` : "Out of Stock"}
              </span>

              <div className="mt-auto flex justify-between">
                <button
                  onClick={() => setEditingProduct(p)}
                  className="bg-gradient-to from-yellow-400 to-yellow-500 text-white px-4 py-2 rounded-lg hover:scale-105 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(p._id)}
                  className="bg-gradient-to from-red-500 to-red-600 text-white px-4 py-2 rounded-lg hover:scale-105 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
