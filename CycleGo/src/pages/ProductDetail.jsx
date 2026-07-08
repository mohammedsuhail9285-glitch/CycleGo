import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, Shield, RotateCcw, Truck, ChevronRight } from 'lucide-react';
import api from '../services/api';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import ProductCard from '../components/product/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState('');
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [frequentlyBought, setFrequentlyBought] = useState([]);
  const { addToCart } = useCart();
  const { user, toggleWishlist } = useAuth();
  
  // Q&A state
  const [newQuestion, setNewQuestion] = useState('');

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
      setActiveImage(data.assets.images[0]);
      
      // Save to recently viewed
      saveToRecentlyViewed(data);

      // Fetch related (same category)
      const relatedRes = await api.get(`/products?category=${encodeURIComponent(data.category)}`);
      setRelatedProducts(relatedRes.data.products.filter(p => p._id !== data._id).slice(0, 4));

      // Fetch frequently bought (mocked by picking random accessories or same brand)
      const freqRes = await api.get(`/products?category=Accessories`);
      setFrequentlyBought(freqRes.data.products.filter(p => p._id !== data._id).slice(0, 2));

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const saveToRecentlyViewed = (prod) => {
    try {
      let recent = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
      recent = recent.filter(p => p._id !== prod._id);
      recent.unshift(prod);
      recent = recent.slice(0, 5); // Keep last 5
      localStorage.setItem('recentlyViewed', JSON.stringify(recent));
    } catch (e) {
      console.error(e);
    }
  };

  const handleBuyNow = () => {
    addToCart(product, 1);
    navigate('/checkout');
  };

  const handleAddAllToCart = () => {
    addToCart(product, 1);
    frequentlyBought.forEach(p => addToCart(p, 1));
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 flex gap-8">
        <div className="w-1/2 h-96 bg-neutral-200 animate-pulse rounded-2xl"></div>
        <div className="w-1/2 space-y-4">
          <div className="h-8 bg-neutral-200 animate-pulse w-3/4 rounded"></div>
          <div className="h-6 bg-neutral-200 animate-pulse w-1/4 rounded"></div>
          <div className="h-32 bg-neutral-200 animate-pulse rounded"></div>
        </div>
      </div>
    );
  }

  if (!product) {
    return <div className="text-center py-20 text-xl font-bold">Product not found</div>;
  }

  const stockCount = product.inventory?.stockCount || 0;
  const inStock = stockCount > 0;
  const lowStock = inStock && stockCount <= 5;
  const price = product.pricing?.price || 0;
  const mrp = product.pricing?.mrp || price;
  const discount = product.pricing?.discount || 0;
  
  const isWishlisted = user?.wishlist?.includes(product._id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center text-sm text-neutral-500 mb-6">
        <Link to="/" className="hover:text-primary-600">Home</Link>
        <ChevronRight className="w-4 h-4 mx-2" />
        <Link to={`/products?category=${encodeURIComponent(product.category)}`} className="hover:text-primary-600">{product.category}</Link>
        <ChevronRight className="w-4 h-4 mx-2" />
        <span className="text-neutral-900 font-semibold">{product.name}</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-12 bg-white p-6 md:p-10 rounded-3xl shadow-sm border border-neutral-100">
        
        {/* Gallery Section */}
        <div className="w-full lg:w-1/2 flex gap-4">
          <div className="flex flex-col gap-4 w-20 flex-shrink-0">
            {product.assets.images.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setActiveImage(img)}
                className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${activeImage === img ? 'border-primary-500 opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          <div className="flex-1 bg-neutral-50 rounded-2xl overflow-hidden flex items-center justify-center relative cursor-zoom-in p-4">
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-[#cc0c39] text-white text-sm font-bold px-3 py-1 rounded">
                {discount}% off
              </span>
            )}
            <img src={activeImage} alt={product.name} className="max-w-full max-h-[500px] object-contain mix-blend-multiply" />
          </div>
        </div>

        {/* Details Section */}
        <div className="w-full lg:w-1/2 flex flex-col">
          <div className="mb-2">
            <span className="text-sm font-bold text-primary-600 uppercase tracking-wider">{product.brand}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 leading-tight mb-4">
            {product.name}
          </h1>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex text-amber-400 text-lg">
              {'★'.repeat(Math.round(product.ratings?.average || 0))}{'☆'.repeat(5 - Math.round(product.ratings?.average || 0))}
            </div>
            <span className="text-sm text-primary-600 font-medium hover:underline cursor-pointer">
              {product.ratings?.count || 0} Reviews
            </span>
          </div>

          <div className="mb-8 border-b border-neutral-100 pb-8">
            <div className="flex items-end gap-3 mb-2">
              <span className="text-4xl font-extrabold text-[#B12704]">₹{price.toLocaleString()}</span>
              {mrp > price && (
                <>
                  <span className="text-lg text-neutral-500 line-through mb-1">M.R.P: ₹{mrp.toLocaleString()}</span>
                </>
              )}
            </div>
            <p className="text-sm text-neutral-500">Inclusive of all taxes. EMI starts at ₹{product.pricing?.emiStartingFrom || 1000}/mo.</p>
          </div>

          <div className="mb-8">
            {/* Stock Urgency Indicator */}
            <div className="mb-4">
              {inStock ? (
                lowStock ? (
                  <div className="text-[#B12704] font-medium text-lg">
                    Only {stockCount} left in stock - order soon.
                  </div>
                ) : (
                  <div className="text-[#007600] font-medium text-lg">
                    In Stock.
                  </div>
                )
              ) : (
                <div className="text-[#B12704] font-medium text-lg">
                  Currently unavailable.
                </div>
              )}
            </div>
            
            <div className="flex flex-col gap-4">
              <div className="flex gap-4">
                <button 
                  onClick={() => addToCart(product)}
                  disabled={!inStock}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-full font-bold text-sm transition-all ${inStock ? 'bg-[#f0c14b] text-neutral-900 hover:bg-[#e2b033] border border-[#a88734] shadow-sm' : 'bg-neutral-200 text-neutral-500 cursor-not-allowed'}`}
                >
                  <ShoppingCart size={18} />
                  {inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
                <button 
                  onClick={() => {
                    if(!user) {
                      alert('Please login to add to wishlist');
                      return;
                    }
                    toggleWishlist(product._id);
                  }}
                  className={`p-3 rounded-full border transition-all shadow-sm ${
                    isWishlisted 
                    ? 'border-red-500 bg-red-50 text-red-500' 
                    : 'border-neutral-300 text-neutral-600 hover:text-red-500 hover:border-red-500 hover:bg-red-50'
                  }`}
                >
                  <Heart size={20} className={isWishlisted ? "fill-current" : ""} />
                </button>
              </div>
              
              {/* Buy Now Button */}
              {inStock && (
                <button 
                  onClick={handleBuyNow}
                  className="w-full flex items-center justify-center py-3 rounded-full font-bold text-sm bg-[#ffa41c] hover:bg-[#fa8900] text-neutral-900 border border-[#a88734] shadow-sm transition-all"
                >
                  Buy Now
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-t border-neutral-100">
            <div className="flex flex-col items-center text-center gap-2">
              <div className="p-3 bg-primary-50 text-primary-600 rounded-full"><Truck size={20} /></div>
              <span className="text-xs font-semibold text-neutral-700">Free Assembly<br/>& Delivery</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="p-3 bg-primary-50 text-primary-600 rounded-full"><Shield size={20} /></div>
              <span className="text-xs font-semibold text-neutral-700">1 Year<br/>Warranty</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="p-3 bg-primary-50 text-primary-600 rounded-full"><RotateCcw size={20} /></div>
              <span className="text-xs font-semibold text-neutral-700">7 Days<br/>Easy Return</span>
            </div>
          </div>

        </div>
      </div>

      {/* Frequently Bought Together */}
      {frequentlyBought.length > 0 && (
        <div className="mt-12 bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-neutral-100">
          <h2 className="text-2xl font-bold text-[#c45500] mb-6">Frequently bought together</h2>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex items-center flex-wrap gap-4 flex-1">
              <div className="w-32">
                 <img src={activeImage} alt={product.name} className="w-full object-contain mix-blend-multiply" />
              </div>
              <span className="text-2xl font-bold text-neutral-300">+</span>
              {frequentlyBought.map((fp, i) => (
                <div key={fp._id} className="flex items-center gap-4">
                  <div className="w-24">
                     <img src={fp.assets.images[0]} alt={fp.name} className="w-full object-contain mix-blend-multiply" />
                  </div>
                  {i < frequentlyBought.length - 1 && <span className="text-2xl font-bold text-neutral-300">+</span>}
                </div>
              ))}
            </div>
            <div className="flex-shrink-0 bg-neutral-50 p-6 rounded-2xl">
              <div className="text-lg text-neutral-600 mb-2">Total price:</div>
              <div className="text-2xl font-bold text-[#B12704] mb-4">
                ₹{(price + frequentlyBought.reduce((acc, p) => acc + (p.pricing?.price || 0), 0)).toLocaleString()}
              </div>
              <button onClick={handleAddAllToCart} className="bg-[#f0c14b] hover:bg-[#e2b033] text-neutral-900 border border-[#a88734] px-6 py-2 rounded-full font-bold shadow-sm w-full">
                Add all to Cart
              </button>
            </div>
          </div>
          <div className="mt-6 space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked readOnly className="accent-[#f0c14b]" />
              <span className="font-bold">This item:</span> {product.name} <span className="text-[#B12704]">₹{price.toLocaleString()}</span>
            </div>
            {frequentlyBought.map(fp => (
              <div key={fp._id} className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked readOnly className="accent-[#f0c14b]" />
                <Link to={`/products/${fp._id}`} className="text-[#007185] hover:underline hover:text-[#c45500]">{fp.name}</Link> <span className="text-[#B12704]">₹{(fp.pricing?.price || 0).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Specifications Section */}
      <div className="mt-12 bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-neutral-100">
        <h2 className="text-2xl font-bold text-neutral-900 mb-6">Technical Specifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
          {Object.entries(product.specifications).map(([key, value]) => {
            if (!value || (Array.isArray(value) && value.length === 0)) return null;
            return (
              <div key={key} className="flex border-b border-neutral-100 py-3">
                <span className="w-1/3 text-sm font-medium text-neutral-500 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                <span className="w-2/3 text-sm font-semibold text-neutral-900 text-right md:text-left">
                  {Array.isArray(value) ? value.join(', ') : value}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Product Q&A Section */}
      <div className="mt-12 bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-neutral-100">
        <h2 className="text-2xl font-bold text-neutral-900 mb-6">Customer questions & answers</h2>
        <div className="mb-6 flex gap-4">
           <input 
             type="text" 
             value={newQuestion}
             onChange={e => setNewQuestion(e.target.value)}
             placeholder="Have a question? Ask here..." 
             className="flex-1 px-4 py-2 border border-neutral-300 rounded shadow-sm focus:ring-[#f0c14b] focus:border-[#f0c14b] outline-none"
           />
           <button 
             onClick={() => {
               if(!user) return alert("Please login to ask a question.");
               alert("Question submitted! It will be answered shortly.");
               setNewQuestion('');
             }}
             className="bg-neutral-200 hover:bg-neutral-300 px-6 py-2 rounded text-sm font-bold shadow-sm"
           >
             Ask
           </button>
        </div>
        <div className="space-y-6">
          {product.questions && product.questions.length > 0 ? (
            product.questions.map((q, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-8 h-8 rounded-full bg-neutral-200 flex items-center justify-center font-bold text-neutral-500 text-xs">
                    {q.name.charAt(0)}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="font-bold text-neutral-900 mb-1">Q: {q.question}</div>
                  <div className="text-sm text-neutral-700">
                    <span className="font-bold mr-2">A:</span>
                    {q.answer || "No answer yet."}
                  </div>
                  {q.answeredAt && <div className="text-xs text-neutral-400 mt-2">Answered on {new Date(q.answeredAt).toLocaleDateString()}</div>}
                </div>
              </div>
            ))
          ) : (
            <div className="text-neutral-500 text-sm">No questions asked yet. Be the first to ask!</div>
          )}
        </div>
      </div>

      {/* Customers Also Viewed */}
      {relatedProducts.length > 0 && (
        <div className="mt-12 mb-8">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">Customers who viewed this also viewed</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(p => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
