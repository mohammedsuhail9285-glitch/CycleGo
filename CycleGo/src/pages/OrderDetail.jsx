import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Package, Truck, CheckCircle, ArrowLeft } from 'lucide-react';
import api from '../services/api';

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await api.get(`/orders/${id}`);
        setOrder(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) {
    return <div className="text-center py-20 font-bold">Loading Order Details...</div>;
  }

  if (!order) {
    return <div className="text-center py-20 font-bold">Order not found</div>;
  }

  const steps = ['Placed', 'Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'];
  const currentStepIndex = steps.indexOf(order.fulfillment.status);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/profile" className="flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-primary-600 mb-6">
        <ArrowLeft size={16} /> Back to Orders
      </Link>
      
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Order Details</h1>
          <p className="text-neutral-500 mt-1">Order ID: {order._id}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-neutral-500">Placed on <span className="font-semibold text-neutral-900">{new Date(order.createdAt).toLocaleString()}</span></p>
        </div>
      </div>

      {/* Order Tracker */}
      <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 p-6 sm:p-10 mb-8">
        <h3 className="text-lg font-bold text-neutral-900 mb-8">Tracking Status</h3>
        
        <div className="relative">
          <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-neutral-200">
            <div style={{ width: `${(Math.max(0, currentStepIndex) / (steps.length - 1)) * 100}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-primary-500 transition-all duration-1000"></div>
          </div>
          
          <div className="flex justify-between text-xs sm:text-sm font-medium text-neutral-500 relative -top-2">
            {steps.map((step, idx) => {
              const isCompleted = idx <= currentStepIndex;
              const isCurrent = idx === currentStepIndex;
              return (
                <div key={step} className={`flex flex-col items-center w-20 sm:w-24 -ml-10 sm:-ml-12 ${isCompleted ? 'text-primary-600 font-bold' : ''}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center mb-2 z-10 ${isCompleted ? 'bg-primary-600 text-white' : 'bg-neutral-200'}`}>
                    {isCompleted && <CheckCircle size={14} />}
                  </div>
                  <span className="text-center leading-tight">{step}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Order Items */}
        <div className="md:col-span-2 space-y-4">
          <h3 className="text-xl font-bold text-neutral-900 mb-4">Items Ordered</h3>
          {order.orderItems.map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-4 flex items-center gap-4">
              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl border border-neutral-200" />
              <div className="flex-1">
                <Link to={`/products/${item.product}`} className="font-bold text-neutral-900 hover:text-primary-600 line-clamp-1">{item.name}</Link>
                <p className="text-sm text-neutral-500 mt-1">₹{item.price.toLocaleString()} × {item.qty}</p>
              </div>
              <div className="font-bold text-neutral-900">
                ₹{(item.price * item.qty).toLocaleString()}
              </div>
            </div>
          ))}
        </div>

        {/* Order Details Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 p-6">
            <h3 className="text-lg font-bold text-neutral-900 mb-4 border-b border-neutral-100 pb-3">Delivery Information</h3>
            <div className="space-y-4 text-sm">
              <div>
                <span className="block text-neutral-500 mb-1">Method</span>
                <span className="font-semibold text-neutral-900 flex items-center gap-2"><Truck size={16}/> {order.fulfillment.type}</span>
              </div>
              <div>
                <span className="block text-neutral-500 mb-1">Shipping Address</span>
                <span className="font-medium text-neutral-900 block">{order.user.name}</span>
                <span className="text-neutral-600 block">{order.shippingAddress.address}</span>
                <span className="text-neutral-600 block">{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.postalCode}</span>
                <span className="text-neutral-600 block">Phone: {order.shippingAddress.phone}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 p-6">
            <h3 className="text-lg font-bold text-neutral-900 mb-4 border-b border-neutral-100 pb-3">Payment Summary</h3>
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between text-neutral-600">
                <span>Method</span>
                <span className="font-medium text-neutral-900">{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between text-neutral-600">
                <span>Status</span>
                <span className={`font-medium ${order.isPaid ? 'text-green-600' : 'text-amber-600'}`}>{order.isPaid ? 'Paid' : 'Pending'}</span>
              </div>
              <div className="flex justify-between text-neutral-600 pt-2">
                <span>Items Subtotal</span>
                <span className="font-medium text-neutral-900">₹{order.billingDetails.itemsPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-neutral-600">
                <span>GST (12%)</span>
                <span className="font-medium text-neutral-900">₹{order.billingDetails.taxPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-neutral-600">
                <span>Shipping</span>
                <span className="font-medium text-neutral-900">{order.billingDetails.shippingPrice === 0 ? 'Free' : `₹${order.billingDetails.shippingPrice.toLocaleString()}`}</span>
              </div>
            </div>
            <div className="border-t border-neutral-100 pt-3 flex justify-between items-center">
              <span className="font-bold text-neutral-900">Total</span>
              <span className="text-xl font-extrabold text-primary-600">₹{order.billingDetails.totalPrice.toLocaleString()}</span>
            </div>
            
            {/* WhatsApp Integration Button */}
            <div className="mt-6 pt-4 border-t border-neutral-100">
              <button 
                onClick={() => {
                  const itemsList = order.orderItems.map(item => `${item.qty}x ${item.name}`).join('%0A');
                  const message = `*New Order Alert!*%0A%0A*Order ID:* ${order._id}%0A*Customer:* ${order.user.name}%0A*Phone:* ${order.shippingAddress.phone}%0A%0A*Items Ordered:*%0A${itemsList}%0A%0A*Total Amount:* ₹${order.billingDetails.totalPrice.toLocaleString()}%0A*Payment Method:* ${order.paymentMethod}%0A*Delivery Method:* ${order.fulfillment.type}%0A%0A*Address:*%0A${order.shippingAddress.address}, ${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.postalCode}`;
                  window.open(`https://wa.me/916382597408?text=${message}`, '_blank');
                }}
                className="w-full flex justify-center items-center gap-2 py-3 px-4 rounded-xl shadow-sm text-sm font-bold text-white bg-[#25D366] hover:bg-[#1ebe5d] transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
                </svg>
                Send Order to Owner via WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
