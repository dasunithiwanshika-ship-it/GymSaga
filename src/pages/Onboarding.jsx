import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../store/useStore';

const COACHES = [
  { id: 'anime', name: 'Sensei Ryu', avatar: '🥋', catchphrase: 'Focus your spirit! Every rep is a step towards mastery.' },
  { id: 'military', name: 'Sgt. Iron', avatar: '🪖', catchphrase: 'Drop and give me twenty! Pain is weakness leaving the body.' },
  { id: 'bro', name: 'Chad', avatar: '💪', catchphrase: 'Light weight baby! Lets get those gains!' }
];

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const [goal, setLocalGoal] = useState('');
  const [selected, setSelected] = useState(null);
  
  const { onboardUser } = useStore();
  const navigate = useNavigate();

  const handleComplete = async () => {
    if (selected && goal) {
      await onboardUser(selected, goal);
      navigate('/');
    }
  };

  return (
    <div className="p-6 min-h-screen flex flex-col justify-center relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-primary opacity-20 blur-[100px] rounded-full mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-64 h-64 bg-accent opacity-20 blur-[100px] rounded-full mix-blend-screen pointer-events-none"></div>

      <div className="relative z-10">
        {step === 1 ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-3xl text-glow text-center mb-2 font-bold">Select Mentor</h1>
            <p className="text-center text-text-muted mb-8 text-sm">Who will forge you into a warrior?</p>
            
            <div className="space-y-4 mb-10">
              {COACHES.map(coach => (
                <div 
                  key={coach.id}
                  onClick={() => setSelected(coach)}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all flex items-center gap-4 ${
                    selected?.id === coach.id 
                      ? 'border-primary bg-primary/10 shadow-[0_0_20px_var(--primary-glow)] scale-[1.02]' 
                      : 'border-slate-800 bg-slate-900 hover:border-slate-600'
                  }`}
                >
                  <div className="text-5xl drop-shadow-lg">{coach.avatar}</div>
                  <div>
                    <h3 className={`text-lg font-bold font-game ${selected?.id === coach.id ? 'text-primary' : 'text-white'}`}>{coach.name}</h3>
                    <p className="text-xs text-text-muted italic mt-1 leading-relaxed">"{coach.catchphrase}"</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button 
              className="btn-game w-full text-lg py-4" 
              disabled={!selected}
              onClick={() => setStep(2)}
              style={{ opacity: selected ? 1 : 0.5, filter: selected ? 'none' : 'grayscale(1)' }}
            >
              Confirm Selection
            </button>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-right-8 duration-700 text-center">
            <div className="text-7xl mb-6 drop-shadow-[0_0_20px_var(--primary-glow)]">{selected?.avatar}</div>
            <h1 className="text-2xl text-glow-accent mb-2">Define Your Mission</h1>
            <p className="text-text-muted mb-8 text-sm">Tell {selected?.name} what you want to achieve.</p>
            
            <textarea 
              className="w-full bg-slate-900/80 border border-slate-700 rounded-2xl p-5 text-white mb-8 focus:border-primary focus:outline-none focus:shadow-[0_0_15px_var(--primary-glow)] transition-all resize-none font-ui"
              rows="4"
              placeholder="e.g., I want to lose 10 lbs, build stamina, and run a 5K..."
              value={goal}
              onChange={(e) => setLocalGoal(e.target.value)}
            />
            
            <div className="flex gap-4">
              <button 
                className="w-1/3 px-6 py-4 rounded-xl border border-slate-700 text-slate-400 font-bold hover:bg-slate-800 transition-colors" 
                onClick={() => setStep(1)}
              >
                Back
              </button>
              <button 
                className="btn-game flex-1 py-4"
                disabled={!goal}
                onClick={handleComplete}
                style={{ opacity: goal ? 1 : 0.5 }}
              >
                Accept Mission
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
