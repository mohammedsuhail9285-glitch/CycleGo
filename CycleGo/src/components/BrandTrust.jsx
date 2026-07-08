import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, ShieldCheck, Wrench, FileCheck, Truck, HeadphonesIcon } from "lucide-react";

const trustFactors = [
  { icon: Award, label: "Official Dealer" },
  { icon: ShieldCheck, label: "100% Genuine" },
  { icon: Wrench, label: "Certified Mechanics" },
  { icon: FileCheck, label: "Manufacturer Warranty" },
  { icon: Truck, label: "Fast Delivery" },
  { icon: HeadphonesIcon, label: "Professional Support" },
];

export default function BrandTrust() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="py-12 border-y border-white/5 bg-[#0B1022]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {trustFactors.map((factor, i) => {
            const Icon = factor.icon;
            return (
              <motion.div
                key={factor.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3 group-hover:bg-[#E30613]/10 transition-colors duration-300">
                  <Icon className="w-5 h-5 text-slate-400 group-hover:text-[#E30613] transition-colors duration-300" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  {factor.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
