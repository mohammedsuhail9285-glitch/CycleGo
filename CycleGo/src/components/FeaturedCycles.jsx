import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getTrendingProducts } from "../services/api";

// Replaced static array with dynamic fetch

export default function FeaturedCycles() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const navigate = useNavigate();
  const [featuredBikes, setFeaturedBikes] = useState([]);

  useEffect(() => {
    getTrendingProducts()
      .then(res => setFeaturedBikes(res.data.slice(0, 4)))
      .catch(console.error);
  }, []);

  return (
    <section className="py-32 bg-[#050816] relative overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12" ref={ref}>
        {/* Minimal Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <div>
            <h2 className="text-5xl md:text-6xl font-black text-white font-[Outfit] tracking-wide">
              Featured Collection
            </h2>
          </div>
          <button 
            onClick={() => navigate('/products')}
            className="flex items-center gap-3 text-sm font-bold text-white uppercase tracking-widest hover:text-[#E30613] transition-colors group"
          >
            View All Models <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </button>
        </motion.div>

        {/* 2x2 Grid of Massive Cards */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {featuredBikes.map((bike, index) => (
            <motion.div
              key={bike._id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden mb-8">
                {/* Image */}
                <img
                  src={bike.assets?.images?.[0] || 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1600&q=80'}
                  alt={bike.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                />
                
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/90 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-700" />
                
                {/* Floating Content */}
                <div className="absolute inset-x-0 bottom-0 p-10 flex flex-col items-center text-center translate-y-8 group-hover:translate-y-0 transition-transform duration-700">
                  <span className="px-4 py-1.5 mb-4 border border-white/20 rounded-full text-[10px] font-bold text-white uppercase tracking-widest backdrop-blur-md">
                    {bike.category}
                  </span>
                  <h3 className="text-3xl font-black text-white font-[Outfit] tracking-wider mb-2">
                    {bike.name}
                  </h3>
                  <p className="text-slate-400 font-light text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                    {bike.description?.substring(0, 60)}...
                  </p>
                  
                  {/* Action Button */}
                  <div className="mt-8 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-200">
                    <button onClick={(e) => { e.stopPropagation(); navigate(`/products/${bike._id}`); }} className="flex items-center gap-2 text-white font-bold text-xs uppercase tracking-widest border-b border-[#E30613] pb-1">
                      Quick View
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}