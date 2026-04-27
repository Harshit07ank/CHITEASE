import React from 'react';
import { 
  BadgeCheck, 
  Calendar, 
  Gavel, 
  Trophy, 
  CheckCircle2, 
  AlertCircle, 
  Wallet, 
  BookOpen, 
  ChevronRight 
} from 'lucide-react';

/**
 * Rotating Profile Avatar Component 
 */
export const ProfileAvatar = ({ isOpen, onClick, userProfile }) => {
  const primaryTeal = "#0D9488";
  const darkOrange = "#ea580c";
  const primaryOrange = "#F58220";

  const rings = [
    { id: 'outer', radius: 118, size: 16, count: 30, offset: 0 },
    { id: 'middle', radius: 100, size: 12, count: 24, offset: 7 },
    { id: 'inner', radius: 84, size: 9, count: 18, offset: 12 }
  ];

  return (
    <div 
      className="w-16 h-16 flex items-center justify-center cursor-pointer relative z-50 transform -translate-x-1"
      onClick={onClick}
    >
      <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" className="w-full h-full scale-[2.2]">
        <defs>
          <linearGradient id="staticDiamond" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={darkOrange} />
            <stop offset="60%" stopColor={darkOrange} />
            <stop offset="100%" stopColor={primaryOrange} stopOpacity="0.9" />
          </linearGradient>
        </defs>

        <circle cx="200" cy="200" r="172" fill="white" />

        <g 
          style={{ 
            transition: 'transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)',
            transform: `rotate(${isOpen ? 180 : 0}deg)`,
            transformOrigin: '200px 200px'
          }}
        >
          <g transform="translate(200, 200)">
            {rings.map((ring) => (
              <g key={ring.id}>
                {Array.from({ length: ring.count }).map((_, i) => {
                  const angle = (i * 360) / ring.count + ring.offset;
                  const norm = ((angle % 360) + 360) % 360;
                  if (norm < 35 || norm > 325) return null;
                  const x = Math.cos((angle * Math.PI) / 180) * ring.radius;
                  const y = Math.sin((angle * Math.PI) / 180) * ring.radius;
                  return (
                    <path
                      key={i}
                      d={`M 0,-${ring.size} L ${ring.size/2.2},0 L 0,${ring.size} L -${ring.size/2.2},0 Z`}
                      fill="url(#staticDiamond)"
                      transform={`translate(${x}, ${y}) rotate(${angle + 90})`}
                    />
                  );
                })}
              </g>
            ))}
          </g>
        </g>

        <g transform="translate(200, 200)">
          <circle cx="0" cy="0" r="78" fill="white" stroke={isOpen ? primaryOrange : "#f0fdfa"} strokeWidth="4" className="transition-colors duration-500" />
          <text x="0" y="24" fontSize="68" fontWeight="900" fill={primaryTeal} textAnchor="middle">
            {userProfile?.name ? userProfile.name.substring(0, 2).toUpperCase() : "GU"}
          </text>
        </g>
      </svg>
    </div>
  );
};

