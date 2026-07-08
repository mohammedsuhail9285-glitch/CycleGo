import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 bg-[#050816]">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12" ref={ref}>
        {/* Edge-to-edge cinematic image */}
        <div className="relative w-full aspect-[21/9] md:aspect-[21/7] rounded-sm overflow-hidden group">
          <motion.img
            initial={{ scale: 1.05 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=2000&q=80"
            alt="Maharaja Cycle Mart Heritage"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
          />
          
          <div className="absolute inset-0 bg-[#050816]/40 group-hover:bg-[#050816]/60 transition-colors duration-[2s]" />

          {/* Centered Overlay Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-white font-[Outfit] tracking-wide mb-8">
                A Legacy of Cycling Excellence.
              </h2>
              <button className="mx-auto px-8 py-4 bg-transparent border border-white text-white font-bold text-sm tracking-widest uppercase hover:bg-white hover:text-[#050816] transition-all duration-500 flex items-center gap-3 backdrop-blur-md rounded-sm">
                Discover Our Story
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
