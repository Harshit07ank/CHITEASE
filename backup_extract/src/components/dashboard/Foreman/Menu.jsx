import React, { useState } from 'react';
import { 
  ArrowLeft, 
  FileText, 
  HelpCircle, 
  BookOpen, 
  FileSignature, 
  ShieldCheck, 
  ChevronRight, 
  LogOut 
} from 'lucide-react';

const Menu = () => {
  const [activeSubPage, setActiveSubPage] = useState(null);

  if (activeSubPage) {
    return (
      <div className="flex flex-col h-full animate-fluid pb-6 text-left">
        <button onClick={() => setActiveSubPage(null)} className="flex items-center gap-2 text-slate-500 mb-6 active:scale-95 transition-transform w-max">
          <ArrowLeft size={16} />
          <span className="text-[10px] font-black uppercase tracking-widest">Back to Menu</span>
        </button>
        <div className="flex-1 bg-white rounded-3xl border border-slate-100 p-8 flex flex-col items-center justify-center text-center shadow-sm">
           <FileText size={32} className="text-teal-200 mb-4" />
           <h3 className="text-lg font-black text-slate-800 mb-2">{activeSubPage}</h3>
           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">
             Content module for {activeSubPage} is currently pending implementation.
           </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 text-left pb-6">
      {[
        { label: 'Help & Support', icon: HelpCircle, color: 'text-blue-500', bg: 'bg-blue-50' },
        { label: 'FAQs', icon: BookOpen, color: 'text-emerald-500', bg: 'bg-emerald-50' },
        { label: 'Terms & Conditions', icon: FileSignature, color: 'text-purple-500', bg: 'bg-purple-50' },
        { label: 'Privacy Policy', icon: ShieldCheck, color: 'text-slate-500', bg: 'bg-slate-100' },
      ].map((item, i) => (
        <button 
          key={i} 
          onClick={() => setActiveSubPage(item.label)}
          className="flex items-center justify-between p-4 bg-white rounded-3xl hover:bg-slate-50 transition-colors border border-transparent active:border-slate-100 shadow-sm group"
        >
          <div className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center`}>
              <item.icon size={20} />
            </div>
            <span className="text-sm font-black text-slate-700">{item.label}</span>
          </div>
          <ChevronRight size={18} className="text-slate-300 group-hover:text-slate-500 transition-colors" />
        </button>
      ))}
      
      <button className="mt-6 flex items-center justify-center gap-3 p-4 w-full bg-red-50 rounded-3xl text-red-500 active:scale-[0.98] transition-all border border-red-100 shadow-sm">
        <LogOut size={18} />
        <span className="text-sm font-black uppercase tracking-widest">Logout</span>
      </button>
    </div>
  );
};

export default Menu;
