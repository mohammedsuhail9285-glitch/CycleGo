import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, user } = useAuth();
  
  const navigate = useNavigate();
  const location = useLocation();
  const redirect = location.search ? location.search.split('=')[1] : '/';

  useEffect(() => {
    if (user) {
      navigate(redirect);
    }
  }, [user, navigate, redirect]);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8">
      {/* Logo Header */}
      <div className="mb-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-3xl font-extrabold tracking-tight text-neutral-900">
            Cycle<span className="text-primary-600">Stores</span>
          </span>
        </Link>
      </div>

      {/* Login Box */}
      <div className="max-w-[350px] w-full border border-neutral-300 rounded-lg p-6 shadow-sm">
        <h1 className="text-3xl font-medium mb-4 text-neutral-900">Sign in</h1>
        
        {error && (
          <div className="mb-4 flex items-center gap-2 border border-red-500 text-red-700 bg-red-50 p-3 rounded text-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <form className="space-y-4" onSubmit={submitHandler}>
          <div>
            <label className="block text-sm font-bold text-neutral-900 mb-1">Email or mobile phone number</label>
            <input
              type="email"
              required
              className="w-full px-3 py-2 border border-neutral-400 rounded focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 shadow-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-bold text-neutral-900">Password</label>
              <a href="#" className="text-sm text-blue-600 hover:text-amber-600 hover:underline">
                Forgot Password?
              </a>
            </div>
            <input
              type="password"
              required
              className="w-full px-3 py-2 border border-neutral-400 rounded focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 shadow-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#f0c14b] hover:bg-[#e2b033] border border-[#a88734] text-neutral-900 font-normal py-2 rounded-md shadow-sm transition-colors text-sm"
          >
            Continue
          </button>
        </form>

        <p className="mt-4 text-[13px] text-neutral-700 leading-relaxed">
          By continuing, you agree to CycleStores' <a href="#" className="text-blue-600 hover:text-amber-600 hover:underline">Conditions of Use</a> and <a href="#" className="text-blue-600 hover:text-amber-600 hover:underline">Privacy Notice</a>.
        </p>

        {/* Quick Fill Helpers (For testing purposes) */}
        <div className="mt-6 pt-4 border-t border-neutral-200">
          <p className="text-xs font-bold text-neutral-600 mb-2">Developer Test Accounts:</p>
          <div className="flex flex-col gap-2">
            <button 
              type="button"
              onClick={() => { setEmail('admin@cyclestores.com'); setPassword('admin123'); }}
              className="text-xs bg-neutral-100 border border-neutral-300 text-neutral-700 px-3 py-1.5 rounded hover:bg-neutral-200 w-full text-left font-medium"
            >
              Fill Admin Credentials
            </button>
            <button 
              type="button"
              onClick={() => { setEmail('test@example.com'); setPassword('admin123'); }}
              className="text-xs bg-neutral-100 border border-neutral-300 text-neutral-700 px-3 py-1.5 rounded hover:bg-neutral-200 w-full text-left font-medium"
            >
              Fill Customer Credentials
            </button>
          </div>
        </div>
      </div>

      {/* New to CycleStores Section */}
      <div className="max-w-[350px] w-full mt-6">
        <div className="relative flex items-center justify-center mb-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-neutral-300"></div>
          </div>
          <div className="relative bg-white px-2 text-xs text-neutral-500">
            New to CycleStores?
          </div>
        </div>
        
        <Link 
          to={redirect ? `/register?redirect=${redirect}` : '/register'}
          className="w-full flex justify-center py-2 px-4 border border-neutral-300 rounded-md shadow-sm text-sm font-medium text-neutral-900 bg-neutral-100 hover:bg-neutral-200 transition-colors"
        >
          Create your CycleStores account
        </Link>
      </div>

      {/* Footer links */}
      <div className="mt-12 w-full border-t border-neutral-200 pt-8 flex justify-center gap-8 text-xs text-blue-600">
        <a href="#" className="hover:underline">Conditions of Use</a>
        <a href="#" className="hover:underline">Privacy Notice</a>
        <a href="#" className="hover:underline">Help</a>
      </div>
      <p className="mt-2 text-xs text-neutral-500">© 2023-2026, CycleStores.com, Inc. or its affiliates</p>
    </div>
  );
}