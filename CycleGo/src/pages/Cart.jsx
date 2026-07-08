import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { Trash2, ShieldCheck, ArrowRight, ShoppingCart } from 'lucide-react';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, cartTotal, loading } = useCart();
  const navigate = useNavigate();

  if (loading) {
    return <div className="text-center py-20 text-xl font-bold">Loading Cart...</div>;
  }

  if (!cart.cartItems || cart.cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <div className="bg-white p-12 rounded-3xl shadow-sm border border-neutral-100 flex flex-col items-center justify-center">
          <div className="w-32 h-32 bg-primary-50 rounded-full flex items-center justify-center mb-6">
            <ShoppingCart size={48} className="text-primary-500" />
          </div>
          <h2 className="text-3xl font-extrabold text-neutral-900 mb-4">Your cart is empty</h2>
          <p className="text-neutral-500 mb-8 max-w-md">Looks like you haven't added any bicycles or accessories to your cart yet.</p>
          <Link to="/products" className="btn-primary flex items-center gap-2">
            Start Shopping <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  const gst = cartTotal * 0.12; // 12% GST
  const grandTotal = cartTotal + gst;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-neutral-900 mb-8">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1 space-y-4">
          <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden">
            <div className="hidden sm:grid grid-cols-12 gap-4 p-4 bg-neutral-50 border-b border-neutral-100 text-sm font-semibold text-neutral-500 uppercase tracking-wider">
              <div className="col-span-6">Product Details</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Price</div>
              <div className="col-span-2 text-center">Action</div>
            </div>
            
            <div className="divide-y divide-neutral-100">
              {cart.cartItems.map((item) => (
                <div key={item.product} className="p-4 sm:p-6 flex flex-col sm:grid sm:grid-cols-12 gap-4 items-center">
                  <div className="col-span-6 flex items-center gap-4 w-full">
                    <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-xl border border-neutral-200" />
                    <div className="flex flex-col">
                      <Link to={`/products/${item.product}`} className="font-bold text-neutral-900 hover:text-primary-600 line-clamp-2">
                        {item.name}
                      </Link>
                      <span className="text-sm text-neutral-500 mt-1">₹{item.price.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div className="col-span-2 w-full sm:w-auto flex justify-center">
                    <div className="flex items-center border border-neutral-200 rounded-lg bg-white">
                      <button 
                        onClick={() => updateQuantity(item.product, item.qty - 1)}
                        className="px-3 py-1 text-neutral-500 hover:bg-neutral-100 font-bold"
                      >-</button>
                      <span className="px-3 py-1 font-semibold text-neutral-900 border-x border-neutral-200 w-12 text-center">{item.qty}</span>
                      <button 
                        onClick={() => updateQuantity(item.product, item.qty + 1)}
                        className="px-3 py-1 text-neutral-500 hover:bg-neutral-100 font-bold"
                      >+</button>
                    </div>
                  </div>
                  
                  <div className="col-span-2 w-full sm:w-auto text-right font-bold text-neutral-900">
                    ₹{(item.price * item.qty).toLocaleString()}
                  </div>
                  
                  <div className="col-span-2 w-full sm:w-auto text-center">
                    <button 
                      onClick={() => removeFromCart(item.product)}
                      className="p-2 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-96 flex-shrink-0">
          <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 p-6 sticky top-28">
            <h2 className="text-xl font-bold text-neutral-900 mb-6 border-b border-neutral-100 pb-4">Order Summary</h2>
            
            <div className="space-y-4 text-sm mb-6">
              <div className="flex justify-between text-neutral-600">
                <span>Subtotal ({cart.cartItems.length} items)</span>
                <span className="font-semibold text-neutral-900">₹{cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-neutral-600">
                <span>GST (12%)</span>
                <span className="font-semibold text-neutral-900">₹{gst.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-green-600 font-medium">
                <span>Delivery Charge</span>
                <span>Free (Pollachi)</span>
              </div>
            </div>
            
            <div className="border-t border-neutral-100 pt-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-neutral-900">Total</span>
                <span className="text-2xl font-extrabold text-primary-600">₹{grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="w-full btn-primary py-4 text-lg font-bold flex justify-center items-center gap-2 mb-4"
            >
              Proceed to Checkout <ArrowRight size={20} />
            </button>

            <div className="flex items-center justify-center gap-2 text-xs text-neutral-500">
              <ShieldCheck size={16} className="text-green-500" />
              <span>Safe and Secure Payments</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
