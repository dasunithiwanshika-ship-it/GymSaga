import React from 'react';
import useStore from '../../store/useStore';

export default function Fees() {
  const { adminFees, adminUsers } = useStore();

  const getUsername = (id) => adminUsers.find(u => u.id === id)?.name || 'Unknown';

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl text-glow m-0">Gym Fees Management</h1>
        <button className="btn-game text-sm py-2">Add Payment</button>
      </div>
      
      <div className="glass-panel overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="p-4 font-game text-primary">Transaction ID</th>
              <th className="p-4 font-game text-primary">Member</th>
              <th className="p-4 font-game text-primary">Amount</th>
              <th className="p-4 font-game text-primary">Date</th>
              <th className="p-4 font-game text-primary">Status</th>
            </tr>
          </thead>
          <tbody>
            {adminFees.map(f => (
              <tr key={f.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                <td className="p-4">#{f.id}</td>
                <td className="p-4 font-medium">{getUsername(f.userId)}</td>
                <td className="p-4 text-accent font-bold">${f.amount}</td>
                <td className="p-4 text-sm text-slate-400">{f.date}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${f.status === 'Paid' ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger'}`}>
                    {f.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
