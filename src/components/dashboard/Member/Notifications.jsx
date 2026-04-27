import React from 'react';
import { 
  Calendar, 
  Trophy, 
  Gavel, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';

const Notifications = () => (
  <div className="flex flex-col gap-4 text-left pb-6">
    <div className="flex items-center justify-between mb-1">
      <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Recent Updates</h3>
      <button className="text-[9px] font-black text-teal-500 uppercase tracking-widest">Mark All Read</button>
    </div>

    {/* Payment Due (Orange/Action) */}
    <div className="bg-white p-4 rounded-3xl border border-orange-100 shadow-sm relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-1 h-full bg-orange-500" />
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center shrink-0">
          <Calendar size={18} />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <span className="text-xs font-black text-slate-800">Payment Due</span>
            <span className="text-[9px] font-bold text-slate-400">2h ago</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-1 mb-2 font-medium leading-relaxed">
            Month 5 installment for <span className="font-bold text-slate-700">Family Investment Fund</span> is due.
          </p>
          <div className="flex items-center justify-between mt-2">
            <span className="text-sm font-black text-orange-600">₹5,000</span>
            <span className="text-[8px] font-black uppercase tracking-widest text-orange-400 bg-orange-50 px-2 py-1 rounded-md">Due 10 May</span>
          </div>
          <button className="w-full mt-3 bg-orange-500 text-white py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md shadow-orange-200 active:scale-95 transition-all">
            Pay Now
          </button>
        </div>
      </div>
    </div>

    {/* Winning (Teal/Celebration) */}
    <div className="bg-white p-4 rounded-3xl border border-teal-100 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-teal-500" />
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-500 flex items-center justify-center shrink-0">
          <Trophy size={18} />
        </div>
        <div className="flex-1">
          <span className="text-xs font-black text-slate-800 block mb-1">🎉 You won the auction!</span>
          <p className="text-[10px] text-slate-500 font-medium">Congratulations! You successfully won the Month 4 auction.</p>
          <button className="w-full mt-3 bg-teal-500 text-white py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md shadow-teal-200 active:scale-95 transition-all">
            Claim Payout
          </button>
        </div>
      </div>
    </div>

    {/* Auction LIVE (Blue/Info) */}
    <div className="bg-white p-4 rounded-3xl border border-blue-100 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-blue-500" />
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
          <Gavel size={18} />
        </div>
        <div className="flex-1">
          <span className="text-xs font-black text-slate-800 block mb-1">Auction is LIVE</span>
          <p className="text-[10px] text-slate-500 font-medium">Join now to participate in the Demo Fund auction.</p>
          <button className="w-full mt-3 bg-blue-50 text-blue-600 border border-blue-100 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all">
            Enter Auction Room
          </button>
        </div>
      </div>
    </div>

    {/* Payment Verified (Green/Success) */}
    <div className="bg-white p-4 rounded-3xl border border-emerald-100 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0">
          <CheckCircle2 size={18} />
        </div>
        <div className="flex-1">
          <span className="text-xs font-black text-slate-800 block mb-1">Payment Verified</span>
          <p className="text-[10px] text-slate-500 font-medium">Your payment has been verified. You are eligible for the next auction.</p>
        </div>
      </div>
    </div>

    {/* Late Alert (Red/Warning) */}
    <div className="bg-white p-4 rounded-3xl border border-red-100 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-red-500" />
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center shrink-0">
          <AlertCircle size={18} />
        </div>
        <div className="flex-1">
          <span className="text-xs font-black text-slate-800 block mb-1">Missed Payment</span>
          <p className="text-[10px] text-slate-500 font-medium">You missed this month's payment. Late fees may apply.</p>
        </div>
      </div>
    </div>
  </div>
);

export default Notifications;
