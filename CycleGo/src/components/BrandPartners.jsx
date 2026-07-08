import { motion } from "framer-motion";

export default function BrandPartners() {
  const brands = [
    "Hero", "Trek", "Giant", "Specialized", "Canyon", "Decathlon", "Firefox", "Montra", "Atlas", "BSA", "Avon"
  ];

  return (
    <section className="py-12 border-y border-white/5 overflow-hidden relative" style={{ background: "#050816" }}>
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#050816] to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#050816] to-transparent z-10" />

      <div className="flex w-fit">
        <motion.div
          animate={{ x: [0, -1035] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
          className="flex items-center gap-16 px-8"
        >
          {/* Double the array to create a seamless loop */}
          {[...brands, ...brands].map((brand, index) => (
            <div key={index} className="text-2xl font-black text-white/20 uppercase tracking-widest font-[Outfit] whitespace-nowrap hover:text-white/60 transition-colors cursor-default">
              {brand}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
