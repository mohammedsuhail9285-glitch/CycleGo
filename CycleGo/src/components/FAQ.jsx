import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "Do you offer warranty on your bicycles?",
    a: "Yes, all Maharaja Cycle Mart bicycles come with a lifetime warranty on the frame and a 1-year warranty on components against manufacturing defects.",
  },
  {
    q: "Can I book a test ride before buying?",
    a: "Absolutely! You can book a test ride at any of our showrooms. Just bring a valid ID, and our experts will help you find the perfect fit.",
  },
  {
    q: "Do you service bicycles from other brands?",
    a: "Yes, our certified mechanics are trained to service premium bicycles from all major brands, using original manufacturer parts.",
  },
  {
    q: "What is your return policy?",
    a: "We offer a 7-day hassle-free return policy for unused bicycles in their original packaging, subject to a small restocking fee.",
  },
  {
    q: "Do you offer financing or EMI options?",
    a: "Yes, we have tie-ups with leading banks to offer flexible EMI options, including No-Cost EMI for up to 6 months.",
  },
  {
    q: "How often should I service my bicycle?",
    a: "We recommend a basic service every 3-6 months depending on usage, and a full overhaul annually to keep your bike in peak condition.",
  },
];

export default function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-40 relative" style={{ background: "#0B1022" }}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#F97316]/5 rounded-full blur-[200px]" />

      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 relative z-10" ref={ref}>
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">
            <HelpCircle className="w-3.5 h-3.5" /> Support
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mt-4 font-[Outfit]">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-slate-400">
            Got questions? We've got answers. If you can't find what you're looking for, feel free to contact our support team.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass-card overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left transition-colors hover:bg-white/5"
              >
                <span className={`font-bold font-[Outfit] text-lg ${openIndex === i ? "text-[#E30613]" : "text-white"}`}>
                  {faq.q}
                </span>
                <span className={`p-1.5 rounded-full border transition-all duration-300 ${openIndex === i ? "border-[#E30613] bg-[#E30613]/10 text-[#E30613] rotate-180" : "border-white/10 text-slate-400 bg-white/5"}`}>
                  {openIndex === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-slate-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
    </section>
  );
}
