import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ZoomIn, X } from "lucide-react";

const images = [
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    alt: "Hero Pro premium showroom",
    category: "Showroom",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=600&q=80",
    alt: "Professional bicycle workshop",
    category: "Workshop",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80",
    alt: "Expert bicycle mechanic at work",
    category: "Mechanics",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=600&q=80",
    alt: "Premium mountain bike display",
    category: "Bicycles",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?w=600&q=80",
    alt: "Happy customer with new bike",
    category: "Customers",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600&q=80",
    alt: "Road bike close-up detail",
    category: "Bicycles",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?w=600&q=80",
    alt: "Cycling accessories display",
    category: "Accessories",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1565620731-169b546c0c28?w=600&q=80",
    alt: "Kids bicycle section",
    category: "Showroom",
    tall: false,
  },
];

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [lightbox, setLightbox] = useState(null);

  return (
    <section id="gallery" className="section-padding relative" style={{ background: "#050816" }}>
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Gallery</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-4 font-[Outfit]">
            Inside Hero Pro
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Take a look at our premium showroom, expert workshop, and happy customers.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="relative group break-inside-avoid overflow-hidden rounded-[16px] cursor-pointer"
              onClick={() => setLightbox(img)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                  img.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
                loading="lazy"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/90 via-[#050816]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#E30613] mb-1">
                  {img.category}
                </span>
                <p className="text-sm text-white font-medium">{img.alt}</p>
                <ZoomIn className="absolute top-4 right-4 w-5 h-5 text-white/70" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 p-2 text-white/70 hover:text-white transition"
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>
          <motion.img
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-w-full max-h-[80vh] object-contain rounded-2xl"
          />
        </motion.div>
      )}

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
    </section>
  );
}
