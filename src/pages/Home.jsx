import React from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';
import { Shield, Zap, Target, Flame, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function Home() {
  const { user, selectedCoach, activeQuests, completeQuest } = useStore();
  const navigate = useNavigate();

  if (!selectedCoach) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-screen text-center">
        <div className="w-32 h-32 mb-8 rounded-full border-4 border-slate-800 flex items-center justify-center bg-slate-900 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <span className="text-6xl opacity-50">?</span>
        </div>
        <h1 className="text-3xl text-glow mb-4">No Mentor Found</h1>
        <p className="mb-12 text-text-muted">You must forge a pact with a mentor to begin your journey.</p>
        <button onClick={() => navigate('/onboarding')} className="btn-game w-full">
          Select Mentor
        </button>
      </div>
    );
  }

  const xpPercentage = Math.min((user.xp / user.xpToNextLevel) * 100, 100);
  
  // Calculate SVG circle properties for the ring
  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (xpPercentage / 100) * circumference;

  return (
    <div className="p-6 pb-32">
      {/* Top Bar */}
      <header className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-2xl font-game font-bold tracking-wider m-0">{user.name}</h2>
          <p className="text-sm text-text-muted flex items-center gap-1">
            Mentor: <span className="text-primary">{selectedCoach.name}</span>
          </p>
        </div>
        <div className="flex gap-4">
          <div className="flex flex-col items-center bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
            <Flame className="text-danger mb-0.5" size={18} />
            <span className="font-bold text-xs">{user.streak}</span>
          </div>
          <div className="flex flex-col items-center bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
            <Zap className="text-warning mb-0.5" size={18} />
            <span className="font-bold text-xs">{user.mana}</span>
          </div>
        </div>
      </header>

      {/* Massive Central Progress Ring */}
      <div className="relative flex justify-center items-center mb-12">
        {/* Glow behind ring */}
        <div className="absolute inset-0 bg-primary opacity-20 blur-[50px] rounded-full"></div>
        
        <svg className="w-[280px] h-[280px] -rotate-90 transform relative z-10">
          <circle 
            cx="140" cy="140" r={radius} 
            stroke="rgba(255,255,255,0.05)" strokeWidth="12" fill="none" 
          />
          <circle 
            cx="140" cy="140" r={radius} 
            stroke="var(--primary)" strokeWidth="12" fill="none"
            strokeLinecap="round"
            style={{
              strokeDasharray: circumference,
              strokeDashoffset: strokeDashoffset,
              transition: 'stroke-dashoffset 1s ease-out'
            }}
            className="drop-shadow-[0_0_8px_var(--primary)]"
          />
        </svg>
        
        {/* Center Avatar & Stats */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-20">
          <div className="text-6xl mb-2 drop-shadow-2xl">
            {selectedCoach.avatar} {/* Using coach avatar as placeholder for user avatar */}
          </div>
          <h3 className="text-2xl text-glow-accent m-0 font-bold tracking-widest">LVL {user.level}</h3>
          <p className="text-xs text-primary font-game tracking-widest uppercase mt-1">Warrior</p>
          <div className="mt-3 text-xs font-bold text-slate-400">
            {user.xp} / {user.xpToNextLevel} XP
          </div>
        </div>
      </div>

      {/* Active Quests (Bounty Cards) */}
      <div>
        <div className="flex justify-between items-end mb-4">
          <h3 className="text-xl font-game text-text-bright m-0">Daily Bounties</h3>
          <span className="text-xs text-primary font-bold">{activeQuests.filter(q => q.completed).length}/{activeQuests.length} Done</span>
        </div>
        
        <div className="space-y-4">
          {activeQuests.map(quest => (
            <div 
              key={quest._id} 
              className={`relative overflow-hidden rounded-2xl border ${quest.completed ? 'border-success/30 bg-success/5' : 'border-slate-800 bg-slate-900/80'} p-5 transition-all`}
            >
              {/* Background accent line */}
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${quest.completed ? 'bg-success' : 'bg-primary'}`}></div>
              
              <div className="flex justify-between items-center pl-2">
                <div className="flex-1 pr-4">
                  <h4 className={`m-0 text-md font-medium mb-1 ${quest.completed ? 'text-slate-400 line-through' : 'text-white'}`}>
                    {quest.title}
                  </h4>
                  <p className="text-xs font-bold text-accent flex items-center gap-1">
                    <Zap size={12} /> +{quest.xpReward} XP
                  </p>
                </div>
                
                <div>
                  {!quest.completed ? (
                    <button 
                      onClick={() => completeQuest(quest._id)} 
                      className="w-10 h-10 rounded-full border border-primary flex items-center justify-center text-primary hover:bg-primary hover:text-bg-darker transition-colors shadow-[0_0_10px_var(--primary-glow)]"
                    >
                      <ChevronRight size={20} />
                    </button>
                  ) : (
                    <div className="w-10 h-10 flex items-center justify-center text-success">
                      <CheckCircle2 size={28} className="drop-shadow-[0_0_8px_rgba(0,255,157,0.8)]" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
