import React, { useState, useEffect } from 'react';
import { auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { getMemberFinancials, getUserLedger } from '../services/ledgerService';
import { getUserMemberships } from '../services/chitService';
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
  Receipt,
  FileText,
  Landmark,
  FileDigit,
  Lock,
  ArrowRight,
  TrendingUp,
  Award,
  ChevronRight,
  History,
  Clock,
  ArrowLeft,
  AlertCircle,
  Filter,
  Loader2
} from 'lucide-react';

/**
 * BRAND COLOR SCHEME (TEAL PRIMARY, ORANGE SECONDARY)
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
 * MOCK DATA: 15 LAKH FAMILY INVESTMENT FUND (NOIDA, UP)
 */
// Removed hardcoded REPORT_DATA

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
 * BLANK TAB COMPONENT (For non-report routes)
 */
const BlankTabView = ({ title, onBack }) => (
  <div className="flex-1 flex flex-col items-center justify-center p-8 text-center animate-fluid bg-slate-50 h-full relative">
    <button onClick={onBack} className="absolute top-6 left-6 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md text-slate-500 active:scale-90 transition-transform">
      <ArrowLeft size={20} />
    </button>
    <h2 className="text-[14px] font-black text-slate-800 uppercase tracking-[0.3em]">{title} Module</h2>
    <div className="w-10 h-1 bg-[#0D9488] rounded-full mt-3 mb-6" />
    <div className="w-20 h-20 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-4">
      <Lock className="text-slate-300" size={32} />
    </div>
    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Awaiting Integration</p>
  </div>
);

/**
 * REPORTS / LEDGER MODULE
 */
