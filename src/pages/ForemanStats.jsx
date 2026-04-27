import React, { useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { getForemanFinancials } from '../services/ledgerService';
import { getChitsByForeman } from '../services/chitService';
import { 
  Home, 
  LayoutGrid, 
  Sparkles, 
  Gavel, 
  BarChart3,
  Download,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Users,
  FileText,
  Landmark,
  FileDigit,
  Lock,
  TrendingUp,
  Award,
  ChevronRight,
  Clock,
  ArrowLeft,
  AlertCircle,
  Filter,
  Loader2,
  Wallet,
  Activity
} from 'lucide-react';

/**
 * FOREMAN BRAND COLOR SCHEME (ORANGE PRIMARY, TEAL SECONDARY)
 */
const COLORS = {
  orange: "#F58220",
  orangeDark: "#ea580c",
  teal: "#0D9488",
  bg: "#f8fafc", 
  slate: "#64748b",
  navy: "#0f172a",
};

/**
 * FOREMAN MOCK DATA: 15 LAKH FAMILY INVESTMENT FUND (NOIDA, UP)
 */
// Removed mock FOREMAN_DATA

/**
 * AI Chatbot Floating Action Icon
 */
const AIChatbotIcon = ({ isActive }) => (
  <div className={`relative flex items-center justify-center w-[56px] h-[56px] rounded-full bg-[#F58220] shadow-[0_4px_20px_rgba(245,130,32,0.45)] -mt-[32px] z-[60] transition-all duration-300 active:scale-95 ${isActive ? 'scale-105 shadow-[0_6px_25px_rgba(245,130,32,0.6)]' : ''}`}>
    <svg className="w-8 h-8 z-10" viewBox="0 0 20 20" fill="none">
      <rect x="3" y="6" width="5" height="8" rx="2.5" fill="#0D9488" />
      <rect x="12" y="6" width="5" height="8" rx="2.5" fill="#0D9488" />
    </svg>
    <span className={`absolute w-[12px] h-[24px] rounded-[3px] bg-[#F58220] top-[-7px] left-[-12px] transition-all duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${isActive ? 'opacity-100 translate-y-[25px]' : 'opacity-0'}`} />
    <span className={`absolute w-[12px] h-[24px] rounded-[3px] bg-[#F58220] top-[-7px] right-[-12px] transition-all duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] delay-[50ms] ${isActive ? 'opacity-100 translate-y-[25px]' : 'opacity-0'}`} />
  </div>
);

/**
 * BLANK TAB COMPONENT
 */
const BlankTabView = ({ title, onBack }) => (
  <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-fluid bg-slate-50 h-full relative">
    <button onClick={onBack} className="absolute top-6 left-6 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md text-slate-500 active:scale-90 transition-transform">
      <ArrowLeft size={20} />
    </button>
    <h2 className="text-[14px] font-black text-slate-800 uppercase tracking-[0.3em]">{title} Module</h2>
    <div className="w-10 h-1 bg-[#F58220] rounded-full mt-3 mb-6" />
    <div className="w-20 h-20 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-4">
      <Lock className="text-slate-300" size={32} />
    </div>
    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Awaiting Integration</p>
  </div>
);

/**
 * FOREMAN STATS & LEDGER MODULE
 */
export const ForemanStatsModule = () => {
  const [subTab, setSubTab] = useState('OVERVIEW'); // OVERVIEW | LEDGER | MEMBERS | EARNINGS
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [foremanData, setForemanData] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const financials = await getForemanFinancials(user.uid);
        const chits = await getChitsByForeman(user.uid);

        let firstChit = chits.length > 0 ? chits[0] : null;

        const legalInfo = {
          chitId: firstChit ? firstChit.id : 'N/A',
          regNumber: 'REG/UP/2026/01', // Mocked or fetched
          foremanName: user.displayName || 'Foreman',
          address: 'Digital Hub, India',
          psoNumber: 'PSO-2026',
          totalMembers: financials.totalMembers,
          statementPeriod: '2026 - Present',
          generationDate: new Date().toLocaleString(),
          masterHash: '0x' + Math.random().toString(16).substr(2, 16).toUpperCase(),
          authorityId: 'SYS-AUTH-FOREMAN-01'
        };

        const overview = {
          totalAUM: financials.totalManaged,
          currentMonth: firstChit ? firstChit.currentMonth : 0,
          totalCollected: 0, // simplified, requires full ledger
          totalCommissionEarned: 0, // calculated from auctions
          pendingCollections: 0, 
          totalPenaltiesCollected: 0
        };

        let masterLedger = [];
        let earnings = [];
        let totalCommission = 0;

        for (const chit of chits) {
          const q = query(collection(db, 'auctions'), where('chitId', '==', chit.id), where('status', '==', 'completed'));
          const snapshot = await getDocs(q);
          snapshot.docs.forEach(doc => {
             const data = doc.data();
             masterLedger.push({
               month: data.month,
               date: new Date(data.completedAt?.seconds * 1000).toLocaleDateString() || 'N/A',
               collected: chit.totalValue,
               pending: 0,
               winner: 'Member ' + data.winnerId,
               bid: data.winningBid,
               commission: data.foremanCommission,
               dividendPerMember: data.dividendPerMember,
               status: 'CLOSED'
             });
             
             totalCommission += data.foremanCommission;
             earnings.push({
               type: 'Standard Commission',
               amount: data.foremanCommission,
               month: data.month,
               ref: chit.id,
               status: 'CREDITED'
             });
          });
        }
        
        overview.totalCommissionEarned = totalCommission;

        const membersStatus = [
          // Detailed member status would require fetching all memberships and their payment statuses
          // Simplified here
        ];

        setForemanData({ legalInfo, overview, masterLedger, membersStatus, earnings });
      } else {
        setForemanData(null);
      }
    });
    return () => unsubscribe();
  }, []);

  if (!foremanData) return <div className="p-8 text-center"><Loader2 className="animate-spin inline" /> Loading Stats...</div>;

  const { legalInfo, overview, masterLedger, membersStatus, earnings } = foremanData;

  const handleDownload = () => {
    setIsGeneratingPDF(true);
    setTimeout(() => {
      setIsGeneratingPDF(false);
      window.print();
    }, 1500);
  };

  return (
    <div className="print-container flex-1 flex flex-col bg-slate-50 h-full animate-fluid overflow-hidden relative pb-[70px]">
      
      {/* HEADER SECTION (ORANGE) */}
      <div className="bg-[#F58220] pt-6 pb-4 px-5 relative shadow-md shrink-0 z-20 no-print">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h1 className="text-white text-lg font-black tracking-tight mb-0.5">Foreman Stats</h1>
            <p className="text-orange-100 text-[9px] font-bold uppercase tracking-widest">Master Ledger & Analytics</p>
          </div>
          <button 
            onClick={handleDownload}
            disabled={isGeneratingPDF}
            className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-xl backdrop-blur-sm transition-all active:scale-95 border border-white/10 flex items-center gap-2"
          >
            {isGeneratingPDF ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
            <span className="text-[9px] font-black uppercase tracking-widest hidden sm:inline">Export</span>
          </button>
        </div>
        
        {/* Context Selector */}
        <div className="mt-4 bg-white/10 rounded-xl p-3 border border-white/20 flex items-center justify-between backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white text-[#F58220] flex items-center justify-center shadow-sm">
              <Landmark size={16} />
            </div>
            <div>
              <span className="block text-[8px] font-black text-orange-100 uppercase tracking-widest mb-0.5">Managing Portfolio</span>
              <span className="block text-xs font-black text-white leading-none">15L Family Fund (Noida)</span>
            </div>
          </div>
          <ChevronRight className="text-orange-200" size={16} />
        </div>
      </div>

      {/* SUB-NAVIGATION */}
      <div className="px-4 py-3 shrink-0 bg-white border-b border-slate-200 shadow-sm relative z-10 no-print">
        <div className="flex bg-slate-100 p-1 rounded-xl overflow-x-auto scrollbar-hide">
          {[
            { id: 'OVERVIEW', label: 'Overview', icon: Activity },
            { id: 'LEDGER', label: 'Master Ledger', icon: FileDigit },
            { id: 'MEMBERS', label: 'Collections', icon: Users },
            { id: 'EARNINGS', label: 'Earnings', icon: Wallet }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setSubTab(tab.id)}
              className={`flex-1 py-2 px-3 text-[9px] font-black uppercase tracking-widest transition-all duration-300 rounded-lg flex justify-center items-center gap-1.5 whitespace-nowrap ${
                subTab === tab.id 
                  ? 'bg-[#F58220] text-white shadow-sm scale-100' 
                  : 'text-slate-500 hover:text-slate-700 scale-[0.98]'
              }`}
            >
              <tab.icon size={12} /> {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* CONTENT AREA */}
      <div className="flex-1 overflow-y-auto px-4 py-4 scrollbar-hide print-area" key={subTab}>
        <div className="animate-tab space-y-4">
          
          {/* =======================
              3.1 OVERVIEW
              ======================= */}
          {subTab === 'OVERVIEW' && (
            <>
              {/* LEGAL INTEGRITY HEADER */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm relative overflow-hidden">
                <div className="flex items-center gap-2 mb-3 border-b border-slate-100 pb-3">
                  <ShieldCheck className="text-[#0D9488]" size={20} />
                  <div>
                    <h2 className="text-[10px] font-black text-slate-800 uppercase tracking-widest leading-tight">Foreman Master Overview</h2>
                    <span className="text-[8px] font-bold text-slate-400 tracking-wider">System Verified Data</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-[9px]">
                  <div>
                    <span className="block font-bold text-slate-400 uppercase tracking-widest">Chit ID & Reg</span>
                    <span className="font-black text-slate-800">{legalInfo.chitId} • {legalInfo.regNumber}</span>
                  </div>
                  <div>
                    <span className="block font-bold text-slate-400 uppercase tracking-widest">Active Members</span>
                    <span className="font-black text-slate-800">{legalInfo.totalMembers} Members</span>
                  </div>
                  <div className="col-span-2">
                    <span className="block font-bold text-slate-400 uppercase tracking-widest">System Hash</span>
                    <span className="font-black font-mono text-slate-600 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">{legalInfo.masterHash}</span>
                  </div>
                </div>
              </div>

              {/* KPI CARDS */}
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 bg-gradient-to-r from-orange-50 to-white p-4 rounded-2xl shadow-sm border border-orange-100">
                  <span className="block text-[9px] font-black text-[#F58220] uppercase tracking-widest mb-1">Total Assets Under Management (AUM)</span>
                  <span className="text-3xl font-black text-slate-800">₹{overview.totalAUM.toLocaleString()}</span>
                </div>
                
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
                  <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-[#0D9488] mb-2">
                    <Wallet size={14} />
                  </div>
                  <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Net Commission Earned</span>
                  <span className="text-lg font-black text-[#0D9488]">₹{overview.totalCommissionEarned.toLocaleString()}</span>
                </div>

                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
                  <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-500 mb-2">
                    <AlertTriangle size={14} />
                  </div>
                  <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Pending Collections (M4)</span>
                  <span className="text-lg font-black text-red-600">₹{overview.pendingCollections.toLocaleString()}</span>
                </div>
              </div>

              <div className="bg-slate-800 text-white rounded-2xl p-4 shadow-lg flex items-center justify-between">
                <div>
                  <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Penalties Collected</span>
                  <span className="text-xl font-black text-white">₹{overview.totalPenaltiesCollected.toLocaleString()}</span>
                </div>
                <button className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-colors">
                  View Detail
                </button>
              </div>

              <button 
                onClick={handleDownload}
                disabled={isGeneratingPDF}
                className="no-print w-full bg-[#0f172a] text-white py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-slate-900/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4"
              >
                {isGeneratingPDF ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />} 
                {isGeneratingPDF ? "Generating PDF..." : "Export Full Authority Report"}
              </button>
            </>
          )}

          {/* =======================
              3.2 MASTER LEDGER
              ======================= */}
          {subTab === 'LEDGER' && (
            <>
              <div className="flex justify-between items-center bg-slate-800 text-white px-4 py-3 rounded-xl shadow-md mb-2">
                <h3 className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2"><FileDigit size={14}/> Master Ledger</h3>
                <span className="text-[9px] bg-slate-700 px-2 py-1 rounded font-black uppercase text-orange-400 border border-slate-600">Admin View</span>
              </div>

              <div className="relative pb-4">
                <div className="absolute left-[20px] top-4 bottom-4 w-0.5 bg-slate-200 -z-10" />
                
                {masterLedger.map((entry, idx) => (
                  <div key={idx} className="mb-4 relative pl-12">
                    <div className={`absolute left-[11px] top-4 w-5 h-5 rounded-full border-[3px] border-slate-50 flex items-center justify-center text-[8px] font-black ${
                      entry.status === 'CLOSED' ? 'bg-slate-800 text-white' : 'bg-[#F58220] text-white animate-pulse'
                    }`}>
                      {entry.month}
                    </div>

                    <div className={`bg-white border rounded-2xl shadow-sm p-3.5 transition-colors ${entry.status === 'CLOSED' ? 'border-slate-200' : 'border-[#F58220]'}`}>
                      <div className="flex justify-between items-start mb-3 border-b border-slate-100 pb-2">
                        <div>
                          <span className="text-[10px] font-black text-slate-800 uppercase tracking-widest block mb-0.5">{entry.date}</span>
                          <span className={`text-[8px] font-black uppercase tracking-widest flex items-center gap-1 ${entry.status === 'CLOSED' ? 'text-[#0D9488]' : 'text-[#F58220]'}`}>
                            {entry.status === 'CLOSED' ? <CheckCircle2 size={10}/> : <Clock size={10}/>} {entry.status.replace('_', ' ')}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Winner</span>
                          <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${
                            entry.winner !== 'Pending...' ? 'bg-orange-50 text-[#F58220]' : 'bg-slate-100 text-slate-500'
                          }`}>{entry.winner}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-center mb-2">
                        <div className="bg-slate-50 rounded-lg p-2 flex flex-col justify-center border border-slate-100">
                          <span className="block text-[7px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Collected</span>
                          <span className="text-xs font-black text-slate-800">₹{entry.collected.toLocaleString()}</span>
                          {entry.pending > 0 && <span className="text-[8px] font-bold text-red-500 mt-0.5">Pending: ₹{entry.pending.toLocaleString()}</span>}
                        </div>
                        <div className="bg-teal-50 rounded-lg p-2 flex flex-col justify-center border border-teal-100">
                          <span className="block text-[7px] font-black text-teal-700 uppercase tracking-widest mb-1">Winning Bid Amount</span>
                          <span className="text-xs font-black text-[#0D9488]">₹{entry.bid.toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-center">
                        <div className="bg-orange-50 rounded-lg p-2 border border-orange-100">
                           <span className="block text-[7px] font-black text-orange-800 uppercase tracking-widest mb-1">Foreman Commission</span>
                           <span className="text-[10px] font-black text-[#F58220]">₹{entry.commission.toLocaleString()}</span>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-2 border border-slate-100">
                           <span className="block text-[7px] font-black text-slate-500 uppercase tracking-widest mb-1">Div. Distributed / Member</span>
                           <span className="text-[10px] font-black text-slate-800">₹{entry.dividendPerMember.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* =======================
              3.3 MEMBERS (COLLECTIONS)
              ======================= */}
          {subTab === 'MEMBERS' && (
            <>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-[#008f72] text-white p-4 rounded-2xl shadow-md flex items-center justify-between">
                  <div>
                    <span className="block text-[9px] font-black uppercase tracking-widest mb-1 opacity-80">Paid Members</span>
                    <span className="text-2xl font-black">22</span>
                  </div>
                  <CheckCircle2 size={24} className="opacity-50" />
                </div>
                <div className="bg-red-50 border border-red-200 p-4 rounded-2xl shadow-sm flex items-center justify-between">
                  <div>
                    <span className="block text-[9px] font-black text-red-800 uppercase tracking-widest mb-1">Pending</span>
                    <span className="text-2xl font-black text-red-600">2</span>
                  </div>
                  <AlertTriangle size={24} className="text-red-300" />
                </div>
              </div>

              <div className="flex justify-between items-center mb-3 px-1">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Month 4 Status</h3>
                <button className="text-[9px] font-black text-[#F58220] uppercase tracking-widest border-b border-[#F58220] pb-0.5">Send Reminders</button>
              </div>

              <div className="space-y-3 pb-4">
                {membersStatus.map((member, idx) => (
                  <div key={idx} className={`bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between transition-all ${member.status === 'PENDING' ? 'border-red-200 bg-red-50/30' : 'border-slate-200'}`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-[11px] font-black shadow-sm ${member.status === 'PENDING' ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-600'}`}>
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <span className="block text-[12px] font-black text-slate-800 leading-none mb-1">{member.name}</span>
                        <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{member.id}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`block text-[10px] font-black uppercase tracking-widest mb-1 px-2 py-0.5 rounded inline-block ${member.status === 'PENDING' ? 'bg-red-100 text-red-600' : 'bg-green-50 text-[#008f72]'}`}>
                        {member.status}
                      </span>
                      <span className="block text-[8px] font-bold text-slate-400">{member.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* =======================
              3.4 FOREMAN EARNINGS
              ======================= */}
          {subTab === 'EARNINGS' && (
            <>
               <div className="bg-gradient-to-br from-[#F58220] to-[#ea580c] p-6 rounded-2xl shadow-lg text-white mb-4 relative overflow-hidden">
                 <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
                 <span className="block text-[10px] font-black uppercase tracking-widest mb-2 opacity-90 text-orange-100">Available Foreman Balance</span>
                 <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-2xl font-black">₹</span>
                    <span className="text-4xl font-black tracking-tight">{overview.totalCommissionEarned.toLocaleString()}</span>
                 </div>
                 <button className="w-full bg-white text-[#ea580c] py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm active:scale-95 transition-transform flex items-center justify-center gap-2">
                   <Wallet size={14} /> Withdraw to Bank
                 </button>
               </div>

               <div className="flex justify-between items-center mb-3 px-1">
                 <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Earnings Ledger</h3>
               </div>

               <div className="space-y-3 pb-4">
                 {earnings.map((earn, idx) => (
                   <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                     <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-[#F58220]">
                         <Award size={14} />
                       </div>
                       <div>
                         <span className="block text-[10px] font-black text-slate-800 leading-tight mb-0.5">{earn.type}</span>
                         <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">M{earn.month} • {earn.ref}</span>
                       </div>
                     </div>
                     <div className="text-right">
                       <span className="block text-sm font-black text-[#0D9488] mb-0.5">+₹{earn.amount.toLocaleString()}</span>
                       <span className="text-[7px] font-black text-[#0D9488] bg-teal-50 px-1.5 py-0.5 rounded uppercase tracking-widest">{earn.status}</span>
                     </div>
                   </div>
                 ))}
               </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default function ForemanStats() {
  const [activeTab, setActiveTab] = useState('Stats'); // Defaulting to Stats

  const navItems = [
    { id: 'Overview', icon: Home, label: 'Overview' },
    { id: 'Manage', icon: LayoutGrid, label: 'Manage' },
    { id: 'Chat', icon: Sparkles, label: 'Chat' },
    { id: 'Auctions', icon: Gavel, label: 'Auctions' },
    { id: 'Stats', icon: BarChart3, label: 'Stats' },
  ];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-0 font-sans antialiased">
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        
        @keyframes slideInFluid {
          0% { transform: translateY(12px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes tabFade {
          from { opacity: 0; transform: translateY(8px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        
        .animate-fluid { animation: slideInFluid 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
        .animate-tab { animation: tabFade 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        
        /* Print Styles */
        @media print {
          body { background-color: white !important; }
          .no-print { display: none !important; }
          .print-container { height: auto !important; padding-bottom: 0 !important; }
          .print-area { overflow: visible !important; }
          .mobile-frame { width: 100% !important; height: auto !important; box-shadow: none !important; border: none !important; }
        }
      `}</style>

      {/* RECTANGULAR MOBILE FRAME: 400x720 */}
      <div className="mobile-frame w-[400px] h-[720px] bg-[#f8fafc] relative mx-auto overflow-hidden flex flex-col shadow-2xl border border-slate-200">
        
        <div className="flex-1 w-full h-full relative">
          {activeTab === 'Stats' ? (
            <ForemanStatsModule />
          ) : (
            <BlankTabView title={activeTab} onBack={() => setActiveTab('Stats')} />
          )}
        </div>

        {/* BOTTOM NAVIGATION */}
        <div className="no-print absolute bottom-0 left-0 w-full flex items-center justify-around px-2 py-2.5 border-t border-slate-100 bg-white z-[55] transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] shadow-[0_-10px_20px_rgba(0,0,0,0.03)]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isChat = item.id === 'Chat';
            const isActive = activeTab === item.id; 

            if (isChat) {
              return (
                <button key={item.id} onClick={() => setActiveTab(isActive ? 'Stats' : 'Chat')} className="flex flex-col items-center justify-center w-[20%] group outline-none transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]">
                  <AIChatbotIcon isActive={isActive} />
                </button>
              );
            }

            let iconColor = isActive ? 'text-[#0D9488]' : 'text-[#ea580c]';
            let textColor = isActive ? 'text-[#0D9488]' : 'text-slate-400';

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="flex flex-col items-center gap-1 transition-all duration-300 relative group outline-none"
                style={{ width: '20%' }}
              >
                <div className={`p-1.5 rounded-lg transition-colors duration-300 ${isActive ? 'bg-teal-50' : 'bg-transparent'} ${iconColor}`}>
                  <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className={`text-[8px] font-black uppercase tracking-widest transition-colors duration-300 ${textColor}`}>
                  {item.label}
                </span>
                {isActive && <div className="absolute -top-2 w-1 h-1 rounded-full bg-[#0D9488]" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
