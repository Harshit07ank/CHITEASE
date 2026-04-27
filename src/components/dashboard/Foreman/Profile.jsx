import React from 'react';
import { 
  BadgeCheck, 
  MapPin, 
  Briefcase, 
  Users, 
  CheckCircle2, 
  AlertCircle, 
  Star, 
  ShieldCheck 
} from 'lucide-react';

/**
 * Rotating Profile Avatar Component 
 */
export const ProfileAvatar = ({ isOpen, onClick, userProfile }) => {
  const orange = "#F58220";
  const green = "#008f72";
  const brightTeal = "#00dfbd";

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
            <stop offset="0%" stopColor={green} />
            <stop offset="60%" stopColor={green} />
            <stop offset="100%" stopColor={brightTeal} stopOpacity="0.9" />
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
          <circle cx="0" cy="0" r="78" fill="white" stroke={isOpen ? brightTeal : "#ffedd5"} strokeWidth="4" className="transition-colors duration-500" />
          <text x="0" y="24" fontSize="68" fontWeight="900" fill={orange} textAnchor="middle">
            {userProfile?.name ? userProfile.name.substring(0, 2).toUpperCase() : "FM"}
          </text>
        </g>
      </svg>
    </div>
  );
};

export const ProfileOverlay = ({ isOpen, onClose, userProfile, financials, chits }) => {
  return (
    <div 
      className={`absolute inset-0 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] flex flex-col ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      {/* Profile Sheet (Underlaying the Header) */}
      <div className={`absolute inset-0 bg-slate-50 flex flex-col overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isOpen ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="flex-1 overflow-y-auto scrollbar-hide pb-24 text-left pt-[160px]">
          
          {/* A. HEADER INFO */}
          <div className="pt-8 pb-6 px-6 text-center border-b border-slate-200/60 bg-white">
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">{userProfile?.name || 'Foreman'}</h2>
            <div className="flex items-center justify-center gap-2 mt-2 mb-3">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ID: {userProfile?.chitId || 'F-XXX'}</span>
              <span className="w-1 h-1 rounded-full bg-slate-300" />
              <div className="flex items-center gap-1 text-[10px] font-black text-teal-600 uppercase tracking-widest">
                <BadgeCheck size={12} /> {userProfile?.status === 'active' ? 'Verified Foreman' : 'Pending Foreman'}
              </div>
            </div>
            <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-slate-500">
               <MapPin size={10} /> Delhi, India
            </div>
          </div>

          {/* B. PROFESSIONAL BIO */}
          <div className="px-6 py-6 border-b border-slate-200/60 bg-white">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">About Foreman</h3>
            <p className="text-[12px] text-slate-600 leading-relaxed font-medium">
              Experienced chit fund manager specializing in structured savings groups. Focused on transparent operations, timely payouts, and fair auction practices. Managing multiple active chit funds with consistent member participation and low default rates.
            </p>
          </div>

          {/* C. EXPERIENCE & TRACK RECORD */}
          <div className="px-6 py-6 border-b border-slate-200/60 bg-slate-50">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-5">Track Record</h3>
            <div className="flex justify-between items-center px-2">
              <div className="flex flex-col items-center text-center">
                 <Briefcase size={16} className="text-blue-500 mb-1.5" />
                 <span className="text-sm font-black text-slate-800">New</span>
                 <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Experience</span>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div className="flex flex-col items-center text-center">
                 <Users size={16} className="text-orange-500 mb-1.5" />
                 <span className="text-sm font-black text-slate-800">{chits?.length || 0}</span>
                 <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Total Chits</span>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div className="flex flex-col items-center text-center">
                 <CheckCircle2 size={16} className="text-emerald-500 mb-1.5" />
                 <span className="text-sm font-black text-emerald-600">0</span>
                 <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Completed</span>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div className="flex flex-col items-center text-center">
                 <AlertCircle size={16} className="text-teal-500 mb-1.5" />
                 <span className="text-sm font-black text-teal-600">{financials?.activeGroups || 0}</span>
                 <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">Active</span>
              </div>
            </div>
          </div>

          {/* D. PERFORMANCE METRICS */}
          <div className="px-6 py-6 border-b border-slate-200/60 bg-white">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Performance Overview</h3>
            <div className="flex flex-col gap-3.5">
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-slate-600">On-Time Payout Rate</span>
                <span className="text-xs font-black text-emerald-500">100%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-slate-600">Collection Efficiency</span>
                <span className="text-xs font-black text-teal-600">95%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-slate-600">Average Dividend</span>
                <span className="text-xs font-black text-blue-600">₹800 / member</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-slate-600">Default Rate</span>
                <span className="text-[10px] font-black text-orange-600 bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-100">Low (2%)</span>
              </div>
            </div>
          </div>

          {/* E. TRUST BADGES */}
          <div className="px-6 py-6 border-b border-slate-200/60 bg-white">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Trust Signals</h3>
            <div className="flex flex-wrap gap-2.5">
              <div className="bg-orange-50 text-orange-700 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                <BadgeCheck size={12}/>
                <span className="text-[9px] font-black uppercase tracking-widest">Verified Foreman</span>
              </div>
              <div className="bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                <CheckCircle2 size={12}/>
                <span className="text-[9px] font-black uppercase tracking-widest">100% Payout Record</span>
              </div>
              <div className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                <Users size={12}/>
                <span className="text-[9px] font-black uppercase tracking-widest">High Participation</span>
              </div>
            </div>
          </div>

          {/* F. ACTIVE FUNDS SNAPSHOT */}
          <div className="px-6 py-6 border-b border-slate-200/60 bg-slate-50">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Currently Managing</h3>
            <div className="flex flex-col gap-4 pl-1">
               {chits?.length === 0 ? (
                 <span className="text-[11px] font-bold text-slate-400 italic">No funds created yet.</span>
               ) : (
                 chits?.slice(0, 3).map((chit, idx) => (
                   <div key={idx} className="flex items-center gap-3">
                      <div className={`w-1.5 h-1.5 rounded-full ${idx % 2 === 0 ? 'bg-teal-500' : 'bg-orange-500'}`} />
                      <div className="flex-1 flex justify-between items-center">
                        <span className="text-[11px] font-black text-slate-800">{chit.name || 'Unnamed Fund'}</span>
                        <span className={`text-[10px] font-bold ${idx % 2 === 0 ? 'text-teal-600' : 'text-orange-600'}`}>₹{chit.totalValue?.toLocaleString()} Pool</span>
                      </div>
                   </div>
                 ))
               )}
            </div>
          </div>

          {/* G. MEMBER FEEDBACK */}
          <div className="px-6 py-8 border-b border-slate-200/60 bg-white">
             <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Member Feedback</h3>
             <div className="flex items-start gap-5">
                <div className="text-center pt-1 shrink-0">
                   <span className="text-3xl font-black text-slate-800 block">4.8</span>
                   <div className="flex justify-center gap-0.5 text-orange-400 mt-1">
                      <Star size={10} fill="currentColor"/><Star size={10} fill="currentColor"/><Star size={10} fill="currentColor"/><Star size={10} fill="currentColor"/><Star size={10} fill="currentColor" className="opacity-50"/>
                   </div>
                </div>
                <div className="flex-1 flex flex-col gap-2.5 border-l-2 border-orange-100 pl-4">
                   <p className="text-[11px] font-bold text-slate-500 italic leading-snug">"Reliable and transparent process."</p>
                   <p className="text-[11px] font-bold text-slate-500 italic leading-snug">"Timely payouts and smooth auctions."</p>
                </div>
             </div>
          </div>

          {/* CLOSE ACTION */}
          <div className="px-6 py-8 pb-32 bg-slate-50">
             <div className="bg-teal-50/50 border border-teal-100/50 p-4 rounded-2xl flex items-start gap-3 mb-6">
                <ShieldCheck size={16} className="text-teal-500 shrink-0 mt-0.5" />
                <p className="text-[9px] font-bold text-teal-800 leading-relaxed uppercase tracking-widest opacity-80">
                  This foreman operates chit funds in accordance with platform guidelines. Review terms before participation.
                </p>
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
