import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ShoppingCart, Heart, Star } from "lucide-react";

const accessories = [
  {
    id: 1,
    name: "Pro Aero Helmet",
    desc: "MIPS protection with wind-tunnel tested aerodynamics",
    price: 3499,
    originalPrice: 4999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1557803175-2f88c1147db7?w=400&q=80",
    category: "Helmet",
  },
  {
    id: 2,
    name: "Carbon Cycling Shoes",
    desc: "Stiff carbon sole with BOA dial closure system",
    price: 5999,
    originalPrice: 7999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&q=80",
    category: "Shoes",
  },
  {
    id: 3,
    name: "Gel Padded Gloves",
    desc: "Breathable mesh with shock-absorbing gel padding",
    price: 899,
    originalPrice: 1299,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=400&q=80",
    category: "Gloves",
  },
  {
    id: 4,
    name: "1200 Lumen Front Light",
    desc: "USB rechargeable with 5 modes and IPX6 waterproofing",
    price: 1999,
    originalPrice: 2999,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1530047198215-4907e78a0b08?w=400&q=80",
    category: "Lights",
  },
  {
    id: 5,
    name: "Titanium Bottle Cage",
    desc: "Ultra-lightweight at just 18g with secure grip",
    price: 1299,
    originalPrice: 1799,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80",
    category: "Bottle Holder",
  },
  {
    id: 6,
    name: "Smart U-Lock",
    desc: "Bluetooth-enabled with anti-theft alarm and app control",
    price: 2499,
    originalPrice: 3499,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=400&q=80",
    category: "Locks",
  },
  {
    id: 7,
    name: "Pro Team Jersey",
    desc: "Moisture-wicking Italian fabric with 3 rear pockets",
    price: 2999,
    originalPrice: 3999,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=400&q=80",
    category: "Jersey",
  },
];

export default function Accessories() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="accessories" className="section-padding relative" style={{ background: "#050816" }}>
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Gear Up</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-4 font-[Outfit]">
            Premium Accessories
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Complete your cycling setup with our handpicked range of premium accessories and gear.
          </p>
        </motion.div>

        {/* Accessories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
          {accessories.map((item, i) => (
            <AccessoryCard key={item.id} item={item} index={i} isInView={isInView} />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
    </section>
  );
}

function AccessoryCard({ item, index, isInView }) {
  const [liked, setLiked] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group glass-card glass-card-hover overflow-hidden"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/70 to-transparent" />

        {/* Category Tag */}
        <span className="absolute top-3 left-3 text-[9px] font-bold uppercase tracking-wider bg-white/10 backdrop-blur-md border border-white/10 text-white px-2.5 py-1 rounded-lg">
          {item.category}
        </span>

        {/* Wishlist */}
        <button
          onClick={() => setLiked(!liked)}
          className={`absolute top-3 right-3 p-1.5 rounded-lg backdrop-blur-md border transition-all duration-300 ${
            liked ? "bg-[#E30613] border-[#E30613]" : "bg-white/10 border-white/10 hover:bg-[#E30613]/50"
          }`}
          aria-label="Toggle wishlist"
        >
          <Heart className="w-3.5 h-3.5 text-white" fill={liked ? "white" : "none"} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center gap-1 mb-1.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-3 h-3 ${i < Math.floor(item.rating) ? "text-amber-400 fill-amber-400" : "text-slate-600"}`} />
          ))}
          <span className="text-[10px] text-slate-500 ml-1">{item.rating}</span>
        </div>

        <h4 className="text-sm font-bold text-white font-[Outfit] mb-1 group-hover:text-[#E30613] transition-colors line-clamp-1">
          {item.name}
        </h4>
        <p className="text-[11px] text-slate-500 leading-relaxed mb-3 line-clamp-2">
          {item.desc}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-end gap-1.5">
            <span className="text-lg font-extrabold gradient-text font-[Outfit]">
              ₹{item.price.toLocaleString("en-IN")}
            </span>
            <span className="text-[10px] text-slate-500 line-through mb-0.5">
              ₹{item.originalPrice.toLocaleString("en-IN")}
            </span>
          </div>
          <button
            className="p-2 rounded-xl bg-gradient-to-br from-[#E30613] to-[#c4050f] text-white hover:shadow-lg hover:shadow-red-600/30 transition-all duration-300 hover:scale-105"
            aria-label="Add to cart"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
