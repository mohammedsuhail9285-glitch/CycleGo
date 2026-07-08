import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Users, Bike, Wrench, ThumbsUp } from "lucide-react";

function AnimatedCounter({ target, suffix = "", icon: Icon, label, gradient, isInView }) {
  const [count, setCount] = useState(0);
  const numericTarget = parseInt(target.toString().replace(/,/g, ""));

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const increment = numericTarget / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= numericTarget) {
        setCount(numericTarget);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, numericTarget]);

  const displayCount = count >= 1000 ? `${(count / 1000).toFixed(count >= numericTarget ? 0 : 1)}K` : count;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5 }}
      className="text-center group"
    >
      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mx-auto mb-5 shadow-lg transition-transform duration-300 group-hover:scale-110`}>
        <Icon className="w-7 h-7 text-white" />
      </div>
      <div className="text-4xl md:text-5xl font-black text-white font-[Outfit] mb-2">
        {count >= 1000 ? count.toLocaleString("en-IN") : count}
        <span className="gradient-text">{suffix}</span>
      </div>
      <p className="text-sm text-slate-400 font-medium">{label}</p>
    </motion.div>
  );
}

export default function Statistics() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { target: 15000, suffix: "+", icon: Users, label: "Happy Customers", gradient: "from-blue-500 to-cyan-500" },
    { target: 25000, suffix: "+", icon: Bike, label: "Bikes Sold", gradient: "from-[#E30613] to-[#F97316]" },
    { target: 5000, suffix: "+", icon: Wrench, label: "Repairs Completed", gradient: "from-emerald-500 to-teal-500" },
    { target: 99, suffix: "%", icon: ThumbsUp, label: "Customer Satisfaction", gradient: "from-violet-500 to-purple-500" },
  ];

  return (
    <section className="section-padding relative overflow-hidden" style={{ background: "#0B1022" }}>
      {/* Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-[300px] h-[300px] bg-[#E30613]/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-[#F97316]/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Our Impact</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-4 font-[Outfit]">
            Numbers That Speak
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat) => (
            <AnimatedCounter key={stat.label} {...stat} isInView={isInView} />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
    </section>
  );
}