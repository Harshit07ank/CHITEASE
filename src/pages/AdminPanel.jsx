import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, CheckCircle2, XCircle, Clock, AlertCircle } from 'lucide-react';
import { getPendingUsers, updateUserStatus } from '../services/userService';

const AdminPanel = () => {
  const [pendingUsers, setPendingUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const users = await getPendingUsers();
      setPendingUsers(users);
    } catch (err) {
      setError('Failed to fetch pending users.');
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (uid, action) => {
    try {
      await updateUserStatus(uid, action);
      setPendingUsers(prev => prev.filter(user => user.id !== uid));
    } catch (err) {
      setError('Failed to update user status.');
    }
  };

  return (
    <div className="absolute inset-0 bg-slate-50 flex items-center justify-center p-0 font-sans z-10 w-full h-full">
      <div className="w-full h-full bg-white shadow-2xl relative mx-auto overflow-hidden flex flex-col">
        
        {/* HEADER */}
        <div className="px-6 py-4 flex items-center border-b border-slate-100 bg-slate-900 text-white shrink-0">
          <button 
            onClick={() => navigate('/roles')}
            className="p-2 -ml-2 text-slate-400 hover:text-white transition-colors"
          >
            <XCircle size={20} />
          </button>
          <div className="flex-1 text-center pr-6 flex items-center justify-center gap-2">
            <ShieldCheck size={16} className="text-[#00dfbd]" />
            <span className="text-[12px] font-black uppercase tracking-[0.2em] text-[#00dfbd]">
              Admin Control Panel
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <h2 className="text-2xl font-black text-slate-800 mb-2">Pending Verifications</h2>
          <p className="text-sm text-slate-500 mb-8">Approve or dismiss users requesting Foreman access.</p>

          {error && (
            <div className="mb-6 p-3 bg-red-50 border border-red-100 rounded-xl text-[11px] text-red-600 font-bold uppercase flex items-center gap-2">
              <AlertCircle size={14} /> {error}
            </div>
          )}

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900"></div>
            </div>
          ) : pendingUsers.length === 0 ? (
            <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-100">
              <CheckCircle2 size={40} className="mx-auto text-slate-300 mb-3" />
              <p className="text-sm font-bold text-slate-500">No pending requests</p>
              <p className="text-xs text-slate-400 mt-1">All caught up!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingUsers.map(user => (
                <div key={user.id} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-slate-800 text-lg">{user.name}</h3>
                      <p className="text-xs font-mono text-slate-500">{user.chitId}</p>
                    </div>
                    <span className="bg-orange-50 text-orange-600 text-[10px] font-black px-2 py-1 rounded uppercase flex items-center gap-1">
                      <Clock size={10} /> Pending
                    </span>
                  </div>

                  <div className="space-y-1 mb-4">
                    <p className="text-sm text-slate-600"><span className="font-bold">Email:</span> {user.email || 'N/A'}</p>
                    <p className="text-sm text-slate-600"><span className="font-bold">Phone:</span> {user.phone || 'N/A'}</p>
                    <p className="text-sm text-slate-600"><span className="font-bold">Role:</span> <span className="uppercase text-[#F58220] font-bold">{user.role}</span></p>
                  </div>

                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleAction(user.id, 'active')}
                      className="flex-1 bg-[#008f72] hover:bg-teal-700 text-white font-bold py-2.5 rounded-xl text-sm transition-colors flex items-center justify-center gap-1 shadow-sm"
                    >
                      <CheckCircle2 size={16} /> Allow
                    </button>
                    <button 
                      onClick={() => handleAction(user.id, 'rejected')}
                      className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 font-bold py-2.5 rounded-xl text-sm transition-colors flex items-center justify-center gap-1 border border-red-200"
                    >
                      <XCircle size={16} /> Dismiss
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
