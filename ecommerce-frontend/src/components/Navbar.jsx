import { Link } from 'react-router-dom';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cartCount } = useCart();
  
  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between">
          <div className="flex space-x-7">
            <Link to="/" className="flex items-center py-4 px-2">
              <span className="font-semibold text-gray-500 text-lg">FashionStore</span>
            </Link>
          </div>
          
          <div className="flex items-center space-x-3">
            <Link to="/cart" className="py-4 px-2 relative">
              <ShoppingCartIcon className="h-6 w-6 text-gray-500" />
              {cartCount > 0 && (
                <span className="absolute top-2 right-0 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link to="/login" className="py-2 px-2 text-gray-500 hover:text-gray-900">
              Login
            </Link>
            <Link to="/register" className="py-2 px-2 text-gray-500 hover:text-gray-900">
              Registrar
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}