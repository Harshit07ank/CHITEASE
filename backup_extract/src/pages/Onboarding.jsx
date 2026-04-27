import React, { useState } from 'react';
import { ShieldCheck, BarChart3, Users, Wallet, Banknote, Trophy, CheckCircle2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Onboarding = () => {
  const navigate = useNavigate();
  const onComplete = () => {
    navigate('/login');
  };

  const [currentStep, setCurrentStep] = useState(0);
  const [dragStart, setDragStart] = useState(null);
  const [dragEnd, setDragEnd] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showTermsWarning, setShowTermsWarning] = useState(false);
  const [showTermsOverlay, setShowTermsOverlay] = useState(false);
  const totalSteps = 5;

  // Swipe handlers
  const minSwipeDistance = 50;
  
  const getClientX = (e) => {
    return e.touches ? e.touches[0].clientX : e.clientX;
  };

  const handleDragStart = (e) => {
    setIsDragging(true);
    setDragEnd(null);
    setDragStart(getClientX(e));
  };

  const handleDragMove = (e) => {
    if (!isDragging) return;
    setDragEnd(getClientX(e));
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    if (!dragStart || !dragEnd) return;
    
    const distance = dragStart - dragEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
    }
    if (isRightSwipe && currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
    
    setDragStart(null);
    setDragEnd(null);
  };

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      console.log("Onboarding Complete");
    }
  };

  // Language Data
  const languages = [
    { name: 'English', greeting: 'Hello!' },
    { name: 'हिंदी', greeting: 'नमस्ते' },
    { name: 'తెలుగు', greeting: 'నమస్కారం' },
    { name: 'ಕನ್ನಡ', greeting: 'ನಮಸ್ಕಾರ' }
  ];

  const t = {
    'English': { welcomeMsg: 'Welcome To', pickMsg: 'Pick Your Language', changeMsg: 'Change anytime in settings' },
    'हिंदी': { welcomeMsg: 'में आपका स्वागत है', pickMsg: 'अपनी भाषा चुनें', changeMsg: 'सेटिंग्स में कभी भी बदलें' },
    'తెలుగు': { welcomeMsg: 'కు స్వాగతం', pickMsg: 'మీ భాషను ఎంచుకోండి', changeMsg: 'సెట్టింగ్స్‌లో ఎప్పుడైనా మార్చుకోండి' },
    'ಕನ್ನಡ': { welcomeMsg: 'ಗೆ ಸುಸ್ವಾಗತ', pickMsg: 'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆರಿಸಿ', changeMsg: 'ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ ಯಾವಾಗ ಬೇಕಾದರೂ ಬದಲಾಯಿಸಿ' }
  };

  return (
    <div 
      className="absolute inset-0 bg-white z-20 flex flex-col select-none cursor-grab active:cursor-grabbing overflow-hidden"
      onTouchStart={handleDragStart}
      onTouchMove={handleDragMove}
      onTouchEnd={handleDragEnd}
      onMouseDown={handleDragStart}
      onMouseMove={handleDragMove}
      onMouseUp={handleDragEnd}
      onMouseLeave={handleDragEnd}
    >
      <style>
        {`
          @keyframes namaste-cycle {
            0%, 15% { opacity: 0; transform: translateY(10px); }
            20%, 35% { opacity: 1; transform: translateY(0); }
            40%, 100% { opacity: 0; transform: translateY(-10px); }
          }
          .namaste-text {
            position: absolute;
            opacity: 0;
            animation: namaste-cycle 10s infinite;
          }
          
          @keyframes bop {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
          .animate-bop {
            display: inline-block;
            animation: bop 1.5s ease-in-out infinite;
          }

          .flow-arrow-right {
            position: relative; width: 24px; height: 2px; background-color: #F58220; margin: 0 8px;
          }
          .flow-arrow-right::after {
            content: ''; position: absolute; right: -2px; top: -4px;
            border-top: 5px solid transparent; border-bottom: 5px solid transparent; border-left: 7px solid #F58220;
          }
          
          .vertical-path {
            position: absolute; top: 0; left: 24px; bottom: 0; width: 2px; background-color: #e2e8f0; z-index: 0;
          }

          /* Hide Scrollbars for cleaner look on scrolling pages */
          .scrollbar-hide::-webkit-scrollbar { display: none; }
          .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        `}
      </style>

      {/* Slider Track */}
      <div 
        className="flex-1 flex transition-transform duration-500 ease-out min-h-0"
        style={{ transform: `translateX(-${currentStep * 100}%)` }}
      >
        {/* PAGE 1: Language Selection */}
        <div className="min-w-full h-full flex flex-col items-center justify-center px-6 text-center overflow-hidden">
          {/* HELLO ANIMATION */}
          <div className="h-20 w-full flex items-center justify-center relative mb-4 shrink-0">
            <span className="namaste-text text-5xl font-bold text-[#F58220]" style={{ animationDelay: '0s' }}>Hello!</span>
            <span className="namaste-text text-5xl font-bold text-[#F58220]" style={{ animationDelay: '2s' }}>नमस्ते</span>
            <span className="namaste-text text-5xl font-bold text-[#F58220]" style={{ animationDelay: '4s' }}>నమస్కారం</span>
            <span className="namaste-text text-5xl font-bold text-[#F58220]" style={{ animationDelay: '6s' }}>ನಮಸ್ಕಾರ</span>
            <span className="namaste-text text-5xl font-bold text-[#F58220]" style={{ animationDelay: '8s' }}>வணக்கம்</span>
          </div>

          <h1 className="text-3xl font-black text-slate-800 mb-1 shrink-0 flex items-center justify-center gap-2 flex-wrap">
            {selectedLanguage === 'English' && <span>Welcome To</span>}
            <div><span className="text-[#F58220]">Chit</span><span className="text-[#008f72]">Ease</span></div>
            {selectedLanguage !== 'English' && <span>{t[selectedLanguage]?.welcomeMsg}</span>}
          </h1>
          <h2 className="text-xl font-bold text-slate-700 mt-4 shrink-0">{t[selectedLanguage]?.pickMsg}</h2>
          <p className="text-sm text-slate-400 mb-6 shrink-0">{t[selectedLanguage]?.changeMsg}</p>

          <div className="grid grid-cols-2 gap-4 w-full max-w-sm shrink-0">
            {languages.map((lang) => (
              <button
                key={lang.name}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedLanguage(lang.name);
                }}
                className={`flex flex-col items-center justify-center py-5 px-2 rounded-2xl border-2 transition-all duration-200 ${
                  selectedLanguage === lang.name 
                    ? 'border-[#F58220] bg-[#F58220] shadow-lg shadow-orange-200 transform scale-[1.02]' 
                    : 'border-slate-100 bg-white shadow-sm hover:border-slate-200 hover:shadow-md'
                }`}
              >
                <span className={`text-sm font-semibold mb-1 ${
                  selectedLanguage === lang.name ? 'text-white/80' : 'text-slate-500'
                }`}>
                  {lang.greeting}
                </span>
                <span className={`text-xl font-black tracking-wide ${
                  selectedLanguage === lang.name ? 'text-white' : 'text-slate-800'
                }`}>
                  {lang.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* PAGE 2: Save & Borrow Easily */}
        <div className="min-w-full h-full flex flex-col items-center justify-center px-6 text-center overflow-hidden">
          <h1 className="text-3xl font-black text-slate-800 mb-1 leading-tight shrink-0 mt-2">
            Save & <span className="text-[#F58220]">Borrow</span>
          </h1>
          <p className="text-sm text-slate-500 font-medium mb-8 shrink-0">Pocket-friendly chit funds for everyone</p>
          
          <div className="flex-grow flex items-center justify-center w-full shrink-0">
            <div className="relative w-full max-w-[260px]">
              {/* Main Card */}
              <div className="bg-white border border-slate-100 rounded-[2.5rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] p-6 relative z-10 flex flex-col items-center h-[420px] justify-between">
                <div className="text-3xl font-black flex gap-1 mt-10 tracking-tight">
                  <span className="animate-bop text-[#F58220]" style={{ animationDelay: '0.1s' }}>C</span>
                  <span className="animate-bop text-[#F58220]" style={{ animationDelay: '0.2s' }}>h</span>
                  <span className="animate-bop text-[#F58220]" style={{ animationDelay: '0.3s' }}>i</span>
                  <span className="animate-bop text-[#F58220]" style={{ animationDelay: '0.4s' }}>t</span>
                  <span className="animate-bop text-[#008f72]" style={{ animationDelay: '0.5s' }}>E</span>
                  <span className="animate-bop text-[#008f72]" style={{ animationDelay: '0.6s' }}>a</span>
                  <span className="animate-bop text-[#008f72]" style={{ animationDelay: '0.7s' }}>s</span>
                  <span className="animate-bop text-[#008f72]" style={{ animationDelay: '0.8s' }}>e</span>
                </div>
                
                <div className="w-full space-y-5">
                  <div className="w-full bg-teal-50 h-20 rounded-2xl p-4 flex flex-col justify-center border border-teal-100/50">
                    <div className="flex justify-between text-[10px] font-bold text-[#008f72] uppercase mb-2">
                      <span>Cycle Progress</span>
                      <span>Month 4/20</span>
                    </div>
                    <div className="w-full h-2 bg-teal-100 rounded-full overflow-hidden">
                      <div className="w-1/4 h-full bg-[#00dfbd] rounded-full"></div>
                    </div>
                  </div>
                  <button className="w-full bg-[#F58220] hover:bg-orange-600 text-white font-bold py-4 rounded-xl text-xs uppercase tracking-widest shadow-md transition-colors">
                    Join Group
                  </button>
                </div>
              </div>

              {/* Floating Badges */}
              <div className="absolute -left-6 top-2 bg-white p-3 rounded-2xl shadow-lg border border-slate-50 z-20 animate-[bounce_3s_ease-in-out_infinite]">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Dividends</p>
                <p className="text-base font-black text-[#008f72]">₹ 500.00</p>
              </div>
              
              <div className="absolute -right-6 bottom-36 bg-white p-3 rounded-2xl shadow-lg border border-slate-50 z-20 animate-[bounce_3.5s_ease-in-out_infinite]">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Return</p>
                <p className="text-base font-black text-[#F58220]">10.5% 📈</p>
              </div>
            </div>
          </div>
        </div>

        {/* PAGE 3: Trust & Safety */}
        <div className="min-w-full h-full flex flex-col items-center justify-center px-6 text-center overflow-hidden">
          <h1 className="text-3xl font-black text-slate-800 mb-1 leading-tight shrink-0">
            Designed for <br/><span className="text-[#008f72]">Trust & Safety</span>
          </h1>
          <p className="text-sm text-slate-500 font-medium mb-6 shrink-0">Verified, Secure, and Transparent</p>

          <div className="w-full bg-gradient-to-br from-teal-50 to-white border border-teal-100 rounded-[2rem] p-5 shadow-sm flex flex-col shrink-0 h-[380px]">
            
            <div className="border-b border-teal-100/60 pb-4 mb-2">
              <p className="text-[10px] text-[#F58220] uppercase font-black tracking-widest mb-1">Registered Authority</p>
              <p className="text-xl font-black text-slate-800">Chit Fund Act, 1982</p>
              <div className="inline-block mt-2 border border-[#00dfbd] bg-white text-[#008f72] px-3 py-1 rounded-lg text-[10px] font-mono font-bold uppercase shadow-sm">
                REG NO: CHIT/TS/2024
              </div>
            </div>

            <div className="flex flex-col gap-1 flex-grow justify-center text-left">
              {/* Interactive Item 1 */}
              <div className="group relative flex items-center p-3.5 rounded-2xl hover:bg-white active:scale-[0.97] transition-all duration-300 cursor-pointer border border-transparent hover:border-orange-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-50/0 to-orange-50/0 group-hover:from-orange-50/60 transition-colors duration-300"></div>
                <div className="relative border-l-4 border-transparent group-hover:border-[#F58220] pl-4 transition-all">
                  <p className="font-black text-slate-800 text-sm tracking-tight group-hover:text-[#F58220] transition-colors">KYC Verified Foremen</p>
                  <p className="text-[11px] text-slate-500 font-medium leading-snug mt-1">Strict managerial background checks & legal audits</p>
                </div>
              </div>
              
              {/* Interactive Item 2 */}
              <div className="group relative flex items-center p-3.5 rounded-2xl hover:bg-white active:scale-[0.97] transition-all duration-300 cursor-pointer border border-transparent hover:border-teal-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-teal-50/0 to-teal-50/0 group-hover:from-teal-50/60 transition-colors duration-300"></div>
                <div className="relative border-l-4 border-transparent group-hover:border-[#008f72] pl-4 transition-all">
                  <p className="font-black text-slate-800 text-sm tracking-tight group-hover:text-[#008f72] transition-colors">Recorded Auctions</p>
                  <p className="text-[11px] text-slate-500 font-medium leading-snug mt-1">Digitally logged, tamper-proof, and auditable bids</p>
                </div>
              </div>

              {/* Interactive Item 3 */}
              <div className="group relative flex items-center p-3.5 rounded-2xl hover:bg-white active:scale-[0.97] transition-all duration-300 cursor-pointer border border-transparent hover:border-[#00dfbd]/30 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[#00dfbd]/0 to-[#00dfbd]/0 group-hover:from-[#00dfbd]/10 transition-colors duration-300"></div>
                <div className="relative border-l-4 border-transparent group-hover:border-[#008f72] pl-4 transition-all">
                  <p className="font-black text-slate-800 text-sm tracking-tight group-hover:text-[#008f72] transition-colors">Transparent History</p>
                  <p className="text-[11px] text-slate-500 font-medium leading-snug mt-1">Access full ledger and bidding history anytime</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PAGE 4: How It Works Flow */}
        <div className="min-w-full h-full flex flex-col items-center justify-center px-6 text-center overflow-hidden">
          <h1 className="text-3xl font-black text-slate-800 mb-1 leading-tight shrink-0 mt-2">
            How It <span className="text-[#F58220]">Works</span>
          </h1>
          <p className="text-sm text-slate-500 font-medium mb-6 shrink-0">Group savings with monthly auction cycles</p>

          <div className="w-full flex flex-col justify-start shrink-0">
            {/* Horizontal Flow */}
            <div className="flex items-center justify-between w-full mb-6">
              <div className="bg-white border border-slate-100 p-2 rounded-2xl shadow-sm w-[30%] flex flex-col items-center justify-center h-20">
                <Users size={16} className="text-[#008f72] mb-1"/>
                <p className="text-[9px] font-black text-slate-400 uppercase">Members</p>
                <p className="text-base font-black text-slate-800">100</p>
              </div>
              <div className="flow-arrow-right"></div>
              
              <div className="bg-white border border-slate-100 p-2 rounded-2xl shadow-sm w-[30%] flex flex-col items-center justify-center h-20">
                <Wallet size={16} className="text-[#F58220] mb-1"/>
                <p className="text-[9px] font-black text-slate-400 uppercase">Per Month</p>
                <p className="text-base font-black text-slate-800">₹5K</p>
              </div>
              <div className="flow-arrow-right"></div>
              
              <div className="bg-teal-50 border border-teal-100 p-2 rounded-2xl shadow-sm w-[30%] flex flex-col items-center justify-center h-20">
                <Banknote size={16} className="text-[#008f72] mb-1"/>
                <p className="text-[9px] font-black text-[#008f72] uppercase">Total Pot</p>
                <p className="text-base font-black text-[#008f72]">₹5L</p>
              </div>
            </div>

            {/* Vertical Flow */}
            <div className="relative w-full text-left pl-14 pb-2">
              <div className="vertical-path"></div>
              
              <div className="relative z-10 bg-white border border-slate-100 p-4 rounded-2xl shadow-sm mb-4 flex justify-between items-center">
                <div className="absolute -left-12 w-6 h-6 bg-[#F58220] rounded-full border-4 border-white shadow-sm"></div>
                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">Live Auction</p>
                  <p className="text-sm font-bold text-slate-800">1st Member Bids ₹50,000</p>
                </div>
                <div className="bg-orange-50 text-[#F58220] px-2 py-1 rounded text-[10px] font-black uppercase">
                  Month 01
                </div>
              </div>

              <div className="relative z-10 bg-[#008f72] p-4 rounded-2xl shadow-lg border border-[#008f72] overflow-hidden">
                <div className="absolute -left-12 w-6 h-6 bg-[#00dfbd] rounded-full border-4 border-white shadow-sm"></div>
                <Trophy size={50} className="absolute -right-2 -bottom-2 text-white opacity-10" strokeWidth={1} />
                
                <p className="text-[10px] font-black text-[#00dfbd] uppercase tracking-widest mb-1">Winner Declared</p>
                <p className="font-black text-white text-base mb-2">Highest Bidder Wins</p>
                <div className="bg-black/20 rounded-xl p-2.5 inline-block border border-white/10">
                  <p className="text-[9px] text-white/70 uppercase font-bold mb-0.5">Take Home Prize</p>
                  <p className="text-lg text-white font-black">₹ 4,50,000</p>
                </div>
              </div>
            </div>

            <div className="mt-3 bg-slate-50 border border-slate-100 rounded-xl p-3 text-center mb-4">
               <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                 The ₹50k bid is shared as <span className="text-[#F58220]">Dividends</span> to all members
               </p>
            </div>
          </div>
        </div>

        {/* PAGE 5: Ready / Final CTA */}
        <div className="min-w-full h-full flex flex-col items-center justify-center px-6 bg-gradient-to-b from-white to-orange-50/30 overflow-hidden">
          
          <div className="flex-grow flex flex-col justify-center items-center w-full shrink-0">
            <div className="relative w-28 h-28 flex items-center justify-center mb-4 mt-2">
              <svg viewBox="0 0 400 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="staticDiamond" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F58220" />
                    <stop offset="100%" stopColor="#FFB366" />
                  </linearGradient>
                </defs>
                <g transform="translate(200, 200)">
                  {[
                    { count: 30, radius: 155, size: 22, offset: 0 },
                    { count: 24, radius: 128, size: 18, offset: 7 },
                    { count: 18, radius: 102, size: 14, offset: 12 }
                  ].map((ring, ringIdx) => (
                    <g key={ringIdx}>
                      {Array.from({ length: ring.count }).map((_, i) => {
                        const angle = (i * 360) / ring.count + ring.offset;
                        const normalizedAngle = ((angle % 360) + 360) % 360;
                        if (normalizedAngle < 35 || normalizedAngle > 325) return null;
                        const x = Math.cos((angle * Math.PI) / 180) * ring.radius;
                        const y = Math.sin((angle * Math.PI) / 180) * ring.radius;
                        return (
                          <path
                            key={i}
                            d={`M 0,-${ring.size} L ${ring.size/2.2},0 L 0,${ring.size} L -${ring.size/2.2},0 Z`}
                            fill="url(#staticDiamond)"
                            style={{ transform: `translate(${x}px, ${y}px) rotate(${angle + 90}deg)` }}
                          />
                        );
                      })}
                    </g>
                  ))}
                  <g>
                    <text x="140" y="0" textAnchor="end" dominantBaseline="central" style={{ fontFamily: 'system-ui, -apple-system, sans-serif', letterSpacing: '-1.5px', fontWeight: '900', fontSize: '48px' }}>
                      <tspan fill="#F58220">CHIT</tspan>
                      <tspan fill="#008f72">EASE</tspan>
                    </text>
                  </g>
                </g>
              </svg>
            </div>
            
            <h1 className="text-3xl font-bold text-[#008f72] mb-1">Welcome to <span className="text-[#F58220]">Chit</span><span className="text-[#008f72]">Ease</span></h1>
            <p className="text-[#008f72] text-[10px] font-black uppercase tracking-widest mb-3">Professional Digital Chit Management</p>
            <p className="text-slate-500 text-[11px] mb-6 max-w-[300px] leading-relaxed">
              Regular contributions, competitive auctions, and instant liquidity — all managed through a transparent digital ledger.
            </p>

            <div className="w-full grid grid-cols-2 gap-2 px-2 mb-6">
              <div className="flex flex-col items-center gap-1.5 bg-teal-50/50 p-3 rounded-2xl border border-teal-100/50 text-center">
                <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center shadow-sm text-[#008f72]">
                  <ShieldCheck size={16} />
                </div>
                <p className="text-[10px] font-bold text-[#008f72] uppercase tracking-tighter">Secure Framework</p>
                <p className="text-[9px] text-slate-500 leading-tight">Trackable digital transactions</p>
              </div>
              <div className="flex flex-col items-center gap-1.5 bg-teal-50/50 p-3 rounded-2xl border border-teal-100/50 text-center">
                <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center shadow-sm text-[#008f72]">
                  <Users size={16} />
                </div>
                <p className="text-[10px] font-bold text-[#008f72] uppercase tracking-tighter">Collaborative Saving</p>
                <p className="text-[9px] text-slate-500 leading-tight">Group-based participation</p>
              </div>
              <div className="col-span-2 flex flex-row items-center justify-center gap-3 bg-teal-50/50 p-2.5 rounded-2xl border border-teal-100/50">
                <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm text-[#008f72]">
                  <BarChart3 size={16} />
                </div>
                <p className="text-[10px] font-bold text-[#008f72] uppercase tracking-tighter">Transparent Digital Auctions</p>
              </div>
            </div>
          </div>

          <div className="w-full mt-2 shrink-0 mb-8">
            <div 
              className="flex items-center justify-center mb-4 cursor-pointer group"
              onClick={() => {
                setTermsAccepted(!termsAccepted);
                setShowTermsWarning(false);
              }}
            >
              <div className={`h-5 w-5 rounded flex items-center justify-center border transition-colors ${termsAccepted ? 'bg-[#F58220] border-[#F58220]' : 'border-slate-300'}`}>
                 {termsAccepted && <CheckCircle2 size={14} className="text-white" />}
              </div>
              <label className="ml-3 text-xs text-slate-500 cursor-pointer pointer-events-none">
                I agree to the <span onClick={(e) => { e.stopPropagation(); setShowTermsOverlay(true); }} className="text-[#F58220] font-bold underline pointer-events-auto">Terms & Policy</span>
              </label>
            </div>
            
            {showTermsWarning && (
              <p className="text-red-500 text-[10px] mb-2 font-bold animate-pulse">Please agree to the Terms & Policy to proceed</p>
            )}

            <button 
              onClick={(e) => {
                 e.stopPropagation();
                 if(!termsAccepted) {
                   setShowTermsWarning(true);
                 } else {
                   onComplete();
                 }
              }}
              className="w-full text-center bg-[#F58220] hover:bg-orange-600 text-white py-3.5 rounded-2xl text-[15px] font-bold transition-all shadow-lg uppercase tracking-widest mb-2 active:scale-[0.98]"
            >
              Start Your First Chit
            </button>
            <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">Takes less than 1 minute</p>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="shrink-0 flex flex-col items-center justify-end pb-6 pt-2 px-6 relative z-30">
        {/* Pagination Dots */}
        <div className="flex space-x-2 mb-4 mt-2">
          {[...Array(totalSteps)].map((_, index) => (
            <div 
              key={index} 
              className={`h-2 rounded-full transition-all duration-300 ${
                currentStep === index ? 'w-8 bg-[#F58220]' : 'w-2 bg-slate-200'
              }`}
            />
          ))}
        </div>

        {/* Action Button */}
        {currentStep < totalSteps - 1 && (
          <button 
            onClick={handleNext}
            className="w-full max-w-[300px] bg-[#F58220] hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-orange-200 transition-colors duration-200"
          >
            {currentStep === 0 ? "Select & Continue" : "Next"}
          </button>
        )}
      </div>

      {/* TERMS & POLICY OVERLAY */}
      {showTermsOverlay && (
        <div className="absolute inset-0 z-50 bg-white flex flex-col animate-[slideUp_0.3s_ease-out]">
          <style>
            {`
              @keyframes slideUp {
                from { transform: translateY(100%); }
                to { transform: translateY(0); }
              }
            `}
          </style>
          
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-white shrink-0">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest mb-1"><span className="text-[#F58220]">Chit</span><span className="text-[#008f72]">Ease</span></p>
              <h2 className="text-xl font-bold text-slate-800">Terms & Policy</h2>
            </div>
            <button 
              onClick={() => setShowTermsOverlay(false)}
              className="p-2 bg-slate-50 rounded-full text-slate-500 hover:bg-slate-100 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide text-left">
            <div>
              <h3 className="text-sm font-bold text-[#008f72] uppercase tracking-wider mb-2">1. Introduction</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                ChitEase is a student-developed digital platform designed to demonstrate the management of chit fund systems in a structured and transparent manner.
              </p>
              <p className="text-[10px] font-bold text-orange-600 bg-orange-50 border border-orange-100 p-2 rounded-lg mt-2 uppercase">
                This application is created for educational and demonstration purposes only and does not involve real financial transactions or legally binding financial agreements.
              </p>
            </div>
            
            <div>
              <h3 className="text-sm font-bold text-[#008f72] uppercase tracking-wider mb-2">2. User Eligibility</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Users of this application are expected to provide accurate and valid information during registration. This platform is intended for learning and demonstration purposes, and users should not treat it as a real financial service.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#008f72] uppercase tracking-wider mb-2">3. Nature of Service</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                ChitEase simulates the functioning of chit fund systems, including group contributions, auction processes, and dividend distribution. All data and financial values shown within the application are for demonstration purposes only.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#008f72] uppercase tracking-wider mb-2">4. No Financial Liability</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                ChitEase does not handle, store, or process real money. The developers of this application are not responsible for any financial decisions made based on the information or simulations provided within the platform.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#008f72] uppercase tracking-wider mb-2">5. Data & Privacy</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                User data collected within the application is limited to basic information required for demonstration purposes. This data is not shared with third parties and is used only within the scope of the application.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#008f72] uppercase tracking-wider mb-2">6. System Transparency</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                The platform is designed to demonstrate transparent auction processes, contribution tracking, and member participation within a chit fund system.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#008f72] uppercase tracking-wider mb-2">7. Limitations</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                This application is not a registered financial service and does not comply with real-world regulatory requirements for operating chit funds.
              </p>
            </div>

            <div className="pb-4">
              <h3 className="text-sm font-bold text-[#008f72] uppercase tracking-wider mb-2">8. Modifications</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                The developers reserve the right to modify, update, or discontinue features of the application at any time as part of ongoing development and improvement.
              </p>
            </div>
          </div>

          {/* Sticky Footer Button */}
          <div className="p-6 bg-white border-t border-slate-100 shrink-0">
            <button 
              onClick={() => {
                setTermsAccepted(true);
                setShowTermsWarning(false);
                setShowTermsOverlay(false);
              }}
              className="w-full bg-[#008f72] hover:bg-teal-700 text-white font-bold py-4 rounded-xl text-sm uppercase tracking-widest shadow-lg transition-all"
            >
              Read and Accept
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Onboarding;
