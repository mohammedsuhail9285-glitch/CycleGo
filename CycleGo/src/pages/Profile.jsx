import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User, MapPin, Package, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { updateProfile } from '../services/api';
import api from '../services/api';

export default function Profile() {
  const { user, logout, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Profile Edit State
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({ name: '', email: '', phone: '' });

  // Address Edit State
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [editingAddressIndex, setEditingAddressIndex] = useState(null);
  const [addressForm, setAddressForm] = useState({ address: '', city: '', state: '', postalCode: '', phone: '', isDefault: false });

  useEffect(() => {
    if (user) {
      setProfileForm({ name: user.name || '', email: user.email || '', phone: user.phone || '' });
    }
  }, [user]);

  useEffect(() => {
    if (activeTab === 'orders') {
      fetchOrders();
    }
  }, [activeTab]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/orders/myorders');
      setOrders(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await updateProfile(profileForm);
      updateUser(data);
      setIsEditingProfile(false);
      alert('Profile updated successfully');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update profile');
    }
  };

  const handleAddressSubmit = async (e) => {
    e.preventDefault();
    try {
      const newAddresses = [...(user.addresses || [])];
      
      if (addressForm.isDefault) {
        newAddresses.forEach(a => a.isDefault = false);
      }

      if (editingAddressIndex !== null) {
        newAddresses[editingAddressIndex] = addressForm;
      } else {
        newAddresses.push(addressForm);
      }

      const { data } = await updateProfile({ addresses: newAddresses });
      updateUser(data);
      setIsEditingAddress(false);
      setEditingAddressIndex(null);
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update addresses');
    }
  };

  const handleRemoveAddress = async (index) => {
    if (window.confirm('Are you sure you want to remove this address?')) {
      try {
        const newAddresses = [...(user.addresses || [])];
        newAddresses.splice(index, 1);
        const { data } = await updateProfile({ addresses: newAddresses });
        updateUser(data);
      } catch (error) {
        alert('Failed to remove address');
      }
    }
  };

  const startEditAddress = (addr, index) => {
    setAddressForm(addr);
    setEditingAddressIndex(index);
    setIsEditingAddress(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden">
            <div className="p-6 bg-primary-50 border-b border-primary-100 text-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm text-2xl font-bold text-primary-600">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <h2 className="font-bold text-neutral-900">{user?.name}</h2>
              <p className="text-sm text-neutral-500">{user?.email}</p>
            </div>
            
            <nav className="p-4 space-y-1">
              <button 
                onClick={() => setActiveTab('orders')} 
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'orders' ? 'bg-primary-600 text-white' : 'text-neutral-600 hover:bg-neutral-50'}`}
              >
                <Package size={18} /> My Orders
              </button>
              <button 
                onClick={() => setActiveTab('profile')} 
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'profile' ? 'bg-primary-600 text-white' : 'text-neutral-600 hover:bg-neutral-50'}`}
              >
                <User size={18} /> Profile Settings
              </button>
              <button 
                onClick={() => setActiveTab('addresses')} 
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'addresses' ? 'bg-primary-600 text-white' : 'text-neutral-600 hover:bg-neutral-50'}`}
              >
                <MapPin size={18} /> Saved Addresses
              </button>
              
              {user?.role === 'admin' && (
                <Link 
                  to="/admin" 
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-amber-600 hover:bg-amber-50 transition-colors mt-4 border border-amber-200"
                >
                  <Settings size={18} /> Admin Dashboard
                </Link>
              )}

              <button 
                onClick={logout} 
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors mt-4 border border-red-100"
              >
                <LogOut size={18} /> Sign Out
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 p-6 sm:p-8">
            {activeTab === 'orders' && (
              <div>
                <h2 className="text-2xl font-bold text-neutral-900 mb-6">Order History</h2>
                {loading ? (
                  <div className="space-y-4">
                    {[1,2,3].map(i => <div key={i} className="h-32 bg-neutral-100 animate-pulse rounded-xl"></div>)}
                  </div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-12 text-neutral-500">
                    You haven't placed any orders yet.
                  </div>
                ) : (
                  <div className="space-y-6">
                    {orders.map(order => (
                      <div key={order._id} className="border border-neutral-200 rounded-2xl overflow-hidden">
                        <div className="bg-neutral-50 p-4 border-b border-neutral-200 flex flex-wrap justify-between items-center gap-4 text-sm">
                          <div>
                            <span className="text-neutral-500 block">Order Placed</span>
                            <span className="font-semibold text-neutral-900">{new Date(order.createdAt).toLocaleDateString()}</span>
                          </div>
                          <div>
                            <span className="text-neutral-500 block">Total</span>
                            <span className="font-semibold text-neutral-900">₹{order.billingDetails.totalPrice.toLocaleString()}</span>
                          </div>
                          <div>
                            <span className="text-neutral-500 block">Status</span>
                            <span className={`font-semibold ${order.fulfillment.status === 'Delivered' ? 'text-green-600' : 'text-amber-600'}`}>
                              {order.fulfillment.status}
                            </span>
                          </div>
                          <div>
                            <Link to={`/orders/${order._id}`} className="text-primary-600 hover:text-primary-500 font-semibold">
                              View Details
                            </Link>
                          </div>
                        </div>
                        <div className="p-4">
                          <div className="flex flex-wrap gap-4">
                            {order.orderItems.map((item, idx) => (
                              <div key={idx} className="flex gap-4 items-center w-full sm:w-auto pr-8">
                                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg border border-neutral-200" />
                                <div>
                                  <Link to={`/products/${item.product}`} className="font-medium text-neutral-900 hover:text-primary-600 line-clamp-1">{item.name}</Link>
                                  <p className="text-sm text-neutral-500">Qty: {item.qty}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            
            {activeTab === 'profile' && (
              <div>
                <h2 className="text-2xl font-bold text-neutral-900 mb-6">Profile Settings</h2>
                <form onSubmit={handleProfileSubmit} className="max-w-lg space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Full Name</label>
                    <input 
                      type="text" 
                      disabled={!isEditingProfile} 
                      value={profileForm.name} 
                      onChange={e => setProfileForm({...profileForm, name: e.target.value})}
                      className="w-full p-3 bg-neutral-50 border border-neutral-300 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-neutral-900 disabled:text-neutral-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Email</label>
                    <input 
                      type="email" 
                      disabled={!isEditingProfile} 
                      value={profileForm.email} 
                      onChange={e => setProfileForm({...profileForm, email: e.target.value})}
                      className="w-full p-3 bg-neutral-50 border border-neutral-300 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-neutral-900 disabled:text-neutral-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Phone Number</label>
                    <input 
                      type="tel" 
                      disabled={!isEditingProfile} 
                      value={profileForm.phone} 
                      onChange={e => setProfileForm({...profileForm, phone: e.target.value})}
                      className="w-full p-3 bg-neutral-50 border border-neutral-300 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-neutral-900 disabled:text-neutral-500" 
                    />
                  </div>
                  {isEditingProfile ? (
                    <div className="flex gap-4 mt-4">
                      <button type="button" onClick={() => {setIsEditingProfile(false); setProfileForm({name: user.name, email: user.email, phone: user.phone||''});}} className="btn-secondary">Cancel</button>
                      <button type="submit" className="btn-primary">Save Changes</button>
                    </div>
                  ) : (
                    <button type="button" onClick={() => setIsEditingProfile(true)} className="btn-secondary mt-2">Edit Profile</button>
                  )}
                </form>
              </div>
            )}

            {activeTab === 'addresses' && (
              <div>
                <h2 className="text-2xl font-bold text-neutral-900 mb-6">Saved Addresses</h2>
                {!isEditingAddress ? (
                  <>
                    <button 
                      onClick={() => {
                        setAddressForm({ address: '', city: '', state: '', postalCode: '', phone: '', isDefault: false });
                        setEditingAddressIndex(null);
                        setIsEditingAddress(true);
                      }} 
                      className="btn-secondary mb-6"
                    >
                      + Add New Address
                    </button>
                    {user?.addresses?.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {user.addresses.map((addr, idx) => (
                          <div key={idx} className="border border-neutral-200 p-4 rounded-2xl relative bg-white shadow-sm">
                            {addr.isDefault && <span className="absolute top-4 right-4 text-xs font-bold bg-primary-100 text-primary-700 px-2 py-1 rounded">Default</span>}
                            <h4 className="font-semibold text-neutral-900 mb-1">{user.name}</h4>
                            <p className="text-sm text-neutral-600 mb-1">{addr.address}</p>
                            <p className="text-sm text-neutral-600 mb-1">{addr.city}, {addr.state} - {addr.postalCode}</p>
                            <p className="text-sm text-neutral-600">Phone: {addr.phone}</p>
                            <div className="mt-4 flex gap-4 text-sm font-medium border-t border-neutral-100 pt-3">
                              <button onClick={() => startEditAddress(addr, idx)} className="text-primary-600 hover:text-primary-500">Edit</button>
                              <button onClick={() => handleRemoveAddress(idx)} className="text-red-600 hover:text-red-500">Remove</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-neutral-500 bg-neutral-50 p-6 rounded-2xl border border-neutral-100 text-center">No saved addresses found.</p>
                    )}
                  </>
                ) : (
                  <div className="bg-neutral-50 p-6 rounded-2xl border border-neutral-200 max-w-2xl">
                    <h3 className="font-bold text-lg mb-4">{editingAddressIndex !== null ? 'Edit Address' : 'Add New Address'}</h3>
                    <form onSubmit={handleAddressSubmit} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1">Street Address</label>
                        <input required type="text" value={addressForm.address} onChange={e => setAddressForm({...addressForm, address: e.target.value})} className="w-full p-3 border rounded-xl" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-neutral-700 mb-1">City</label>
                          <input required type="text" value={addressForm.city} onChange={e => setAddressForm({...addressForm, city: e.target.value})} className="w-full p-3 border rounded-xl" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-neutral-700 mb-1">State</label>
                          <input required type="text" value={addressForm.state} onChange={e => setAddressForm({...addressForm, state: e.target.value})} className="w-full p-3 border rounded-xl" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-neutral-700 mb-1">Postal Code</label>
                          <input required type="text" value={addressForm.postalCode} onChange={e => setAddressForm({...addressForm, postalCode: e.target.value})} className="w-full p-3 border rounded-xl" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-neutral-700 mb-1">Phone</label>
                          <input required type="tel" value={addressForm.phone} onChange={e => setAddressForm({...addressForm, phone: e.target.value})} className="w-full p-3 border rounded-xl" />
                        </div>
                      </div>
                      <label className="flex items-center gap-2 cursor-pointer mt-2">
                        <input type="checkbox" checked={addressForm.isDefault} onChange={e => setAddressForm({...addressForm, isDefault: e.target.checked})} className="rounded text-primary-600" />
                        <span className="text-sm font-medium">Set as Default Address</span>
                      </label>
                      <div className="flex gap-4 pt-4">
                        <button type="button" onClick={() => setIsEditingAddress(false)} className="btn-secondary">Cancel</button>
                        <button type="submit" className="btn-primary">Save Address</button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
