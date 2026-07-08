import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true, // For sending cookies
});

// Response Interceptor to handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        console.warn('Unauthorized request, session might be expired.');
        // Could emit an event or use a callback if we want to force logout on frontend
      }
      
      // We can log or handle 500 errors generically here
      if (error.response.status >= 500) {
        console.error('Server error occurred:', error.response.data.message || error.message);
      }
    } else if (error.request) {
      console.error('Network Error - no response received');
    }
    
    return Promise.reject(error);
  }
);

// Auth Services
export const loginUser = (credentials) => api.post('/auth/login', credentials);
export const registerUser = (userData) => api.post('/auth/register', userData);
export const logoutUser = () => api.post('/auth/logout');
export const getProfile = () => api.get('/auth/profile');
export const updateProfile = (data) => api.put('/auth/profile', data);
export const getWishlist = () => api.get('/auth/wishlist');
export const toggleWishlist = (productId) => api.post('/auth/wishlist', { productId });

// Product Services
export const getProducts = (params) => api.get('/products', { params });
export const getProductById = (id) => api.get(`/products/${id}`);
export const getProductBySlug = (slug) => api.get(`/products/slug/${slug}`);
export const getTrendingProducts = () => api.get('/products/trending');

// Order Services
export const createOrder = (orderData) => api.post('/orders', orderData);
export const getMyOrders = () => api.get('/orders/myorders');
export const getOrderById = (id) => api.get(`/orders/${id}`);
export const initiatePayment = (totalPrice) => api.post('/orders/payment/initiate', { totalPrice });

// Admin Services
export const getAdminStats = () => api.get('/admin/stats');
export const getAdminOrders = () => api.get('/admin/orders');
export const updateOrderStatus = (id, status) => api.put(`/admin/orders/${id}/status`, { status });
export const createProduct = (productData) => api.post('/admin/products', productData);
export const updateProduct = (id, productData) => api.put(`/admin/products/${id}`, productData);
export const deleteProduct = (id) => api.delete(`/admin/products/${id}`);

export default api;
