import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const stories = [
  {
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=2000&q=80",
    quote: "The attention to detail and personalized service is unmatched. They don't just sell bikes; they elevate the entire cycling experience.",
    name: "Arjun K.",
    title: "Endurance Cyclist",
  },
  {
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=2000&q=80",
    quote: "I trust no one else with my carbon road bike. Their service center is a masterclass in precision and care.",
    name: "Sneha M.",
    title: "Triathlete",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % stories.length);
  const prev = () => setCurrent((c) => (c - 1 + stories.length) % stories.length);

  return (
    <section className="bg-[#050816]" ref={ref}>
      <div className="relative h-screen w-full overflow-hidden">
        {/* Images */}
        {stories.map((story, i) => (
          <motion.img
            key={i}
            src={story.image}
            alt={story.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: i === current ? 1 : 0, scale: i === current ? 1 : 1.1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ))}

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050816] via-[#050816]/60 to-transparent" />
        
        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12 w-full">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="max-w-4xl"
            >
              <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-white font-[Outfit] tracking-wide leading-tight mb-12">
                "{stories[current].quote}"
              </h2>
              <div>
                <div className="text-white font-bold text-xl uppercase tracking-widest mb-2">
                  {stories[current].name}
                </div>
                <div className="text-[#E30613] font-bold text-sm uppercase tracking-widest">
                  {stories[current].title}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Controls */}
        <div className="absolute bottom-12 right-12 flex gap-4">
          <button 
            onClick={prev}
            className="w-16 h-16 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-[#050816] transition-all duration-300 backdrop-blur-md"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <button 
            onClick={next}
            className="w-16 h-16 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-[#050816] transition-all duration-300 backdrop-blur-md"
          >
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}