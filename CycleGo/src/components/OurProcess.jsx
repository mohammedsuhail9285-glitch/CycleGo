import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Search, CreditCard, Truck, Smile,
  CalendarCheck, MapPin, Wrench, PackageCheck
} from "lucide-react";

const purchaseSteps = [
  { icon: Search, title: "Choose Product", desc: "Browse our curated collection and find your perfect bicycle" },
  { icon: CreditCard, title: "Place Order", desc: "Secure checkout with multiple payment options" },
  { icon: Truck, title: "Delivery", desc: "Fast delivery to your doorstep with real-time tracking" },
  { icon: Smile, title: "Enjoy Your Ride", desc: "Hit the road and experience the joy of cycling" },
];

const serviceSteps = [
  { icon: CalendarCheck, title: "Book Service", desc: "Schedule online or call us for an appointment" },
  { icon: MapPin, title: "Pickup", desc: "Free doorstep pickup from your location" },
  { icon: Wrench, title: "Expert Repair", desc: "Certified mechanics service your bike with genuine parts" },
  { icon: PackageCheck, title: "Delivery", desc: "Your bike delivered back in perfect condition" },
];

function TimelinePath({ steps, label, gradient, isInView, delay = 0 }) {
  return (
    <div>
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay }}
        className={`text-xl font-bold font-[Outfit] mb-10 text-center gradient-text`}
      >
        {label}
      </motion.h3>

      <div className="relative">
        {/* Connecting Line */}
        <div className="absolute top-8 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent hidden md:block" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: delay + i * 0.12 }}
                className="text-center group"
              >
                {/* Step Number + Icon */}
                <div className="relative inline-flex mb-5">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#050816] border-2 border-white/20 flex items-center justify-center text-[10px] font-bold text-white">
                    {i + 1}
                  </div>
                </div>

                <h4 className="text-base font-bold text-white font-[Outfit] mb-1.5 group-hover:text-[#E30613] transition-colors">
                  {step.title}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed px-2">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function OurProcess() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="section-padding relative" style={{ background: "#050816" }}>
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">How It Works</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-4 font-[Outfit]">
            Our Simple Process
          </h2>
          <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
            Whether you're buying a new bicycle or getting your current one serviced, we make it effortless.
          </p>
        </motion.div>

        {/* Dual Timelines */}
        <div className="space-y-20">
          <TimelinePath
            steps={purchaseSteps}
            label="🚲 Buy a Bicycle"
            gradient="from-[#E30613] to-[#F97316]"
            isInView={isInView}
            delay={0}
          />
          <TimelinePath
            steps={serviceSteps}
            label="🔧 Book a Service"
            gradient="from-blue-500 to-cyan-500"
            isInView={isInView}
            delay={0.3}
          />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
    </section>
  );
}
