import React from 'react';
import { 
  Download, 
  Share2, 
  FileText, 
  Trophy, 
  Users, 
  BadgeCheck, 
  ShieldCheck, 
  Wallet 
} from 'lucide-react';

const Rewards = () => (
  <div className="flex flex-col gap-5 text-left pb-6">
    {/* 1. Earnings Overview */}
    <div className="bg-gradient-to-br from-[#008f72] to-[#00dfbd] rounded-[32px] p-6 text-white shadow-xl relative overflow-hidden">
      <div className="absolute top-[-20px] right-[-20px] w-40 h-40 bg-white/10 rounded-full blur-3xl" />
      <div className="relative z-10">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Total Earnings</span>
        <div className="flex items-baseline gap-1 mt-1 mb-4">
          <span className="text-4xl font-black tracking-tight">₹62,500</span>
        </div>
        
        <div className="flex items-center gap-4 bg-white/10 p-3 rounded-2xl backdrop-blur-sm">
          <div className="flex-1">
            <span className="text-[9px] uppercase tracking-wider opacity-70 block mb-0.5">This Month</span>
            <span className="text-sm font-black">₹5,000</span>
          </div>
          <div className="w-px h-6 bg-white/20" />
          <div className="flex-1">
            <span className="text-[9px] uppercase tracking-wider opacity-70 block mb-0.5">Pending</span>
            <span className="text-sm font-black">₹2,500</span>
          </div>
        </div>
      </div>
    </div>

    {/* Quick Actions */}
    <div className="grid grid-cols-3 gap-2">
      <button className="bg-white border border-slate-100 p-3 rounded-2xl flex flex-col items-center gap-2 shadow-sm active:scale-95 transition-all">
        <div className="w-8 h-8 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center"><Download size={14}/></div>
        <span className="text-[9px] font-black text-slate-600 uppercase">Withdraw</span>
      </button>
      <button className="bg-white border border-slate-100 p-3 rounded-2xl flex flex-col items-center gap-2 shadow-sm active:scale-95 transition-all">
        <div className="w-8 h-8 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center"><Share2 size={14}/></div>
        <span className="text-[9px] font-black text-slate-600 uppercase">Invite</span>
      </button>
      <button className="bg-white border border-slate-100 p-3 rounded-2xl flex flex-col items-center gap-2 shadow-sm active:scale-95 transition-all">
        <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center"><FileText size={14}/></div>
        <span className="text-[9px] font-black text-slate-600 uppercase">Report</span>
      </button>
    </div>

    {/* 2. Commission Breakdown */}
    <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
      <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-4">Commission Breakdown</h3>
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center pb-3 border-b border-slate-50">
          <div>
            <span className="text-[11px] font-black text-slate-700 block">Family Fund</span>
            <span className="text-[9px] font-bold text-slate-400">Value: ₹5,00,000 (5%)</span>
          </div>
          <span className="text-xs font-black text-teal-600">₹25,000</span>
        </div>
        <div className="flex justify-between items-center pb-3 border-b border-slate-50">
          <div>
            <span className="text-[11px] font-black text-slate-700 block">Monthly Saver</span>
            <span className="text-[9px] font-bold text-slate-400">Value: ₹2,50,000 (5%)</span>
          </div>
          <span className="text-xs font-black text-teal-600">₹12,500</span>
        </div>
        <div className="flex justify-between items-center">
          <div>
            <span className="text-[11px] font-black text-slate-700 block">Gold Group</span>
            <span className="text-[9px] font-bold text-slate-400">Value: ₹5,00,000 (5%)</span>
          </div>
          <span className="text-xs font-black text-teal-600">₹25,000</span>
        </div>
      </div>
    </div>

    {/* 3 & 4. Performance Bonus & Refer */}
    <div className="grid grid-cols-2 gap-3">
      <div className="bg-orange-50/50 p-4 rounded-3xl border border-orange-100 text-center">
        <Trophy size={20} className="text-orange-500 mx-auto mb-2" />
        <span className="text-[10px] font-black text-slate-800 uppercase block mb-1">Perf. Bonus</span>
        <span className="text-sm font-black text-orange-600">₹5,000</span>
      </div>
      <div className="bg-blue-50/50 p-4 rounded-3xl border border-blue-100 text-center">
        <Users size={20} className="text-blue-500 mx-auto mb-2" />
        <span className="text-[10px] font-black text-slate-800 uppercase block mb-1">Refer & Earn</span>
        <span className="text-[9px] font-bold text-slate-500">₹500 / invite</span>
      </div>
    </div>

    {/* 5. Metrics & 6. Achievements */}
    <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
      <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-4">Foreman Metrics</h3>
      <div className="flex justify-between items-center mb-5">
        <div className="text-center">
          <span className="text-lg font-black text-teal-600 block">95%</span>
          <span className="text-[8px] font-bold uppercase tracking-widest text-slate-400">Collection</span>
        </div>
        <div className="w-px h-8 bg-slate-100"/>
        <div className="text-center">
          <span className="text-lg font-black text-teal-600 block">100%</span>
          <span className="text-[8px] font-bold uppercase tracking-widest text-slate-400">On-Time</span>
        </div>
        <div className="w-px h-8 bg-slate-100"/>
        <div className="text-center">
          <span className="text-lg font-black text-orange-500 block">2%</span>
          <span className="text-[8px] font-bold uppercase tracking-widest text-slate-400">Defaults</span>
        </div>
      </div>

      <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Achievements</h3>
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
        <div className="flex-shrink-0 bg-slate-50 border border-slate-100 rounded-xl p-2 flex items-center gap-2">
          <BadgeCheck size={16} className="text-[#F58220]"/>
          <span className="text-[9px] font-black text-slate-700">10 Chits Done</span>
        </div>
        <div className="flex-shrink-0 bg-slate-50 border border-slate-100 rounded-xl p-2 flex items-center gap-2">
          <ShieldCheck size={16} className="text-[#008f72]"/>
          <span className="text-[9px] font-black text-slate-700">Trusted Foreman</span>
        </div>
      </div>
    </div>

    {/* 7. Reward History */}
    <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
      <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-4">Reward History</h3>
      <div className="flex flex-col gap-4">
        {[
          { date: '05 Apr', type: 'Commission', amount: '₹5,000', icon: Wallet, color: 'text-teal-500' },
          { date: '02 Apr', type: 'Referral Bonus', amount: '₹500', icon: Users, color: 'text-blue-500' },
          { date: '28 Mar', type: 'Performance Bonus', amount: '₹1,000', icon: Trophy, color: 'text-orange-500' },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-xl bg-slate-50 ${item.color}`}><item.icon size={14}/></div>
              <div>
                <span className="text-[11px] font-black text-slate-700 block">{item.type}</span>
                <span className="text-[9px] font-bold text-slate-400">{item.date}</span>
              </div>
            </div>
            <span className="text-xs font-black text-slate-800">+{item.amount}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Rewards;
