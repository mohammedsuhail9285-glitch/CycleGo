import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const InstagramIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const photos = [
  "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=1000&q=80",
  "https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?w=1000&q=80",
  "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=1000&q=80",
  "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1000&q=80",
  "https://images.unsplash.com/photo-1511994298241-608e28f14fde?w=1000&q=80",
  "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1000&q=80",
];

export default function InstagramGallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-40 bg-[#050816]">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12" ref={ref}>
        <motion.div
          className="flex flex-col items-center justify-center text-center mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <InstagramIcon className="w-12 h-12 text-white mb-8" />
          <h2 className="text-4xl md:text-5xl font-black text-white font-[Outfit] tracking-widest uppercase">
            @maharajacyclemart
          </h2>
        </motion.div>

        {/* Pinterest style columns layout */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {photos.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: i * 0.1 }}
              className="break-inside-avoid group relative overflow-hidden rounded-sm cursor-pointer"
            >
              <img
                src={src}
                alt="Instagram feed"
                className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#050816]/0 group-hover:bg-[#050816]/40 transition-colors duration-500 flex items-center justify-center">
                 <InstagramIcon className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