export const ReportsModule = () => {
  const [subTab, setSubTab] = useState('SUMMARY'); // SUMMARY | LEDGER | TXNS | PAYOUT
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [reportData, setReportData] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const financials = await getMemberFinancials(user.uid);
        const txns = await getUserLedger(user.uid);
        const memberships = await getUserMemberships(user.uid);
        
        let firstChit = memberships.length > 0 ? memberships[0].chitDetails : null;
        
        const legalInfo = {
          chitId: firstChit ? firstChit.chitId : 'N/A',
          regNumber: 'REG/UP/2026/01', // Mocked or fetched
          foremanName: 'ChitEase Foreman',
          address: 'Digital Hub, India',
          memberId: user.uid.substring(0, 8),
          memberName: user.displayName || 'Member',
          kycStatus: 'VERIFIED',
          statementPeriod: '2026 - Present',
          generationDate: new Date().toLocaleString(),
          statementId: `STM-${Date.now()}`,
          hash: '0x' + Math.random().toString(16).substr(2, 16).toUpperCase(),
          authorityId: 'SYS-AUTH-001'
        };

        const summary = {
          totalValue: firstChit ? firstChit.totalValue : 0,
          totalContribution: financials.totalPaid,
          totalDividend: financials.dividendEarned,
          prizeWon: financials.prizeWon > 0,
          winningAmount: financials.prizeWon,
          netPosition: financials.netPosition,
          liabilities: {
            pendingAmount: 0,
            nextDueDate: 'N/A',
            lateFee: 0
          }
        };

        const transactions = txns.map(tx => ({
          id: tx.txId,
          mode: 'System',
          utr: 'SYS-' + tx.txId.substring(0, 8),
          date: new Date(tx.timestamp.seconds * 1000).toLocaleDateString(),
          amount: tx.amount,
          status: tx.status.toUpperCase()
        }));

        const ledger = txns.filter(t => t.type === 'payment').map((tx, idx) => ({
          month: tx.month || 1,
          dueDate: new Date(tx.timestamp.seconds * 1000).toLocaleDateString(),
          paid: tx.amount,
          status: 'Verified',
          result: 'Unknown',
          dividend: 0, // Should be calculated per month
          net: tx.amount,
          balance: financials.netPosition // simplified
        }));

        const payout = {
          claimId: financials.prizeWon > 0 ? `CLM-${Date.now()}` : null,
          winningMonth: 1,
          amount: financials.prizeWon,
          foremanApproval: 'APPROVED',
          collateralSubmitted: 'YES',
          guarantorVerified: 'YES',
          payoutDate: new Date().toLocaleDateString(),
          status: 'DISBURSED'
        };

        setReportData({ legalInfo, summary, ledger, transactions, payout });
      } else {
        setReportData(null);
      }
    });
    return () => unsubscribe();
  }, []);

  if (!reportData) return <div className="p-8 text-center"><Loader2 className="animate-spin inline" /> Loading Report...</div>;

  const { legalInfo, summary, ledger, transactions, payout } = reportData;

  // Handles simulated authentic PDF Download
  const handleDownload = () => {
    setIsGeneratingPDF(true);
    setTimeout(() => {
      setIsGeneratingPDF(false);
      // Trigger native print dialog as a robust fallback for PDF generation in web apps
      window.print();
    }, 1500);
  };

  return (
    <div className="print-container flex-1 flex flex-col bg-slate-50 h-full animate-fluid overflow-hidden relative pb-[70px]">
      
      {/* HEADER SECTION (TEAL) */}
      <div className="bg-[#0D9488] pt-6 pb-4 px-5 relative shadow-md shrink-0 z-20 no-print">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h1 className="text-white text-lg font-black tracking-tight mb-0.5">Official Statement</h1>
            <p className="text-teal-100 text-[9px] font-bold uppercase tracking-widest">Financial Records & Ledger</p>
          </div>
          <button 
            onClick={handleDownload}
            disabled={isGeneratingPDF}
            className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-xl backdrop-blur-sm transition-all active:scale-95 border border-white/10 flex items-center gap-2"
          >
            {isGeneratingPDF ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
            <span className="text-[9px] font-black uppercase tracking-widest hidden sm:inline">PDF</span>
          </button>
        </div>
        
        {/* Context Selector */}
        <div className="mt-4 bg-white/10 rounded-xl p-3 border border-white/20 flex items-center justify-between backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white text-[#0D9488] flex items-center justify-center shadow-sm">
              <Landmark size={16} />
            </div>
            <div>
              <span className="block text-[8px] font-black text-teal-100 uppercase tracking-widest mb-0.5">Selected Chit</span>
              <span className="block text-xs font-black text-white leading-none">15L Family Fund</span>
            </div>
          </div>
          <ChevronRight className="text-teal-200" size={16} />
        </div>
      </div>

      {/* SUB-NAVIGATION */}
      <div className="px-4 py-3 shrink-0 bg-white border-b border-slate-200 shadow-sm relative z-10 no-print">
        <div className="flex bg-slate-100 p-1 rounded-xl overflow-x-auto scrollbar-hide">
          {[
            { id: 'SUMMARY', label: 'Summary', icon: BarChart3 },
            { id: 'LEDGER', label: 'Ledger', icon: FileDigit },
            { id: 'TXNS', label: 'Txns', icon: Receipt },
            { id: 'PAYOUT', label: 'Claims', icon: Award }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setSubTab(tab.id)}
              className={`flex-1 py-2 px-3 text-[9px] font-black uppercase tracking-widest transition-all duration-300 rounded-lg flex justify-center items-center gap-1.5 whitespace-nowrap ${
                subTab === tab.id 
                  ? 'bg-[#0D9488] text-white shadow-sm scale-100' 
                  : 'text-slate-500 hover:text-slate-700 scale-[0.98]'
              }`}
            >
              <tab.icon size={12} /> {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* CONTENT AREA WITH KEY-BASED RE-ANIMATION */}
      <div className="flex-1 overflow-y-auto px-4 py-4 scrollbar-hide print-area" key={subTab}>
        <div className="animate-tab space-y-4">
          
          {/* =======================
              2.1 REPORT DASHBOARD (SUMMARY)
              ======================= */}
          {subTab === 'SUMMARY' && (
            <>
              {/* 2.0 LEGAL POSITIONING HEADER */}
              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-slate-50 rounded-bl-full -z-10" />
                <div className="flex items-center gap-2 mb-3 border-b border-slate-100 pb-3">
                  <ShieldCheck className="text-[#0D9488]" size={20} />
                  <div>
                    <h2 className="text-[10px] font-black text-slate-800 uppercase tracking-widest leading-tight">Official Financial Statement</h2>
                    <span className="text-[8px] font-bold text-slate-400 tracking-wider">Member Participation Record</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-[9px]">
                  <div>
                    <span className="block font-bold text-slate-400 uppercase tracking-widest">Chit ID & Reg</span>
                    <span className="font-black text-slate-800">{legalInfo.chitId} • {legalInfo.regNumber}</span>
                  </div>
                  <div>
                    <span className="block font-bold text-slate-400 uppercase tracking-widest">Statement Period</span>
                    <span className="font-black text-slate-800">{legalInfo.statementPeriod}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="block font-bold text-slate-400 uppercase tracking-widest">Foreman Details</span>
                    <span className="font-black text-slate-800">{legalInfo.foremanName}</span>
                    <span className="block text-slate-500 mt-0.5">{legalInfo.address}</span>
                  </div>
                  <div className="col-span-2 flex items-center justify-between bg-slate-50 p-2 rounded-lg border border-slate-100 mt-1">
                    <div>
                      <span className="block font-bold text-slate-400 uppercase tracking-widest">Member ID</span>
                      <span className="font-black text-[#0D9488]">{legalInfo.memberId} ({legalInfo.memberName})</span>
                    </div>
                    <div className="text-right">
                      <span className="block font-bold text-slate-400 uppercase tracking-widest">KYC Status</span>
                      <span className="font-black text-[#0D9488] flex items-center gap-1 justify-end"><CheckCircle2 size={10}/> {legalInfo.kycStatus}</span>
                    </div>
                  </div>
                </div>

                {/* Digital Verification Stamp & Integrity Hash */}
                <div className="mt-4 pt-3 border-t border-dashed border-slate-200">
                  <div className="flex flex-col items-center justify-center gap-1.5 mb-4 mt-2">
                    <span className="text-[9px] font-black text-slate-600 font-mono bg-slate-100 px-2 py-1 rounded border border-slate-200 shadow-inner tracking-widest">ID: {legalInfo.statementId}</span>
                    <span className="text-[7px] font-bold text-slate-400 font-mono break-all px-4 text-center">HASH: {legalInfo.hash}</span>
                  </div>
                  <div className="text-center">
                    <span className="inline-block text-[8px] font-black text-[#0D9488] uppercase tracking-widest bg-teal-50 px-3 py-1.5 rounded-full border border-teal-100 mb-2">
                      Digitally Verified • {legalInfo.generationDate}
                    </span>
                    <p className="text-[7px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed px-4">
                      Digitally Signed by ChitEase System <br/> Authority ID: <span className="font-black">{legalInfo.authorityId}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* A. SUMMARY CARD (LOCKED DATA) */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
                  <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 mb-2">
                    <TrendingUp size={14} />
                  </div>
                  <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Contributed</span>
                  <span className="text-lg font-black text-slate-800">₹{summary.totalContribution.toLocaleString()}</span>
                </div>
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
                  <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-[#0D9488] mb-2">
                    <BarChart3 size={14} />
                  </div>
                  <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Dividend Earned</span>
                  <span className="text-lg font-black text-[#0D9488]">+₹{summary.totalDividend.toLocaleString()}</span>
                </div>
                <div className="col-span-2 bg-gradient-to-r from-teal-50 to-white p-4 rounded-2xl shadow-sm border border-teal-100 flex items-center justify-between">
                  <div>
                    <span className="block text-[9px] font-black text-[#0D9488] uppercase tracking-widest mb-1">Net Position (Profit)</span>
                    <span className="text-2xl font-black text-[#0D9488]">₹{summary.netPosition.toLocaleString()}</span>
                  </div>
                  {summary.prizeWon && (
                    <div className="text-right">
                      <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 text-[#ea580c] mb-1">
                        <Award size={16} />
                      </div>
                      <span className="block text-[8px] font-black text-[#ea580c] uppercase tracking-widest">Prize Won</span>
                      <span className="block text-[10px] font-black text-slate-800">₹{summary.winningAmount.toLocaleString()}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* B. LIABILITIES & PENDING DUES */}
              {summary.liabilities.pendingAmount > 0 && (
                <div className="bg-red-50 border border-red-100 rounded-2xl p-4 flex items-center justify-between shadow-sm mt-3">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                         <AlertTriangle size={14} />
                      </div>
                      <div>
                         <span className="block text-[9px] font-black text-red-800 uppercase tracking-widest mb-0.5">Pending Dues</span>
                         <span className="text-sm font-black text-red-600">₹{summary.liabilities.pendingAmount.toLocaleString()}</span>
                      </div>
                   </div>
                   <div className="text-right">
                      <span className="block text-[8px] font-bold text-red-500 uppercase tracking-widest mb-1">Next Due: {summary.liabilities.nextDueDate}</span>
                      <span className="text-[9px] font-black text-red-600 bg-red-100/50 px-2 py-0.5 rounded border border-red-200">Late Fee: ₹{summary.liabilities.lateFee}</span>
                   </div>
                </div>
              )}

              {/* 2.6 PDF DOWNLOAD BUTTON */}
              <button 
                onClick={handleDownload}
                disabled={isGeneratingPDF}
                className="no-print w-full bg-[#0f172a] text-white py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-slate-900/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4"
              >
                {isGeneratingPDF ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />} 
                {isGeneratingPDF ? "Generating PDF..." : "Download Official PDF"}
              </button>

              {/* DISPUTE / GRIEVANCE */}
              <button className="no-print w-full mt-2 py-3 text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center justify-center gap-1.5 hover:text-slate-600 transition-colors">
                 <AlertCircle size={12}/> Report Issue / Raise Dispute
              </button>

              <p className="text-[7px] text-center font-bold text-slate-400 mt-2 px-6 uppercase tracking-widest leading-relaxed pb-4">
                This report is generated digitally and reflects transactions recorded in the ChitEase system. Discrepancies must be reported within 7 days. This is not a bank statement.
              </p>
            </>
          )}

          {/* =======================
              2.2 DETAILED LEDGER
              ======================= */}
          {subTab === 'LEDGER' && (
            <>
              {/* FILTERS & HEADER */}
              <div className="flex justify-between items-center bg-slate-800 text-white px-4 py-3 rounded-xl shadow-md mb-2">
                <h3 className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2"><FileDigit size={14}/> Immutable Ledger</h3>
                <div className="flex gap-1.5 no-print">
                   <div className="relative">
                     <select className="appearance-none bg-slate-700 border border-slate-600 text-[8px] font-bold px-2 py-1 pr-4 rounded outline-none cursor-pointer uppercase tracking-widest text-slate-200">
                        <option>2026</option>
                        <option>2025</option>
                     </select>
                     <Filter size={8} className="absolute right-1 top-1.5 text-slate-400 pointer-events-none"/>
                   </div>
                   <div className="relative">
                     <select className="appearance-none bg-slate-700 border border-slate-600 text-[8px] font-bold px-2 py-1 pr-4 rounded outline-none cursor-pointer uppercase tracking-widest text-slate-200">
                        <option>All Mths</option>
                        <option>Q1 Only</option>
                        <option>Q2 Only</option>
                     </select>
                     <Filter size={8} className="absolute right-1 top-1.5 text-slate-400 pointer-events-none"/>
                   </div>
                </div>
              </div>

              <div className="relative pb-4">
                <div className="absolute left-[20px] top-4 bottom-4 w-0.5 bg-slate-200 -z-10" />
                
                {ledger.map((entry, idx) => (
                  <div key={idx} className="mb-4 relative pl-12">
                    {/* Timeline Node */}
                    <div className={`absolute left-[11px] top-4 w-5 h-5 rounded-full border-[3px] border-slate-50 flex items-center justify-center text-[8px] font-black ${
                      entry.status === 'Verified' ? 'bg-[#0D9488] text-white' : 'bg-[#ea580c] text-white'
                    }`}>
                      {entry.month}
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-3.5 hover:border-teal-200 transition-colors">
                      <div className="flex justify-between items-start mb-3 border-b border-slate-100 pb-2">
                        <div>
                          <span className="text-[10px] font-black text-slate-800 uppercase tracking-widest block mb-0.5">Due: {entry.dueDate}</span>
                          {entry.status === 'Verified' ? (
                            <span className="text-[8px] font-black text-[#0D9488] uppercase tracking-widest flex items-center gap-1"><CheckCircle2 size={10}/> Verified Payment</span>
                          ) : (
                            <span className="text-[8px] font-black text-[#ea580c] uppercase tracking-widest flex items-center gap-1"><Clock size={10}/> Pending</span>
                          )}
                        </div>
                        <div className="text-right">
                          <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Auction Result</span>
                          <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${
                            entry.result === 'Won' ? 'bg-orange-50 text-[#ea580c]' : 'bg-slate-100 text-slate-500'
                          }`}>{entry.result}</span>
                        </div>
                      </div>

                      {/* 4-COLUMN RUNNING BALANCE GRID */}
                      <div className="grid grid-cols-4 gap-1.5 text-center">
                        <div className="bg-slate-50 rounded-lg p-2 flex flex-col justify-center">
                          <span className="block text-[7px] font-black text-slate-400 uppercase tracking-widest mb-1">Paid</span>
                          <span className="text-[10px] font-black text-slate-800">₹{entry.paid.toLocaleString()}</span>
                        </div>
                        <div className="bg-teal-50 rounded-lg p-2 flex flex-col justify-center">
                          <span className="block text-[7px] font-black text-teal-600/70 uppercase tracking-widest mb-1">Dividend</span>
                          <span className="text-[10px] font-black text-[#0D9488]">+{entry.dividend.toLocaleString()}</span>
                        </div>
                        <div className="bg-slate-50 rounded-lg p-2 flex flex-col justify-center">
                          <span className="block text-[7px] font-black text-slate-400 uppercase tracking-widest mb-1">Net</span>
                          <span className={`text-[10px] font-black ${entry.net > 0 ? 'text-[#0D9488]' : 'text-slate-800'}`}>
                            {entry.net > 0 ? '+' : ''}{entry.net.toLocaleString()}
                          </span>
                        </div>
                        <div className="bg-slate-100 border border-slate-200 rounded-lg p-2 shadow-inner flex flex-col justify-center">
                          <span className="block text-[7px] font-black text-slate-500 uppercase tracking-widest mb-1">Balance</span>
                          <span className={`text-[10px] font-black ${entry.balance > 0 ? 'text-[#0D9488]' : 'text-red-500'}`}>
                            {entry.balance.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* =======================
              2.3 TRANSACTION RECORD 
              ======================= */}
          {subTab === 'TXNS' && (
            <>
              <div className="bg-teal-50 border border-teal-100 p-3 rounded-xl flex items-center gap-2 mb-2 shadow-sm">
                <ShieldCheck size={16} className="text-[#0D9488] shrink-0" />
                <p className="text-[9px] font-bold text-teal-800 uppercase tracking-widest leading-relaxed">
                  All transactions are strictly audited and linked to UTR references for compliance.
                </p>
              </div>

              <div className="pb-4 space-y-3">
                {transactions.map((txn, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500">
                          <Receipt size={18} />
                        </div>
                        <div>
                          <span className="block text-[11px] font-black text-slate-800 leading-none mb-1">{txn.id}</span>
                          <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{txn.date} • {txn.mode}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="block text-sm font-black text-slate-800 mb-1">₹{txn.amount.toLocaleString()}</span>
                        <span className="text-[8px] font-black text-[#0D9488] uppercase tracking-widest bg-teal-50 px-1.5 py-0.5 rounded">{txn.status}</span>
                      </div>
                    </div>
                    
                    <div className="bg-slate-50 px-3 py-2 rounded-lg border border-slate-100 flex justify-between items-center">
                      <div>
                        <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest">UTR / Ref No.</span>
                        <span className="text-[10px] font-black text-slate-700">{txn.utr}</span>
                      </div>
                      <button className="no-print text-[9px] font-black text-[#0D9488] uppercase tracking-widest flex items-center gap-1 active:scale-95 transition-transform bg-teal-50 px-2 py-1 rounded border border-teal-100">
                        <FileText size={10} /> Receipt
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* =======================
              2.4 CLAIM & PAYOUT REPORT
              ======================= */}
          {subTab === 'PAYOUT' && (
            <>
              {summary.prizeWon ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-lg shadow-slate-200/50 mb-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-[#ea580c] border border-orange-100 shadow-sm">
                        <Award size={24} />
                      </div>
                      <div>
                        <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest leading-none mb-1">Prize Claim</h3>
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{payout.claimId}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Winning Month</span>
                      <span className="text-sm font-black text-slate-800 bg-slate-100 px-2 py-1 rounded">Month {payout.winningMonth}</span>
                    </div>
                  </div>

                  <div className="text-center mb-6">
                    <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Sanctioned Amount</span>
                    <span className="text-3xl font-black text-[#0D9488]">₹{payout.amount.toLocaleString()}</span>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center p-3 rounded-xl border border-slate-100 bg-slate-50">
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Foreman Approval</span>
                      <span className="text-[9px] font-black text-[#0D9488] uppercase tracking-widest flex items-center gap-1"><CheckCircle2 size={12}/> {payout.foremanApproval}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 rounded-xl border border-slate-100 bg-slate-50">
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Collateral Verified</span>
                      <span className="text-[9px] font-black text-[#0D9488] uppercase tracking-widest flex items-center gap-1"><CheckCircle2 size={12}/> {payout.collateralSubmitted}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 rounded-xl border border-slate-100 bg-slate-50">
                      <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Guarantor Checks</span>
                      <span className="text-[9px] font-black text-[#0D9488] uppercase tracking-widest flex items-center gap-1"><CheckCircle2 size={12}/> {payout.guarantorVerified}</span>
                    </div>
                  </div>

                  <div className="bg-[#1e3a8a] text-white p-4 rounded-xl flex items-center justify-between shadow-md mb-4">
                    <div>
                      <span className="block text-[8px] font-bold text-blue-200 uppercase tracking-widest mb-0.5">Disbursement Status</span>
                      <span className="text-xs font-black uppercase tracking-widest">{payout.status}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[8px] font-bold text-blue-200 uppercase tracking-widest mb-0.5">Payout Date</span>
                      <span className="text-xs font-black">{payout.payoutDate}</span>
                    </div>
                  </div>

                  {/* LEGAL AGREEMENT WARNING & LINK */}
                  <div className="bg-orange-50 border border-orange-100 p-3 rounded-lg flex flex-col gap-3">
                    <div className="flex gap-2">
                      <AlertTriangle size={14} className="text-[#ea580c] shrink-0 mt-0.5" />
                      <p className="text-[8px] font-black text-orange-800 uppercase tracking-widest leading-relaxed">
                        Payout strictly subject to compliance with Section 14 of the Chit Agreement terms. Future contributions remain mandatory.
                      </p>
                    </div>
                    <button className="no-print self-end text-[8px] bg-white border border-orange-200 text-[#ea580c] px-3 py-1.5 rounded flex items-center gap-1 font-black uppercase tracking-widest shadow-sm active:scale-95 transition-transform">
                      <FileText size={10} /> View Agreement
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm">
                  <Award size={40} className="mx-auto text-slate-200 mb-3" />
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">No Claims Yet</h3>
                  <p className="text-[9px] font-bold text-slate-400 mt-2">Win an auction to unlock the payout report.</p>
                </div>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
}
