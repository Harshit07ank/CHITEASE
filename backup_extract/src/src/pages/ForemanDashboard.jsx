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
  Star
} from 'lucide-react';
import { ManageGroupsView } from './ForemanManage';
import { ForemanStatsModule } from './ForemanStats';
import { ForemanAuctionModule } from './ForemanAuction';

/**
 * BRAND COLOR SCHEME
 */
const COLORS = {
  orange: "#F58220",
  green: "#008f72",
  teal: "#00dfbd",
  bg: "#f8fafc",
  blue: "#1e3a8a", 
  slate: "#64748b",
  navy: "#0f172a"
};

/**
 * ENHANCED ICONS BASED ON UPLOADED IMAGES
 */

// 1. Bold Rupee Symbol
const CollectedIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-[#F58220]">
    <path d="M18 5V7H14.82A4.47 4.47 0 0113.84 9H18V11H13.84A4.5 4.5 0 019.5 14H6.5L14 21H11L4 13V11H8.5A2.5 2.5 0 0011.8 9H4V7H11.8A2.47 2.47 0 008.5 5H4V3H18V5Z" />
  </svg>
);

// 2. Hourglass Icon
const HourglassIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-[#F58220]">
     <path d="M6 2H18V6L14 11.5L18 17V22H6V17L10 11.5L6 6V2Z" fill="#F58220" fillOpacity="0.2" stroke="#F58220" strokeWidth="2" strokeLinejoin="round"/>
     <path d="M8 18H16V20H8V18Z" fill="#F58220"/>
     <path d="M10 14L12 11.5L14 14V17H10V14Z" fill="#F58220"/>
     <path d="M10 7H14V9.5L12 12L10 9.5V7Z" fill="#F58220" fillOpacity="0.6"/>
  </svg>
);

// 3. Group of People Icon
const UsersGroupIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" className="text-[#F58220]">
    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
  </svg>
);

const BuildingIcon = () => (
  <div className="w-9 h-9 bg-orange-50 rounded-lg flex items-center justify-center relative overflow-hidden border border-orange-100">
    <div className="absolute inset-x-1.5 top-1.5 bottom-1 bg-orange-400 rounded-t-sm">
      <div className="grid grid-cols-2 gap-1 p-0.5">
        {[1,2,3,4].map(i => <div key={i} className="h-0.5 bg-white/40 rounded-full" />)}
      </div>
    </div>
    <div className="absolute right-0.5 bottom-1.5 w-2.5 h-1.5 bg-[#F58220] rounded-sm" />
  </div>
);

/**
 * Universal Secondary Page (Notifications, Rewards, Menu) - WITH SMOOTH SLIDE IN TRANSITION
 */
