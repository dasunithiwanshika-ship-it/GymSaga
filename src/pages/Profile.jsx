import React from 'react';
import { Link } from 'react-router-dom';
import useStore from '../store/useStore';
import { Settings, Shield, Award, User as UserIcon } from 'lucide-react';

export default function Profile() {
  const { user, selectedCoach } = useStore();

  return (
    <div className="p-6 pb-24 min-h-screen">
      <header className="mb-8 flex justify-between items-center">
        <h1 className="text-3xl text-glow mb-0">Profile</h1>
        <button className="text-slate-400 hover:text-white transition-colors">
          <Settings size={24} />
        </button>
      </header>

      {/* Avatar & Basic Info */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-24 h-24 rounded-full border-4 border-primary flex items-center justify-center bg-slate-900 mb-4 shadow-[0_0_20px_var(--primary-glow)]">
          <UserIcon size={40} className="text-primary" />
        </div>
        <h2 className="text-2xl font-game font-bold">{user.name}</h2>
        <p className="text-primary uppercase tracking-widest text-sm font-bold">LVL {user.level} Warrior</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="glass-panel p-4 flex flex-col items-center text-center">
          <Shield size={24} className="text-accent mb-2" />
          <span className="text-2xl font-bold">{user.streak}</span>
          <span className="text-xs text-text-muted uppercase tracking-wider">Day Streak</span>
        </div>
        <div className="glass-panel p-4 flex flex-col items-center text-center">
          <Award size={24} className="text-warning mb-2" />
          <span className="text-2xl font-bold">{user.xp}</span>
          <span className="text-xs text-text-muted uppercase tracking-wider">Total XP</span>
        </div>
      </div>

      {/* Pacts & Mentors */}
      <div className="mb-8">
        <h3 className="font-game text-slate-300 mb-4">Active Mentor</h3>
        <div className="glass-panel flex items-center gap-4">
          <div className="text-4xl">{selectedCoach?.avatar || '❓'}</div>
          <div>
            <h4 className="text-lg font-bold">{selectedCoach?.name || 'None'}</h4>
            <p className="text-sm text-text-muted">Guiding your journey</p>
          </div>
        </div>
      </div>

      {/* Admin Link */}
      <div className="mt-12 pt-6 border-t border-slate-800 text-center">
        <p className="text-sm text-slate-500 mb-4">Are you a Gym Master?</p>
        <Link to="/admin" className="btn-game inline-block text-sm py-3 px-8">
          Access Admin Portal
        </Link>
      </div>
    </div>
  );
}
