import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('portfolio_auth', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('AUTHENTICATION_FAILED: ACCESS_DENIED');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-10 glass rounded-3xl border border-white/10 animate-in fade-in zoom-in duration-500">
      <div className="text-center space-y-4 mb-10">
        <div className="inline-block px-4 py-1 glass rounded-full border border-white/5 text-[10px] font-black text-blue-500 tracking-[0.3em] uppercase mb-4">
          Control Panel
        </div>
        <h1 className="text-4xl font-bold text-white tracking-tighter">Enter Void<span className="text-blue-500">.</span></h1>
        <p className="text-gray-500 text-xs uppercase tracking-widest font-medium">Verify administrative credentials</p>
      </div>
      
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl mb-8">
          <p className="text-[10px] mono text-red-500 text-center font-bold tracking-widest uppercase">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-[10px] font-black uppercase text-gray-500 tracking-widest mb-2 px-1">Identity</label>
          <input
            type="text"
            autoFocus
            className="w-full bg-white/5 px-5 py-4 border border-white/10 rounded-2xl focus:border-blue-500 focus:bg-white/10 outline-none transition-all text-white font-medium placeholder:text-gray-700"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-[10px] font-black uppercase text-gray-500 tracking-widest mb-2 px-1">Keyphrase</label>
          <input
            type="password"
            className="w-full bg-white/5 px-5 py-4 border border-white/10 rounded-2xl focus:border-blue-500 focus:bg-white/10 outline-none transition-all text-white font-medium placeholder:text-gray-700"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="w-full bg-white text-black font-black py-4 rounded-2xl transition-all uppercase tracking-widest text-xs hover:bg-blue-600 hover:text-white transform active:scale-[0.98] shadow-2xl shadow-white/5"
        >
          Initialize Access
        </button>
      </form>

      <div className="mt-12 text-center">
        <p className="text-[9px] text-gray-600 font-bold uppercase tracking-[0.2em]">Encrypted Session • TLS 1.3</p>
      </div>
    </div>
  );
};

export default Login;