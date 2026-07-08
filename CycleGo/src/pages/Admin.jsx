import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, ShoppingBag, DollarSign, PackageOpen, TrendingUp, AlertCircle, Plus, Edit3, Trash2, ArrowLeft } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import api, { getAdminStats, getAdminOrders, updateOrderStatus, createProduct, updateProduct, deleteProduct, getProducts } from '../services/api';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard | products | orders
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal / Form state for Product Add/Edit
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '', brand: 'Hero', category: 'Mountain Bikes', description: '',
    mrp: '', price: '', stockCount: '',
    frameSize: '', wheelSize: '', brakeType: 'Dual Disc', frameMaterial: 'Steel',
    gearDetails: 'Single Speed', colors: '', images: '', recommendedAge: '15+'
  });

  useEffect(() => {
    if (user && user.role !== 'admin') {
      navigate('/');
    } else if (user?.role === 'admin') {
      loadData();
    }
  }, [user, navigate, activeTab]);

  const loadData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'dashboard') {
        const { data } = await getAdminStats();
        setStats(data);
      } else if (activeTab === 'orders') {
        const { data } = await getAdminOrders();
        setOrders(data);
      } else if (activeTab === 'products') {
        const { data } = await getProducts({ limit: 100 });
        setProducts(data.products);
      }
    } catch (error) {
      console.error('Failed to load admin data', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      const { data } = await getAdminOrders();
      setOrders(data);
    } catch (error) {
      alert('Failed to update status');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id);
        setProducts(products.filter(p => p._id !== id));
      } catch (error) {
        alert('Failed to delete product');
      }
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: productForm.name,
      brand: productForm.brand,
      category: productForm.category,
      description: productForm.description,
      pricing: {
        mrp: Number(productForm.mrp),
        price: Number(productForm.price)
      },
      inventory: {
        stockCount: Number(productForm.stockCount)
      },
      specifications: {
        frameSize: productForm.frameSize,
        wheelSize: productForm.wheelSize,
        brakeType: productForm.brakeType,
        frameMaterial: productForm.frameMaterial,
        gearDetails: productForm.gearDetails,
        colors: productForm.colors.split(',').map(c => c.trim()),
        recommendedAge: productForm.recommendedAge
      },
      assets: {
        images: productForm.images.split(',').map(img => img.trim())
      }
    };

    try {
      if (editingProduct) {
        await updateProduct(editingProduct._id, payload);
      } else {
        await createProduct(payload);
      }
      setShowProductModal(false);
      setEditingProduct(null);
      setProductForm({
        name: '', brand: 'Hero', category: 'Mountain Bikes', description: '',
        mrp: '', price: '', stockCount: '',
        frameSize: '', wheelSize: '', brakeType: 'Dual Disc', frameMaterial: 'Steel',
        gearDetails: 'Single Speed', colors: '', images: '', recommendedAge: '15+'
      });
      loadData();
    } catch (error) {
      alert('Failed to save product');
    }
  };

  const startEditProduct = (prod) => {
    setEditingProduct(prod);
    setProductForm({
      name: prod.name,
      brand: prod.brand,
      category: prod.category,
      description: prod.description,
      mrp: prod.pricing.mrp,
      price: prod.pricing.price,
      stockCount: prod.inventory.stockCount,
      frameSize: prod.specifications?.frameSize || '',
      wheelSize: prod.specifications?.wheelSize || '',
      brakeType: prod.specifications?.brakeType || 'Dual Disc',
      frameMaterial: prod.specifications?.frameMaterial || 'Steel',
      gearDetails: prod.specifications?.gearDetails || 'Single Speed',
      colors: prod.specifications?.colors?.join(', ') || '',
      images: prod.assets?.images?.join(', ') || '',
      recommendedAge: prod.specifications?.recommendedAge || '15+'
    });
    setShowProductModal(true);
  };

  const chartData = {
    labels: stats?.recentOrders?.map(o => new Date(o.createdAt).toLocaleDateString()) || [],
    datasets: [
      {
        label: 'Revenue (₹)',
        data: stats?.recentOrders?.map(o => o.billingDetails.totalPrice) || [],
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1,
      },
    ],
  };

  if (loading && !showProductModal) {
    return <div className="p-8 text-center font-bold">Loading Admin...</div>;
  }

  return (
    <div className="min-h-screen bg-neutral-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-neutral-900 text-white flex-shrink-0 hidden md:block">
        <div className="p-6 border-b border-neutral-800">
          <h2 className="text-xl font-extrabold tracking-tight">Cycle<span className="text-primary-500">Admin</span></h2>
        </div>
        <nav className="p-4 space-y-2 text-sm font-medium">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'dashboard' ? 'bg-primary-600 text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}><TrendingUp size={18}/> Dashboard</button>
          <button onClick={() => setActiveTab('products')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'products' ? 'bg-primary-600 text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}><ShoppingBag size={18}/> Products</button>
          <button onClick={() => setActiveTab('orders')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === 'orders' ? 'bg-primary-600 text-white' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}><PackageOpen size={18}/> Orders</button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-neutral-900 capitalize">{activeTab} Overview</h1>
            <p className="text-neutral-500 text-sm">Welcome back, {user?.name}</p>
          </div>
          <button onClick={() => navigate('/')} className="btn-secondary text-sm">Exit Admin</button>
        </div>

        {/* Tab content rendering */}
        {activeTab === 'dashboard' && stats && (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-500 mb-1">Total Revenue</p>
                  <h3 className="text-2xl font-bold text-neutral-900">₹{stats.totalRevenue?.toLocaleString()}</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center"><DollarSign size={24}/></div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-500 mb-1">Total Orders</p>
                  <h3 className="text-2xl font-bold text-neutral-900">{stats.totalOrders}</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center"><PackageOpen size={24}/></div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-500 mb-1">Total Products</p>
                  <h3 className="text-2xl font-bold text-neutral-900">{stats.totalProducts}</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center"><ShoppingBag size={24}/></div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-500 mb-1">Total Customers</p>
                  <h3 className="text-2xl font-bold text-neutral-900">{stats.totalUsers}</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center"><Users size={24}/></div>
              </div>
            </div>
            
            {/* Chart Area */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-neutral-100 mb-8">
              <h3 className="font-bold text-neutral-900 mb-4">Recent Revenue Trend</h3>
              <div className="h-64">
                <Bar data={chartData} options={{ maintainAspectRatio: false }} />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Recent Orders */}
              <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden animate-fade-in">
                <div className="p-6 border-b border-neutral-100">
                  <h3 className="font-bold text-neutral-900">Recent Orders</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-neutral-600">
                    <thead className="bg-neutral-50 text-neutral-500 font-semibold border-b border-neutral-100">
                      <tr>
                        <th className="p-4">Order ID</th>
                        <th className="p-4">Customer</th>
                        <th className="p-4">Date</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {stats.recentOrders?.map(order => (
                        <tr key={order._id} className="hover:bg-neutral-50">
                          <td className="p-4 font-medium text-neutral-900">#{order._id.substring(0,8)}</td>
                          <td className="p-4">{order.user?.name}</td>
                          <td className="p-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                          <td className="p-4">
                            <span className={`px-2 py-1 rounded text-xs font-bold ${order.fulfillment.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                              {order.fulfillment.status}
                            </span>
                          </td>
                          <td className="p-4 font-bold text-neutral-900">₹{order.billingDetails.totalPrice.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Low Stock */}
              <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden">
                <div className="p-6 border-b border-neutral-100 flex items-center gap-2 text-amber-600">
                  <AlertCircle size={20}/>
                  <h3 className="font-bold text-neutral-900">Low Stock Alerts</h3>
                </div>
                <div className="p-2">
                  {stats.lowStockProducts?.length === 0 ? (
                    <p className="text-sm text-neutral-500 p-4 text-center">Inventory levels are good.</p>
                  ) : (
                    <ul className="divide-y divide-neutral-100">
                      {stats.lowStockProducts?.map(prod => (
                        <li key={prod._id} className="p-4 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded bg-neutral-100 overflow-hidden">
                              <img src={prod.assets?.images[0]} alt="" className="w-full h-full object-cover"/>
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-neutral-900 line-clamp-1">{prod.name}</p>
                              <p className="text-xs text-neutral-500">Stock: {prod.inventory.stockCount}</p>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Tab Products */}
        {activeTab === 'products' && (
          <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-neutral-900">Product Inventory</h3>
              <button 
                onClick={() => {
                  setEditingProduct(null);
                  setProductForm({
                    name: '', brand: 'Hero', category: 'Mountain Bikes', description: '',
                    mrp: '', price: '', stockCount: '',
                    frameSize: '', wheelSize: '', brakeType: 'Dual Disc', frameMaterial: 'Steel',
                    gearDetails: 'Single Speed', colors: '', images: '', recommendedAge: '15+'
                  });
                  setShowProductModal(true);
                }} 
                className="btn-primary flex items-center gap-2 text-sm py-2"
              >
                <Plus size={16}/> Add Product
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-neutral-600">
                <thead className="bg-neutral-50 text-neutral-500 font-semibold border-b border-neutral-100">
                  <tr>
                    <th className="p-4">Image</th>
                    <th className="p-4">Name</th>
                    <th className="p-4">Brand</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Stock</th>
                    <th className="p-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {products.map(prod => (
                    <tr key={prod._id} className="hover:bg-neutral-50">
                      <td className="p-4">
                        <img src={prod.assets?.images[0]} alt="" className="w-12 h-12 object-cover rounded-lg border" />
                      </td>
                      <td className="p-4 font-semibold text-neutral-900">{prod.name}</td>
                      <td className="p-4">{prod.brand}</td>
                      <td className="p-4">{prod.category}</td>
                      <td className="p-4 font-bold text-neutral-900">₹{prod.pricing.price.toLocaleString()}</td>
                      <td className="p-4">{prod.inventory.stockCount}</td>
                      <td className="p-4 flex justify-center gap-2 items-center h-20">
                        <button onClick={() => startEditProduct(prod)} className="p-2 text-neutral-400 hover:text-primary-600 rounded-lg hover:bg-neutral-100"><Edit3 size={16}/></button>
                        <button onClick={() => handleDeleteProduct(prod._id)} className="p-2 text-neutral-400 hover:text-red-500 rounded-lg hover:bg-red-50"><Trash2 size={16}/></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab Orders */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 p-6">
            <h3 className="font-bold text-neutral-900 mb-6">Manage Orders</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-neutral-600">
                <thead className="bg-neutral-50 text-neutral-500 font-semibold border-b border-neutral-100">
                  <tr>
                    <th className="p-4">Order ID</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Method</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Total</th>
                    <th className="p-4">Fulfillment Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {orders.map(order => (
                    <tr key={order._id} className="hover:bg-neutral-50">
                      <td className="p-4 font-semibold text-neutral-900">#{order._id.substring(0,8)}</td>
                      <td className="p-4">{order.user?.name}</td>
                      <td className="p-4">{order.paymentMethod}</td>
                      <td className="p-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td className="p-4 font-bold">₹{order.billingDetails.totalPrice.toLocaleString()}</td>
                      <td className="p-4">
                        <select 
                          value={order.fulfillment.status} 
                          onChange={(e) => handleStatusChange(order._id, e.target.value)}
                          className="p-2 border border-neutral-200 rounded-lg text-sm bg-white"
                        >
                          <option value="Placed">Placed</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Product Add/Edit Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 animate-scale-in">
            <h3 className="text-xl font-bold text-neutral-900 mb-6">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
            <form onSubmit={handleProductSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Product Name</label>
                  <input type="text" required value={productForm.name} onChange={(e) => setProductForm({...productForm, name: e.target.value})} className="w-full p-3 border rounded-xl" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Brand</label>
                  <select value={productForm.brand} onChange={(e) => setProductForm({...productForm, brand: e.target.value})} className="w-full p-3 border rounded-xl">
                    {['Hero', 'Hercules', 'Avon', 'Firefox', 'Montra', 'BSA', 'Atlas', 'Mach City', 'Trek', 'Giant'].map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Category</label>
                  <select value={productForm.category} onChange={(e) => setProductForm({...productForm, category: e.target.value})} className="w-full p-3 border rounded-xl">
                    {['Mountain Bikes', 'Road Bikes', 'Hybrid Bikes', 'City Bikes', 'Electric Bikes', 'Kids Cycles', 'Accessories'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Stock Count</label>
                  <input type="number" required value={productForm.stockCount} onChange={(e) => setProductForm({...productForm, stockCount: e.target.value})} className="w-full p-3 border rounded-xl" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">MRP (₹)</label>
                  <input type="number" required value={productForm.mrp} onChange={(e) => setProductForm({...productForm, mrp: e.target.value})} className="w-full p-3 border rounded-xl" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Sale Price (₹)</label>
                  <input type="number" required value={productForm.price} onChange={(e) => setProductForm({...productForm, price: e.target.value})} className="w-full p-3 border rounded-xl" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1">Description</label>
                <textarea rows="3" required value={productForm.description} onChange={(e) => setProductForm({...productForm, description: e.target.value})} className="w-full p-3 border rounded-xl resize-none"></textarea>
              </div>

              <div className="border-t border-neutral-100 pt-6">
                <h4 className="font-bold text-sm text-neutral-800 mb-4">Specifications</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Frame Size</label>
                    <input type="text" value={productForm.frameSize} onChange={(e) => setProductForm({...productForm, frameSize: e.target.value})} className="w-full p-3 border rounded-xl" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Wheel Size</label>
                    <input type="text" value={productForm.wheelSize} onChange={(e) => setProductForm({...productForm, wheelSize: e.target.value})} className="w-full p-3 border rounded-xl" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Brake Type</label>
                    <input type="text" value={productForm.brakeType} onChange={(e) => setProductForm({...productForm, brakeType: e.target.value})} className="w-full p-3 border rounded-xl" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Frame Material</label>
                    <input type="text" value={productForm.frameMaterial} onChange={(e) => setProductForm({...productForm, frameMaterial: e.target.value})} className="w-full p-3 border rounded-xl" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Gear Details</label>
                    <input type="text" value={productForm.gearDetails} onChange={(e) => setProductForm({...productForm, gearDetails: e.target.value})} className="w-full p-3 border rounded-xl" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1">Recommended Age</label>
                    <input type="text" value={productForm.recommendedAge} onChange={(e) => setProductForm({...productForm, recommendedAge: e.target.value})} className="w-full p-3 border rounded-xl" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Colors (Comma separated)</label>
                  <input type="text" placeholder="e.g. Red, Black, Green" value={productForm.colors} onChange={(e) => setProductForm({...productForm, colors: e.target.value})} className="w-full p-3 border rounded-xl" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1">Images (Comma separated URLs)</label>
                  <input type="text" placeholder="e.g. url1, url2" value={productForm.images} onChange={(e) => setProductForm({...productForm, images: e.target.value})} className="w-full p-3 border rounded-xl" />
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-4 border-t border-neutral-100">
                <button type="button" onClick={() => setShowProductModal(false)} className="btn-secondary py-3 text-sm">Cancel</button>
                <button type="submit" className="btn-primary py-3 text-sm">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
