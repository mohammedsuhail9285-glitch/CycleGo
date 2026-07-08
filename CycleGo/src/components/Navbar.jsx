import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Menu, X, ShoppingCart, Bike, MapPin, User
} from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "Bicycles", href: "#categories" },
    { label: "Accessories", href: "#categories" }, // Accessories is within categories now
    { label: "Services", href: "#services" },
    { label: "Story", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollTo = (href) => {
    setMobileOpen(false);
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 flex items-center h-[84px] ${
          scrolled
            ? "bg-[#050816]/90 backdrop-blur-[20px] border-b border-white/10 shadow-2xl shadow-black/50"
            : "bg-[#050816]/40 backdrop-blur-md border-b border-white/5 shadow-lg"
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="w-full px-6 lg:px-12 flex justify-between items-center relative h-full">
          {/* Left: Logo Section */}
          <Link to="/" className="flex items-center gap-3 group z-10" aria-label="Maharaja Cycle Mart Home">
            <div className="bg-gradient-to-br from-[#E30613] to-[#F97316] text-white p-2.5 rounded-xl group-hover:scale-105 transition-transform duration-500 shadow-lg shadow-[#E30613]/20">
              <Bike className="w-5 h-5" />
            </div>
            <div className="flex flex-col justify-center">
              <h1 className="text-xl font-black tracking-wider text-white font-[Outfit] leading-none">
                MAHARAJA <span className="text-[#E30613]">CYCLE</span>
              </h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.25em] mt-1 leading-none">
                Premium Bicycles
              </p>
            </div>
          </Link>

          {/* Center: Navigation Links */}
          <div className="hidden xl:flex items-center gap-10 absolute left-1/2 -translate-x-1/2 h-full">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="relative h-full flex items-center text-[13px] font-medium text-white/70 hover:text-white tracking-widest uppercase transition-colors duration-300 group"
              >
                {link.label}
                {/* Animated Indicator */}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[3px] bg-[#E30613] group-hover:w-full transition-all duration-500 rounded-t-full opacity-0 group-hover:opacity-100" />
              </button>
            ))}
          </div>

          {/* Right: Actions & Utilities */}
          <div className="hidden lg:flex items-center gap-5 z-10">
            {/* Feature Button: Circular Accent */}
            <button className="w-10 h-10 rounded-full bg-[#E30613] text-white flex items-center justify-center hover:scale-110 hover:bg-white hover:text-[#E30613] transition-all duration-500 shadow-lg shadow-[#E30613]/30">
              <MapPin className="w-[18px] h-[18px]" />
            </button>

            {/* Primary CTA: Pill-shaped Black Button */}
            <button
              onClick={() => scrollTo("#categories")}
              className="px-7 py-2.5 rounded-full bg-black text-white font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform duration-500 border border-white/20 shadow-xl shadow-black/50 hover:border-white/40"
            >
              Find My Ride
            </button>

            {/* Divider */}
            <div className="w-[1px] h-8 bg-white/10 mx-2" />

            {/* Utility Icons */}
            <div className="flex items-center gap-3">
              <button aria-label="Search" className="p-2 text-white/70 hover:text-white hover:scale-110 transition-all duration-300">
                <Search className="w-5 h-5" />
              </button>
              <Link to="/login" aria-label="Account" className="p-2 text-white/70 hover:text-white hover:scale-110 transition-all duration-300">
                <User className="w-5 h-5" />
              </Link>
              <button aria-label="Cart" className="p-2 text-white/70 hover:text-white hover:scale-110 transition-all duration-300 relative">
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#E30613] rounded-full border border-[#050816]"></span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-4 z-10">
            <button aria-label="Cart" className="p-2 text-white/70 hover:text-white relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#E30613] rounded-full"></span>
            </button>
            <button
              className="p-2 text-white hover:scale-110 transition-transform"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Slide-in Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-40 bg-[#050816]/95 backdrop-blur-[20px] flex flex-col pt-[84px]"
          >
            <div className="flex flex-col h-full overflow-y-auto px-8 pb-12">
              <div className="flex flex-col gap-2 mt-8">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.label}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => scrollTo(link.href)}
                    className="text-left text-3xl font-black text-white py-4 border-b border-white/5 hover:text-[#E30613] transition-colors font-[Outfit] tracking-wide"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-auto pt-12 flex flex-col gap-6"
              >
                <div className="flex justify-around items-center px-4">
                  <button className="flex flex-col items-center gap-2 text-slate-400 hover:text-white">
                    <Search className="w-6 h-6"/>
                    <span className="text-xs uppercase tracking-widest font-bold">Search</span>
                  </button>
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="flex flex-col items-center gap-2 text-slate-400 hover:text-white">
                    <User className="w-6 h-6"/>
                    <span className="text-xs uppercase tracking-widest font-bold">Account</span>
                  </Link>
                  <button className="flex flex-col items-center gap-2 text-slate-400 hover:text-white relative">
                    <div className="relative">
                      <ShoppingCart className="w-6 h-6"/>
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#E30613] rounded-full border border-[#050816]"></span>
                    </div>
                    <span className="text-xs uppercase tracking-widest font-bold">Cart</span>
                  </button>
                </div>
                
                <button
                  onClick={() => scrollTo("#categories")}
                  className="w-full py-4 rounded-full bg-white text-[#050816] font-black text-sm uppercase tracking-widest hover:bg-[#E30613] hover:text-white transition-colors duration-300 shadow-xl mt-4"
                >
                  Find My Ride
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}