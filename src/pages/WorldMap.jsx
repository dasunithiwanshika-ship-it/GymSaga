import React from 'react';
import useStore from '../store/useStore';
import { MapPin, Lock, Star } from 'lucide-react';

const STAGES = [
  { id: 1, name: 'The Village Outskirts', levelReq: 1, type: 'completed' },
  { id: 2, name: 'Goblin Forest', levelReq: 2, type: 'current' },
  { id: 3, name: 'Mountain Pass', levelReq: 5, type: 'locked' },
  { id: 4, name: 'Dragon Peak', levelReq: 10, type: 'locked' },
];

export default function WorldMap() {
  const { user } = useStore();

  return (
    <div className="p-6 pb-24 min-h-screen relative">
      {/* Ambient Map Glow */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary opacity-5 blur-[120px] rounded-full pointer-events-none"></div>

      <header className="mb-8">
        <h1 className="text-3xl text-glow mb-2">World Map</h1>
        <p className="text-text-muted text-sm">Conquer territories by leveling up.</p>
      </header>

      <div className="relative pt-8 pb-12 flex flex-col items-center">
        {/* Connecting Line */}
        <div className="absolute top-12 bottom-12 w-2 bg-slate-800 rounded-full z-0 left-1/2 -translate-x-1/2"></div>
        <div 
          className="absolute top-12 w-2 bg-primary rounded-full z-0 left-1/2 -translate-x-1/2 shadow-[0_0_15px_var(--primary-glow)] transition-all duration-1000"
          style={{ height: '35%' }} // Mock progress line
        ></div>

        {/* Map Nodes */}
        <div className="flex flex-col gap-12 relative z-10 w-full max-w-xs">
          {STAGES.map((stage, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div key={stage.id} className={`flex items-center gap-4 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}>
                
                {/* Node Label Card */}
                <div className={`flex-1 glass-panel p-3 text-center ${stage.type === 'current' ? 'border-primary shadow-[0_0_15px_var(--primary-glow)] scale-105' : 'opacity-70'}`}>
                  <h3 className={`text-sm font-bold font-game m-0 ${stage.type === 'locked' ? 'text-slate-500' : 'text-white'}`}>
                    {stage.name}
                  </h3>
                  <span className="text-[10px] text-accent uppercase tracking-wider">LVL {stage.levelReq}</span>
                </div>

                {/* Node Circle */}
                <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center bg-bg-darker transition-transform hover:scale-110 cursor-pointer
                  ${stage.type === 'completed' ? 'border-success text-success shadow-[0_0_15px_rgba(0,255,157,0.4)]' : 
                    stage.type === 'current' ? 'border-primary text-primary shadow-[0_0_25px_var(--primary-glow)]' : 
                    'border-slate-700 text-slate-600'}
                `}>
                  {stage.type === 'completed' && <Star fill="currentColor" />}
                  {stage.type === 'current' && <MapPin fill="currentColor" className="animate-bounce" />}
                  {stage.type === 'locked' && <Lock />}
                </div>

                {/* Spacer to balance flex */}
                <div className="flex-1"></div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
