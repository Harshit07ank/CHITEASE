import React, { useState, useEffect, useRef } from 'react';
import { 
  Bell, X, Sparkles, CheckCircle2, ShieldAlert, TrendingDown, 
  BarChart3, AlertTriangle, Receipt, Send, ChevronDown, Eye, 
  Activity, Bot, Zap, Check, Info, TrendingUp, HelpCircle, 
  ShieldCheck, Sun, GitMerge, Star, ArrowUpRight, Trophy, Gavel
} from 'lucide-react';

const TrustScoreRing = ({ score }) => {
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  
  let color = "#ef4444"; 
  let label = "Risky";
  if (score >= 80) { color = "#10b981"; label = "Reliable"; }
  else if (score >= 60) { color = "#f59e0b"; label = "Stable"; }

  return (
    <div className="relative flex flex-col items-center">
      <svg className="w-14 h-14 transform -rotate-90">
        <circle cx="28" cy="28" r={radius} stroke="#f1f5f9" strokeWidth="4.5" fill="transparent" />
        <circle 
          cx="28" cy="28" r={radius} stroke={color} strokeWidth="4.5" fill="transparent" 
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute top-[28px] left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
        <span className="text-sm font-black text-slate-800 leading-none">{score}</span>
      </div>
      <span className="text-[9px] font-black uppercase tracking-widest mt-1" style={{ color }}>{label}</span>
    </div>
  );
};

