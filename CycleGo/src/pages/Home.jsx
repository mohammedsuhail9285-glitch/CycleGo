import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HeroBanner from "../components/home/HeroBanner";
import ProductCard from "../components/product/ProductCard";
import { getTrendingProducts } from "../services/api";

export default function Home() {
  const navigate = useNavigate();
  const [trending, setTrending] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  
  useEffect(() => {
    getTrendingProducts().then(res => setTrending(res.data)).catch(console.error);
    
    try {
      const recent = JSON.parse(localStorage.getItem('recentlyViewed') || '[]');
      setRecentlyViewed(recent);
    } catch (e) {
      console.error("Error parsing recently viewed:", e);
    }
  }, []);

  return (
    <div className="w-full">
      <HeroBanner />
      
      {/* Category Grid Section */}
      <section className="section-padding py-20">
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-4xl font-extrabold text-neutral-900 mb-4">Shop by Category</h2>
          <div className="w-24 h-1.5 bg-primary-500 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: 'Mountain Bikes', img: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&q=80&w=800' }, 
            { name: 'Road Bikes', img: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=800' }, 
            { name: 'Electric Bikes', img: 'https://images.unsplash.com/photo-1571188654261-2402bc067716?auto=format&fit=crop&q=80&w=800' }, 
            { name: 'Accessories', img: 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&q=80&w=800' }
          ].map((cat) => (
            <div 
              key={cat.name} 
              onClick={() => navigate(`/products?category=${encodeURIComponent(cat.name)}`)}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <img src={cat.img} alt={cat.name} className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="font-bold text-2xl text-white mb-2">{cat.name}</h3>
                <span className="text-primary-400 font-medium text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  Explore <span className="text-lg">→</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section className="section-padding bg-white">
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-4xl font-extrabold text-neutral-900 mb-4">Trending Right Now</h2>
          <div className="w-24 h-1.5 bg-primary-500 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trending.length > 0 ? (
            trending.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <p className="text-neutral-500 col-span-full text-center py-10">Loading trending products...</p>
          )}
        </div>
      </section>

      {/* Recently Viewed Strip */}
      {recentlyViewed.length > 0 && (
        <section className="section-padding bg-neutral-50">
          <div className="flex justify-between items-end mb-8 border-b border-neutral-200 pb-4">
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 mb-1">Inspired by your browsing history</h2>
              <p className="text-sm text-neutral-500">Recently viewed items and featured recommendations</p>
            </div>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-6 hide-scrollbar">
            {recentlyViewed.map(product => (
              <div key={product._id} className="min-w-[280px] w-[280px] flex-shrink-0">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Service Banner */}
      <section className="relative py-24 bg-neutral-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1599839619722-39751411ea63?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-fixed bg-center"></div>
        <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 tracking-tight">Expert Bicycle Service in Pollachi</h2>
          <p className="text-neutral-300 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
            From basic tuning to complete overhauls, our certified mechanics ensure your ride is always smooth, safe, and race-ready.
          </p>
          <button onClick={() => navigate('/service')} className="btn-secondary text-lg px-10 py-4">
            Book a Service Now
          </button>
        </div>
      </section>
    </div>
  );
}