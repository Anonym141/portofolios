
import React from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

const Navbar = () => {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-white/5 px-6 py-5">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold tracking-tighter text-white group uppercase">
          PORTFOLIO<span className="text-blue-500 group-hover:text-purple-500 transition-colors">.</span>
        </Link>
        <div className="flex items-center space-x-8 text-xs font-bold uppercase tracking-widest">
          <Link to="" className="text-gray-400 hover:text-white transition-colors">Home</Link>
          <a href="#projects" className="text-gray-400 hover:text-white transition-colors">Works</a>
          {!isAdminPath && (
            <Link to="/admin/login" className="bg-white text-black px-5 py-2 rounded-full hover:bg-blue-600 hover:text-white transition-all transform active:scale-95">
              DASHBOARD
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="py-24 border-t border-white/5 relative overflow-hidden">
    <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
      <div className="space-y-6">
        <h2 className="text-4xl font-bold text-white tracking-tighter uppercase">Let's create something<br/>extraordinary together.</h2>
        <p className="text-gray-500 max-w-sm">Software engineering excellence with high-impact visual communication. Crafted by Lutfi Gilang Febriansyah.</p>
        <div className="flex space-x-6">
          <a href="https://instagram.com/lutvytmvn" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 transition-colors">Instagram</a>
          <a href="https://tiktok.com/@vinestz_" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 transition-colors">TikTok</a>
          <a href="https://github.com/Anonym141" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 transition-colors">GitHub</a>
        </div>
      </div>
      <div className="flex flex-col md:items-end justify-center">
        <div className="text-right">
          <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.3em] mb-4">Contact Me</p>
          <a href="mailto:g1685058@gmail.com" className="text-2xl md:text-3xl font-medium text-white hover:text-blue-500 transition-colors underline decoration-blue-500 underline-offset-8">
            g1685058@gmail.com
          </a>
        </div>
      </div>
    </div>
    <div className="max-w-6xl mx-auto px-6 mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-600 uppercase tracking-widest">
      <p>&copy; {new Date().getFullYear()} LUTFI GILANG FEBRIANSYAH. BUILT WITH REACT & TAILWIND.</p>
      <p>STAY MINIMAL. STAY CREATIVE.</p>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-24">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin/login" element={<Login />} />
            <Route path="/admin/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
