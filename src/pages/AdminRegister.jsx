import { useState } from "react";
import { API } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function AdminRegister() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleAdminRegister = async (e) => {
    e.preventDefault();
    try {
      await API.post("/admin/register", { name, email, password });
      alert("🎉 Admin registered successfully! Please login.");
      navigate("/admin/login");
    } catch (err) {
      alert(err.response?.data?.message || "⚠️ Registration failed! Try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to from-purple-100 to-pink-100 p-5">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-gray-200 p-8">
        <h1 className="text-3xl font-extrabold mb-6 text-center text-purple-700">
          Admin Register
        </h1>
        <form onSubmit={handleAdminRegister} className="flex flex-col gap-5">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            required
          />
          <button className="bg-gradient-to from-purple-600 to-pink-500 text-purple-400 py-3 rounded-xl font-semibold hover:scale-105 transition transform">
            Register
          </button>
        </form>
        <p className="text-sm text-center mt-4 text-gray-600">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/admin/login")}
            className="text-purple-600 hover:underline cursor-pointer"
          >
            Login here
          </span>
        </p>
      </div>
    </div>
  );
}
