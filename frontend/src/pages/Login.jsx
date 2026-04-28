import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, GraduationCap } from 'lucide-react';
import api from '../api/axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // For demo purposes, we can try to login. If it fails due to no user, we try to signup automatically for ease of testing.
      let response;
      try {
        response = await api.post('/auth/login', { email, password });
      } catch (err) {
        if (err.response && err.response.status === 401) {
          // If login fails, let's just attempt a signup so the user can actually use the app without DB seeding
          response = await api.post('/auth/signup', { email, password });
        } else {
          throw err;
        }
      }
      
      localStorage.setItem('userInfo', JSON.stringify(response.data));
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed. Please check credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-brand-600/20 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent-purple/20 blur-[150px] pointer-events-none" />

      <div className="w-full max-w-md glass-panel p-10 z-10 animate-[fadeIn_0.5s_ease-out]">
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-pink flex items-center justify-center shadow-lg shadow-brand-500/40 mb-6">
            <GraduationCap size={36} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold font-jakarta text-white tracking-tight">Welcome to <span className="text-gradient-brand">EduCore</span></h2>
          <p className="text-gray-400 mt-2 text-center text-sm">Premium Student Management</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl mb-6 text-sm flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-red-400"></div>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
            <input
              type="email"
              required
              className="w-full glass-input"
              placeholder="admin@educore.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
            <input
              type="password"
              required
              className="w-full glass-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full btn-primary mt-8"
          >
            {isLoading ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <LogIn size={20} />
                Access Dashboard
              </>
            )}
          </button>
        </form>
        <p className="text-center text-gray-500 mt-8 text-sm">
          Use any email/password. A new account will be created if it doesn't exist.
        </p>
      </div>
    </div>
  );
};

export default Login;
