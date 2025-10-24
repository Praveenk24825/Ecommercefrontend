import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="border rounded shadow hover:shadow-xl transition p-4 bg-white">
      <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover mb-2 rounded" />
      <h2 className="font-semibold text-lg">{product.name}</h2>
      <p className="text-purple-600 font-bold">${product.price}</p>
      <Link to={`/products/${product._id}`} className="text-indigo-600 underline mt-2 block">
        View Details
      </Link>
    </div>
  );
}
