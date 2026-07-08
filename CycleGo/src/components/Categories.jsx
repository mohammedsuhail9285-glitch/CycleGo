import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const categories = [
  {
    name: "Mountain Bikes",
    image: "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?w=2000&q=80",
  },
  {
    name: "Road Bikes",
    image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=2000&q=80",
  },
  {
    name: "Kids Bikes",
    image: "https://images.unsplash.com/photo-1565620731-169b546c0c28?w=2000&q=80",
  },
  {
    name: "Electric Bikes",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=2000&q=80",
  },
  {
    name: "Hybrid Bikes",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=2000&q=80",
  },
  {
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?w=2000&q=80",
  },
];

export default function Categories() {
  return (
    <section id="categories" className="bg-[#050816]">
      {categories.map((cat, i) => (
        <CategoryBanner key={cat.name} category={cat} index={i} />
      ))}
    </section>
  );
}

function CategoryBanner({ category, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-200px" });
  const navigate = useNavigate();

  return (
    <div className="relative min-h-[80vh] w-full overflow-hidden group" ref={ref}>
      {/* Background Image */}
      <motion.img
        initial={{ scale: 1.1, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 1.5, ease: "easeOut" }}
        src={category.image}
        alt={category.name}
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
      
      {/* Cinematic Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/40 to-transparent opacity-90 transition-opacity duration-[2s] group-hover:opacity-70" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <h2 className="text-5xl md:text-7xl lg:text-[90px] font-black text-white font-[Outfit] tracking-wider mb-10">
            {category.name}
          </h2>
          <button 
            onClick={() => navigate(`/products?category=${encodeURIComponent(category.name)}`)}
            className="mx-auto px-10 py-5 bg-transparent border border-white text-white font-bold text-sm tracking-[0.2em] uppercase hover:bg-white hover:text-[#050816] transition-all duration-500 flex items-center gap-4 backdrop-blur-sm rounded-sm group/btn"
          >
            Explore Collection
            <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform duration-300" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}