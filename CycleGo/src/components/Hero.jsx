import { motion } from "framer-motion";
import { ArrowRight, Wrench, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden bg-[#050816]">
      {/* Cinematic Full-Width Background */}
      <motion.img
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        src="https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?w=2000&q=80"
        alt="Premium Bicycle in Action"
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Luxury Dark Overlay & Gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050816]/90 via-[#050816]/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent opacity-80" />
      <div className="absolute inset-0 bg-[#E30613]/5 mix-blend-overlay" />

      {/* Content Container */}
      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto w-full px-8 md:px-16 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <h1 className="text-6xl md:text-7xl lg:text-[100px] font-black leading-[0.95] tracking-tight font-[Outfit] text-white">
              Ride Beyond <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-300 to-slate-500">Every Journey.</span>
            </h1>

            <p className="mt-12 text-xl md:text-2xl text-slate-300 font-light leading-relaxed max-w-xl border-l-2 border-[#E30613] pl-6">
              Premium bicycles. <br />
              Expert repairs. <br />
              Trusted service since 1999.
            </p>

            <div className="mt-16 flex flex-wrap gap-6">
              <a
                href="#categories"
                className="px-8 py-4 bg-white text-[#050816] font-bold text-sm tracking-widest uppercase hover:bg-[#E30613] hover:text-white transition-all duration-500 flex items-center gap-3 group rounded-sm"
              >
                Explore Collection
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#services"
                className="px-8 py-4 bg-transparent border border-white/30 text-white font-bold text-sm tracking-widest uppercase hover:bg-white hover:text-[#050816] transition-all duration-500 flex items-center gap-3 backdrop-blur-md rounded-sm"
              >
                <Wrench className="w-4 h-4" />
                Book Service
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <span className="text-xs uppercase tracking-[0.3em] font-medium">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </motion.div>
    </section>
  );
}