const SecondaryPage = ({ isOpen, title, onBack }) => {
  return (
    <div className={`absolute inset-0 z-40 flex flex-col bg-slate-50 transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      {/* Top Orange Strip */}
      <div className="bg-[#F58220] px-5 pt-6 pb-20 rounded-b-[32px] shadow-md relative z-10 flex items-start">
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
      
      {/* Overlapping Blank Card */}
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
 * AI Chatbot Floating Action Icon with Pop-out Hands Animation
 */
const AIChatbotIcon = ({ isActive }) => (
  <div className={`relative flex items-center justify-center w-[56px] h-[56px] rounded-full bg-gradient-to-br from-[#F97316] to-[#EA580C] shadow-[0_4px_20px_rgba(249,115,22,0.45)] -mt-[32px] z-[60] transition-all duration-300 active:scale-95 ${isActive ? 'scale-105 shadow-[0_6px_25px_rgba(249,115,22,0.6)]' : ''}`}>
    <svg className="w-8 h-8 z-10" viewBox="0 0 20 20" fill="none">
      <rect x="3" y="6" width="5" height="8" rx="2.5" fill="#14B8A6" />
      <rect x="12" y="6" width="5" height="8" rx="2.5" fill="#14B8A6" />
    </svg>
    {/* Left Hand */}
    <span className={`absolute w-[12px] h-[24px] rounded-[3px] bg-[#F97316] top-[-7px] left-[-12px] transition-all duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${isActive ? 'opacity-100 translate-y-[25px]' : 'opacity-0'}`} />
    {/* Right Hand (Delayed) */}
    <span className={`absolute w-[12px] h-[24px] rounded-[3px] bg-[#F97316] top-[-7px] right-[-12px] transition-all duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] delay-[50ms] ${isActive ? 'opacity-100 translate-y-[25px]' : 'opacity-0'}`} />
  </div>
);

/**
 * Rotating Profile Avatar Component 
 */
const ProfileAvatar = ({ isOpen, onClick }) => {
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
          <text x="0" y="24" fontSize="68" fontWeight="900" fill={orange} textAnchor="middle">DU</text>
        </g>
      </svg>
    </div>
  );
};

const HomeContent = ({ onNavigate }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [activeGroupIndex, setActiveGroupIndex] = useState(0);

  const groups = [
    { id: 'HYC001M-12', name: 'Demo Group', value: '50,000', due: '0', progress: 4, total: 100 },
    { id: 'HYC005F-24', name: 'Demo Group', value: '15,00,000', due: '12,500', progress: 18, total: 24 },
    { id: 'HYC009E-06', name: 'Demo Group', value: '75,000', due: '0', progress: 2, total: 12 }
  ];

  const handleScroll = (e) => {
    const scrollLeft = e.target.scrollLeft;
    const index = Math.round(scrollLeft / 272);
    setActiveGroupIndex(index);
  };

  return (
    <div className="flex-1 flex flex-col animate-fluid bg-slate-50 overflow-hidden h-full relative w-full">
      {/* BRANDED HEADER */}
      <div className="bg-[#F58220] px-5 pt-6 pb-12 rounded-b-[32px] shadow-md relative z-20 transition-all duration-500">
        <div className="flex items-center justify-between">
          <div className="flex items-center ml-1 relative">
            <ProfileAvatar isOpen={isProfileOpen} onClick={() => setIsProfileOpen(!isProfileOpen)} />
            
            <div className="flex flex-col ml-8 z-10 relative">
              <span className="text-orange-100 text-[9px] font-bold uppercase tracking-wider">
                {isProfileOpen ? 'Account Setup' : 'Good morning,'}
              </span>
              <span className="text-white text-lg font-black tracking-tight leading-none">Demo User</span>
            </div>
          </div>
          
          {/* Top Right Action Icons */}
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
        {/* NORMAL HOME VIEW */}
        <div 
          className="absolute top-0 left-0 right-0 bottom-0 overflow-y-auto scrollbar-hide pb-24 transition-all duration-500 ease-in-out"
          style={{ opacity: isProfileOpen ? 0 : 1, pointerEvents: isProfileOpen ? 'none' : 'auto' }}
        >
          {/* FLASH CARDS */}
          <div className="px-5 flex gap-1.5 relative z-10">
            {[
              { label: 'Collected', value: '₹0', sub: 'This month', icon: <CollectedIcon /> },
              { label: 'Pending', value: '₹0', sub: '0 members', icon: <HourglassIcon /> },
              { label: 'Groups', value: '3', sub: 'Active chits', icon: <UsersGroupIcon /> }
            ].map((card, i) => (
              <div 
                key={i}
                className="flex-1 bg-white rounded-2xl p-2.5 shadow-[0_4px_0_0_#00dfbd,0_8px_15px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col items-center text-center overflow-hidden relative group mb-1"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-teal-50/30 to-transparent -translate-x-full animate-shimmer pointer-events-none" />
                <div className="mb-1.5 relative z-10">{card.icon}</div>
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-0.5 relative z-10">{card.label}</span>
                <span className={`text-xl font-black text-slate-800 leading-tight relative z-10`}>{card.value}</span>
                <span className="text-[8px] font-bold text-slate-400 relative z-10">{card.sub}</span>
              </div>
            ))}
          </div>

          {/* START NEW GROUP ACTION */}
          <div className="px-5 mt-6">
            <button className="w-full bg-[#F58220] p-3 rounded-2xl flex items-center justify-between text-white shadow-lg shadow-orange-100 active:scale-[0.98] transition-all">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                  <Plus size={18} />
                </div>
                <div className="text-left">
                  <h3 className="font-black uppercase text-[10px] leading-none mb-0.5">Start New Group</h3>
                  <p className="text-orange-100 text-[8px] font-bold">Create a custom fund</p>
                </div>
              </div>
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="px-6 mt-6 flex items-center justify-between">
            <h2 className="text-sm font-black text-slate-800 uppercase tracking-tight">Managed Groups</h2>
            <button className="text-[9px] font-black text-[#008f72] uppercase tracking-widest active:scale-95 transition-transform">View All</button>
          </div>

          {/* SWIPABLE FUND CARDS */}
          <div 
            className="mt-3 px-5 overflow-x-auto scrollbar-hide flex gap-3 snap-x"
            onScroll={handleScroll}
          >
            {groups.map((group, idx) => (
              <div 
                key={idx} 
                className="flex-shrink-0 w-[260px] bg-white rounded-[24px] p-4 shadow-xl shadow-slate-200/50 snap-center border border-slate-100 active:border-teal-300 transition-all relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-teal-50/10 to-transparent pointer-events-none" />
                
                <div className="flex items-start justify-between mb-3 relative z-10">
                  <div className="flex items-center gap-2.5">
                    <BuildingIcon />
                    <div>
                      <h3 className="text-[#F58220] font-black text-[12px] uppercase leading-none mb-1">{group.name}</h3>
                      <span className="text-[9px] font-bold text-slate-400 tracking-tight">{group.id}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="bg-orange-50 text-[#F58220] text-[8px] font-black px-1 py-0.5 rounded mb-1 border border-orange-100/50">NPS</div>
                    <div className="w-7 h-7 rounded-full border border-teal-100 flex items-center justify-center text-[7px] font-black text-[#00dfbd]">
                      {group.progress}%
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-4 relative z-10">
                  <div className="flex flex-col">
                    <span className="text-slate-400 text-[10px] font-bold mb-0.5">Value: <span className="text-slate-700 font-black">₹{group.value}</span></span>
                    <span className="text-slate-400 text-[10px] font-bold">Due: <span className="text-[#008f72] font-black">₹{group.due}</span></span>
                  </div>
                  
                  <button 
                    onClick={() => onNavigate('GroupDetail')}
                    className="bg-orange-50 text-orange-600 px-4 py-1.5 rounded-full font-black text-[10px] shadow-sm active:scale-95 transition-all border border-orange-100"
                  >
                    MANAGE
                  </button>
                </div>

                <div className="h-[1px] bg-slate-50 -mx-4 mb-3 relative z-10" />

                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-2">
                    <FileText size={12} className="text-[#008f72]" />
                    <span className="text-[9px] font-bold text-slate-400">Register for e-Mandate</span>
                  </div>
                  <ChevronRight size={14} className="text-[#00dfbd]" />
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-1 mt-4">
            {groups.map((_, idx) => (
              <div 
                key={idx} 
                className={`h-1 rounded-full transition-all duration-300 ${
                  activeGroupIndex === idx ? 'w-3 bg-[#00dfbd]' : 'w-1 bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>

        {/* RESTORED PROFILE OVERLAY VIEW */}
        <div 
          className="absolute inset-0 z-50 pointer-events-none transition-all duration-500 flex px-5 pt-2 pb-24"
          style={{ opacity: isProfileOpen ? 1 : 0, transform: `scale(${isProfileOpen ? 1 : 0.95})`, pointerEvents: isProfileOpen ? 'auto' : 'none' }}
        >
          <div className="w-full flex-1 bg-white rounded-[32px] p-6 shadow-2xl text-center border border-slate-100 flex flex-col items-center justify-between overflow-hidden">
            <div className="flex-1 flex flex-col items-center justify-center w-full mt-2">
              <div className="w-24 h-24 rounded-full bg-slate-50 flex items-center justify-center border-[3px] border-teal-100 shadow-inner mb-5 mx-auto">
                <span className="text-[#F58220] font-black text-4xl">DU</span>
              </div>
              <h2 className="text-2xl font-black text-slate-800 tracking-tight">Demo User</h2>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 block">Verified Family Member</span>
              
              <div className="h-1 w-16 bg-[#00dfbd] rounded-full mx-auto my-8 flex-shrink-0" />
              
              <div className="bg-teal-50 rounded-3xl p-6 border border-teal-100 w-full shadow-sm relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-100/50 to-transparent pointer-events-none" />
                <span className="text-[10px] font-black text-[#008f72]/70 uppercase tracking-widest block mb-2 relative z-10">Total Family Assets</span>
                <span className="text-3xl font-black text-[#008f72] relative z-10">₹15 Lakhs</span>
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

export default function ForemanDashboard() {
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
    { id: 'Manage', icon: LayoutGrid, label: 'Groups' },
    { id: 'AI', icon: Sparkles, label: 'Chat' },
    { id: 'Auction', icon: Gavel, label: 'Bids' },
    { id: 'Stats', icon: BarChart3, label: 'Stats' },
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
        
        {/* Main Content View Container */}
        <div className="flex-1 flex flex-col overflow-hidden relative z-10 w-full">
          
          {/* Home Base & Sliding Secondary Pages */}
          {(activeTab === 'Home' || isSecondaryOpen) && (
            <HomeContent onNavigate={setActiveTab} />
          )}

          {/* Smooth sliding secondary pages */}
          <SecondaryPage 
            isOpen={isSecondaryOpen} 
            title={secondaryTitle} 
            onBack={() => setActiveTab('Home')} 
          />

          {activeTab === 'AI' && (
            <div className="absolute inset-0 z-30 bg-slate-50 w-full h-full flex items-center justify-center animate-fluid">
               <span className="text-slate-400 font-bold text-[10px] tracking-[0.3em] uppercase">AI Chatbot Module Blank Frame</span>
            </div>
          )}
          
          <ManageGroupsView isActive={activeTab === 'Manage' || activeTab === 'GroupDetail'} />

          {activeTab === 'Stats' && (
             <div className="absolute inset-0 z-30 bg-slate-50 animate-fluid w-full overflow-hidden">
                <ForemanStatsModule />
             </div>
          )}
          
          <ForemanAuctionModule isActive={activeTab === 'Auction'} />
          
          {(!['Home', 'Notifications', 'Rewards', 'Menu', 'AI', 'GroupDetail', 'Manage', 'Stats', 'Auction'].includes(activeTab)) && (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center p-8 bg-slate-50 animate-fluid w-full">
              <div className="w-16 h-1 mb-4 rounded-full" style={{ backgroundColor: COLORS.teal }} />
              <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight mb-2">{activeTab} Portal</h2>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Live Data Module Pending</p>
            </div>
          )}
        </div>

        {/* BOTTOM NAVIGATION - Translates down when Chatbot opens */}
        <div className={`absolute bottom-0 left-0 w-full flex items-center justify-around px-2 py-2.5 border-t border-slate-100 bg-white z-[55] transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${activeTab === 'AI' ? 'translate-y-6' : 'translate-y-0'}`}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isAI = item.id === 'AI';
            const isActive = activeTab === item.id; 
            const isAIOpen = activeTab === 'AI';
            const isFaded = isAIOpen && !isAI;

            // Render the special Floating Chatbot Icon for the AI Tab
            if (isAI) {
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(isActive ? 'Home' : 'AI')}
                  className={`flex flex-col items-center justify-center w-[20%] group outline-none transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isAIOpen ? '-translate-y-6' : 'translate-y-0'}`}
                >
                  <AIChatbotIcon isActive={isActive} />
                </button>
              );
            }

            // Standard Navigation Items
            let iconColor = isActive ? 'text-[#008f72]' : 'text-[#F58220]';
            let textColor = isActive ? 'text-[#008f72]' : 'text-slate-400';
            
            if (isFaded) {
               iconColor = 'text-slate-400';
               textColor = 'text-slate-400';
            }

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center gap-1 transition-all duration-300 relative group outline-none ${isFaded ? 'opacity-40 scale-90' : 'opacity-100 scale-100'}`}
                style={{ width: '20%' }}
              >
                <div className={`p-1.5 rounded-lg transition-colors duration-300 ${isActive ? 'bg-teal-50' : 'bg-transparent'} ${iconColor}`}>
                  <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className={`text-[8px] font-black uppercase tracking-widest transition-colors duration-300 ${textColor}`}>
                  {item.label}
                </span>
                {isActive && <div className="absolute -top-2 w-1 h-1 rounded-full bg-[#00dfbd]" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
