import { Bike } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <div className="flex items-center gap-2">
          <Bike className="text-green-500" size={30} />
          <h1 className="text-2xl font-bold">CycleGo</h1>
        </div>

        <div className="hidden md:flex gap-8">
          <a href="#">Home</a>
          <a href="#">Cycles</a>
          <a href="#">Pricing</a>
          <a href="#">Contact</a>
        </div>

        <button className="bg-green-500 text-white px-5 py-2 rounded-xl">
          Book Now
        </button>
      </div>
    </nav>
  );
}