export const ProfileOverlay = ({ isOpen, onClose, userProfile, financials, memberships }) => {
  return (
    <div 
      className={`absolute inset-0 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] flex flex-col ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      {/* Bottom Profile Sheet (Underlaying the Header) */}
      <div className={`absolute inset-0 bg-slate-50 flex flex-col overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isOpen ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="flex-1 overflow-y-auto scrollbar-hide pb-24 text-left pt-[160px]">
          
          {/* A. HEADER INFO */}
          <div className="pb-6 px-6 text-center border-b border-slate-200/60 bg-slate-50">
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">{userProfile?.name || 'Member User'}</h2>
            <div className="flex items-center justify-center gap-2 mt-2 mb-3">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ID: {userProfile?.chitId || 'M-XXX'}</span>
              <span className="w-1 h-1 rounded-full bg-slate-300" />
              <div className="flex items-center gap-1 text-[10px] font-black text-emerald-600 uppercase tracking-widest">
                <BadgeCheck size={12} /> {userProfile?.status === 'active' ? 'Active' : 'Pending'}
              </div>
            </div>
            <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-slate-500">
               <Calendar size={10} /> Joined {userProfile?.createdAt?.toDate ? userProfile.createdAt.toDate().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Recently'}
            </div>
          </div>

          {/* B. FINANCIAL SUMMARY */}
          <div className="px-6 py-6 border-b border-slate-200/60 bg-white">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Financial Summary</h3>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 shadow-sm flex flex-col">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">Total Paid</span>
                <span className="text-base font-black text-slate-800">₹{financials?.totalPaid?.toLocaleString() || 0}</span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 shadow-sm flex flex-col">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">Dividend Earned</span>
                <span className="text-base font-black text-teal-600">₹{financials?.dividendEarned?.toLocaleString() || 0}</span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100 shadow-sm flex flex-col col-span-2">
                <div className="flex justify-between items-center">
                   <div className="flex flex-col">
                     <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">Prize Won</span>
                     <span className="text-base font-black text-orange-600">₹{financials?.prizeWon?.toLocaleString() || 0}</span>
                   </div>
                   <span className="text-[9px] font-bold text-orange-400 bg-orange-50 px-2 py-1 rounded-md border border-orange-100/50">Total</span>
                </div>
              </div>
            </div>
            <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex justify-between items-center">
              <span className="text-xs font-black text-emerald-800 uppercase tracking-widest">Net Position</span>
              <span className="text-xl font-black text-emerald-600">
                {financials?.netPosition >= 0 ? '+' : ''}₹{financials?.netPosition?.toLocaleString() || 0}
              </span>
            </div>
          </div>

          {/* C. ACTIVITY SUMMARY (GRID) */}
          <div className="px-6 py-6 border-b border-slate-200/60 bg-slate-50">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-5">Activity Summary</h3>
            <div className="flex justify-between items-center px-2">
              <div className="flex flex-col items-center text-center">
                 <Gavel size={16} className="text-blue-500 mb-1.5" />
                 <span className="text-sm font-black text-slate-800">0</span>
                 <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Auctions<br/>Played</span>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div className="flex flex-col items-center text-center">
                 <Trophy size={16} className="text-orange-500 mb-1.5" />
                 <span className="text-sm font-black text-slate-800">0</span>
                 <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Auctions<br/>Won</span>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div className="flex flex-col items-center text-center">
                 <CheckCircle2 size={16} className="text-emerald-500 mb-1.5" />
                 <span className="text-sm font-black text-emerald-600">0</span>
                 <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">On-Time<br/>Payments</span>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div className="flex flex-col items-center text-center">
                 <AlertCircle size={16} className="text-slate-300 mb-1.5" />
                 <span className="text-sm font-black text-slate-400">0</span>
                 <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Pending<br/>Payments</span>
              </div>
            </div>
          </div>

          {/* D. CURRENT STATUS */}
          <div className="px-6 py-6 border-b border-slate-200/60 bg-white">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Current Status</h3>
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-slate-600">Active Chits</span>
                <span className="text-xs font-black text-slate-800">{memberships?.length || 0}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-slate-600">Next Due Date</span>
                <span className="text-xs font-black text-orange-600">10 May</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-slate-600">Eligibility</span>
                <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md flex items-center gap-1">
                  <CheckCircle2 size={12}/> Eligible for Auction
                </span>
              </div>
            </div>
          </div>

          {/* E & F. ACTIONS & SETTINGS */}
          <div className="px-6 py-6 pb-32 bg-slate-50">
             <div className="grid grid-cols-3 gap-2 mb-6">
                <button className="bg-white border border-orange-100 p-3 rounded-2xl flex flex-col items-center gap-2 shadow-sm active:scale-95 transition-all text-orange-600">
                  <Wallet size={16}/>
                  <span className="text-[9px] font-black uppercase">Pay Now</span>
                </button>
                <button className="bg-white border border-slate-200 p-3 rounded-2xl flex flex-col items-center gap-2 shadow-sm active:scale-95 transition-all text-slate-600">
                  <BookOpen size={16}/>
                  <span className="text-[9px] font-black uppercase">Ledger</span>
                </button>
                <button className="bg-white border border-teal-100 p-3 rounded-2xl flex flex-col items-center gap-2 shadow-sm active:scale-95 transition-all text-teal-600">
                  <Gavel size={16}/>
                  <span className="text-[9px] font-black uppercase">Auction</span>
                </button>
             </div>

             <div className="flex flex-col gap-2 mb-8">
               <button className="flex justify-between items-center p-3 bg-white rounded-xl border border-slate-100 shadow-sm active:bg-slate-50 transition-colors">
                 <span className="text-[11px] font-black text-slate-700">Edit Profile</span>
                 <ChevronRight size={14} className="text-slate-400"/>
               </button>
               <button className="flex justify-between items-center p-3 bg-white rounded-xl border border-slate-100 shadow-sm active:bg-slate-50 transition-colors">
                 <span className="text-[11px] font-black text-slate-700">KYC Update</span>
                 <ChevronRight size={14} className="text-slate-400"/>
               </button>
               <button className="flex justify-between items-center p-3 bg-white rounded-xl border border-slate-100 shadow-sm active:bg-slate-50 transition-colors">
                 <span className="text-[11px] font-black text-slate-700">Notification Prefs</span>
                 <ChevronRight size={14} className="text-slate-400"/>
               </button>
             </div>
             
             <button 
               onClick={onClose}
               className="w-full text-[10px] font-black text-slate-50 bg-slate-800 hover:bg-slate-900 uppercase tracking-widest py-4 px-6 rounded-2xl shadow-xl shadow-slate-200 active:scale-95 transition-all"
             >
               Close Profile
             </button>
          </div>
          
        </div>
      </div>
    </div>
  );
};
