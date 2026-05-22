import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home as HomeIcon, Map, Dumbbell, User } from 'lucide-react';
import Home from './pages/Home';
import Onboarding from './pages/Onboarding';
import AdminLayout from './pages/admin/AdminLayout';
import Users from './pages/admin/Users';
import Fees from './pages/admin/Fees';
import Nutrition from './pages/admin/Nutrition';
import WorldMap from './pages/WorldMap';
import Nutrition from './pages/admin/Nutrition';
import WorldMap from './pages/WorldMap';
import GymBattle from './pages/GymBattle';
import Profile from './pages/Profile';
import useStore from './store/useStore';
import './App.css';

// Bottom Navigation Component
const BottomNav = () => {
  const location = useLocation();
  // Don't show on admin or onboarding pages
  if (location.pathname.startsWith('/admin') || location.pathname === '/onboarding') return null;

  const tabs = [
    { path: '/', label: 'Home', icon: HomeIcon },
    { path: '/map', label: 'Quests', icon: Map },
    { path: '/gym', label: 'Gym', icon: Dumbbell },
    { path: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full glass-panel !rounded-none !rounded-t-3xl border-b-0 border-l-0 border-r-0 z-50 px-6 py-4">
      <div className="max-w-md mx-auto flex justify-between items-center">
        {tabs.map(tab => {
          const isActive = location.pathname === tab.path;
          const Icon = tab.icon;
          return (
            <Link 
              key={tab.path} 
              to={tab.path}
              className={`flex flex-col items-center gap-1 transition-all ${isActive ? 'text-primary' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <div className={`p-2 rounded-full ${isActive ? 'bg-primary/20 shadow-[0_0_15px_var(--primary-glow)]' : ''}`}>
                <Icon size={24} />
              </div>
              <span className="text-[10px] font-game tracking-wider uppercase">{tab.label}</span>
            </Link>
          )
        })}
      </div>
    </div>
  );
};

function App() {
  const { initUser } = useStore();

  useEffect(() => {
    initUser();
  }, [initUser]);

  return (
    <Router>
      <div className="min-h-screen relative max-w-md mx-auto bg-bg-darker shadow-2xl overflow-hidden border-x border-slate-800">
        <Routes>
          {/* Player Facing Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/map" element={<WorldMap />} />
          <Route path="/gym" element={<GymBattle />} />
          <Route path="/profile" element={<Profile />} />
          
          {/* Admin Portal Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<div><h2 className="text-glow">Admin Dashboard</h2></div>} />
            <Route path="users" element={<Users />} />
            <Route path="fees" element={<Fees />} />
            <Route path="nutrition" element={<Nutrition />} />
          </Route>
        </Routes>
        <BottomNav />
      </div>
    </Router>
  );
}

export default App;
