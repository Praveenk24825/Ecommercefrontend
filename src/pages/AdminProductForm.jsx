import { useState, useEffect } from "react";
import { API } from "../api/api";

export default function AdminProductForm({ fetchProducts, editingProduct, setEditingProduct }) {
  const [form, setForm] = useState({ name: "", price: "", description: "", countInStock: "", imageUrl: "" });

  useEffect(() => {
    if (editingProduct) {
      setForm(editingProduct);
    }
  }, [editingProduct]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = JSON.parse(localStorage.getItem("adminInfo")).token;
      if (editingProduct) {
        await API.put(`/api/products/${editingProduct._id}`, form, { headers: { Authorization: `Bearer ${token}` } });
        setEditingProduct(null);
        alert("Product updated!");
      } else {
        await API.post("/api/products", form, { headers: { Authorization: `Bearer ${token}` } });
        alert("Product added!");
      }
      setForm({ name: "", price: "", description: "", countInStock: "", imageUrl: "" });
      fetchProducts();
    } catch {
      alert("Action failed!");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 flex flex-col gap-4">
      <h2 className="text-2xl font-bold text-purple-600 mb-2">{editingProduct ? "Edit Product" : "Add New Product"}</h2>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Product Name" className="border p-2 rounded-lg focus:ring-2 focus:ring-purple-500" required />
      <input name="price" value={form.price} onChange={handleChange} type="number" placeholder="Price" className="border p-2 rounded-lg focus:ring-2 focus:ring-purple-500" required />
      <input name="countInStock" value={form.countInStock} onChange={handleChange} type="number" placeholder="Stock Count" className="border p-2 rounded-lg focus:ring-2 focus:ring-purple-500" required />
      <input name="imageUrl" value={form.imageUrl} onChange={handleChange} placeholder="Image URL" className="border p-2 rounded-lg focus:ring-2 focus:ring-purple-500" required />
      <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="border p-2 rounded-lg focus:ring-2 focus:ring-purple-500" required />
      <button className="bg-gradient-to from-purple-500 to-pink-500 text-purple-600 px-6 py-2 rounded-lg hover:scale-105 transition">
        {editingProduct ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
}
