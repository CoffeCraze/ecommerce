import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProductDetails } from '../services/api';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  
  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await fetchProductDetails(id);
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.error('Error loading product:', error);
        setLoading(false);
      }
    };
    
    loadProduct();
  }, [id]);
  
  const handleAddToCart = () => {
    addToCart(product, quantity);
  };
  
  if (loading) return <div className="text-center py-8">Carregando produto...</div>;
  if (!product) return <div className="text-center py-8">Produto não encontrado</div>;
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-4 rounded-lg shadow">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-auto rounded"
          />
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h1>
          <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-4">
            {product.category}
          </span>
          
          <p className="text-gray-600 mb-6">{product.description}</p>
          
          <div className="mb-6">
            <span className="text-3xl font-bold text-indigo-600">
              R$ {product.price.toFixed(2)}
            </span>
            {product.stock > 0 ? (
              <span className="ml-2 text-sm text-green-600">Em estoque</span>
            ) : (
              <span className="ml-2 text-sm text-red-600">Esgotado</span>
            )}
          </div>
          
          <div className="flex items-center mb-6">
            <label htmlFor="quantity" className="mr-2 text-gray-700">Quantidade:</label>
            <input
              type="number"
              id="quantity"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-16 px-2 py-1 border rounded"
            />
          </div>
          
          <button
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className={`px-6 py-2 rounded font-medium ${
              product.stock > 0 
                ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                : 'bg-gray-400 text-gray-700 cursor-not-allowed'
            }`}
          >
            {product.stock > 0 ? 'Adicionar ao Carrinho' : 'Esgotado'}
          </button>
        </div>
      </div>
    </div>
  );
}