import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Search, SlidersHorizontal, ShieldCheck, Zap, Fuel, Activity } from "lucide-react";

const PROFESSIONAL_CYCLES = [
  {
    id: "hero-sprint-pro",
    name: "Hero Sprint Pro Carbon",
    category: "Racing",
    price: 90, // per hour
    rating: 4.9,
    description: "Ultra-light carbon fiber frame engineered for professional track racing and road speed.",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800",
    specs: { frame: "Carbon Fiber", gears: "22-Speed Shimano", weight: "7.8 kg", brakes: "Hydraulic Disc" }
  },
  {
    id: "hero-lectro-c8",
    name: "Hero Lectro C8 E-Bike",
    category: "E-Bike",
    price: 120,
    rating: 4.8,
    description: "High torque smart electric cycle with app integration and 30km range per charge.",
    image: "https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=800",
    specs: { frame: "Alloy 6061", gears: "7-Speed Shimano", weight: "18.2 kg", brakes: "Dual Disc" }
  },
  {
    id: "hero-octane-gravel",
    name: "Hero Octane Gravel Master",
    category: "Gravel",
    price: 80,
    rating: 4.7,
    description: "Premium gravel bike designed for mixed terrain, adventure riding, and off-road trails.",
    image: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?w=800",
    specs: { frame: "Hydroformed Alloy", gears: "11-Speed SRAM", weight: "9.5 kg", brakes: "Mechanical Disc" }
  },
  {
    id: "hero-sprint-howler",
    name: "Hero Howler MTB 29T",
    category: "Mountain",
    price: 70,
    rating: 4.6,
    description: "Conquer any mountain trail with front suspension fork and high grip off-road tires.",
    image: "https://images.unsplash.com/photo-1576435468645-3b91a500f749?w=800",
    specs: { frame: "Hi-Ten Steel", gears: "21-Speed Microshift", weight: "14.5 kg", brakes: "V-Brakes" }
  },
  {
    id: "hero-lectro-f6i",
    name: "Hero Lectro F6i Foldable",
    category: "E-Bike",
    price: 150,
    rating: 4.9,
    description: "Premium folding e-bike with hidden battery. Perfect for urban professionals commuting to work.",
    image: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=800",
    specs: { frame: "Folding Alloy", gears: "Single Speed", weight: "16.8 kg", brakes: "Disc" }
  }
];

export default function ExploreCycles() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.initialSearch) {
      setSearchTerm(location.state.initialSearch);
    }
    if (location.state?.filterCategory) {
      setSelectedCategory(location.state.filterCategory);
    }
  }, [location.state]);

  const categories = ["All", "Racing", "E-Bike", "Gravel", "Mountain"];

  const filteredCycles = PROFESSIONAL_CYCLES.filter(cycle => {
    const matchesSearch = cycle.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          cycle.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || cycle.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleBookNow = (cycle) => {
    navigate("/booking", { state: { selectedCycle: cycle } });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-20 w-full flex-grow">
        {/* Header Title */}
        <div className="text-center mb-12">
          <span className="bg-red-500/10 text-red-500 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border border-red-500/20">
            Professional Fleet
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-4 tracking-tight">
            Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">Hero Professional</span> Cycles
          </h1>
          <p className="text-gray-400 mt-2 text-lg max-w-2xl mx-auto">
            Choose from track-ready racing models, high performance e-bikes, or durable mountain riders.
          </p>
        </div>

        {/* Filter Section */}
        <div className="bg-slate-900 border border-slate-800/80 p-5 rounded-3xl mb-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full md:w-96">
            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-500">
              <Search className="w-5 h-5" />
            </span>
            <input
              type="text"
              placeholder="Search premium models..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-red-500 rounded-2xl py-3 pl-12 pr-4 text-white outline-none transition"
            />
          </div>

          <div className="flex flex-wrap gap-2.5 w-full md:w-auto justify-start md:justify-end">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
                  selectedCategory === cat 
                    ? "bg-red-600 text-white shadow-lg shadow-red-600/20" 
                    : "bg-slate-950 text-gray-400 border border-slate-800 hover:border-slate-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Cycles Grid */}
        {filteredCycles.length === 0 ? (
          <div className="text-center py-20 bg-slate-900/50 rounded-3xl border border-slate-800/60">
            <p className="text-gray-500 text-lg">No cycles match your filter criteria.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCycles.map(cycle => (
              <div 
                key={cycle.id}
                className="bg-slate-900/70 border border-slate-800/80 rounded-3xl overflow-hidden hover:border-red-500/30 transition duration-300 flex flex-col justify-between"
              >
                <div className="relative h-64">
                  <img
                    src={cycle.image}
                    alt={cycle.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-slate-950/80 border border-slate-800/80 px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide uppercase">
                    {cycle.category}
                  </div>
                  <div className="absolute top-4 right-4 bg-red-600/90 text-white font-bold px-3.5 py-1 rounded-xl text-xs">
                    ⭐ {cycle.rating}
                  </div>
                </div>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight mb-2 text-white">{cycle.name}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">{cycle.description}</p>
                    
                    {/* Tech Specs */}
                    <div className="grid grid-cols-2 gap-3 mb-6 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-[11px] text-gray-300">
                      <div>
                        <span className="text-gray-500 block">Frame</span>
                        <strong className="text-sm font-semibold text-white">{cycle.specs.frame}</strong>
                      </div>
                      <div>
                        <span className="text-gray-500 block">Gears</span>
                        <strong className="text-sm font-semibold text-white">{cycle.specs.gears}</strong>
                      </div>
                      <div>
                        <span className="text-gray-500 block">Weight</span>
                        <strong className="text-sm font-semibold text-white">{cycle.specs.weight}</strong>
                      </div>
                      <div>
                        <span className="text-gray-500 block">Brakes</span>
                        <strong className="text-sm font-semibold text-white">{cycle.specs.brakes}</strong>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-4 pt-3 border-t border-slate-800/85">
                      <div>
                        <span className="text-xs text-gray-500">Rental Fee</span>
                        <div className="text-2xl font-extrabold text-red-500">
                          ₹{cycle.price}<span className="text-xs text-gray-400 font-normal"> / hour</span>
                        </div>
                      </div>
                      <div className="text-xs text-green-500 flex items-center gap-1">
                        <ShieldCheck className="w-4 h-4" /> Insurance Inc.
                      </div>
                    </div>

                    <button
                      onClick={() => handleBookNow(cycle)}
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-xl transition duration-300 flex items-center justify-center gap-2"
                    >
                      Book Professional Ride
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}