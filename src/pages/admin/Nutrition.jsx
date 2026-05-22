import React from 'react';
import useStore from '../../store/useStore';
import { Search } from 'lucide-react';

export default function Nutrition() {
  const { foodDatabase } = useStore();

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl text-glow m-0">Food & Calorie Database</h1>
        <button className="btn-game text-sm py-2">Add Food Item</button>
      </div>

      <div className="glass-panel mb-6 flex items-center gap-3 p-4">
        <Search className="text-slate-400" />
        <input 
          type="text" 
          placeholder="Search food database..." 
          className="bg-transparent border-none outline-none text-white w-full"
        />
      </div>
      
      <div className="glass-panel overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="p-4 font-game text-primary">ID</th>
              <th className="p-4 font-game text-primary">Name</th>
              <th className="p-4 font-game text-primary">Calories (per 100g)</th>
              <th className="p-4 font-game text-primary">Protein (g)</th>
              <th className="p-4 font-game text-primary">Actions</th>
            </tr>
          </thead>
          <tbody>
            {foodDatabase.map(food => (
              <tr key={food.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                <td className="p-4 text-slate-400">{food.id}</td>
                <td className="p-4 font-medium">{food.name}</td>
                <td className="p-4 font-bold text-warning">{food.calories} kcal</td>
                <td className="p-4 font-bold text-success">{food.protein}g</td>
                <td className="p-4">
                  <button className="text-sm text-accent hover:text-white transition-colors mr-3">Edit</button>
                  <button className="text-sm text-danger hover:text-white transition-colors">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
