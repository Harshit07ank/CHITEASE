import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Home,
  LayoutGrid,
  Sparkles,
  Gavel,
  BarChart3,
  Bell,
  Menu,
  ChevronRight,
  Plus,
  FileText,
  ChevronDown,
  Send,
  Star,
  UserPlus,
  Trophy,
  Activity,
  Calendar,
  ShieldCheck,
  Gift,
  Clock,
  CheckCircle,
  MousePointerClick
} from 'lucide-react';
import { MemberChitPlanModule } from './MemberChitPlan';
import { ReportsModule } from './MemberReport';
import { MemberAuctionModule } from './MemberAuction';

/**
 * BRAND COLOR SCHEME
 */
const COLORS = {
  orange: "#F58220",
  green: "#008f72",
  teal: "#0D9488",
  bg: "#f8fafc",
  blue: "#1e3a8a",
  slate: "#64748b",
  navy: "#0f172a"
};

/**
 * ENHANCED ICONS BASED ON UPLOADED IMAGES
 */

// 1. Teal Calendar Icon (For Monthly Due)
const MonthlyDueIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#0D9488]">
    <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
    <path d="M16 2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M8 2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M3 10H21" stroke="currentColor" strokeWidth="2" />
    <rect x="7" y="13" width="2" height="2" rx="0.5" fill="currentColor" />
    <rect x="11" y="13" width="2" height="2" rx="0.5" fill="currentColor" />
    <rect x="15" y="13" width="2" height="2" rx="0.5" fill="currentColor" />
    <rect x="7" y="17" width="2" height="2" rx="0.5" fill="currentColor" opacity="0.5" />
  </svg>
);

// 2. Teal Hourglass Icon (For Pending)
const HourglassIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#0D9488]">
    <path d="M6 2H18V6L14 11.5L18 17V22H6V17L10 11.5L6 6V2Z" fill="#0D9488" fillOpacity="0.2" stroke="#0D9488" strokeWidth="2" strokeLinejoin="round" />
    <path d="M8 18H16V20H8V18Z" fill="#0D9488" />
    <path d="M10 14L12 11.5L14 14V17H10V14Z" fill="#0D9488" />
    <path d="M10 7H14V9.5L12 12L10 9.5V7Z" fill="#0D9488" fillOpacity="0.6" />
  </svg>
);

// 3. Teal Group of People Icon (For My Groups)
const UsersGroupIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-[#0D9488]">
    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
  </svg>
);

const BuildingIcon = () => (
  <div className="w-9 h-9 bg-teal-50 rounded-lg flex items-center justify-center relative overflow-hidden border border-teal-100">
    <div className="absolute inset-x-1.5 top-1.5 bottom-1 bg-teal-400 rounded-t-sm">
      <div className="grid grid-cols-2 gap-1 p-0.5">
        {[1, 2, 3, 4].map(i => <div key={i} className="h-0.5 bg-white/40 rounded-full" />)}
      </div>
    </div>
    <div className="absolute right-0.5 bottom-1.5 w-2.5 h-1.5 bg-[#0D9488] rounded-sm" />
  </div>
);

/**
 * Universal Secondary Page (Notifications, Rewards, Menu)
 */
