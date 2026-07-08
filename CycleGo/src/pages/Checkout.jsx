import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Truck, CreditCard, ShieldCheck } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1); // 1: Address, 2: Payment, 3: Confirm
  
  // Address State
  const [address, setAddress] = useState(user?.addresses?.[0]?.address || '');
  const [city, setCity] = useState(user?.addresses?.[0]?.city || 'Pollachi');
  const [postalCode, setPostalCode] = useState(user?.addresses?.[0]?.postalCode || '');
  const [state, setState] = useState('Tamil Nadu');
  const [phone, setPhone] = useState(user?.phone || '');
  const [fulfillmentType, setFulfillmentType] = useState('Home Delivery');

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState('Razorpay (UPI/Cards)');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const gst = cartTotal * 0.12;
  const grandTotal = cartTotal + gst;

  useEffect(() => {
    if (!user) {
      navigate('/login?redirect=/checkout');
    }
    if (cart.cartItems.length === 0 && step === 1) {
      navigate('/cart');
    }
  }, [user, cart, navigate, step]);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const orderItems = cart.cartItems.map(item => ({
        product: item.product,
        name: item.name,
        image: item.image,
        price: item.price,
        qty: item.qty
      }));

      const shippingAddress = { address, city, postalCode, state, phone };

      if (paymentMethod === 'Razorpay (UPI/Cards)') {
        const isScriptLoaded = await loadRazorpayScript();
        if (!isScriptLoaded) {
          alert('Failed to load Razorpay SDK. Please check your internet connection.');
          setIsProcessing(false);
          return;
        }

        // 1. Initiate order payment on backend
        const { data: rzpOrder } = await api.post('/orders/payment/initiate', { totalPrice: grandTotal });

        // 2. Configure Razorpay checkout
        const options = {
          key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_12345', // key placeholder
          amount: rzpOrder.amount,
          currency: rzpOrder.currency,
          name: 'Cycle Stores',
          description: 'Bicycle Purchase',
          order_id: rzpOrder.id,
          handler: async (response) => {
            try {
              // 3. Complete checkout on backend verification
              const orderData = {
                orderItems,
                shippingAddress,
                paymentMethod,
                itemsPrice: cartTotal,
                taxPrice: gst,
                shippingPrice: 0,
                totalPrice: grandTotal,
                fulfillmentType,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature
              };

              const { data: createdOrder } = await api.post('/orders', orderData);
              setOrderId(createdOrder._id);
              await clearCart();
              setStep(3);
            } catch (error) {
              alert(error.response?.data?.message || 'Razorpay payment verification failed.');
            }
          },
          prefill: {
            name: user?.name || '',
            email: user?.email || '',
            contact: phone || user?.phone || ''
          },
          theme: {
            color: '#16a34a'
          },
          modal: {
            ondismiss: () => {
              setIsProcessing(false);
            }
          }
        };

        const paymentObject = new window.Razorpay(options);
        paymentObject.open();

      } else {
        // Cash on Delivery direct order
        const orderData = {
          orderItems,
          shippingAddress,
          paymentMethod,
          itemsPrice: cartTotal,
          taxPrice: gst,
          shippingPrice: 0,
          totalPrice: grandTotal,
          fulfillmentType
        };

        const { data: createdOrder } = await api.post('/orders', orderData);
        setOrderId(createdOrder._id);
        await clearCart();
        setStep(3);
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to place order.');
      setIsProcessing(false);
    }
  };

  if (step === 3) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="bg-white p-12 rounded-3xl shadow-sm border border-neutral-100 flex flex-col items-center">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6">
            <CheckCircle size={48} className="text-green-500" />
          </div>
          <h1 className="text-4xl font-extrabold text-neutral-900 mb-4">Order Confirmed!</h1>
          <p className="text-lg text-neutral-600 mb-2">Thank you for shopping at Cycle Stores.</p>
          <p className="text-neutral-500 mb-8">Your order ID is: <span className="font-bold text-neutral-900">{orderId}</span></p>
          <button onClick={() => navigate('/profile')} className="btn-primary">
            View Order Status
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Stepper */}
      <div className="max-w-3xl mx-auto mb-12">
        <div className="flex items-center justify-center gap-4 text-sm font-semibold">
          <div className={`flex items-center gap-2 ${step >= 1 ? 'text-primary-600' : 'text-neutral-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-primary-600 text-white' : 'bg-neutral-200'}`}>1</div>
            Delivery
          </div>
          <div className="h-1 w-12 bg-neutral-200 rounded">
            <div className={`h-full rounded ${step >= 2 ? 'bg-primary-600' : ''}`} style={{ width: step >= 2 ? '100%' : '0%' }}></div>
          </div>
          <div className={`flex items-center gap-2 ${step >= 2 ? 'text-primary-600' : 'text-neutral-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-primary-600 text-white' : 'bg-neutral-200'}`}>2</div>
            Payment
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content */}
        <div className="flex-1">
          {step === 1 && (
            <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-3">
                <Truck className="text-primary-600" /> Delivery Details
              </h2>
              
              <div className="mb-8">
                <label className="block text-sm font-medium text-neutral-700 mb-3">Fulfillment Method</label>
                <div className="flex gap-4">
                  <label className={`flex-1 flex flex-col p-4 border rounded-xl cursor-pointer transition-all ${fulfillmentType === 'Home Delivery' ? 'border-primary-500 bg-primary-50' : 'border-neutral-200 hover:border-primary-300'}`}>
                    <input type="radio" name="fulfillment" value="Home Delivery" checked={fulfillmentType === 'Home Delivery'} onChange={(e) => setFulfillmentType(e.target.value)} className="sr-only" />
                    <span className="font-bold text-neutral-900">Home Delivery</span>
                    <span className="text-sm text-neutral-500">Free in Pollachi</span>
                  </label>
                  <label className={`flex-1 flex flex-col p-4 border rounded-xl cursor-pointer transition-all ${fulfillmentType === 'Store Pickup' ? 'border-primary-500 bg-primary-50' : 'border-neutral-200 hover:border-primary-300'}`}>
                    <input type="radio" name="fulfillment" value="Store Pickup" checked={fulfillmentType === 'Store Pickup'} onChange={(e) => setFulfillmentType(e.target.value)} className="sr-only" />
                    <span className="font-bold text-neutral-900">Store Pickup</span>
                    <span className="text-sm text-neutral-500">Available Today</span>
                  </label>
                </div>
              </div>

              {fulfillmentType === 'Home Delivery' && (
                <form id="address-form" onSubmit={handleAddressSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Street Address</label>
                    <input type="text" required value={address} onChange={(e) => setAddress(e.target.value)} className="w-full p-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">City</label>
                      <select value={city} onChange={(e) => setCity(e.target.value)} className="w-full p-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none">
                        <option value="Pollachi">Pollachi</option>
                        <option value="Coimbatore">Coimbatore</option>
                        <option value="Udumalpet">Udumalpet</option>
                        <option value="Valparai">Valparai</option>
                        <option value="Kinathukadavu">Kinathukadavu</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">PIN Code</label>
                      <input type="text" required value={postalCode} onChange={(e) => setPostalCode(e.target.value)} className="w-full p-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">State</label>
                      <input type="text" required value={state} readOnly className="w-full p-3 bg-neutral-50 border border-neutral-300 rounded-xl outline-none text-neutral-500" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">Phone Number</label>
                      <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none" />
                    </div>
                  </div>
                </form>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-3">
                <CreditCard className="text-primary-600" /> Secure Payment
              </h2>
              
              <div className="space-y-4 mb-8">
                <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'Razorpay (UPI/Cards)' ? 'border-primary-500 bg-primary-50' : 'border-neutral-200 hover:border-primary-300'}`}>
                  <input type="radio" name="payment" value="Razorpay (UPI/Cards)" checked={paymentMethod === 'Razorpay (UPI/Cards)'} onChange={(e) => setPaymentMethod(e.target.value)} className="mr-3 text-primary-600 focus:ring-primary-500" />
                  <div>
                    <span className="font-bold text-neutral-900 block">Razorpay Secure</span>
                    <span className="text-sm text-neutral-500">Pay via UPI, Credit/Debit Cards, or Netbanking</span>
                  </div>
                </label>
                
                <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === 'Cash on Delivery' ? 'border-primary-500 bg-primary-50' : 'border-neutral-200 hover:border-primary-300'}`}>
                  <input type="radio" name="payment" value="Cash on Delivery" checked={paymentMethod === 'Cash on Delivery'} onChange={(e) => setPaymentMethod(e.target.value)} className="mr-3 text-primary-600 focus:ring-primary-500" />
                  <div>
                    <span className="font-bold text-neutral-900 block">Cash on Delivery / Pay at Store</span>
                    <span className="text-sm text-neutral-500">Pay when you receive the bicycle</span>
                  </div>
                </label>
              </div>

              {paymentMethod === 'Razorpay (UPI/Cards)' && (
                <div className="p-6 bg-neutral-50 rounded-xl border border-neutral-200 text-center text-sm text-neutral-600 mb-8">
                  <ShieldCheck size={32} className="mx-auto text-green-500 mb-2" />
                  You will be redirected to Razorpay's secure gateway after clicking Pay Now.
                  <br/>(Simulation mode active)
                </div>
              )}
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="w-full lg:w-96 flex-shrink-0">
          <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 p-6 sticky top-28">
            <h2 className="text-xl font-bold text-neutral-900 mb-6 border-b border-neutral-100 pb-4">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              {cart.cartItems.map((item) => (
                <div key={item.product} className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-neutral-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <h4 className="text-sm font-semibold text-neutral-900 truncate">{item.name}</h4>
                    <span className="text-xs text-neutral-500">Qty: {item.qty}</span>
                  </div>
                  <div className="font-bold text-sm">₹{(item.price * item.qty).toLocaleString()}</div>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-sm mb-6 pt-4 border-t border-neutral-100">
              <div className="flex justify-between text-neutral-600">
                <span>Subtotal</span>
                <span className="font-semibold text-neutral-900">₹{cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-neutral-600">
                <span>GST (12%)</span>
                <span className="font-semibold text-neutral-900">₹{gst.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-green-600 font-medium">
                <span>Delivery</span>
                <span>Free</span>
              </div>
            </div>
            
            <div className="border-t border-neutral-100 pt-4 mb-6 flex justify-between items-center">
              <span className="text-lg font-bold text-neutral-900">Total</span>
              <span className="text-2xl font-extrabold text-primary-600">₹{grandTotal.toLocaleString()}</span>
            </div>

            {step === 1 ? (
              <button 
                form="address-form" 
                type="submit" 
                onClick={(e) => {
                  if (fulfillmentType === 'Store Pickup') {
                    e.preventDefault();
                    setStep(2);
                  }
                }}
                className="w-full btn-primary py-4 text-lg font-bold"
              >
                Continue to Payment
              </button>
            ) : (
              <button 
                onClick={handlePaymentSubmit}
                disabled={isProcessing}
                className="w-full btn-primary py-4 text-lg font-bold flex justify-center items-center gap-2"
              >
                {isProcessing ? 'Processing Securely...' : `Pay ₹${grandTotal.toLocaleString()}`}
              </button>
            )}
            
            {step === 2 && (
              <button onClick={() => setStep(1)} className="w-full text-center mt-4 text-sm font-medium text-neutral-500 hover:text-neutral-900">
                Back to Delivery Details
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
