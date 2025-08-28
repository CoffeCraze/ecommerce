import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <Link to={`/product/${product._id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
      </Link>

      <div className="p-4">
        <Link to={`/product/${product._id}`} className="block">
          <h3 className="text-lg font-semibold text-gray-800 hover:text-indigo-600 mb-1">
            {product.name}
          </h3>
        </Link>
        <span className="text-gray-600">{product.category}</span>

        <div className="mt-3 flex justify-between items-center">
          <span className="text-lg font-bold text-indigo-600">
            R$ {product.price.toFixed(2)}
          </span>

          <button
            onClick={() => addToCart(product)}
            className="px-3 py-1 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700 transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
