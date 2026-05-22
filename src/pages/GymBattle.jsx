import React, { useState } from 'react';
import useStore from '../store/useStore';
import { Swords, Activity, Timer } from 'lucide-react';

export default function GymBattle() {
  const { selectedCoach, activeQuests, completeQuest } = useStore();
  const [activeWorkout, setActiveWorkout] = useState(null);

  const pendingQuests = activeQuests.filter(q => !q.completed);

  return (
    <div className="p-6 pb-24 min-h-screen relative flex flex-col">
      <header className="mb-6">
        <h1 className="text-3xl text-glow-accent mb-2">Gym Battle</h1>
        <p className="text-text-muted text-sm">Enter the arena and execute your missions.</p>
      </header>

      {/* AI Coach Display */}
      <div className="glass-panel border-accent mb-8 relative overflow-hidden flex items-center gap-4">
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent opacity-20 blur-3xl rounded-full pointer-events-none"></div>
        <div className="text-6xl drop-shadow-[0_0_15px_var(--accent-glow)] z-10">
          {selectedCoach?.avatar || '🤖'}
        </div>
        <div className="z-10">
          <h3 className="text-primary font-bold text-lg mb-1">{selectedCoach?.name || 'Coach'}</h3>
          <p className="text-sm italic text-white">
            {activeWorkout 
              ? "Keep your form strict! Don't let your stamina drop!" 
              : "Select a bounty below and let's get to work, warrior!"}
          </p>
        </div>
      </div>

      {/* Workout Arena */}
      <div className="flex-1 flex flex-col">
        {!activeWorkout ? (
          <div>
            <h3 className="font-game text-slate-300 mb-4 flex items-center gap-2">
              <Swords size={18} className="text-danger" /> Available Targets
            </h3>
            
            {pendingQuests.length === 0 ? (
              <div className="text-center p-8 border border-dashed border-slate-700 rounded-2xl">
                <p className="text-success font-bold mb-2">All Bounties Cleared!</p>
                <p className="text-sm text-text-muted">Return tomorrow for new missions.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingQuests.map(quest => (
                  <div key={quest._id} className="glass-panel flex justify-between items-center border-slate-700 hover:border-primary transition-colors">
                    <div>
                      <h4 className="font-medium text-white mb-1">{quest.title}</h4>
                      <p className="text-xs text-accent font-bold">Reward: +{quest.xpReward} XP</p>
                    </div>
                    <button 
                      onClick={() => setActiveWorkout(quest)}
                      className="btn-game py-2 px-4 text-xs"
                    >
                      Engage
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex flex-col justify-center items-center text-center animate-in fade-in zoom-in duration-300">
            <div className="w-48 h-48 rounded-full border-4 border-danger flex flex-col items-center justify-center mb-8 shadow-[0_0_30px_rgba(239,68,68,0.3)] relative">
              <div className="absolute inset-0 rounded-full bg-danger/10 animate-ping"></div>
              <Activity size={40} className="text-danger mb-2" />
              <h2 className="text-2xl font-game font-bold text-white tracking-wider">IN PROGRESS</h2>
            </div>
            
            <h3 className="text-xl mb-2">{activeWorkout.title}</h3>
            <p className="text-text-muted mb-8 flex items-center gap-2 justify-center">
              <Timer size={16} /> Tracking via camera... (Mocked)
            </p>
            
            <div className="flex gap-4 w-full">
              <button 
                className="flex-1 py-4 rounded-xl border border-slate-700 font-bold hover:bg-slate-800 transition-colors"
                onClick={() => setActiveWorkout(null)}
              >
                Retreat
              </button>
              <button 
                className="flex-1 btn-game py-4"
                onClick={() => {
                  completeQuest(activeWorkout._id);
                  setActiveWorkout(null);
                }}
              >
                Finish & Claim
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
