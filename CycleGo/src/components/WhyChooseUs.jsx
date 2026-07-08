import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ShieldCheck, Award, Wrench, HeadphonesIcon } from "lucide-react";

function AnimatedStat({ target, suffix = "", label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const numericTarget = parseFloat(target);
    let start = 0;
    const duration = 2000;
    const increment = numericTarget / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= numericTarget) {
        setCount(numericTarget);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <div ref={ref}>
      <div className="text-6xl md:text-8xl font-black text-white font-[Outfit] tracking-tighter mb-4">
        {Math.floor(count)}{suffix}
      </div>
      <div className="text-sm text-slate-400 font-bold uppercase tracking-widest border-t border-[#E30613] pt-4 inline-block">
        {label}
      </div>
    </div>
  );
}

const pillars = [
  {
    icon: ShieldCheck,
    title: "Original Parts",
  },
  {
    icon: Wrench,
    title: "Certified Mechanics",
  },
  {
    icon: Award,
    title: "25 Years Experience",
  },
  {
    icon: HeadphonesIcon,
    title: "Trusted Service",
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-40 bg-[#050816] relative">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12" ref={ref}>
        
        {/* Large Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-40">
          <AnimatedStat target="25" suffix="+" label="Years Legacy" />
          <AnimatedStat target="100" suffix="%" label="Authenticity" />
          <AnimatedStat target="15" suffix="k+" label="Riders" />
          <AnimatedStat target="4.9" suffix="" label="Average Rating" />
        </div>

        {/* Minimal Pillars */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="flex flex-col gap-8 group">
                <Icon className="w-12 h-12 text-[#E30613] opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
                <h3 className="text-2xl font-black text-white font-[Outfit] uppercase tracking-wider">
                  {pillar.title}
                </h3>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
