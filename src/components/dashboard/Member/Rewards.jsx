import React from 'react';
import { 
  Gift, 
  Copy, 
  Share2, 
  Trophy, 
  CheckCircle2, 
  Award, 
  UserPlus, 
  CreditCard 
} from 'lucide-react';

const Rewards = () => (
  <div className="flex flex-col gap-5 text-left pb-6">
    {/* 1. Reward Wallet Overview */}
    <div className="bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] rounded-[32px] p-6 text-white shadow-xl relative overflow-hidden">
      <div className="absolute top-[-20px] right-[-20px] w-40 h-40 bg-white/10 rounded-full blur-3xl" />
      <div className="relative z-10">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Reward Balance</span>
        <div className="flex items-baseline gap-1 mt-1 mb-4">
          <span className="text-4xl font-black tracking-tight">₹300</span>
          <span className="text-xs font-bold opacity-80">Available</span>
        </div>
        
        <div className="flex items-center gap-4 bg-white/10 p-3 rounded-2xl backdrop-blur-sm">
          <div className="flex-1">
            <span className="text-[9px] uppercase tracking-wider opacity-70 block mb-0.5">Total Earned</span>
            <span className="text-sm font-black">₹500</span>
          </div>
          <div className="w-px h-6 bg-white/20" />
          <div className="flex-1">
            <span className="text-[9px] uppercase tracking-wider opacity-70 block mb-0.5">Used</span>
            <span className="text-sm font-black">₹200</span>
          </div>
        </div>
      </div>
    </div>

    {/* 2. Refer & Earn (Main Feature) */}
    <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm text-center relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
      <Gift size={32} className="text-orange-500 mx-auto mb-3 relative z-10" />
      <h3 className="text-lg font-black text-slate-800 mb-1 relative z-10">Invite & Earn ₹100</h3>
      <p className="text-[11px] text-slate-500 font-medium mb-5 relative z-10">Get bonus rewards when your friends join a chit using your code.</p>
      
      <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl p-2 relative z-10 mb-4">
        <span className="font-mono text-sm font-black text-slate-700 pl-3">CHIT123</span>
        <button className="flex items-center gap-1.5 bg-white text-slate-600 px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm text-[10px] font-black uppercase active:scale-95 transition-all">
          <Copy size={12} /> Copy
        </button>
      </div>

      <button className="w-full bg-[#0D9488] text-white py-3 rounded-xl text-[11px] font-black uppercase tracking-widest shadow-md shadow-teal-200 active:scale-95 transition-all relative z-10 flex items-center justify-center gap-2">
        <Share2 size={14} /> Share Link
      </button>
    </div>

    {/* 3. Badges / Gamification */}
    <div>
      <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 px-1">Your Badges</h3>
      <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
        <div className="flex-shrink-0 w-24 bg-white border border-slate-100 rounded-2xl p-3 flex flex-col items-center text-center shadow-sm">
          <div className="w-10 h-10 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center mb-2"><Trophy size={18}/></div>
          <span className="text-[9px] font-black text-slate-700 leading-tight">First Auction</span>
        </div>
        <div className="flex-shrink-0 w-24 bg-white border border-slate-100 rounded-2xl p-3 flex flex-col items-center text-center shadow-sm">
          <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center mb-2"><CheckCircle2 size={18}/></div>
          <span className="text-[9px] font-black text-slate-700 leading-tight">Consistent Payer</span>
        </div>
        <div className="flex-shrink-0 w-24 bg-white border border-slate-100 rounded-2xl p-3 flex flex-col items-center text-center shadow-sm opacity-50 grayscale">
          <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mb-2"><Award size={18}/></div>
          <span className="text-[9px] font-black text-slate-500 leading-tight">Auction Winner</span>
        </div>
      </div>
    </div>

    {/* 4. Reward History */}
    <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
      <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-4">Reward History</h3>
      <div className="flex flex-col gap-4">
        {[
          { date: '10 May', type: 'Referral Bonus', amount: '₹100', icon: UserPlus, color: 'text-blue-500' },
          { date: '01 May', type: 'Signup Bonus', amount: '₹50', icon: Gift, color: 'text-orange-500' },
          { date: '28 Apr', type: 'Payment Discount', amount: '-₹200', icon: CreditCard, color: 'text-slate-500', negative: true },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-xl bg-slate-50 ${item.color}`}><item.icon size={14}/></div>
              <div>
                <span className="text-[11px] font-black text-slate-700 block">{item.type}</span>
                <span className="text-[9px] font-bold text-slate-400">{item.date}</span>
              </div>
            </div>
            <span className={`text-xs font-black ${item.negative ? 'text-slate-600' : 'text-emerald-600'}`}>
              {item.negative ? '' : '+'}{item.amount}
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Rewards;