const SecondaryPage = ({ isOpen, title, onBack }) => {
  return (
    <div className={`absolute inset-0 z-40 flex flex-col bg-slate-50 transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="bg-[#0D9488] px-5 pt-6 pb-20 rounded-b-[32px] shadow-md relative z-10 flex items-start">
        <button
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/10 active:scale-90 transition-transform z-50 shrink-0 mt-0"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="ml-4 pt-1">
          <h2 className="text-white text-lg font-black tracking-tight leading-none">{title}</h2>
        </div>
      </div>
      <div className="flex-1 relative z-20 -mt-12 px-5 pb-24 overflow-y-auto scrollbar-hide flex flex-col">
        <div className="w-full flex-1 bg-white rounded-[32px] p-8 shadow-2xl text-center border border-slate-100 flex flex-col items-center justify-center">
          <h3 className="text-2xl font-black text-slate-800 tracking-tight mb-2">{title}</h3>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Blank Page View</span>
        </div>
      </div>
    </div>
  );
};

/**
 * AI Chatbot Floating Action Icon
 */
const AIChatbotIcon = ({ isActive }) => (
  <div className={`relative flex items-center justify-center w-[56px] h-[56px] rounded-full bg-[#0D9488] shadow-[0_4px_20px_rgba(13,148,136,0.45)] -mt-[32px] z-[60] transition-all duration-300 active:scale-95 ${isActive ? 'scale-105 shadow-[0_6px_25px_rgba(13,148,136,0.6)]' : ''}`}>
    <svg className="w-8 h-8 z-10" viewBox="0 0 20 20" fill="none">
      <rect x="3" y="6" width="5" height="8" rx="2.5" fill="#F97316" />
      <rect x="12" y="6" width="5" height="8" rx="2.5" fill="#F97316" />
    </svg>
    <span className={`absolute w-[12px] h-[24px] rounded-[3px] bg-[#0D9488] top-[-7px] left-[-12px] transition-all duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${isActive ? 'opacity-100 translate-y-[25px]' : 'opacity-0'}`} />
    <span className={`absolute w-[12px] h-[24px] rounded-[3px] bg-[#0D9488] top-[-7px] right-[-12px] transition-all duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] delay-[50ms] ${isActive ? 'opacity-100 translate-y-[25px]' : 'opacity-0'}`} />
  </div>
);

/**
 * Rotating Profile Avatar Component 
 */
const ProfileAvatar = ({ isOpen, onClick }) => {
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
                      d={`M 0,-${ring.size} L ${ring.size / 2.2},0 L 0,${ring.size} L -${ring.size / 2.2},0 Z`}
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
          <text x="0" y="24" fontSize="68" fontWeight="900" fill={primaryTeal} textAnchor="middle">DU</text>
        </g>
      </svg>
    </div>
  );
};

const HomeContent = ({ onNavigate }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [activeGroupIndex, setActiveGroupIndex] = useState(0);

  const groups = [
    { id: 'DF001-12', name: 'Demo Fund', value: '0', dueAmount: '0', progress: 0, members: '20/20', progressText: '0/20 MoNTH' },
    { id: 'DF002-24', name: 'Demo Fund', value: '0', dueAmount: '0', progress: 0, members: '20/20', progressText: '0/20 MoNTH' }
  ];

  const handleScroll = (e) => {
    const scrollLeft = e.target.scrollLeft;
    const index = Math.round(scrollLeft / 272);
    setActiveGroupIndex(index);
  };

  return (
    <div className="flex-1 flex flex-col animate-fluid bg-slate-50 overflow-hidden h-full relative w-full">
      <div className="bg-[#0D9488] px-5 pt-6 pb-12 rounded-b-[32px] shadow-md relative z-20 transition-all duration-500">
        <div className="flex items-center justify-between">
          <div className="flex items-center ml-1 relative">
            <ProfileAvatar isOpen={isProfileOpen} onClick={() => setIsProfileOpen(!isProfileOpen)} />
            <div className="flex flex-col ml-8 z-10 relative">
              <span className="text-teal-100 text-[9px] font-bold uppercase tracking-wider">
                {isProfileOpen ? 'Account Setup' : 'Good morning,'}
              </span>
              <span className="text-white text-lg font-black tracking-tight leading-none">Demo User</span>
            </div>
          </div>
          <div className="flex gap-2 z-10 relative">
            <button onClick={() => onNavigate('Notifications')} className="relative w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white active:scale-90 transition-transform">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-white rounded-full shadow-sm" />
            </button>
            <button onClick={() => onNavigate('Rewards')} className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white active:scale-90 transition-transform">
              <Star size={18} />
            </button>
            <button onClick={() => onNavigate('Menu')} className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white active:scale-90 transition-transform">
              <Menu size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 relative z-30 -mt-8">
        <div
          className="absolute top-0 left-0 right-0 bottom-0 overflow-y-auto scrollbar-hide pb-[70px] pt-1 transition-all duration-500 ease-in-out flex flex-col"
          style={{ opacity: isProfileOpen ? 0 : 1, pointerEvents: isProfileOpen ? 'none' : 'auto' }}
        >
          {/* FLASH CARDS - Tightened Gaps */}
          <div className="px-5 flex gap-1.5 relative z-10 shrink-0">
            {[
              { label: 'Monthly Due', value: '₹0', sub: 'Due 15 Feb', icon: <MonthlyDueIcon /> },
              { label: 'Pending', value: '0', sub: 'Awaiting verify', icon: <HourglassIcon /> },
              { label: 'My Groups', value: '0', sub: 'Active chits', icon: <UsersGroupIcon /> }
            ].map((card, i) => (
              <div
                key={i}
                className="flex-1 bg-white rounded-2xl p-2.5 shadow-[0_4px_0_0_#0D9488,0_8px_15px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col items-center text-center overflow-hidden relative group mb-1"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-teal-50/30 to-transparent -translate-x-full animate-shimmer pointer-events-none" />
                <div className="mb-1 relative z-10 flex items-center justify-center h-8 w-8">{card.icon}</div>
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 relative z-10 leading-none">{card.label}</span>
                <span className={`text-lg font-black text-slate-800 leading-tight relative z-10`}>{card.value}</span>
                <span className="text-[8px] font-bold text-slate-400 relative z-10 mt-0.5 leading-none">{card.sub}</span>
              </div>
            ))}
          </div>

          <div className="px-5 mt-4 relative z-10 shrink-0">
            <button className="w-full bg-[#0D9488] p-3 rounded-2xl flex items-center justify-between text-white shadow-lg shadow-teal-100 active:scale-[0.98] transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                  <UserPlus size={18} />
                </div>
                <div className="text-left">
                  <h3 className="font-black uppercase text-[10px] leading-none mb-0.5 tracking-wider">Invite a Friend</h3>
                  <p className="text-teal-100 text-[8px] font-bold">Earn rewards for every referral</p>
                </div>
              </div>
              <ChevronRight size={16} className="relative z-10" />
            </button>
          </div>

          <div className="px-6 mt-6 flex items-center justify-between relative z-10 shrink-0">
            <h2 className="text-sm font-black text-slate-800 uppercase tracking-tight">My Chit Groups</h2>
            <button className="text-[9px] font-black text-[#ea580c] uppercase tracking-widest active:scale-95 transition-transform">View All</button>
          </div>

          <div
            className="mt-3 px-5 overflow-x-auto scrollbar-hide flex items-start gap-3 snap-x relative z-10 shrink-0"
            onScroll={handleScroll}
          >
            {groups.map((group, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-[260px] bg-white rounded-[20px] p-3.5 shadow-xl shadow-slate-200/50 snap-center border border-slate-100 active:border-orange-300 transition-all relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-50/10 to-transparent pointer-events-none" />
                <div className="flex items-start justify-between relative z-10 mb-2">
                  <div className="flex items-center gap-2.5">
                    <BuildingIcon />
                    <div>
                      <h3 className="text-[#0D9488] font-black text-[12px] uppercase leading-none mb-1">{group.name}</h3>
                      <span className="text-[9px] font-bold text-slate-400 tracking-tight">{group.id}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="bg-teal-50 text-[#0D9488] text-[8px] font-black px-1 py-0.5 rounded mb-1 border border-teal-100/50">NPS</div>
                    <div className="w-7 h-7 rounded-full border border-orange-100 flex items-center justify-center text-[7px] font-black text-[#F58220]">
                      {group.progress}%
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between relative z-10 mb-2">
                  <div className="grid grid-cols-2 gap-x-2 gap-y-1 flex-1 pr-2">
                    <span className="text-slate-400 text-[9px] font-bold">Members: <span className="text-slate-700 font-black">{group.members}</span></span>
                    <span className="text-slate-400 text-[9px] font-bold">Value: <span className="text-slate-700 font-black">₹{group.value}</span></span>
                    <span className="text-slate-400 text-[9px] font-bold">Progress: <span className="text-[#0D9488] font-black">{group.progressText}</span></span>
                    <span className="text-slate-400 text-[9px] font-bold">Due: <span className="text-[#ea580c] font-black">₹{group.dueAmount}</span></span>
                  </div>
                  <button
                    onClick={() => onNavigate('Plan')}
                    className="bg-teal-50 text-teal-600 px-3.5 py-1.5 rounded-full font-black text-[10px] shadow-sm active:scale-95 transition-all border border-teal-100 shrink-0"
                  >
                    PAY
                  </button>
                </div>
                <div className="h-[1px] bg-slate-50 -mx-3.5 mb-2 relative z-10" />
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-2">
                    <FileText size={12} className="text-[#ea580c]" />
                    <span className="text-[9px] font-bold text-slate-400">Register for e-Mandate</span>
                  </div>
                  <ChevronRight size={14} className="text-[#F58220]" />
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-1.5 mt-3 relative z-10 shrink-0">
            {groups.map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${activeGroupIndex === idx ? 'w-4 bg-[#0D9488]' : 'w-1.5 bg-slate-200'}`}
              />
            ))}
          </div>

          <div className="px-5 mt-3 flex flex-col gap-2 relative z-10 shrink-0">
            <div className="bg-white rounded-[20px] p-3 border-l-4 border-l-[#0D9488] border-y border-r border-slate-100 shadow-[0_4px_15px_rgba(13,148,136,0.06)] flex justify-between items-center relative overflow-hidden">
              <div className="absolute right-0 top-0 w-32 h-32 bg-teal-50/50 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
              <div className="flex flex-col relative z-10">
                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Next Auction Date</span>
                <span className="text-[11px] font-bold text-slate-500 leading-tight">Demo Fund</span>
                <span className="text-[10px] font-black text-slate-400 leading-tight mt-0.5 tracking-wider uppercase">Not Scheduled</span>
              </div>
              <div className="flex flex-col items-end gap-1.5 relative z-10">
                <div className="flex items-center gap-2 text-[#0D9488]">
                  <MousePointerClick size={16} className="animate-pulse drop-shadow-sm" />
                  <div className="w-6 h-6 rounded-md bg-orange-50 flex items-center justify-center border border-orange-100">
                    <Calendar size={12} className="text-[#ea580c]" />
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('Auction')}
                  className="bg-[#0D9488] text-white px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider shadow-sm active:scale-95 transition-transform"
                >
                  Check
                </button>
              </div>
            </div>
          </div>
        </div>

        <div
          className="absolute inset-0 z-50 pointer-events-none transition-all duration-500 flex px-5 pt-2 pb-24"
          style={{ opacity: isProfileOpen ? 1 : 0, transform: `scale(${isProfileOpen ? 1 : 0.95})`, pointerEvents: isProfileOpen ? 'auto' : 'none' }}
        >
          <div className="w-full flex-1 bg-white rounded-[32px] p-6 shadow-2xl text-center border border-slate-100 flex flex-col items-center justify-between overflow-hidden">
            <div className="flex-1 flex flex-col items-center justify-center w-full mt-2">
              <div className="w-24 h-24 rounded-full bg-slate-50 flex items-center justify-center border-[3px] border-orange-100 shadow-inner mb-5 mx-auto">
                <span className="text-[#0D9488] font-black text-4xl">DU</span>
              </div>
              <h2 className="text-2xl font-black text-slate-800 tracking-tight">Demo User</h2>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 block">Verified Family Member</span>
              <div className="h-1 w-16 bg-[#F58220] rounded-full mx-auto my-8 flex-shrink-0" />
              <div className="bg-orange-50 rounded-3xl p-6 border border-orange-100 w-full shadow-sm relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-100/50 to-transparent pointer-events-none" />
                <span className="text-[10px] font-black text-[#ea580c]/70 uppercase tracking-widest block mb-2 relative z-10">Total Family Assets</span>
                <span className="text-3xl font-black text-[#ea580c] relative z-10">₹15 Lakhs</span>
              </div>
            </div>
            <button
              onClick={() => setIsProfileOpen(false)}
              className="w-full mt-8 text-[11px] font-black text-slate-500 uppercase tracking-widest py-3.5 px-6 rounded-2xl hover:bg-slate-50 active:scale-[0.98] transition-all border border-slate-200 shadow-sm"
            >
              Close Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function MemberDashboard() {
  const [activeTab, setActiveTab] = useState('Home');
  const [secondaryTitle, setSecondaryTitle] = useState('Notifications');

  const isSecondaryOpen = ['Notifications', 'Rewards', 'Menu'].includes(activeTab);

  useEffect(() => {
    if (isSecondaryOpen) {
      setSecondaryTitle(activeTab);
    }
  }, [activeTab, isSecondaryOpen]);

  const navItems = [
    { id: 'Home', icon: Home, label: 'Home' },
    { id: 'Plan', icon: LayoutGrid, label: 'Chit Plan' },
    { id: 'AI', icon: Sparkles, label: 'Chat' },
    { id: 'Auction', icon: Gavel, label: 'Auction' },
    { id: 'Reports', icon: BarChart3, label: 'Reports' },
  ];

  return (
    <div className="absolute inset-0 w-full h-full bg-slate-50 flex items-center justify-center font-sans antialiased">
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes shimmer {
          0% { transform: translateX(-150%); }
          50% { transform: translateX(150%); }
          100% { transform: translateX(150%); }
        }
        .animate-shimmer { animation: shimmer 4s infinite linear; }
        @keyframes slideInFluid {
          0% { transform: translateY(12px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-fluid { animation: slideInFluid 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
      `}</style>
      <div className="w-full max-w-[400px] h-[720px] shadow-2xl relative mx-auto overflow-hidden bg-white flex flex-col border border-slate-200">
        <div className="flex-1 flex flex-col overflow-hidden relative z-10 w-full">
          {(activeTab === 'Home' || isSecondaryOpen) && (
            <HomeContent onNavigate={setActiveTab} />
          )}
          <SecondaryPage isOpen={isSecondaryOpen} title={secondaryTitle} onBack={() => setActiveTab('Home')} />
          {activeTab === 'AI' && (
            <div className="absolute inset-0 z-30 bg-slate-50 w-full h-full flex items-center justify-center animate-fluid">
              <span className="text-slate-400 font-bold text-[10px] tracking-[0.3em] uppercase text-center px-8">AI Chatbot Module Blank Frame</span>
            </div>
          )}
          {activeTab === 'Plan' && (
            <MemberChitPlanModule isActive={true} />
          )}
          {activeTab === 'Reports' && (
            <div className="absolute inset-0 z-30 bg-slate-50 animate-fluid w-full overflow-hidden">
              <ReportsModule />
            </div>
          )}
          <MemberAuctionModule isActive={activeTab === 'Auction'} />
          {(!['Home', 'Notifications', 'Rewards', 'Menu', 'AI', 'Plan', 'Reports', 'Auction'].includes(activeTab)) && (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center p-8 bg-slate-50 animate-fluid w-full">
              <button onClick={() => setActiveTab('Home')} className="absolute top-6 left-6 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md text-slate-500 active:scale-90 transition-transform">
                <ArrowLeft size={20} />
              </button>
              <div className="w-16 h-1 mb-4 rounded-full bg-[#F58220]" />
              <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight mb-2">{activeTab} Page</h2>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Module Pending</p>
            </div>
          )}
        </div>
        <div className={`absolute bottom-0 left-0 w-full flex items-center justify-around px-2 py-2.5 border-t border-slate-100 bg-white z-[55] transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${activeTab === 'AI' ? 'translate-y-6' : 'translate-y-0'}`}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isAI = item.id === 'AI';
            const isActive = activeTab === item.id;
            const isAIOpen = activeTab === 'AI';
            const isFaded = isAIOpen && !isAI;
            if (isAI) {
              return (
                <button key={item.id} onClick={() => setActiveTab(isActive ? 'Home' : 'AI')} className={`flex flex-col items-center justify-center w-[20%] group outline-none transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isAIOpen ? '-translate-y-6' : 'translate-y-0'}`}>
                  <AIChatbotIcon isActive={isActive} />
                </button>
              );
            }
            let iconColor = isActive ? 'text-[#ea580c]' : 'text-[#0D9488]';
            let textColor = isActive ? 'text-[#ea580c]' : 'text-slate-400';
            if (isFaded) {
              iconColor = 'text-slate-400';
              textColor = 'text-slate-400';
            }
            return (
              <button key={item.id} onClick={() => setActiveTab(item.id)} className={`flex flex-col items-center gap-1 transition-all duration-300 relative group outline-none ${isFaded ? 'opacity-40 scale-90' : 'opacity-100 scale-100'}`} style={{ width: '20%' }}>
                <div className={`p-1.5 rounded-lg transition-colors duration-300 ${isActive ? 'bg-orange-50' : 'bg-transparent'} ${iconColor}`}>
                  <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className={`text-[8px] font-black uppercase tracking-widest transition-colors duration-300 ${textColor}`}>
                  {item.label}
                </span>
                {isActive && <div className="absolute -top-2 w-1 h-1 rounded-full bg-[#F58220]" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