export const AIChatbotModule = ({ role = 'foreman' }) => {
  const [activeAITabIndex, setActiveAITabIndex] = useState(1);
  const [toastMsg, setToastMsg] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [infoModalCard, setInfoModalCard] = useState(null);
  
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { id: 1, role: 'ai', text: role === 'member' ? "Welcome back! Your Trust Score increased by 2 points this month. How can I help you optimize your chit returns today?" : "Hello Foreman! I am your operational AI assistant. I am actively monitoring your groups, member risk profiles, and collection targets. How can I assist you today?" }
  ]);
  const [isThinking, setIsThinking] = useState(false);
  const chatContainerRef = useRef(null);

  const [insights, setInsights] = useState([
    { id: 0, span: 2, isDark: true, category: 'FOREMAN BRIEFING', title: 'Hello Ramesh,', desc: "Here's your summary.\nYou have 5 pending payments and 1 auction scheduled today.", risk: 'UPDATE', icon: Sun, theme: { bg: 'bg-gradient-to-r from-orange-500 to-[#F58220]', border: 'border-orange-400', text: 'text-white', badge: 'bg-white/20', btn: 'bg-white text-orange-600' }, actions: ['View Schedule'] },
    { id: 1, span: 1, category: 'RISK DETECTION', title: 'Potential Default', desc: '1 member flagged.\nSunita Devi (Group A)\n2 late payments in 3 months.', risk: 'HIGH RISK', icon: AlertTriangle, theme: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-600', badge: 'bg-rose-500', btn: 'bg-rose-100 text-rose-700' }, actions: ['View Profile', 'Reminder'] },
    { id: 2, span: 1, category: 'PAYMENTS REPORT', title: '5 Members Pending', desc: 'Group A: 2 (₹10,000)\nGroup B: 2 (₹10,000)\nGroup C: 1 (₹2,500)', risk: 'ACTION', icon: Receipt, theme: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-600', badge: 'bg-blue-500', btn: 'bg-blue-100 text-blue-700' }, actions: ['Go to Payments'] },
    { id: 3, span: 2, category: 'FRAUD / ANOMALY', title: 'Suspicious Payment', desc: 'Member M-07 shows unusual payment pattern.\nMissed last 2 months suddenly.', risk: 'HIGH RISK', icon: ShieldAlert, theme: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-600', badge: 'bg-rose-500', btn: 'bg-rose-100 text-rose-700' }, actions: ['Verify Now', 'Flag'] },
    { id: 4, span: 2, category: 'COLLECTION RISK', title: '20% Shortfall', desc: 'Expected: ₹1,00,000\nCollected: ₹80,000.', risk: 'WARNING', icon: TrendingDown, theme: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-600', badge: 'bg-amber-500', btn: 'bg-amber-100 text-amber-700' }, actions: ['Dismiss'] }
  ]);

  const aiTabs = [
    { id: 'Info', index: 0 },
    { id: 'Insights', index: 1 },
    { id: 'Chat', index: 2 }
  ];

  const quickActions = role === 'member' ? ['Next auction?', 'My trust score?', 'Increase returns?'] : ['Who is risky?', 'Expected collection?', 'Auction prediction?'];

  const infoCards = [
    { 
      id: 'health', title: 'Chit Health', subtitle: 'Overall Stability', icon: CheckCircle2, theme: { bg: 'bg-emerald-50', icon: 'text-emerald-500', gradient: 'from-emerald-500 to-green-500' }, 
      content: (
        <div className="flex flex-col items-center justify-center py-2 text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4 shadow-inner border border-emerald-200">
                <Activity className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="font-black text-xl text-slate-800 mb-2">Metrics Overview</h3>
            <p className="text-[13px] font-medium text-slate-600 leading-relaxed px-2 mb-6">System health evaluates group stability by combining key metrics. A healthy chit fund ensures maximum dividends for investors and smooth, uninterrupted payouts.</p>
            
            <div className="w-full bg-slate-50 rounded-xl p-4 border border-slate-200 text-left shadow-sm">
                <h4 className="font-black text-[11px] uppercase tracking-widest text-slate-500 mb-3 border-b border-slate-200 pb-2">Key Health Indicators</h4>
                <ul className="text-[12px] font-bold text-slate-700 space-y-3">
                    <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> 
                        <span><span className="text-emerald-600 font-black">High Recovery:</span> Over 90% of members pay on time.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> 
                        <span><span className="text-emerald-600 font-black">Active Auctions:</span> High participation rates in monthly bidding.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" /> 
                        <span><span className="text-emerald-600 font-black">Zero Defaults:</span> No accounts flagged for critical arrears.</span>
                    </li>
                </ul>
            </div>
        </div>
      )
    },
    { 
      id: 'risk', title: 'Fraud Alerts', subtitle: 'Security Monitor', icon: ShieldAlert, theme: { bg: 'bg-rose-50', icon: 'text-rose-500', gradient: 'from-rose-500 to-red-400' }, 
      content: (
        <div className="flex flex-col items-center justify-center py-2 text-center">
            <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mb-4 shadow-inner border border-rose-200">
                <ShieldAlert className="w-8 h-8 text-rose-600" />
            </div>
            <h3 className="font-black text-xl text-slate-800 mb-2">Risk Detection Engine</h3>
            <p className="text-[13px] font-medium text-slate-600 leading-relaxed px-2 mb-6">Our AI engine continuously monitors payment patterns to protect the group's capital. When suspicious behavior is detected, immediate High Risk Alerts are triggered.</p>
            
            <div className="w-full bg-slate-50 rounded-xl p-4 border border-slate-200 text-left shadow-sm">
                <h4 className="font-black text-[11px] uppercase tracking-widest text-slate-500 mb-3 border-b border-slate-200 pb-2">What Triggers an Alert?</h4>
                <ul className="text-[12px] font-bold text-slate-700 space-y-3">
                    <li className="flex items-start gap-2.5">
                        <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" /> 
                        <span><span className="text-rose-600 font-black">Pattern Break:</span> A consistently prompt member suddenly misses consecutive cycles.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                        <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" /> 
                        <span><span className="text-rose-600 font-black">Unverified Receipts:</span> Uploaded payment proofs that fail automated verification.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                        <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" /> 
                        <span><span className="text-rose-600 font-black">Post-Win Defaults:</span> Members delaying payments immediately after winning a bid.</span>
                    </li>
                </ul>
            </div>
        </div>
      )
    },
    { 
      id: 'collection', title: 'Collections', subtitle: 'Fund Efficiency', icon: TrendingDown, theme: { bg: 'bg-amber-50', icon: 'text-amber-500', gradient: 'from-amber-400 to-yellow-500' }, 
      content: (
        <div className="flex flex-col items-center justify-center py-2 text-center">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-4 shadow-inner border border-amber-200">
                <TrendingDown className="w-8 h-8 text-amber-600" />
            </div>
            <h3 className="font-black text-xl text-slate-800 mb-2">Collection Warnings</h3>
            <p className="text-[13px] font-medium text-slate-600 leading-relaxed px-2 mb-6">Collection warnings notify you the moment actual collected amounts fall below expected target thresholds, ensuring you never face a capital shortfall on auction day.</p>
            
            <div className="w-full bg-slate-50 rounded-xl p-4 border border-slate-200 text-left shadow-sm">
                <h4 className="font-black text-[11px] uppercase tracking-widest text-slate-500 mb-3 border-b border-slate-200 pb-2">Impact of Shortfalls</h4>
                <ul className="text-[12px] font-bold text-slate-700 space-y-3">
                    <li className="flex items-start gap-2.5">
                        <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /> 
                        <span><span className="text-amber-600 font-black">Liquidity Crisis:</span> Insufficient funds to pay the auction winner.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                        <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /> 
                        <span><span className="text-amber-600 font-black">Delayed Payouts:</span> Causes trust issues among the investing members.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                        <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /> 
                        <span><span className="text-amber-600 font-black">Action Required:</span> Foreman must deploy reserve capital or heavily pursue late payers.</span>
                    </li>
                </ul>
            </div>
        </div>
      )
    },
    { 
      id: 'forecast', title: 'Forecasts', subtitle: 'Foreman Profit', icon: BarChart3, theme: { bg: 'bg-blue-50', icon: 'text-blue-500', gradient: 'from-blue-500 to-cyan-500' }, 
      content: (
        <div className="flex flex-col items-center justify-center py-2 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 shadow-inner border border-blue-200">
                <BarChart3 className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="font-black text-xl text-slate-800 mb-2">Profit Forecasts</h3>
            <p className="text-[13px] font-medium text-slate-600 leading-relaxed px-2 mb-6">This predictive tool calculates your expected foreman commission generated per cycle, providing a real-time snapshot of your operational profitability.</p>
            
            <div className="w-full bg-slate-50 rounded-xl p-4 border border-slate-200 text-left shadow-sm">
                <h4 className="font-black text-[11px] uppercase tracking-widest text-slate-500 mb-3 border-b border-slate-200 pb-2">Profitability Drivers</h4>
                <ul className="text-[12px] font-bold text-slate-700 space-y-3">
                    <li className="flex items-start gap-2.5">
                        <TrendingUp className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" /> 
                        <span><span className="text-blue-600 font-black">Fixed Commissions:</span> Standard 5% deduction from the total pool.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                        <TrendingUp className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" /> 
                        <span><span className="text-blue-600 font-black">Default Risks:</span> Automatically subtracts estimated losses from flagged high-risk members.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                        <TrendingUp className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" /> 
                        <span><span className="text-blue-600 font-black">Auction Variations:</span> Adjusts predictions based on historical bidding competitiveness.</span>
                    </li>
                </ul>
            </div>
        </div>
      )
    }
  ];

  useEffect(() => {
    if (toastMsg) {
      setShowToast(true);
      const timer = setTimeout(() => {
        setShowToast(false);
        setTimeout(() => setToastMsg(''), 300); // clear after fade out
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMsg]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatMessages, isThinking]);

  const handleDismissInsight = (id) => {
    setInsights(prev => prev.filter(i => i.id !== id));
  };

  const handleInsightAction = (id, actionName) => {
    setToastMsg(`Action: ${actionName}`);
    handleDismissInsight(id);
  };

  const handleSendMessage = (overrideText = null) => {
    const text = overrideText !== null ? overrideText : chatInput;
    if (!text.trim()) return;

    setChatMessages(prev => [...prev, { id: Date.now(), role: 'user', text }]);
    setChatInput("");
    setIsThinking(true);

    setTimeout(() => {
      let aiResponse = role === 'member' ? "Based on your high Trust Score (78), I recommend waiting for Cycle 8 to bid. You'll likely see a 12% higher ROI compared to current bidding trends." : "I have analyzed your request based on current market trends and your investment profile. Everything looks stable.";
      const lowerText = text.toLowerCase();
      
      if (lowerText.includes("risky")) {
          aiResponse = "Currently, members M-02 and M-05 show delayed payment patterns and are marked as high risk.";
      } else if (lowerText.includes("collection")) {
          aiResponse = "Expected collection for this cycle is ₹1,45,000, assuming 90% efficiency.";
      } else if (lowerText.includes("auction")) {
          aiResponse = "Next auction prediction: High competition expected. Recommended bid: ₹25,000 to secure it early.";
      }

      setChatMessages(prev => [...prev, { id: Date.now(), role: 'ai', text: aiResponse }]);
      setIsThinking(false);
    }, 1500);
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-slate-50 animate-fluid z-20 overflow-hidden w-full h-full rounded-[32px]">
      
      {/* Toast */}
      <div className={`absolute top-10 left-1/2 -translate-x-1/2 z-50 bg-slate-800 text-white px-4 py-2.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-2 transition-all duration-300 w-max max-w-[90%] pointer-events-none ${showToast ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
          <Bell className="w-[14px] h-[14px] text-[#00dfbd] shrink-0" />
          <span className="truncate">{toastMsg}</span>
      </div>

      {/* Info Modal */}
      {infoModalCard && (
        <div className="absolute inset-0 z-[70] bg-white flex flex-col animate-fluid overflow-hidden">
            <div className="px-6 py-5 flex justify-between items-center bg-white z-10 border-b border-slate-100 shadow-sm">
                <h2 className="font-black text-slate-800 text-lg">Knowledge Base</h2>
                <button onClick={() => setInfoModalCard(null)} className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center hover:bg-slate-200 active:scale-90 transition-all">
                    <X className="w-[18px] h-[18px]" />
                </button>
            </div>
            <div className="flex-1 overflow-y-auto pb-20 scrollbar-hide">
                <div className={`w-full py-12 flex flex-col items-center justify-center bg-gradient-to-br ${infoModalCard.theme.gradient} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-white/20" style={{ mixBlendMode: 'overlay' }}></div>
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm relative z-10 shadow-xl border border-white/30 mb-3">
                        <infoModalCard.icon className="w-[40px] h-[40px] text-white" strokeWidth={1.5} />
                    </div>
                    <h1 className="text-2xl font-black text-white relative z-10 drop-shadow-md px-4 text-center">{infoModalCard.title}</h1>
                </div>
                <div className="px-6 py-8">
                    <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 border-b border-slate-100 pb-2">{infoModalCard.subtitle}</h2>
                    <div className="text-slate-600 font-medium leading-relaxed text-[13px]">
                        {infoModalCard.content}
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* Pages Container */}
      <div className="flex-1 w-full relative z-10 overflow-hidden bg-slate-50 rounded-[32px]">
        
        {/* PAGE 0: INFO */}
        <div className={`absolute inset-0 w-full h-full flex flex-col px-5 pt-8 pb-[180px] overflow-y-auto bg-gradient-to-b from-white to-slate-50 scrollbar-hide space-y-5 transition-opacity duration-300 z-10 ${activeAITabIndex === 0 ? 'opacity-100 pointer-events-auto z-20' : 'opacity-0 pointer-events-none'}`}>
            <h2 className="text-slate-800 font-black text-xl mb-1 tracking-tight px-1 shrink-0">{role === 'member' ? 'Member Playbook' : 'Foreman Playbook'}</h2>
            
            {/* SECTION 1 */}
            <div className={`bg-white rounded-xl p-4 shadow-sm border-t-4 ${role === 'member' ? 'border-[#0D9488]' : 'border-[#F58220]'} relative overflow-hidden shrink-0 mt-2`}>
                <h2 className="text-lg font-bold text-gray-800 relative z-10 tracking-tight">What is ChitEase?</h2>
                <p className="text-[13px] text-gray-600 mt-2 relative z-10 leading-relaxed">ChitEase is a smart digital platform that helps you join, manage, and participate in chit funds securely and transparently. It replaces traditional manual systems with a fully digital, trackable, and AI-assisted experience.</p>
                <div className="grid grid-cols-2 gap-2 mt-4 relative z-10">
                    <div className="flex items-center text-[11px] font-bold text-gray-700"><CheckCircle2 className={`w-4 h-4 mr-1.5 shrink-0 ${role === 'member' ? 'text-[#0D9488]' : 'text-[#F58220]'}`} /> Fully digital</div>
                    <div className="flex items-center text-[11px] font-bold text-gray-700"><ShieldCheck className="w-4 h-4 text-[#00dfbd] mr-1.5 shrink-0" /> Secure & Transparent</div>
                    <div className="flex items-center text-[11px] font-bold text-gray-700"><Bot className="w-4 h-4 text-purple-500 mr-1.5 shrink-0" /> AI-powered insights</div>
                    <div className="flex items-center text-[11px] font-bold text-gray-700"><Activity className="w-4 h-4 text-blue-500 mr-1.5 shrink-0" /> Real-time tracking</div>
                </div>
            </div>

            {/* SECTION 2 */}
            <div className={`bg-gradient-to-br ${role === 'member' ? 'from-teal-50 to-teal-100/30 border-teal-200' : 'from-orange-50 to-orange-100/30 border-orange-200'} rounded-xl p-4 shadow-sm border text-slate-800 shrink-0`}>
                <div className="flex items-center justify-between mb-3">
                    <h3 className={`font-bold flex items-center text-sm ${role === 'member' ? 'text-[#0D9488]' : 'text-[#F58220]'}`}>
                        <span className="relative flex h-2.5 w-2.5 mr-2">
                          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${role === 'member' ? 'bg-[#0D9488]' : 'bg-[#F58220]'}`}></span>
                          <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${role === 'member' ? 'bg-[#0D9488]' : 'bg-[#F58220]'}`}></span>
                        </span>
                        Live Example Simulation
                    </h3>
                    <span className="bg-[#00dfbd]/10 text-[#008f72] text-[10px] px-2 py-0.5 rounded-full border border-[#00dfbd]/30 uppercase tracking-widest font-bold">Educational</span>
                </div>
                <div className="space-y-2 text-[13px]">
                     <div className={`flex justify-between border-b pb-1 ${role === 'member' ? 'border-teal-200/50' : 'border-orange-200/50'}`}><span>Members:</span> <span className="font-medium">10</span></div>
                     <div className={`flex justify-between border-b pb-1 ${role === 'member' ? 'border-teal-200/50' : 'border-orange-200/50'}`}><span>Monthly/Member:</span> <span className="font-medium">₹5,000</span></div>
                     <div className={`flex justify-between border-b pb-1 text-[#008f72] ${role === 'member' ? 'border-teal-200/50' : 'border-orange-200/50'}`}><span>Total Pool:</span> <span className="font-bold text-[15px]">₹50,000</span></div>
                     <div className={`flex justify-between border-b pb-1 ${role === 'member' ? 'text-teal-600 border-teal-200/50' : 'text-orange-600 border-orange-200/50'}`}><span>Current Winning Bid:</span> <span className="font-medium">₹8,000 (Discount)</span></div>
                     <div className="flex justify-between pt-1.5 text-emerald-600 items-center">
                         <span>Winner Receives:</span> 
                         <span className="font-black text-[17px] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">₹42,000</span>
                     </div>
                </div>
                <div className={`bg-white rounded-lg p-2.5 mt-3.5 border text-center shadow-sm ${role === 'member' ? 'border-teal-100' : 'border-orange-100'}`}>
                    <p className="text-[11px] text-slate-600 leading-relaxed font-medium">The remaining <span className={`font-black text-xs px-0.5 ${role === 'member' ? 'text-[#0D9488]' : 'text-[#F58220]'}`}>₹8,000</span> discount is distributed among all members as profit!</p>
                </div>
            </div>

            {/* CARDS */}
            <div className="grid grid-cols-2 gap-3 w-full shrink-0 mt-2">
                {infoCards.map(card => (
                    <div key={card.id} onClick={() => setInfoModalCard(card)} className="bg-white p-3.5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group cursor-pointer relative overflow-hidden">
                        <div className={`absolute top-0 right-0 w-16 h-16 ${card.theme.bg} rounded-bl-full -z-0 opacity-40 group-hover:scale-125 transition-transform duration-500`}></div>
                        <div className="w-9 h-9 rounded-lg bg-slate-50 flex items-center justify-center mb-3 relative z-10 shadow-sm border border-slate-100/50">
                            <card.icon className={`${card.theme.icon} w-[18px] h-[18px]`} strokeWidth={1.5} />
                        </div>
                        <h3 className="font-black text-slate-800 text-[11px] mb-1 relative z-10">{card.title}</h3>
                        <p className="text-[9px] font-bold text-slate-400 relative z-10 leading-relaxed line-clamp-2">{card.subtitle}</p>
                    </div>
                ))}
            </div>

            {/* Accordions */}
            <details className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden group shrink-0">
                <summary className="flex items-center justify-between p-4 font-black text-[14px] text-gray-800 cursor-pointer bg-slate-50/50 hover:bg-slate-50 list-none transition-colors">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center"><GitMerge className="w-4 h-4" /></div>
                        <span>How ChitEase Works</span>
                    </div>
                    <ChevronDown className="w-5 h-5 text-gray-400 transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <div className="p-4 border-t border-slate-100 bg-white">
                    <div className={`relative border-l-2 ml-3 space-y-5 ${role === 'member' ? 'border-teal-100' : 'border-orange-100'}`}>
                        <div className="relative pl-5">
                            <div className={`absolute -left-[9px] top-0.5 w-4 h-4 text-white text-[9px] font-black rounded-full shadow-[0_0_0_3px_#FFF] flex items-center justify-center ${role === 'member' ? 'bg-[#0D9488]' : 'bg-[#F58220]'}`}>1</div>
                            <h4 className="text-[13px] font-black text-gray-800 leading-none">Join or Create</h4>
                            <p className="text-[11px] text-gray-500 mt-1 font-medium leading-snug">Users can either create a new chit group or join an existing one.</p>
                        </div>
                        <div className="relative pl-5">
                            <div className="absolute -left-[9px] top-0.5 w-4 h-4 bg-[#00dfbd] text-white text-[9px] font-black rounded-full shadow-[0_0_0_3px_#FFF] flex items-center justify-center">6</div>
                            <h4 className="text-[13px] font-black text-[#00dfbd] leading-none">Payout & Tracking</h4>
                            <p className="text-[11px] text-gray-500 mt-1 font-medium leading-snug">Winner receives money, all records are stored digitally.</p>
                        </div>
                    </div>
                </div>
            </details>
            <div className="h-10 w-full shrink-0"></div>
        </div>

        {/* PAGE 1: INSIGHTS */}
        <div className={`absolute inset-0 w-full h-full flex flex-col overflow-hidden transition-opacity duration-300 z-10 ${activeAITabIndex === 1 ? 'opacity-100 pointer-events-auto z-20' : 'opacity-0 pointer-events-none'} ${role === 'member' ? 'bg-gradient-to-b from-white to-teal-50/20 pt-8 pb-[140px]' : 'bg-gradient-to-b from-white to-orange-50/20 px-4 pt-14 pb-[180px]'}`}>
            {role === 'foreman' ? (
                <div className="grid grid-cols-2 gap-2.5 w-full pt-1">
                    {insights.length === 0 ? (
                        <div className="col-span-2 w-full bg-teal-50 border border-teal-100 p-8 rounded-3xl flex flex-col items-center justify-center text-center shadow-inner mt-4">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-teal-100">
                                <CheckCircle2 className="w-[32px] h-[32px] text-[#00dfbd]" />
                            </div>
                            <h3 className="font-black text-teal-900 text-sm uppercase tracking-widest mb-1">System Healthy</h3>
                            <p className="text-xs font-bold text-teal-700 leading-relaxed">No pressing issues detected in your ongoing groups.</p>
                        </div>
                    ) : insights.map(insight => {
                        const isFull = insight.span === 2;
                        const isDark = insight.isDark;
                        const textStyle = isDark ? 'text-white' : insight.theme.text;
                        const titleStyle = isDark ? 'text-white' : 'text-slate-800';
                        const descStyle = isDark ? 'text-orange-50' : 'text-slate-500';
                        const badgeClass = insight.theme.badge.split(' ')[0];

                        return (
                            <div key={insight.id} className={`${isFull ? 'col-span-2 flex flex-row items-center gap-3' : 'col-span-1 flex flex-col'} p-2 border rounded-xl shadow-sm relative overflow-hidden animate-fluid ${insight.theme.bg} ${insight.theme.border} ${isFull ? 'min-h-[75px]' : 'min-h-[135px] h-full'} justify-between`}>
                                <div className={`absolute left-0 top-0 bottom-0 w-1 ${badgeClass}`}></div>
                                
                                {isFull ? (
                                    <>
                                        <div className={`p-2 rounded-xl ${isDark ? 'bg-white/20' : 'bg-white'} shrink-0 ml-1`}>
                                            <insight.icon className={`w-[20px] h-[20px] ${textStyle}`} />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-center">
                                            <div className="flex items-center gap-2 mb-0.5">
                                                <span className={`text-[8px] font-black ${isDark ? 'text-orange-900 bg-white' : 'text-white ' + insight.theme.badge} px-1.5 py-0.5 rounded uppercase tracking-widest`}>{insight.risk}</span>
                                                <span className={`text-[8px] font-black uppercase tracking-widest ${textStyle} opacity-90`}>{insight.category}</span>
                                            </div>
                                            <h4 className={`font-black ${titleStyle} text-[12px] leading-tight mb-0.5`}>{insight.title}</h4>
                                            <p className={`text-[9px] font-bold ${descStyle} leading-[1.2] whitespace-pre-line`}>{insight.desc}</p>
                                        </div>
                                        {insight.actions && (
                                            <div className="shrink-0 mr-1 flex flex-col gap-1.5 justify-center">
                                                {insight.actions.map((act, i) => (
                                                    <button key={i} onClick={() => act === 'Dismiss' ? handleDismissInsight(insight.id) : handleInsightAction(insight.id, act)} className={`py-1.5 px-3 rounded-lg text-[9px] font-black uppercase tracking-wider active:scale-95 transition-transform border ${i === 0 ? `${insight.theme.btn} border-transparent shadow-sm` : `${isDark ? 'bg-white/10 text-white border-white/20' : 'bg-white/70 text-slate-500 border-slate-200/60 hover:bg-slate-50'}`} whitespace-nowrap`}>
                                                        {act}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <>
                                        <div className="w-full">
                                            <div className="flex items-center justify-between mb-1.5 pl-1.5">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={`p-1 rounded-lg ${isDark ? 'bg-white/20' : 'bg-white'} shadow-sm shrink-0 border border-slate-100/50`}>
                                                        <insight.icon className={`w-[12px] h-[12px] ${textStyle}`} />
                                                    </div>
                                                    <span className={`text-[8px] font-black uppercase tracking-widest ${textStyle} truncate opacity-90`}>{insight.category}</span>
                                                </div>
                                                <span className={`text-[7px] font-black ${isDark ? 'text-orange-900 bg-white' : 'text-white ' + insight.theme.badge} px-1 py-0.5 rounded uppercase tracking-wider`}>{insight.risk}</span>
                                            </div>
                                            
                                            <div className="flex-col pl-1.5 w-full">
                                                <h4 className={`font-black ${titleStyle} text-[11px] leading-tight mb-1`}>{insight.title}</h4>
                                                <p className={`text-[9px] font-bold ${descStyle} leading-[1.2] mb-1.5 whitespace-pre-line`}>{insight.desc}</p>
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-1.5 w-full pl-1.5 pr-0.5 mt-auto">
                                            {insight.actions && insight.actions.map((act, i) => (
                                                <button key={i} onClick={() => act === 'Dismiss' ? handleDismissInsight(insight.id) : handleInsightAction(insight.id, act)} className={`w-full py-1.5 px-1 rounded-lg text-[8px] font-black uppercase tracking-wider active:scale-95 transition-transform truncate border ${i === 0 ? `${insight.theme.btn} border-transparent shadow-sm` : `${isDark ? 'bg-white/10 text-white border-white/20' : 'bg-white/70 text-slate-500 border-slate-200/60 hover:bg-slate-50'}`}`}>
                                                    {act}
                                                </button>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="flex-1 flex flex-col justify-center px-4">
                    <div className="grid grid-cols-2 gap-2 w-full animate-fluid">
                        {/* 1. TRUST SCORE */}
                        <div className="col-span-1 bg-white p-2.5 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center justify-between">
                            <h3 className="text-[9px] font-black uppercase tracking-widest text-slate-400 w-full text-center mb-1">Trust Score</h3>
                            <TrustScoreRing score={78} />
                            <div className="flex items-center justify-center gap-1 mt-1 text-emerald-500 font-bold text-[9px]">
                                <ArrowUpRight size={10} />
                                <span>+2.4%</span>
                            </div>
                        </div>

                        {/* 2. PAYMENT TRACKER */}
                        <div className="col-span-1 bg-white p-2.5 rounded-2xl border border-slate-100 shadow-sm flex flex-col">
                            <h3 className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Discipline</h3>
                            <div className="flex justify-between text-[10px] font-bold mb-1">
                                <span className="text-slate-500">On-Time</span>
                                <span className="text-slate-800">8/10</span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-2">
                                <div className="h-full bg-[#0D9488] w-[80%]" />
                            </div>
                            <div className="flex items-center gap-1.5 mt-auto pt-1.5 border-t border-slate-50">
                                <Zap size={12} className="text-[#0D9488]" />
                                <span className="text-[9px] font-black text-slate-700 leading-none">4 Month Streak</span>
                            </div>
                            <p className="text-[8px] text-[#0D9488] font-bold mt-1.5 leading-tight italic truncate">"92% Consistent"</p>
                        </div>

                        {/* 3. AUCTION PERFORMANCE */}
                        <div className="col-span-2 bg-white p-2.5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden flex flex-col justify-center">
                            <div className="absolute top-1 right-2 opacity-5">
                                <Gavel size={50} />
                            </div>
                            <h3 className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2 z-10">Auction Insight</h3>
                            <div className="flex justify-between relative z-10 px-2">
                                <div className="text-center">
                                    <span className="block text-base font-black text-slate-800 leading-tight">6</span>
                                    <span className="text-[8px] font-bold text-slate-400 uppercase">Auctions</span>
                                </div>
                                <div className="text-center">
                                    <span className="block text-base font-black text-slate-800 leading-tight">1</span>
                                    <span className="text-[8px] font-bold text-slate-400 uppercase">Win</span>
                                </div>
                                <div className="text-center">
                                    <span className="block text-base font-black text-slate-800 leading-tight">₹7.5k</span>
                                    <span className="text-[8px] font-bold text-slate-400 uppercase">Avg Discount</span>
                                </div>
                            </div>
                            <div className="mt-2 p-1.5 bg-amber-50 rounded-lg flex items-center gap-1.5 border border-amber-100/50 z-10">
                                <Info size={12} className="text-amber-500 shrink-0" />
                                <p className="text-[9px] font-bold text-amber-700 leading-tight truncate">"Bid 15% higher than avg → Low win prob"</p>
                            </div>
                        </div>

                        {/* 4. FINANCIAL POSITION (ROI) */}
                        <div className="col-span-2 bg-gradient-to-br from-[#0D9488] to-[#0a7a6f] p-3 rounded-2xl shadow-lg text-white">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-[9px] font-black uppercase tracking-widest opacity-80">Financial Position</h3>
                                <span className="bg-white/20 px-1.5 py-0.5 rounded text-[8px] font-black">ACTIVE</span>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <span className="text-[8px] opacity-70 block mb-0.5 uppercase">Contributions</span>
                                    <span className="text-[15px] font-black leading-none">₹40,000</span>
                                </div>
                                <div>
                                    <span className="text-[8px] opacity-70 block mb-0.5 uppercase">Received</span>
                                    <span className="text-[15px] font-black leading-none">₹42,500</span>
                                </div>
                            </div>
                            <div className="mt-2 pt-2 border-t border-white/10 flex justify-between items-center">
                                <span className="text-xs font-bold">Net Gain: <span className="text-emerald-300 font-black">₹2,500</span></span>
                                <div className="flex items-center gap-1 text-[8px] bg-emerald-400/20 px-1.5 py-0.5 rounded-full uppercase font-black tracking-wider">
                                    <TrendingUp size={10} />
                                    Profit
                                </div>
                            </div>
                        </div>

                        {/* 5. RISK & ALERT PANEL */}
                        <div className="col-span-1 bg-rose-50 p-2.5 rounded-2xl border border-rose-100 flex flex-col justify-center">
                            <div className="flex items-center gap-1.5 mb-1.5">
                                <div className="w-5 h-5 rounded bg-rose-100 flex items-center justify-center text-rose-500">
                                    <AlertTriangle size={12} />
                                </div>
                                <h3 className="text-[9px] font-black text-rose-800 uppercase tracking-widest">Risk Warning</h3>
                            </div>
                            <p className="text-[8px] font-bold text-rose-600 leading-tight">"Missing next payment reduces Trust Score by 8pts"</p>
                        </div>

                        {/* 6. REWARDS & ENGAGEMENT */}
                        <div className="col-span-1 bg-[#0D9488]/5 p-2.5 rounded-2xl border border-[#0D9488]/10 flex flex-col justify-center">
                            <div className="flex items-center gap-1.5 mb-1.5">
                                <div className="w-5 h-5 rounded bg-[#0D9488]/10 flex items-center justify-center text-[#0D9488]">
                                    <Trophy size={12} />
                                </div>
                                <h3 className="text-[11px] font-black text-slate-800 leading-none">120 pts</h3>
                            </div>
                            <div className="flex gap-1 overflow-x-auto pb-0.5">
                                <div className="shrink-0 w-4 h-4 rounded-full bg-[#0D9488] flex items-center justify-center text-white"><CheckCircle2 size={8} /></div>
                                <div className="shrink-0 w-4 h-4 rounded-full bg-orange-400 flex items-center justify-center text-white"><Zap size={8} /></div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>

        {/* PAGE 2: CHAT */}
        <div className={`absolute inset-0 w-full h-full flex flex-col relative overflow-hidden bg-gradient-to-b from-white to-teal-50/30 scrollbar-hide transition-opacity duration-300 z-10 ${activeAITabIndex === 2 ? 'opacity-100 pointer-events-auto z-20' : 'opacity-0 pointer-events-none'}`}>
            <div ref={chatContainerRef} className="flex-1 w-full overflow-y-auto overflow-x-hidden px-5 pt-8 pb-[280px] flex flex-col gap-4 relative scrollbar-hide">
                {chatMessages.map(msg => (
                    <div key={msg.id} className={`flex w-full animate-fluid ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-4 rounded-2xl max-w-[85%] text-[13px] font-bold shadow-sm break-words whitespace-normal leading-relaxed ${msg.role === 'user' ? (role === 'member' ? 'bg-gradient-to-br from-[#0D9488] to-[#0a7a6f] text-white rounded-tr-sm' : 'bg-gradient-to-br from-[#F58220] to-[#EA580C] text-white rounded-tr-sm shadow-orange-200/50') : 'bg-white border border-slate-200 text-slate-600 rounded-tl-sm shadow-sm'}`}>
                            {msg.text}
                        </div>
                    </div>
                ))}
                {isThinking && (
                    <div className="flex justify-start animate-fluid w-full">
                        <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1.5">
                            <span className={`w-1.5 h-1.5 ${role === 'member' ? 'bg-[#0D9488]' : 'bg-[#F58220]'} rounded-full animate-bounce`} style={{ animationDelay: '0ms' }}></span>
                            <span className={`w-1.5 h-1.5 ${role === 'member' ? 'bg-[#0D9488]' : 'bg-[#F58220]'} rounded-full animate-bounce`} style={{ animationDelay: '150ms' }}></span>
                            <span className={`w-1.5 h-1.5 ${role === 'member' ? 'bg-[#0D9488]' : 'bg-[#F58220]'} rounded-full animate-bounce`} style={{ animationDelay: '300ms' }}></span>
                        </div>
                    </div>
                )}
            </div>

            {/* Chat Input & Quick Actions */}
            <div className="absolute bottom-[160px] left-0 right-0 w-full bg-gradient-to-t from-teal-50/95 via-teal-50/90 to-transparent pt-12 pb-2 px-4 z-30 pointer-events-none backdrop-blur-[2px]">
                <div className="pointer-events-auto flex flex-col gap-3 w-full max-w-[360px] mx-auto">
                    <div className="w-full flex overflow-x-auto gap-2 pb-1 scrollbar-hide">
                        {quickActions.map((q, i) => (
                            <button key={i} onClick={() => handleSendMessage(q)} className={`shrink-0 whitespace-nowrap bg-white border border-slate-200 text-slate-500 text-[11px] font-bold px-4 py-2.5 rounded-xl shadow-sm active:bg-slate-50 active:scale-95 transition-all hover:bg-slate-50 ${role === 'member' ? 'hover:border-[#0D9488] hover:text-[#0a7a6f]' : 'hover:border-[#F58220] hover:text-[#EA580C]'}`}>
                                {q}
                            </button>
                        ))}
                    </div>
                    <div className={`relative shadow-xl rounded-2xl w-full bg-white flex items-center border ${role === 'member' ? 'shadow-teal-100/60 border-teal-100/80' : 'shadow-orange-100/60 border-orange-100/80'}`}>
                        <input 
                            type="text" 
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                            placeholder={role === 'member' ? "Ask AI about your next bid..." : "Ask Foreman AI..."}
                            className="w-full bg-transparent border-none rounded-2xl py-3.5 pl-5 pr-14 text-xs font-bold focus:outline-none text-slate-700 placeholder-slate-400" 
                        />
                        <button 
                            onClick={() => handleSendMessage()}
                            className={`absolute right-1.5 top-1.5 w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-md transition-all duration-300 ${chatInput.trim() ? (role === 'member' ? 'bg-[#0D9488] active:scale-90 cursor-pointer' : 'bg-[#F58220] active:scale-90 cursor-pointer') : 'bg-slate-200 cursor-not-allowed'}`}
                        >
                            <Send className="w-[16px] h-[16px] ml-0.5 shrink-0" />
                        </button>
                    </div>
                </div>
            </div>
        </div>

      </div>

      {/* Segmented Arch Bottom Strip */}
      <div className={`absolute bottom-0 left-0 w-full h-[140px] border-t-[6px] rounded-t-[50%] rounded-b-[32px] z-[40] flex overflow-hidden ${role === 'member' ? 'bg-gradient-to-b from-[#0D9488] to-[#0a7a6f] border-[#F58220]' : 'bg-gradient-to-b from-[#F58220] to-orange-500 border-[#00dfbd]'}`}>
          {aiTabs.map((tab, idx) => {
              const isActive = activeAITabIndex === idx;
              const isCenter = idx === 1;
              const paddingClass = isCenter ? 'pt-[24px]' : 'pt-[42px]';
              return (
                  <button key={idx} onClick={() => setActiveAITabIndex(idx)} className={`flex-1 h-full flex flex-col items-center justify-start relative group outline-none ${paddingClass} transition-colors duration-500 ${isActive ? (role === 'member' ? 'bg-[#F58220]' : 'bg-[#00dfbd]') : 'bg-transparent hover:bg-white/10'}`}>
                      <div className={`flex flex-col items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] relative z-10 ${isActive ? '-translate-y-1.5 scale-105' : 'translate-y-0 opacity-90 group-hover:opacity-100'}`}>
                          <span className="text-[12px] font-black uppercase tracking-widest transition-all duration-500 text-white mb-2 drop-shadow-sm">
                              {tab.id}
                          </span>
                          <div className={`w-1.5 h-1.5 rounded-full bg-white transition-all duration-300 shadow-sm ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}></div>
                      </div>
                  </button>
              );
          })}
      </div>

    </div>
  );
};

export default AIChatbotModule;
