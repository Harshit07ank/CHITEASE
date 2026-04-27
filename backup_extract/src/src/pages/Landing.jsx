import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  ArrowRight,
  ChevronRight
} from 'lucide-react';

/**
 * BRAND COLOR SCHEME
 */
const COLORS = {
  orange: "#F58220",
  green: "#008f72",
  teal: "#00dfbd",
  bg: "#f8fafc",
  blue: "#1e3a8a", // Used for Advantages Title
  slate: "#64748b" // Used for Custom Flat Icons
};

// --- CUSTOM TWO-TONE FLAT ICONS ---

const CustomGavel = ({ size = 32, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" className={className} fill="none">
    {/* Base */}
    <path d="M30 85 H70" stroke={COLORS.slate} strokeWidth="6" strokeLinecap="round" />
    <path d="M40 77 H60" stroke={COLORS.orange} strokeWidth="6" strokeLinecap="round" />
    {/* Handle */}
    <path d="M20 70 L55 35" stroke={COLORS.slate} strokeWidth="12" strokeLinecap="round" />
    {/* Hammer Head Main */}
    <path d="M45 25 L65 45" stroke={COLORS.slate} strokeWidth="24" />
    {/* Teal Caps */}
    <path d="M40 20 L45 25" stroke={COLORS.teal} strokeWidth="24" strokeLinecap="round" />
    <path d="M65 45 L70 50" stroke={COLORS.teal} strokeWidth="24" strokeLinecap="round" />
  </svg>
);

const CustomHeadset = ({ size = 32, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" className={className} fill="none">
    {/* Headband */}
    <path d="M25 55 V45 C25 25 75 25 75 45 V55" stroke={COLORS.slate} strokeWidth="12" strokeLinecap="round" />
    {/* Earpieces */}
    <rect x="15" y="45" width="20" height="30" rx="10" fill={COLORS.teal} />
    <rect x="65" y="45" width="20" height="30" rx="10" fill={COLORS.teal} />
    {/* Mic */}
    <path d="M25 65 C25 80 40 85 50 85" stroke={COLORS.slate} strokeWidth="8" strokeLinecap="round" />
    <circle cx="55" cy="85" r="8" fill={COLORS.orange} />
  </svg>
);

const CustomCompliance = ({ size = 32, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" className={className} fill="none">
    {/* Document Base */}
    <rect x="25" y="15" width="50" height="70" rx="6" fill={COLORS.slate} />
    {/* Lines */}
    <path d="M40 35 H60" stroke={COLORS.orange} strokeWidth="6" strokeLinecap="round" />
    <path d="M40 50 H50" stroke="#f8fafc" strokeWidth="6" strokeLinecap="round" />
    {/* Teal Check/Seal */}
    <circle cx="70" cy="70" r="18" fill={COLORS.teal} />
    <path d="M62 70 L67 75 L78 63" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CustomShield = ({ size = 32, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" className={className} fill="none">
    {/* Shield Base */}
    <path d="M20 25 L50 12 L80 25 V45 C80 70 50 88 50 88 C50 88 20 70 20 45 V25 Z" fill={COLORS.slate} />
    {/* Teal Inner */}
    <path d="M35 50 L45 60 L65 35" stroke={COLORS.teal} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="50" cy="30" r="6" fill={COLORS.orange} />
  </svg>
);

const CustomChart = ({ size = 32, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" className={className} fill="none">
    {/* Bars */}
    <rect x="20" y="55" width="16" height="30" rx="4" fill={COLORS.slate} />
    <rect x="42" y="40" width="16" height="45" rx="4" fill={COLORS.slate} />
    <rect x="64" y="25" width="16" height="60" rx="4" fill={COLORS.slate} />
    {/* Teal Trend Line */}
    <path d="M15 50 L40 30 L60 40 L85 15" stroke={COLORS.teal} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="85" cy="15" r="6" fill={COLORS.orange} />
  </svg>
);

const CustomLock = ({ size = 32, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" className={className} fill="none">
    {/* Shackle */}
    <path d="M30 45 V30 C30 15 70 15 70 30 V45" stroke={COLORS.teal} strokeWidth="12" strokeLinecap="round" />
    {/* Body */}
    <rect x="20" y="45" width="60" height="45" rx="8" fill={COLORS.slate} />
    <circle cx="50" cy="62" r="6" fill={COLORS.orange} />
    <path d="M47 62 H53 V75 H47 Z" fill={COLORS.orange} />
  </svg>
);

const CustomBlocks = ({ size = 32, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" className={className} fill="none">
    <rect x="18" y="18" width="28" height="28" rx="6" fill={COLORS.teal} />
    <rect x="54" y="18" width="28" height="28" rx="6" fill={COLORS.orange} />
    <rect x="18" y="54" width="28" height="28" rx="6" fill={COLORS.slate} />
    <rect x="54" y="54" width="28" height="28" rx="6" fill={COLORS.teal} />
  </svg>
);

// --- STATIC LOGO COMPONENT ---
const StaticLogo = () => {
  const rings = [
    { id: 'outer', count: 30, radius: 155, size: 22, offset: 0 },
    { id: 'middle', count: 24, radius: 128, size: 18, offset: 7 },
    { id: 'inner', count: 18, radius: 102, size: 14, offset: 12 }
  ];

  return (
    <div className="relative w-56 h-56 mx-auto flex items-center justify-center">
      <svg viewBox="0 0 400 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="staticChitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={COLORS.orange} />
            <stop offset="65%" stopColor={COLORS.orange} />
            <stop offset="100%" stopColor={COLORS.teal} />
          </linearGradient>
          <filter id="subtleGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
            <feOffset dx="0" dy="1" result="offsetblur" />
            <feComponentTransfer><feFuncA type="linear" slope="0.1" /></feComponentTransfer>
            <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <g transform="translate(200, 200)" filter="url(#subtleGlow)">
          {rings.map((ring) => (
            <g key={ring.id}>
              {Array.from({ length: ring.count }).map((_, i) => {
                const angle = (i * 360) / ring.count + ring.offset;
                const normalizedAngle = ((angle % 360) + 360) % 360;
                if (normalizedAngle < 35 || normalizedAngle > 325) return null;

                const x = Math.cos((angle * Math.PI) / 180) * ring.radius;
                const y = Math.sin((angle * Math.PI) / 180) * ring.radius;
                return (
                  <path
                    key={`${ring.id}-${i}`}
                    d={`M 0,-${ring.size} L ${ring.size / 2.2},0 L 0,${ring.size} L -${ring.size / 2.2},0 Z`}
                    fill="url(#staticChitGradient)"
                    style={{ transform: `translate(${x}px, ${y}px) rotate(${angle + 90}deg)` }}
                  />
                );
              })}
            </g>
          ))}
          <text
            x="140"
            y="0"
            textAnchor="end"
            dominantBaseline="central"
            style={{ fontFamily: 'system-ui, sans-serif', letterSpacing: '-1.5px', fontWeight: '900', fontSize: '48px' }}
          >
            <tspan fill={COLORS.orange}>CHIT</tspan>
            <tspan fill={COLORS.green}>EASE</tspan>
          </text>
        </g>
      </svg>
    </div>
  );
};

const Landing = () => {
  const navigate = useNavigate();
  const scrollAreaRef = useRef(null);
  const stepsSectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    if (!stepsSectionRef.current || !scrollAreaRef.current) return;
    
    const scrollRect = scrollAreaRef.current.getBoundingClientRect();
    const stepsRect = stepsSectionRef.current.getBoundingClientRect();
    
    // Trigger the animation when the steps section is 75% down the scroll view
    const triggerY = scrollRect.top + (scrollRect.height * 0.75);
    const start = stepsRect.top;
    const totalHeight = stepsRect.height - 50; 
    
    let progress = (triggerY - start) / totalHeight;
    progress = Math.max(0, Math.min(1, progress));
    
    setScrollProgress(progress);
  };

  const joinSteps = [
    { step: 1, title: "Create Your Account", desc: "Sign up with basic details to get started." },
    { step: 2, title: "Choose Your Role", desc: "Join as a Member or manage groups as a Foreman." },
    { step: 3, title: "Complete Your Profile", desc: "Provide necessary details for eligibility verification." },
    { step: 4, title: "Explore or Create Chits", desc: "Select a plan or create a new chit group." },
    { step: 5, title: "Confirm Participation", desc: "Review and confirm your involvement in the chit." },
    { step: 6, title: "Start Contributing", desc: "Make monthly contributions and track progress." },
    { step: 7, title: "Participate in Auctions", desc: "Bid for funds or earn dividends transparently." },
  ];

  return (
    <div className="absolute inset-0 bg-slate-50 flex items-center justify-center p-0 font-sans z-10 w-full h-full">
      <style>
        {`
          /* Hide scrollbar */
          .scrollbar-hide::-webkit-scrollbar { display: none; }
          .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }

          /* Teal & Orange Custom Pulse Animation for Advantages */
          @keyframes pulse-teal-orange {
            0% { box-shadow: 0 0 0 0 rgba(245, 130, 32, 0.4); }
            50% { box-shadow: 0 0 0 8px rgba(0, 223, 189, 0.2); }
            100% { box-shadow: 0 0 0 0 rgba(245, 130, 32, 0); }
          }
          .animate-pulse-mixed {
            animation: pulse-teal-orange 2.5s infinite;
          }
        `}
      </style>
      
      {/* SHARP RECTANGULAR FRAME */}
      <div 
        ref={scrollAreaRef}
        onScroll={handleScroll}
        className="w-full h-full bg-[#f8fafc] shadow-2xl relative mx-auto overflow-y-auto scrollbar-hide flex flex-col"
      >
        
        {/* HEADER */}
        <header className="px-6 py-4 flex justify-between items-center bg-white border-b border-slate-100 sticky top-0 z-50 shrink-0">
          {/* United text without gap */}
          <div className="flex items-center">
            <span className="font-black text-lg tracking-tighter" style={{ color: COLORS.orange }}>CHIT</span><span className="font-black text-lg tracking-tighter" style={{ color: COLORS.green }}>EASE</span>
          </div>
        </header>

        {/* HERO SECTION */}
        <section className="px-6 pt-10 pb-4 text-center">
          <h1 className="text-3xl font-black text-slate-800 leading-tight mb-2">
            <span className="text-[#1e3a8a]">Welcome to </span>
            <span style={{ color: COLORS.orange }}>CHIT</span><span style={{ color: COLORS.green }}>EASE!</span>
          </h1>
          <p className="text-slate-500 font-medium mb-6">Save, Earn & Borrow Easily</p>
          
          <StaticLogo />
        </section>

        {/* KEY FEATURES */}
        <section className="px-6 py-8">
          <h2 className="text-[1.25rem] font-black uppercase tracking-wide mb-8 text-center text-[#1e3a8a]">
            KEY FEATURES
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: CustomShield, title: "Smart Risk\nAssessment", desc: "Evaluates group\nreliability." },
              { icon: CustomChart, title: "Transparent\nAuctions", desc: "Clear real-time\nbidding." },
              { icon: CustomLock, title: "Secure System", desc: "Immutable\nactivities." }, 
              { icon: CustomBlocks, title: "Flexible Plans", desc: "Tailored to your\ncapacity." },
            ].map((f, i) => (
              <div key={i} className="flex flex-col items-center justify-center bg-white p-5 border border-slate-50 shadow-[0_4px_15px_rgba(0,0,0,0.03)] hover:-translate-y-1 transition-transform cursor-pointer rounded-2xl">
                <div className="w-14 h-14 flex items-center justify-center mb-3">
                  <f.icon size={44} />
                </div>
                <h3 className="font-bold text-slate-800 text-[13px] text-center leading-tight mb-2 whitespace-pre-line">
                  {f.title}
                </h3>
                <p className="text-[11px] text-slate-400 text-center leading-snug whitespace-pre-line">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ADVANTAGES SECTION (WITH TEAL/ORANGE ANIMATIONS) */}
        <section className="px-6 pb-10 pt-4">
          <h2 className="text-[1.35rem] font-black text-center mb-8">
            <span className="text-[#1e3a8a]">Advantages of </span>
            <span style={{ color: COLORS.orange }}>CHIT</span><span style={{ color: COLORS.green }}>EASE</span>
          </h2>
          <div className="flex justify-between items-start gap-3 text-center">
            
            {/* Advantage 1 */}
            <div className="flex flex-col items-center flex-1 group cursor-pointer">
              <div className="w-16 h-16 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center mb-4 animate-pulse-mixed group-hover:scale-110 transition-transform duration-300">
                <CustomHeadset size={36} className="group-hover:rotate-12 transition-transform" />
              </div>
              <p className="font-bold text-slate-800 text-[11px] leading-tight px-1 group-hover:text-[#00dfbd] transition-colors">
                1 Click customer support
              </p>
            </div>

            {/* Advantage 2 */}
            <div className="flex flex-col items-center flex-1 group cursor-pointer">
              <div className="w-16 h-16 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center mb-4 animate-pulse-mixed group-hover:scale-110 transition-transform duration-300" style={{ animationDelay: '0.5s' }}>
                <CustomCompliance size={36} className="group-hover:-rotate-12 transition-transform" />
              </div>
              <p className="font-bold text-slate-800 text-[11px] leading-tight px-1 group-hover:text-[#00dfbd] transition-colors">
                Fully Compliant as per Chit Act 1982
              </p>
            </div>

            {/* Advantage 3 */}
            <div className="flex flex-col items-center flex-1 group cursor-pointer">
              <div className="w-16 h-16 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center mb-4 animate-pulse-mixed group-hover:scale-110 transition-transform duration-300" style={{ animationDelay: '1s' }}>
                <CustomGavel size={38} className="group-hover:scale-110 transition-transform" />
              </div>
              <p className="font-bold text-slate-800 text-[11px] leading-tight px-1 group-hover:text-[#00dfbd] transition-colors">
                In app live <br />e-auctions
              </p>
            </div>

          </div>
        </section>

        {/* GROW WITH US (STATS) */}
        <section className="px-6 py-10 bg-slate-50 border-y border-slate-100">
          <h2 className="text-[1.25rem] font-black uppercase tracking-wide mb-8 text-center text-[#1e3a8a]">
            GROW WITH US
          </h2>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center items-center hover:shadow-md transition-shadow cursor-default">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Community Pot</p>
              <p className="text-2xl font-black text-slate-800">₹1500</p>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center items-center hover:shadow-md transition-shadow cursor-default">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Auction Turnover</p>
              <p className="text-2xl font-black text-slate-800">₹220</p>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center items-center hover:shadow-md transition-shadow cursor-default">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Average Return</p>
              <p className="text-2xl font-black" style={{ color: COLORS.green }}>10%</p>
            </div>
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center items-center hover:shadow-md transition-shadow cursor-default">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Active Members</p>
              <p className="text-2xl font-black" style={{ color: COLORS.orange }}>4 Users</p>
            </div>
          </div>
        </section>

        {/* JOIN STEPS (REDESIGNED MINIMAL SCROLL ANIMATION) */}
        <section ref={stepsSectionRef} className="px-5 py-14 bg-slate-50 border-t border-slate-100">
          <h2 className="text-[1.25rem] font-black uppercase tracking-wide mb-12 text-center text-[#1e3a8a]">
            JOIN IN SIMPLE STEPS
          </h2>
          <div className="space-y-0 relative pb-6 px-1">
            {/* Timeline Line Background */}
            <div className="absolute left-[1.95rem] top-4 bottom-12 w-[3px] rounded-full bg-slate-200"></div>
            
            {/* Dynamic Progress Fill - Solid Teal */}
            <div 
              className="absolute left-[1.95rem] top-4 w-[3px] rounded-full transition-all duration-150 ease-out" 
              style={{ 
                backgroundColor: COLORS.green, 
                height: `calc(${scrollProgress * 100}% - 32px)` 
              }}
            ></div>
            
            {joinSteps.map((s, i) => {
              const stepThreshold = i / (joinSteps.length - 1);
              // Calculate if the scroll has reached or passed this step
              const isActive = scrollProgress >= stepThreshold - 0.05;
              
              // Alternate colors for the active state
              const activeColor = i % 2 === 0 ? COLORS.orange : COLORS.green;
              
              return (
                <div 
                  key={i} 
                  className="flex gap-4 relative z-10 items-stretch pb-8 last:pb-0"
                >
                  {/* Step Number Badge */}
                  <div className="flex flex-col items-center w-12">
                    <div 
                      className={`w-9 h-9 rounded-full border-[2px] flex items-center justify-center shrink-0 font-black text-[13px] relative transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-10 ${
                        isActive 
                          ? 'scale-100 text-white border-transparent shadow-[0_4px_10px_rgba(0,0,0,0.1)]' 
                          : 'scale-90 text-slate-400 border-slate-300 bg-slate-50'
                      }`} 
                      style={{ 
                        backgroundColor: isActive ? activeColor : undefined,
                      }}
                    >
                      {s.step}
                    </div>
                  </div>
                  
                  {/* Step Minimal Content Card */}
                  <div 
                    className={`flex-1 p-4 rounded-2xl transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] origin-left ${
                      isActive 
                        ? 'opacity-100 translate-x-0 blur-none bg-white shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-slate-100' 
                        : 'opacity-40 translate-x-4 blur-[1px] bg-transparent border border-transparent'
                    }`}
                  >
                    <h4 className={`font-bold text-[14px] leading-tight mb-1.5 transition-colors duration-500 ${isActive ? 'text-slate-800' : 'text-slate-500'}`}>
                      {s.title}
                    </h4>
                    <p className="text-[11.5px] text-slate-500 font-medium leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CALL TO ACTION (SOLID TEAL COLOR) */}
        <section 
          className="px-6 py-5 text-center"
          style={{ backgroundColor: COLORS.green }} 
        >
          <h2 className="text-2xl font-black mb-3 text-white">Ready to Start Saving?</h2>
          <p className="text-white/90 text-xs font-medium mb-8 leading-relaxed max-w-[280px] mx-auto">
            Join our community and start working towards your financial goals today.
          </p>
          <button 
            onClick={() => navigate('/roles')}
            className="w-full py-5 rounded-xl font-black text-sm uppercase tracking-[0.2em] shadow-[0_9px_20px_rgba(0,0,0,0.15)] active:scale-95 hover:-translate-y-0 transition-all flex items-center justify-center gap-2 text-white"
            style={{ backgroundColor: COLORS.orange }}
          >
            Join CHITEASE <ArrowRight size={18} />
          </button>
        </section>

        {/* FOOTER */}
        <footer className="px-3 py-4 pb-8 text-center bg-white border-t border-slate-10 shrink-0">
          <div className="flex justify-center items-center mb-4 mt-2">
            <span className="font-black text-sm tracking-tighter" style={{ color: COLORS.orange }}>CHIT</span><span className="font-black text-sm tracking-tighter" style={{ color: COLORS.green }}>EASE</span>
          </div>
          <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">
            © 2026 <span style={{ color: COLORS.orange }}>CHIT</span><span style={{ color: COLORS.green }}>EASE</span>. All rights reserved.
          </p>
        </footer>

      </div>
    </div>
  );
};

export default Landing;
