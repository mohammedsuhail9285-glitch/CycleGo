import { useAuth } from "../contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { 
  Award, 
  MapPin, 
  Calendar, 
  Flame, 
  Leaf, 
  Route as RoadIcon, 
  Clock, 
  LogOut, 
  ChevronRight,
  TrendingUp
} from "lucide-react";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        <div className="text-center p-8 bg-slate-800 rounded-3xl shadow-xl max-w-md">
          <h2 className="text-2xl font-bold mb-4">Access Denied</h2>
          <p className="text-gray-400 mb-6">Please log in to view your professional account dashboard.</p>
          <Link to="/login" className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl transition font-semibold inline-block">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans flex flex-col justify-between">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-20 w-full flex-grow">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 bg-slate-900 p-8 rounded-3xl border border-slate-800/80 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 rounded-full blur-3xl -z-10" />
          
          <div>
            <div className="flex items-center gap-3">
              <span className="bg-red-500/10 text-red-500 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border border-red-500/20">
                {user.tier}
              </span>
              <span className="flex items-center gap-1 text-yellow-500 text-xs font-bold">
                <Award className="w-3.5 h-3.5" /> PRO Member
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold mt-2 tracking-tight">
              Welcome Back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">{user.name}</span>!
            </h1>
            <p className="text-gray-400 mt-1">Here is your professional riding activity and analytics dashboard.</p>
          </div>

          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 bg-slate-800 hover:bg-red-500 hover:text-white text-gray-300 px-5 py-3 rounded-xl transition duration-300 border border-slate-700/50"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex items-center gap-5 hover:border-red-500/30 transition duration-300">
            <div className="p-4 bg-green-500/10 text-green-500 rounded-xl">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Carbon Offset</p>
              <h3 className="text-2xl font-bold">{user.carbonSaved || 0} kg</h3>
              <p className="text-green-500 text-xs flex items-center gap-0.5 mt-0.5">
                <TrendingUp className="w-3 h-3" /> Eco Friendly
              </p>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex items-center gap-5 hover:border-red-500/30 transition duration-300">
            <div className="p-4 bg-blue-500/10 text-blue-500 rounded-xl">
              <RoadIcon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Distance Traveled</p>
              <h3 className="text-2xl font-bold">{user.distanceRidden || 0} km</h3>
              <p className="text-blue-500 text-xs mt-0.5">Professional Rider</p>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex items-center gap-5 hover:border-red-500/30 transition duration-300">
            <div className="p-4 bg-orange-500/10 text-orange-500 rounded-xl">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Calories Burned</p>
              <h3 className="text-2xl font-bold">{user.caloriesBurned || 0} kcal</h3>
              <p className="text-orange-500 text-xs mt-0.5">High Endurance</p>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex items-center gap-5 hover:border-red-500/30 transition duration-300">
            <div className="p-4 bg-purple-500/10 text-purple-500 rounded-xl">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-gray-400 text-sm">Total Rides</p>
              <h3 className="text-2xl font-bold">{user.bookings?.length || 0}</h3>
              <p className="text-purple-500 text-xs mt-0.5">Hero Sprint & Lectro</p>
            </div>
          </div>
        </div>

        {/* Dashboard Sections Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Bookings Feed */}
          <div className="md:col-span-2 bg-slate-900/80 p-8 rounded-3xl border border-slate-800/80 shadow-xl backdrop-blur-md">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Calendar className="w-5 h-5 text-red-500" />
                <span>Riding History & Bookings</span>
              </h2>
              <Link to="/cycles" className="text-sm text-red-500 hover:text-red-400 flex items-center gap-1 font-semibold transition">
                <span>Book New Ride</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {(!user.bookings || user.bookings.length === 0) ? (
              <div className="text-center py-12 border-2 border-dashed border-slate-800 rounded-2xl">
                <p className="text-gray-500">No current or past bookings found.</p>
                <Link to="/cycles" className="mt-4 inline-block bg-red-500 hover:bg-red-600 text-white px-6 py-2.5 rounded-xl font-semibold transition text-sm">
                  Rent Your First Cycle
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {user.bookings.map((booking, idx) => (
                  <div key={idx} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 hover:border-slate-700 transition flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h4 className="font-bold text-lg">{booking.cycleName}</h4>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          booking.status === "Confirmed" 
                            ? "bg-green-500/10 text-green-400 border border-green-500/20" 
                            : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                        }`}>
                          {booking.status}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-500" /> {booking.date}
                        </span>
                        {booking.time && (
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-slate-500" /> {booking.time}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-500" /> Duration: {booking.duration}
                        </span>
                        {booking.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-500" /> {booking.location}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="text-right flex sm:flex-col justify-between items-center sm:items-end w-full sm:w-auto border-t border-slate-800/80 sm:border-0 pt-3 sm:pt-0">
                      <span className="text-gray-400 text-xs">Total Cost</span>
                      <span className="text-xl font-extrabold text-red-500">{booking.cost}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* User Club Tier & Info Card */}
          <div className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800/80 shadow-xl backdrop-blur-md flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-500" />
                <span>Professional Profile</span>
              </h2>
              
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 text-center mb-6">
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-red-600 to-orange-500 flex items-center justify-center text-3xl font-extrabold shadow-lg mb-3">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <h3 className="font-bold text-lg">{user.name}</h3>
                <p className="text-gray-400 text-xs">{user.email}</p>
                <div className="mt-3 inline-block bg-yellow-500/10 text-yellow-500 px-3 py-1 rounded-full text-xs font-bold border border-yellow-500/20">
                  Elite Rider Tier
                </div>
              </div>

              <div className="space-y-3.5">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">Next Tier Unlock</span>
                  <span className="font-semibold text-yellow-500">100 km</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <div className="bg-gradient-to-r from-red-500 to-yellow-500 h-2 rounded-full" style={{ width: `${Math.min(100, (user.distanceRidden / 100) * 100)}%` }} />
                </div>
                <p className="text-xs text-gray-500 text-center mt-1">Ride {(100 - user.distanceRidden).toFixed(1)} more km to reach Master status</p>
              </div>
            </div>

            <div className="mt-8 bg-red-950/20 border border-red-900/20 p-4 rounded-xl text-center">
              <h4 className="font-semibold text-sm text-red-400">Hero Professional Perks</h4>
              <p className="text-xs text-gray-400 mt-1">Get 15% discount on all bookings, VIP cycle priority, and exclusive racing event invites.</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
