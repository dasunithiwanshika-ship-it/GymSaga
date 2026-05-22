import React, { useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Users, DollarSign, Apple, ArrowLeft } from 'lucide-react';
import useStore from '../../store/useStore';

export default function AdminLayout() {
  const location = useLocation();
  const { loadAdminData } = useStore();

  useEffect(() => {
    loadAdminData();
  }, [loadAdminData]);

  const links = [
    { path: '/admin', label: 'Dashboard', icon: null },
    { path: '/admin/users', label: 'Users', icon: <Users size={20} /> },
    { path: '/admin/fees', label: 'Gym Fees', icon: <DollarSign size={20} /> },
    { path: '/admin/nutrition', label: 'Nutrition/Calories', icon: <Apple size={20} /> },
  ];

  return (
    <div className="flex min-h-screen bg-bg-darker">
      {/* Sidebar */}
      <aside className="w-64 glass-panel m-4 flex flex-col h-[calc(100vh-32px)]">
        <div className="mb-8 px-4">
          <h2 className="text-xl text-glow m-0 text-accent">Admin Portal</h2>
        </div>
        
        <nav className="flex-1 space-y-2">
          {links.map(link => {
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={link.path}
                to={link.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive ? 'bg-primary text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {link.icon}
                <span className="font-medium">{link.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="mt-auto border-t border-slate-700 pt-4">
          <Link to="/" className="flex items-center gap-2 text-slate-400 hover:text-white px-4 py-2">
            <ArrowLeft size={16} /> Return to Game
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
