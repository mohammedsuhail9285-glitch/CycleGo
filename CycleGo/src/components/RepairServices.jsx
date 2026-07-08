import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

export default function RepairServices() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    "Full Overhaul & Tuning",
    "Precision Wheel Alignment",
    "Hydraulic Brake Bleeding",
    "Custom Part Upgrades",
  ];

  return (
    <section id="services" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050816]">
      {/* Massive Background Image */}
      <motion.img
        initial={{ scale: 1.1 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 3, ease: "easeOut" }}
        src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=2000&q=80"
        alt="Professional Bicycle Workshop"
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Deep Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/80 to-[#050816]/40" />

      {/* Content */}
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12 w-full pt-32 pb-24" ref={ref}>
        <div className="flex flex-col md:flex-row justify-between items-end gap-16">
          <motion.div
            className="max-w-3xl"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <h2 className="text-6xl md:text-8xl font-black text-white font-[Outfit] tracking-wide mb-8 leading-tight">
              Professional <br/>
              Bicycle Care.
            </h2>
            <button className="px-10 py-5 bg-white text-[#050816] font-bold text-sm tracking-widest uppercase hover:bg-[#E30613] hover:text-white transition-all duration-500 flex items-center gap-4 rounded-sm group">
              Book Appointment
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-4 max-w-lg w-full"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
          >
            {services.map((service, index) => (
              <div 
                key={index}
                className="p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-sm hover:bg-white/10 transition-colors"
              >
                <div className="text-white/30 font-[Outfit] text-sm font-bold mb-4">
                  0{index + 1}
                </div>
                <h4 className="text-white font-bold text-sm uppercase tracking-wider">
                  {service}
                </h4>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
