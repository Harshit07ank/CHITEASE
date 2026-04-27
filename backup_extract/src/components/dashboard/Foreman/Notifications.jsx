import React from 'react';
import { 
  Wallet, 
  Gavel, 
  AlertCircle, 
  CheckCircle2 
} from 'lucide-react';

const Notifications = () => (
  <div className="flex flex-col gap-4 text-left pb-6">
    <div className="flex items-center justify-between mb-1">
      <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Action Required</h3>
      <button className="text-[9px] font-black text-teal-500 uppercase tracking-widest">Clear All</button>
    </div>

    {/* Payment Verification (Red/Action) */}
    <div className="bg-white p-4 rounded-3xl border border-red-100 shadow-sm relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-1 h-full bg-red-500" />
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center shrink-0">
          <Wallet size={18} />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <span className="text-xs font-black text-slate-800">New Payment Submitted</span>
            <span className="text-[9px] font-bold text-slate-400">10:42 AM</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1 mb-2 font-medium leading-relaxed">
            Member: <span className="font-bold text-slate-700">M-08 (Rohit Sharma)</span><br/>
            Chit: Family Investment Fund<br/>
            Month: 5
          </p>
          <div className="flex items-center justify-between mt-2">
            <span className="text-sm font-black text-red-600">₹12,500</span>
            <span className="text-[8px] font-black uppercase tracking-widest text-red-400 bg-red-50 px-2 py-1 rounded-md">Pending Verification</span>
          </div>
          <button className="w-full mt-3 bg-red-500 text-white py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md shadow-red-200 active:scale-95 transition-all">
            Verify & Issue Ticket
          </button>
        </div>
      </div>
    </div>

    {/* Auction Ready (Green/Action) */}
    <div className="bg-white p-4 rounded-3xl border border-emerald-100 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0">
          <Gavel size={18} />
        </div>
        <div className="flex-1">
          <span className="text-xs font-black text-slate-800 block mb-1">Auction Ready</span>
          <p className="text-[10px] text-slate-500 font-medium">Auction for Month 5 is ready to start. All members verified.</p>
          <button className="w-full mt-3 bg-emerald-500 text-white py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md shadow-emerald-200 active:scale-95 transition-all">
            Start Auction Now
          </button>
        </div>
      </div>
    </div>

    {/* Risk Alert (Yellow/Info) */}
    <div className="bg-white p-4 rounded-3xl border border-orange-100 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-orange-500" />
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center shrink-0">
          <AlertCircle size={18} />
        </div>
        <div className="flex-1">
          <span className="text-xs font-black text-slate-800 block mb-1">Risk Alert</span>
          <p className="text-[10px] text-slate-500 font-medium">3 members have not paid for Month 5.</p>
          <span className="text-xs font-black text-orange-600 block mt-1">Total pending: ₹37,500</span>
        </div>
      </div>
    </div>

    {/* Auction Completed (Blue/Info) */}
    <div className="bg-white p-4 rounded-3xl border border-blue-100 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-blue-500" />
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
          <CheckCircle2 size={18} />
        </div>
        <div className="flex-1">
          <span className="text-xs font-black text-slate-800 block mb-1">Auction Completed</span>
          <p className="text-[10px] text-slate-500 font-medium">Winner: <span className="font-bold text-slate-700">M-05</span></p>
          <span className="text-xs font-black text-blue-600 block mt-1">Winning Bid: ₹4,10,000</span>
        </div>
      </div>
    </div>
  </div>
);

export default Notifications;
