import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    cartTotal, 
    cartCount 
  } = useCart();
  
  if (cartCount === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Seu carrinho está vazio</h1>
        <Link 
          to="/" 
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Continuar comprando
        </Link>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Seu Carrinho</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="divide-y divide-gray-200">
              {cart.map(item => (
                <div key={item.product._id} className="p-4 flex">
                  <img 
                    src={item.product.image} 
                    alt={item.product.name} 
                    className="w-20 h-20 object-cover rounded"
                  />
                  
                  <div className="ml-4 flex-1">
                    <div className="flex justify-between">
                      <Link 
                        to={`/product/${item.product._id}`} 
                        className="text-lg font-medium text-indigo-600 hover:text-indigo-800"
                      >
                        {item.product.name}
                      </Link>
                      <button 
                        onClick={() => removeFromCart(item.product._id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        Remover
                      </button>
                    </div>
                    
                    <p className="text-gray-600">{item.product.category}</p>
                    
                    <div className="mt-2 flex justify-between items-center">
                      <div className="flex items-center">
                        <label htmlFor={`quantity-${item.product._id}`} className="mr-2">Qtd:</label>
                        <input
                          type="number"
                          id={`quantity-${item.product._id}`}
                          min="1"
                          value={item.quantity}
                          onChange={(e) => 
                            updateQuantity(item.product._id, parseInt(e.target.value) || 1)
                          }
                          className="w-16 px-2 py-1 border rounded"
                        />
                      </div>
                      
                      <span className="text-lg font-semibold">
                        R$ {(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Resumo do Pedido</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span>Subtotal ({cartCount} itens)</span>
                <span>R$ {cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Frete</span>
                <span>Grátis</span>
              </div>
              <div className="border-t pt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>R$ {cartTotal.toFixed(2)}</span>
              </div>
            </div>
            
            <Link
              to="/checkout"
              className="block w-full text-center px-6 py-3 bg-indigo-600 text-white font-medium rounded hover:bg-indigo-700"
            >
              Finalizar Compra
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}