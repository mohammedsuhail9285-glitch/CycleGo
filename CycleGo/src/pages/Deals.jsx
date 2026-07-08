import { useState, useEffect } from 'react';
import ProductCard from '../components/product/ProductCard';
import api from '../services/api';

export default function Deals() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });

  useEffect(() => {
    fetchDeals();
    
    // Countdown Timer logic
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else {
          seconds = 59;
          if (minutes > 0) minutes--;
          else {
            minutes = 59;
            if (hours > 0) hours--;
            else hours = 23;
          }
        }
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const fetchDeals = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/products?isDeal=true&sort=discount');
      setProducts(data.products);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const topDeal = products.length > 0 ? products[0] : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Today's Deals</h1>
        <p className="text-neutral-600">Great savings on top-rated bicycles and accessories.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1,2,3,4].map(i => (
            <div key={i} className="card-premium h-80 animate-pulse bg-neutral-200"></div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-neutral-100">
          <h3 className="text-xl font-medium text-neutral-900">No deals right now</h3>
          <p className="text-neutral-500 mt-2">Check back later for exciting offers!</p>
        </div>
      ) : (
        <>
          {/* Deal of the Day Banner */}
          {topDeal && (
            <div className="bg-gradient-to-r from-red-600 to-orange-500 rounded-2xl p-6 text-white mb-10 flex flex-col md:flex-row items-center gap-8 shadow-lg">
              <div className="flex-1">
                <div className="inline-block bg-white text-red-600 font-bold px-3 py-1 rounded-full text-sm mb-4 shadow">
                  DEAL OF THE DAY
                </div>
                <h2 className="text-3xl font-black mb-2">{topDeal.name}</h2>
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-4xl font-bold">₹{topDeal.pricing.price.toLocaleString()}</span>
                  <span className="text-lg line-through text-white/70">₹{topDeal.pricing.mrp.toLocaleString()}</span>
                  <span className="bg-red-800 px-2 py-1 rounded text-sm font-bold">
                    Save {topDeal.pricing.discount}%
                  </span>
                </div>
                <div className="bg-black/20 p-4 rounded-xl inline-flex flex-col">
                  <span className="text-sm font-semibold mb-2">Ends in:</span>
                  <div className="flex items-center gap-4 text-2xl font-bold tabular-nums">
                    <div className="flex flex-col items-center">
                      <span>{String(timeLeft.hours).padStart(2, '0')}</span>
                      <span className="text-[10px] uppercase tracking-wider text-white/70">Hours</span>
                    </div>
                    <span>:</span>
                    <div className="flex flex-col items-center">
                      <span>{String(timeLeft.minutes).padStart(2, '0')}</span>
                      <span className="text-[10px] uppercase tracking-wider text-white/70">Mins</span>
                    </div>
                    <span>:</span>
                    <div className="flex flex-col items-center">
                      <span>{String(timeLeft.seconds).padStart(2, '0')}</span>
                      <span className="text-[10px] uppercase tracking-wider text-white/70">Secs</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/3">
                <img src={topDeal.assets.images[0]} alt={topDeal.name} className="rounded-xl shadow-xl bg-white/10 backdrop-blur" />
              </div>
            </div>
          )}

          <h2 className="text-2xl font-bold mb-6">More Deals</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(1).map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
