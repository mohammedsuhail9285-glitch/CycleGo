import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const banners = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?q=80&w=2022&auto=format&fit=crop',
    title: 'Ride Beyond Every Journey.',
    highlight: 'Every Journey.',
    subtitle: 'Discover premium bicycles from Hero, Trek, Giant, and more. Official dealer in Pollachi with expert service center.',
    primaryBtn: { text: 'Shop Now', link: '/products' },
    secondaryBtn: { text: 'Book a Service', link: '/service' },
    tag: "Pollachi's #1 Bicycle Destination"
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?q=80&w=2022&auto=format&fit=crop',
    title: 'Conquer The Trails.',
    highlight: 'The Trails.',
    subtitle: 'Explore our new range of Mountain Bikes with superior suspension and grip for extreme terrains.',
    primaryBtn: { text: 'Explore MTBs', link: '/products?category=Mountain+Bikes' },
    secondaryBtn: { text: 'View Deals', link: '/deals' },
    tag: "New Arrivals"
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?q=80&w=2022&auto=format&fit=crop',
    title: 'The Future of Commute.',
    highlight: 'Commute.',
    subtitle: 'Switch to Electric Bikes. Zero emissions, effortless riding, and incredible ranges up to 50km per charge.',
    primaryBtn: { text: 'Shop E-Bikes', link: '/products?category=Electric+Bikes' },
    secondaryBtn: null,
    tag: "Eco-friendly"
  }
];

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent(prev => (prev === banners.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrent(prev => (prev === 0 ? banners.length - 1 : prev - 1));

  return (
    <div className="relative h-[80vh] w-full bg-neutral-900 overflow-hidden group">
      
      <AnimatePresence initial={false}>
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-60"
            style={{ backgroundImage: `url(${banners[current].image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/90 via-neutral-900/60 to-transparent" />

          <div className="relative h-full max-w-7xl mx-auto px-6 lg:px-8 flex flex-col justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-2xl"
            >
              <span className="inline-block py-1 px-3 rounded-full bg-primary-500/20 text-primary-400 text-sm font-semibold mb-6 border border-primary-500/30">
                {banners[current].tag}
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
                {banners[current].title.replace(banners[current].highlight, '')}
                <span className="text-primary-500">{banners[current].highlight}</span>
              </h1>
              <p className="text-lg text-neutral-300 mb-8 max-w-xl leading-relaxed">
                {banners[current].subtitle}
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to={banners[current].primaryBtn.link} className="btn-primary flex items-center gap-2 text-lg">
                  {banners[current].primaryBtn.text} <ArrowRight size={20} />
                </Link>
                {banners[current].secondaryBtn && (
                  <Link to={banners[current].secondaryBtn.link} className="btn-secondary text-lg !bg-white/10 !text-white !border-white/20 hover:!bg-white/20">
                    {banners[current].secondaryBtn.text}
                  </Link>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/30 hover:bg-black/60 text-white rounded-full backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronLeft size={30} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/30 hover:bg-black/60 text-white rounded-full backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ChevronRight size={30} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, idx) => (
          <button 
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full transition-all ${idx === current ? 'bg-primary-500 w-8' : 'bg-white/50 hover:bg-white'}`}
          />
        ))}
      </div>
    </div>
  );
}
