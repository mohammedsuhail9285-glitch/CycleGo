import { useState } from 'react';
import { Wrench, Shield, CheckCircle, Clock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Service() {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [serviceType, setServiceType] = useState('General Service');
  const [bicycleModel, setBicycleModel] = useState('');
  const [issueDescription, setIssueDescription] = useState('');
  const [pickupType, setPickupType] = useState('Drop at Store');
  const [pickupAddress, setPickupAddress] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login?redirect=/service');
      return;
    }
    
    setIsSubmitting(true);
    try {
      await api.post('/service', {
        serviceType,
        bicycleModel,
        issueDescription,
        pickupType,
        pickupAddress,
        scheduledDate
      });
      setSuccess(true);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to book service');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="bg-white p-12 rounded-3xl shadow-sm border border-neutral-100 flex flex-col items-center">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6">
            <CheckCircle size={48} className="text-green-500" />
          </div>
          <h1 className="text-4xl font-extrabold text-neutral-900 mb-4">Service Booked!</h1>
          <p className="text-lg text-neutral-600 mb-8 max-w-md mx-auto">
            Your bicycle service request has been received. Our team will contact you shortly to confirm the appointment.
          </p>
          <button onClick={() => navigate('/profile')} className="btn-primary">
            View My Bookings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-neutral-50 min-h-screen pb-12">
      {/* Header Banner */}
      <div className="bg-neutral-900 py-16 text-center text-white px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Cycle Stores Service Center</h1>
        <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
          Expert mechanics. Genuine parts. Quick turnaround. Book your service online and let us take care of your ride.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Booking Form */}
          <div className="flex-1 bg-white rounded-3xl shadow-lg border border-neutral-100 p-6 sm:p-10 relative z-10">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6 flex items-center gap-3">
              <Wrench className="text-primary-600" /> Book an Appointment
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Service Type</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['General Service', 'Premium Overhaul', 'Puncture/Tyre Repair', 'Brake/Gear Tuning'].map(type => (
                    <label key={type} className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all ${serviceType === type ? 'border-primary-500 bg-primary-50 text-primary-700 font-bold' : 'border-neutral-200 text-neutral-600 hover:border-primary-300'}`}>
                      <input type="radio" name="serviceType" value={type} checked={serviceType === type} onChange={(e) => setServiceType(e.target.value)} className="mr-3 text-primary-600 focus:ring-primary-500" />
                      {type}
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Bicycle Brand & Model</label>
                  <input type="text" required placeholder="e.g., Hero Sprint Pro 29T" value={bicycleModel} onChange={(e) => setBicycleModel(e.target.value)} className="w-full p-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Preferred Date</label>
                  <input type="date" required min={new Date().toISOString().split('T')[0]} value={scheduledDate} onChange={(e) => setScheduledDate(e.target.value)} className="w-full p-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Describe the Issue (Optional)</label>
                <textarea rows="3" placeholder="What seems to be the problem?" value={issueDescription} onChange={(e) => setIssueDescription(e.target.value)} className="w-full p-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none resize-none"></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Drop-off / Pick-up</label>
                <div className="flex gap-4">
                  <label className={`flex-1 flex items-center p-4 border rounded-xl cursor-pointer transition-all ${pickupType === 'Drop at Store' ? 'border-primary-500 bg-primary-50 font-bold text-primary-700' : 'border-neutral-200 text-neutral-600'}`}>
                    <input type="radio" name="pickupType" value="Drop at Store" checked={pickupType === 'Drop at Store'} onChange={(e) => setPickupType(e.target.value)} className="sr-only" />
                    Drop at Store
                  </label>
                  <label className={`flex-1 flex items-center p-4 border rounded-xl cursor-pointer transition-all ${pickupType === 'Home Pickup' ? 'border-primary-500 bg-primary-50 font-bold text-primary-700' : 'border-neutral-200 text-neutral-600'}`}>
                    <input type="radio" name="pickupType" value="Home Pickup" checked={pickupType === 'Home Pickup'} onChange={(e) => setPickupType(e.target.value)} className="sr-only" />
                    Home Pick-up (Pollachi only)
                  </label>
                </div>
              </div>

              {pickupType === 'Home Pickup' && (
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Pickup Address</label>
                  <textarea required rows="2" placeholder="Enter your full address in Pollachi" value={pickupAddress} onChange={(e) => setPickupAddress(e.target.value)} className="w-full p-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none resize-none"></textarea>
                </div>
              )}

              <button type="submit" disabled={isSubmitting} className="w-full btn-primary py-4 text-lg font-bold flex justify-center items-center gap-2">
                {isSubmitting ? 'Booking...' : 'Confirm Booking'}
              </button>
            </form>
          </div>

          {/* Info Sidebar */}
          <div className="w-full lg:w-96 flex-shrink-0 space-y-6 mt-8 lg:mt-0">
            <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 p-6 lg:mt-12">
              <h3 className="text-lg font-bold text-neutral-900 mb-4 border-b border-neutral-100 pb-3">Why Choose Us?</h3>
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0"><Shield size={20}/></div>
                  <div>
                    <h4 className="font-bold text-neutral-900 text-sm">Certified Mechanics</h4>
                    <p className="text-xs text-neutral-500">Trained professionals handling your bike.</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0"><CheckCircle size={20}/></div>
                  <div>
                    <h4 className="font-bold text-neutral-900 text-sm">Genuine Parts</h4>
                    <p className="text-xs text-neutral-500">We only use authentic branded components.</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0"><Clock size={20}/></div>
                  <div>
                    <h4 className="font-bold text-neutral-900 text-sm">Fast Turnaround</h4>
                    <p className="text-xs text-neutral-500">Most services completed within 24 hours.</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="bg-neutral-900 rounded-3xl p-6 text-white text-center">
              <h3 className="font-bold mb-2">Need immediate help?</h3>
              <p className="text-neutral-400 text-sm mb-4">Call our service center directly.</p>
              <a href="tel:+919876543210" className="inline-block bg-white text-neutral-900 font-bold py-2 px-6 rounded-full hover:bg-neutral-100 transition-colors">
                +91 98765 43210
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
