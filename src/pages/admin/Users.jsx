import React from 'react';
import useStore from '../../store/useStore';

export default function Users() {
  const { adminUsers } = useStore();

  return (
    <div>
      <h1 className="text-3xl text-glow mb-6">User Management</h1>
      
      <div className="glass-panel overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="p-4 font-game text-primary">ID</th>
              <th className="p-4 font-game text-primary">Name</th>
              <th className="p-4 font-game text-primary">Level</th>
              <th className="p-4 font-game text-primary">Status</th>
              <th className="p-4 font-game text-primary">Actions</th>
            </tr>
          </thead>
          <tbody>
            {adminUsers.map(u => (
              <tr key={u.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                <td className="p-4">{u.id}</td>
                <td className="p-4 font-medium">{u.name}</td>
                <td className="p-4">Lvl {u.level}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${u.status === 'Active' ? 'bg-success/20 text-success' : 'bg-slate-700 text-slate-300'}`}>
                    {u.status}
                  </span>
                </td>
                <td className="p-4">
                  <button className="text-sm text-accent hover:text-white transition-colors">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
