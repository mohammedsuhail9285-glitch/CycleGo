import { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Calendar, Clock, MapPin, CheckCircle, CreditCard, ShieldCheck } from "lucide-react";

export default function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, addBooking } = useAuth();

  const [cycle, setCycle] = useState(null);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [time, setTime] = useState("10:00");
  const [duration, setDuration] = useState("2"); // hours
  const [loc, setLoc] = useState("Chennai");
  const [booked, setBooked] = useState(false);

  useEffect(() => {
    if (location.state?.selectedCycle) {
      setCycle(location.state.selectedCycle);
    } else {
      // Default to Hero Sprint Pro if none selected
      setCycle({
        id: "hero-sprint-pro",
        name: "Hero Sprint Pro Carbon",
        price: 90,
        category: "Racing",
        image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800",
      });
    }
  }, [location.state]);

  if (!cycle) return null;

  const basePrice = cycle.price * parseInt(duration);
  const discount = user ? Math.round(basePrice * 0.15) : 0; // 15% discount for pro users
  const insuranceFee = 49;
  const totalPrice = basePrice - discount + insuranceFee;

  const handleConfirmBooking = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    const bookingData = {
      cycleName: cycle.name,
      date,
      time,
      duration: `${duration} hours`,
      location: loc,
      cost: `₹${totalPrice}`,
    };

    const res = await addBooking(bookingData);
    if (res.success) {
      setBooked(true);
    } else {
      alert("Booking failed: " + (res.message || "Unknown error"));
    }
  };

  if (booked) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between">
        <Navbar />
        <main className="max-w-md mx-auto px-6 pt-32 pb-20 flex-grow flex items-center justify-center">
          <div className="bg-slate-900 border border-slate-800/80 p-8 rounded-3xl text-center shadow-2xl w-full">
            <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/20">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-extrabold mb-2">Booking Confirmed!</h2>
            <p className="text-gray-400 text-sm mb-6">
              Your ride is ready. Check your dashboard for booking details and your active QR code ticket.
            </p>

            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 text-left mb-6 space-y-2 text-sm text-gray-300">
              <div className="flex justify-between"><span className="text-gray-500">Bike:</span> <span>{cycle.name}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Location:</span> <span>{loc}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Date/Time:</span> <span>{date} @ {time}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Duration:</span> <span>{duration} Hours</span></div>
              <div className="border-t border-slate-800 my-2 pt-2 flex justify-between font-bold text-white text-base">
                <span>Amount Paid:</span> <span className="text-red-500">₹{totalPrice}</span>
              </div>
            </div>

            <Link 
              to="/dashboard" 
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-xl transition duration-300 inline-block"
            >
              Go to Dashboard
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between">
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 pt-32 pb-20 w-full flex-grow">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-8 tracking-tight">
          Reserve Your <span className="text-red-500">Professional</span> Ride
        </h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Booking Inputs */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-red-500" />
                <span>Riding Details</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-400 font-semibold mb-2 uppercase">Pick-Up Location</label>
                  <select 
                    value={loc} 
                    onChange={(e) => setLoc(e.target.value)} 
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white outline-none focus:border-red-500 text-sm"
                  >
                    <option value="Chennai">Chennai Hub</option>
                    <option value="Coimbatore">Coimbatore Hub</option>
                    <option value="Madurai">Madurai Hub</option>
                    <option value="Ooty">Ooty Hills Center</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 font-semibold mb-2 uppercase">Date</label>
                  <input
                    type="date"
                    value={date}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white outline-none focus:border-red-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-400 font-semibold mb-2 uppercase">Pick-Up Time</label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white outline-none focus:border-red-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-400 font-semibold mb-2 uppercase">Duration (Hours)</label>
                  <select 
                    value={duration} 
                    onChange={(e) => setDuration(e.target.value)} 
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white outline-none focus:border-red-500 text-sm"
                  >
                    <option value="1">1 Hour</option>
                    <option value="2">2 Hours</option>
                    <option value="4">4 Hours</option>
                    <option value="8">8 Hours</option>
                    <option value="24">24 Hours (Full Day)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Payment Section */}
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-red-500" />
                <span>Simulation Payment Gateway</span>
              </h3>
              <p className="text-xs text-gray-400 mb-4">
                This is a secure local simulation of payment processing. No actual money will be charged.
              </p>
              <div className="grid grid-cols-3 gap-3">
                <button className="bg-slate-950 border border-red-500/50 p-4 rounded-xl text-center hover:bg-slate-900">
                  💳 Card
                </button>
                <button className="bg-slate-950 border border-slate-800 p-4 rounded-xl text-center hover:bg-slate-900">
                  📱 UPI / QR
                </button>
                <button className="bg-slate-950 border border-slate-800 p-4 rounded-xl text-center hover:bg-slate-900">
                  💵 Cash at Hub
                </button>
              </div>
            </div>
          </div>

          {/* Checkout Details & Summary */}
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
              <div className="aspect-video w-full rounded-2xl overflow-hidden mb-4 border border-slate-800">
                <img 
                  src={cycle.image} 
                  alt={cycle.name} 
                  className="w-full h-full object-cover"
                />
              </div>

              <span className="bg-red-500/10 text-red-500 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border border-red-500/20">
                {cycle.category}
              </span>
              <h3 className="font-bold text-lg mt-2">{cycle.name}</h3>

              <div className="mt-6 space-y-3.5 border-t border-slate-800 pt-5 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Base Fare ({duration} hrs)</span>
                  <span>₹{basePrice}</span>
                </div>

                {user ? (
                  <div className="flex justify-between text-green-500">
                    <span>15% Pro Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                ) : (
                  <div className="p-3 bg-red-950/20 border border-red-900/30 rounded-xl text-xs text-red-400 flex items-center justify-between">
                    <span>Pro Account discount?</span>
                    <Link to="/login" className="font-bold underline text-white">Log in</Link>
                  </div>
                )}

                <div className="flex justify-between text-gray-400">
                  <span>Premium Insurance</span>
                  <span>+₹{insuranceFee}</span>
                </div>

                <div className="border-t border-slate-800 pt-4 flex justify-between font-extrabold text-white text-base">
                  <span>Estimated Total</span>
                  <span className="text-xl text-red-500">₹{totalPrice}</span>
                </div>
              </div>

              <div className="mt-6 flex gap-2 text-[10px] text-gray-400 leading-tight">
                <ShieldCheck className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span>Includes helmet rental, fully-serviced mechanical check, and emergency roadside insurance.</span>
              </div>

              <button
                onClick={handleConfirmBooking}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl transition duration-300 shadow-lg shadow-red-600/20 mt-6"
              >
                {user ? "Confirm Reservation" : "Log In & Pay"}
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}