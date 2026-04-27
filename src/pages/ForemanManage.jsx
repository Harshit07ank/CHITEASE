import React, { useState, useMemo } from 'react';
import { useFirestoreCollection, FirebaseEngine } from '../hooks/useFirebase';
import { auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { getChitsByForeman, createChitFund } from '../services/chitService';
import {
  Home,
  LayoutGrid,
  Sparkles,
  Gavel,
  BarChart3,
  PlusCircle,
  Clock,
  ChevronRight,
  ShieldCheck,
  CreditCard,
  Users,
  Calendar,
  Layers,
  FileText,
  AlertCircle,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Landmark,
  Shield,
  Award,
  CheckCircle2,
  XCircle,
  Lock,
  Ticket,
  TicketCheck,
  Receipt,
  Activity,
  History,
  Zap
} from 'lucide-react';

/**
 * BRAND COLOR SCHEME
 */
const COLORS = {
  orange: "#F58220",
  green: "#008f72",
  teal: "#00dfbd",
  bg: "#f8fafc",
  slate: "#64748b",
  navy: "#0f172a"
};

/**
 * REUSABLE ICONS
 */
const BuildingIcon = () => (
  <div className="w-9 h-9 bg-orange-50 rounded-lg flex items-center justify-center relative overflow-hidden border border-orange-100 shrink-0">
    <div className="absolute inset-x-1 top-1 bottom-0.5 bg-orange-400 rounded-t-sm">
      <div className="grid grid-cols-2 gap-0.5 p-0.5">
        {[1, 2, 3, 4].map(i => <div key={i} className="h-0.5 bg-white/40 rounded-full" />)}
      </div>
    </div>
    <div className="absolute right-0.5 bottom-0.5 w-2 h-1 bg-[#F58220] rounded-sm" />
  </div>
);

const PDFIcon = () => (
  <div className="relative w-8 h-10 bg-red-50 rounded border border-red-200 flex flex-col items-center justify-center overflow-hidden mx-auto mb-2">
    <div className="absolute top-0 right-0 w-3 h-3 bg-red-100 border-b border-l border-red-200 rounded-bl" />
    <span className="text-[8px] font-black text-red-600 uppercase tracking-tighter bg-red-100 px-1 rounded mt-2">PDF</span>
  </div>
);

/**
 * AI Chatbot Floating Action Icon
 */
const AIChatbotIcon = ({ isActive }) => (
  <div className={`relative flex items-center justify-center w-[56px] h-[56px] rounded-full bg-gradient-to-br from-[#F97316] to-[#EA580C] shadow-[0_4px_20px_rgba(249,115,22,0.45)] -mt-[32px] z-[60] transition-all duration-300 active:scale-95 ${isActive ? 'scale-105 shadow-[0_6px_25px_rgba(249,115,22,0.6)]' : ''}`}>
    <svg className="w-8 h-8 z-10" viewBox="0 0 20 20" fill="none">
      <rect x="3" y="6" width="5" height="8" rx="2.5" fill="#14B8A6" />
      <rect x="12" y="6" width="5" height="8" rx="2.5" fill="#14B8A6" />
    </svg>
    <span className={`absolute w-[12px] h-[24px] rounded-[3px] bg-[#F97316] top-[-7px] left-[-12px] transition-all duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${isActive ? 'opacity-100 translate-y-[25px]' : 'opacity-0'}`} />
    <span className={`absolute w-[12px] h-[24px] rounded-[3px] bg-[#F97316] top-[-7px] right-[-12px] transition-all duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] delay-[50ms] ${isActive ? 'opacity-100 translate-y-[25px]' : 'opacity-0'}`} />
  </div>
);

const FormField = ({ label, placeholder, type = "text", value, onChange, suffix }) => (
  <div className="mb-3">
    <label className="block text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1.5 ml-1">{label}</label>
    <div className="relative group">
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full bg-white border border-slate-200 rounded-xl py-3 px-4 text-xs font-bold text-slate-700 placeholder:text-slate-300 outline-none focus:border-[#F58220] focus:ring-4 focus:ring-orange-50 transition-all shadow-sm"
      />
      {suffix && <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[9px] font-black text-slate-300 uppercase">{suffix}</div>}
    </div>
  </div>
);

const SectionHeader = ({ number, title }) => (
  <div className="flex items-center gap-2 mt-5 mb-3">
    <span className="text-[#F58220] font-black text-[10px] bg-orange-50 w-5 h-5 rounded flex items-center justify-center">{number}</span>
    <h2 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{title}</h2>
    <div className="flex-1 h-[1px] bg-slate-100" />
  </div>
);

/**
 * Nested View: Group Details & Foreman Management
 */
const GroupDetailView = ({ group, onBack }) => {
  const [activeSubTab, setActiveSubTab] = useState('manage'); // 'overview' | 'manage'
  const [manageTab, setManageTab] = useState('control'); // 'control' | 'members' | 'payments' | 'ledger'
  const [isDocsOpen, setIsDocsOpen] = useState(true);

  // LIFECYCLE STATE: IDLE -> COLLECTION -> LOCKED -> AUCTION -> COMPLETED
  const [lifecycleStatus, setLifecycleStatus] = useState('IDLE');

  // MEMBER DETAILS VIEW STATE
  const [selectedMember, setSelectedMember] = useState(null);

  // SYSTEM STATE: Members Data
  // In a real flow, this would come from the Chit document's members collection
  // For now, we will use an empty array if no members are fetched.
  const [members, setMembers] = useState(group.membersList || []);

  // ENGINE: Dynamically calculate tickets based on state
  const processedMembers = useMemo(() => {
    return members.map(member => {
      let ticketStatus = 'Not Generated';
      if (member.hasWon) ticketStatus = 'Used';
      else if (member.kyc === 'Verified' && member.paymentStatus === 'Verified') ticketStatus = 'Generated';

      return {
        ...member,
        ticketStatus,
        eligible: ticketStatus === 'Generated'
      };
    });
  }, [members]);

  // COMPUTED METRICS
  const ticketsGenerated = processedMembers.filter(m => m.ticketStatus === 'Generated').length;
  const pendingPayments = processedMembers.filter(m => m.paymentStatus === 'Pending');

  // ACTIONS
  const handleVerifyPayment = (id) => {
    setMembers(prev => prev.map(m => m.id === id ? { ...m, paymentStatus: 'Verified' } : m));
    // Immediately update selected member UI so changes reflect without closing overlay
    if (selectedMember && selectedMember.id === id) {
      setSelectedMember(prev => ({ ...prev, paymentStatus: 'Verified', ticketStatus: 'Generated' }));
    }
  };

  const handleRejectPayment = (id) => {
    setMembers(prev => prev.map(m => m.id === id ? { ...m, paymentStatus: 'Rejected' } : m));
    if (selectedMember && selectedMember.id === id) {
      setSelectedMember(prev => ({ ...prev, paymentStatus: 'Rejected', ticketStatus: 'Not Generated' }));
    }
  };

  const advanceLifecycle = (newStatus) => {
    setLifecycleStatus(newStatus);
  };

  return (
    <div className="absolute inset-0 z-50 bg-slate-50 flex flex-col animate-fluid">
      {/* Top Navigation */}
      <div className="bg-white px-4 py-4 flex items-center justify-between border-b border-slate-100 shadow-sm relative z-20">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-50 text-slate-600 active:scale-90 transition-all">
          <ArrowLeft size={20} />
        </button>
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveSubTab('overview')}
            className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeSubTab === 'overview' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400'}`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveSubTab('manage')}
            className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeSubTab === 'manage' ? 'bg-[#F58220] text-white shadow-sm' : 'text-slate-400'}`}
          >
            Manage
          </button>
        </div>
        <div className="w-8" />
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {activeSubTab === 'overview' ? (
          /* OVERVIEW TAB */
          <div className="pb-24">
            <div className="bg-white py-6 text-center border-b border-slate-100 mb-2">
              <h1 className="text-3xl font-black text-[#1e3a8a] flex items-center justify-center gap-2">
                <span className="text-[#1e3a8a]">₹</span>
                {group.totalValue?.toLocaleString() || 0}
                <span className="text-sm font-bold text-slate-500 uppercase tracking-widest ml-1">Chit Value</span>
              </h1>
            </div>

            <div className="bg-white p-5 border-y border-slate-100 mb-2 grid grid-cols-2 gap-y-4 gap-x-4">
              <div>
                <span className="block text-[10px] font-bold text-slate-400">Subscription Value</span>
                <div className="font-black text-slate-800 text-sm">₹{group.monthlyContribution?.toLocaleString() || 0} <span className="text-[9px] font-bold text-slate-400 uppercase">/Month</span></div>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400">First Auction Date</span>
                <div className="font-black text-slate-800 text-sm">10-11-2025</div>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400">Duration</span>
                <div className="font-black text-slate-800 text-sm">{group.maxMembers || 0} Months</div>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400">Auctions</span>
                <div className="font-black text-slate-800 text-sm">Monthly</div>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400">PSO No.</span>
                <div className="font-black text-[#008f72] text-sm flex items-center gap-1">SC180925P138 <ChevronRight size={12} /></div>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400">Group Name</span>
                <div className="font-black text-slate-800 text-sm">{group.name || group.id}</div>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400">Dividend Upto</span>
                <div className="font-black text-slate-800 text-sm">₹{((group.totalValue || 0) * 0.05).toLocaleString()}</div>
              </div>
              <div>
                <span className="block text-[10px] font-bold text-slate-400">Months Completed</span>
                <div className="font-black text-slate-800 text-sm">{group.currentMonth || 1} / {group.maxMembers || 0}</div>
              </div>
            </div>

            <div className="bg-white border-y border-slate-100 mb-2">
              <button
                onClick={() => setIsDocsOpen(!isDocsOpen)}
                className="w-full px-5 py-4 flex items-center justify-between text-[#1e3a8a] font-black"
              >
                <span className="text-sm">Documents & PSO</span>
                {isDocsOpen ? <ChevronUp size={20} className="text-[#F58220]" /> : <ChevronDown size={20} className="text-[#F58220]" />}
              </button>
              {isDocsOpen && (
                <div className="px-5 pb-5 grid grid-cols-3 gap-2 border-t border-slate-50 pt-4">
                  <button className="text-center group active:scale-95 transition-transform">
                    <PDFIcon />
                    <span className="text-[9px] font-bold text-slate-500 group-hover:text-[#F58220] transition-colors">PSO Certificate</span>
                  </button>
                  <button className="text-center group active:scale-95 transition-transform">
                    <PDFIcon />
                    <span className="text-[9px] font-bold text-slate-500 group-hover:text-[#F58220] transition-colors">FDR Certificate</span>
                  </button>
                  <button className="text-center group active:scale-95 transition-transform">
                    <PDFIcon />
                    <span className="text-[9px] font-bold text-slate-500 group-hover:text-[#F58220] transition-colors">Draft Agreement</span>
                  </button>
                </div>
              )}
            </div>

            <div className="bg-white border-y border-slate-100 p-5 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Foreman Profile</h3>
                <button className="text-[9px] font-black text-[#F58220] uppercase tracking-widest active:scale-95 transition-transform">View Full</button>
              </div>

              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center border border-orange-100 shadow-sm shrink-0">
                  <span className="text-[#F58220] font-black text-lg tracking-tighter">FW</span>
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-800 leading-tight mb-1">Family Wealth Managers</h4>
                  <span className="inline-flex items-center gap-1 bg-green-50 text-[#008f72] px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border border-green-100/50">
                    <ShieldCheck size={10} /> Verified Foreman
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Chit Compliance</span>
                  <span className="text-xs font-black text-[#008f72] flex items-center gap-1"><CheckCircle2 size={12} /> 100% Clear</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Active Chits</span>
                  <span className="text-xs font-black text-slate-800">4 Groups</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Completed Chits</span>
                  <span className="text-xs font-black text-slate-800">12 Groups</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Previous Chits</span>
                  <span className="text-xs font-black text-slate-800">16 Total Run</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 col-span-2 flex justify-between items-center">
                  <div>
                    <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Group Operations</span>
                    <span className="text-[10px] font-bold text-slate-600">Managing ₹15 Lakh+ Family Assets</span>
                  </div>
                  <Award size={20} className="text-[#F58220] opacity-50" />
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* MANAGE TAB */
          <div className="pb-24 relative">

            {/* MEMBER PROFILE OVERLAY */}
            {selectedMember && (
              <div className="absolute inset-0 z-40 bg-slate-50 flex flex-col animate-fluid">
                <div className="bg-white px-4 py-4 flex items-center gap-3 border-b border-slate-100 shadow-sm relative z-20">
                  <button onClick={() => setSelectedMember(null)} className="p-2 -ml-2 rounded-full hover:bg-slate-50 text-slate-600 active:scale-90 transition-all">
                    <ArrowLeft size={20} />
                  </button>
                  <div>
                    <h2 className="text-sm font-black text-slate-800 leading-none mb-1">{selectedMember.name}</h2>
                    <span className="text-[9px] font-black text-[#F58220] tracking-widest uppercase">{selectedMember.id}</span>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-5 space-y-4">

                  {/* If Payment is Pending, Show the Integrated Receipt & Verification UI */}
                  {selectedMember.paymentStatus === 'Pending' && (
                    <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-lg shadow-slate-200/50 mb-6">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <span className="text-[9px] font-bold text-slate-400 border border-slate-200 px-1.5 py-0.5 rounded bg-slate-50 uppercase tracking-widest">
                            {selectedMember.txnId}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="block text-sm font-black text-[#1e3a8a]">₹{parseInt(group.contribution).toLocaleString()}</span>
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Month: {group.current_month || 1}</span>
                        </div>
                      </div>

                      <div className="h-32 bg-slate-50 rounded-xl flex flex-col items-center justify-center text-[10px] font-bold text-slate-400 mb-4 border border-dashed border-slate-200">
                        <FileText size={28} className="mb-2 opacity-50" />
                        [Receipt Image Preview]
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleVerifyPayment(selectedMember.id)}
                          disabled={lifecycleStatus !== 'COLLECTION' && lifecycleStatus !== 'IDLE'}
                          className={`flex-[2] py-3.5 rounded-xl flex items-center justify-center gap-1.5 text-[9px] font-black uppercase tracking-widest shadow-md transition-all active:scale-[0.98] ${(lifecycleStatus === 'COLLECTION' || lifecycleStatus === 'IDLE') ? 'bg-[#008f72] hover:bg-teal-700 text-white' : 'bg-slate-200 text-slate-400 shadow-none'}`}
                        >
                          <TicketCheck size={14} /> Verify & Mint Ticket
                        </button>
                        <button
                          onClick={() => handleRejectPayment(selectedMember.id)}
                          disabled={lifecycleStatus !== 'COLLECTION' && lifecycleStatus !== 'IDLE'}
                          className={`flex-1 py-3.5 rounded-xl flex items-center justify-center gap-1 text-[9px] font-black uppercase transition-all active:scale-[0.98] ${(lifecycleStatus === 'COLLECTION' || lifecycleStatus === 'IDLE') ? 'bg-red-50 text-red-600 border border-red-100 hover:bg-red-600 hover:text-white' : 'bg-slate-50 text-slate-400 border border-slate-100'}`}
                        >
                          <XCircle size={14} /> Reject
                        </button>
                      </div>

                      {lifecycleStatus !== 'IDLE' && lifecycleStatus !== 'COLLECTION' && (
                        <div className="mt-3 text-center text-[8px] font-black text-orange-500 uppercase tracking-widest flex items-center justify-center gap-1">
                          <Lock size={10} /> Actions locked in current phase
                        </div>
                      )}
                    </div>
                  )}

                  {/* Base Profile Status Card */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Current Cycle Status</h3>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <ShieldCheck size={16} className={selectedMember.kyc === 'Verified' ? 'text-[#008f72]' : 'text-slate-300'} />
                          <span className="text-xs font-black text-slate-700">KYC Status</span>
                        </div>
                        <span className={`text-[9px] font-black uppercase px-2 py-1 rounded ${selectedMember.kyc === 'Verified' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>{selectedMember.kyc}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Receipt size={16} className={selectedMember.paymentStatus === 'Verified' ? 'text-[#008f72]' : 'text-slate-300'} />
                          <span className="text-xs font-black text-slate-700">Month Payment</span>
                        </div>
                        <span className={`text-[9px] font-black uppercase px-2 py-1 rounded ${selectedMember.paymentStatus === 'Verified' ? 'bg-green-50 text-green-600' : selectedMember.paymentStatus === 'Pending' ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'}`}>{selectedMember.paymentStatus}</span>
                      </div>
                    </div>

                    <div className={`mt-4 p-3 rounded-xl border flex items-center justify-between transition-colors ${selectedMember.ticketStatus === 'Generated' ? 'bg-teal-50 border-teal-200' : 'bg-slate-50 border-slate-200'}`}>
                      <div className="flex items-center gap-2">
                        <Ticket size={16} className={selectedMember.ticketStatus === 'Generated' ? 'text-[#008f72]' : 'text-slate-400'} />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-700">Auction Ticket</span>
                      </div>
                      <span className={`text-[10px] font-black uppercase ${selectedMember.ticketStatus === 'Generated' ? 'text-[#008f72]' : 'text-slate-400'}`}>{selectedMember.ticketStatus}</span>
                    </div>
                  </div>

                  {/* Historical Record Card */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Historical Record</h3>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-slate-50 p-3 rounded-xl">
                        <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Joined Date</span>
                        <span className="text-xs font-black text-slate-700">{selectedMember.joined}</span>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-xl">
                        <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Paid</span>
                        <span className="text-xs font-black text-[#1e3a8a]">₹{selectedMember.totalPaid.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Award size={18} className="text-[#F58220]" />
                        <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest">Prizes Won</span>
                      </div>
                      <span className="text-sm font-black text-[#F58220]">₹{selectedMember.prizes.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white border-b border-slate-100 overflow-x-auto scrollbar-hide">
              <div className="flex justify-around px-2">
                {[
                  { id: 'control', label: 'Control', icon: Activity },
                  { id: 'members', label: 'Members', icon: Users },
                  { id: 'payments', label: 'Payments', icon: Receipt }
                ].map(tab => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setManageTab(tab.id)}
                      className={`flex-1 py-3.5 flex flex-col items-center gap-1 text-[9px] font-black uppercase tracking-widest border-b-2 transition-all ${manageTab === tab.id ? 'border-[#F58220] text-[#F58220]' : 'border-transparent text-slate-400'}`}
                    >
                      <Icon size={14} />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-4">
              {manageTab === 'control' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
                      <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Current Month</span>
                      <div className="flex items-center gap-2">
                        <Clock size={16} className="text-slate-400" />
                        <span className="text-lg font-black text-slate-800">{group.currentMonth || 1} <span className="text-xs text-slate-400">/ {group.maxMembers || 0}</span></span>
                      </div>
                    </div>
                    <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
                      <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Pending Payments</span>
                      <div className="flex items-center gap-2">
                        <AlertCircle size={16} className={pendingPayments.length > 0 ? "text-orange-500" : "text-[#008f72]"} />
                        <span className="text-lg font-black text-slate-800">{pendingPayments.length}</span>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 p-3 rounded-2xl border border-orange-200 shadow-sm col-span-2 flex items-center justify-between">
                      <div>
                        <span className="block text-[8px] font-black text-[#F58220] uppercase tracking-widest mb-0.5">Tickets Generated</span>
                        <span className="text-lg font-black text-slate-800">{ticketsGenerated} <span className="text-xs font-bold text-slate-500">/ {processedMembers.length} Members</span></span>
                      </div>
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                        <Ticket size={20} className="text-[#F58220]" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col gap-3">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="font-bold text-slate-500 uppercase tracking-widest">System Phase:</span>
                      <span className={`font-black px-2 py-1 rounded text-white ${lifecycleStatus === 'IDLE' ? 'bg-slate-400' : 'bg-[#008f72]'}`}>{lifecycleStatus}</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="font-bold text-slate-500 uppercase tracking-widest">Auction Status:</span>
                      <span className={`font-black px-2 py-1 rounded ${lifecycleStatus === 'AUCTION' ? 'bg-[#F58220] text-white' : 'bg-slate-100 text-slate-800'}`}>
                        {lifecycleStatus === 'AUCTION' ? 'ACTIVE' : lifecycleStatus === 'COMPLETED' ? 'COMPLETED' : 'NOT STARTED'}
                      </span>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                    <h3 className="text-[10px] font-black text-slate-800 uppercase tracking-widest mb-4 border-b border-slate-100 pb-2">Lifecycle Execution</h3>
                    <div className="space-y-3 relative">
                      <div className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-slate-100 -z-10" />

                      <button
                        onClick={() => advanceLifecycle('COLLECTION')}
                        disabled={lifecycleStatus !== 'IDLE'}
                        className={`w-full py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md flex justify-start px-4 items-center gap-3 active:scale-[0.98] transition-all ${lifecycleStatus === 'IDLE' ? 'bg-[#F58220] text-white' : 'bg-slate-50 text-slate-400 border border-slate-100 shadow-none'}`}
                      >
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] ${lifecycleStatus === 'IDLE' ? 'bg-white/20' : 'bg-slate-200'}`}>1</div>
                        {lifecycleStatus === 'IDLE' ? 'Start Collection Month' : 'Collection Started'}
                      </button>

                      <button
                        onClick={() => advanceLifecycle('LOCKED')}
                        disabled={lifecycleStatus !== 'COLLECTION'}
                        className={`w-full py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md flex justify-start px-4 items-center gap-3 active:scale-[0.98] transition-all ${lifecycleStatus === 'COLLECTION' ? 'bg-[#F58220] text-white' : 'bg-slate-50 text-slate-400 border border-slate-100 shadow-none'}`}
                      >
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] ${lifecycleStatus === 'COLLECTION' ? 'bg-white/20' : 'bg-slate-200'}`}>2</div>
                        Close Payments & Lock
                      </button>

                      <button
                        onClick={() => advanceLifecycle('AUCTION')}
                        disabled={lifecycleStatus !== 'LOCKED'}
                        className={`w-full py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md flex justify-start px-4 items-center gap-3 active:scale-[0.98] transition-all ${lifecycleStatus === 'LOCKED' ? 'bg-[#F58220] text-white' : 'bg-slate-50 text-slate-400 border border-slate-100 shadow-none'}`}
                      >
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] ${lifecycleStatus === 'LOCKED' ? 'bg-white/20' : 'bg-slate-200'}`}>3</div>
                        Start Auction Room
                      </button>

                      <button
                        onClick={() => advanceLifecycle('COMPLETED')}
                        disabled={lifecycleStatus !== 'AUCTION'}
                        className={`w-full py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md flex justify-start px-4 items-center gap-3 active:scale-[0.98] transition-all ${lifecycleStatus === 'AUCTION' ? 'bg-[#1e3a8a] text-white' : 'bg-slate-50 text-slate-400 border border-slate-100 shadow-none'}`}
                      >
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] ${lifecycleStatus === 'AUCTION' ? 'bg-white/20' : 'bg-slate-200'}`}>4</div>
                        End Auction <span className={`ml-auto text-[7px] px-1.5 py-0.5 rounded flex items-center gap-1 ${lifecycleStatus === 'AUCTION' ? 'bg-blue-800' : 'bg-slate-200'}`}><Lock size={8} /> Auto-Ledger</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {manageTab === 'members' && (
                <div className="space-y-3">
                  <div className="flex justify-between items-center px-1 mb-2">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Master Roster</h3>
                    <span className="text-[9px] font-bold text-slate-500">{processedMembers.length} Members</span>
                  </div>

                  {processedMembers.map(member => (
                    <div
                      key={member.id}
                      onClick={() => setSelectedMember(member)}
                      className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm relative overflow-hidden flex flex-col gap-3 cursor-pointer active:scale-[0.98] transition-transform hover:border-orange-200 group"
                    >
                      {member.hasWon && <div className="absolute left-0 top-0 bottom-0 w-1 bg-purple-500" />}

                      <div className="flex justify-between items-start">
                        <div className="pl-2">
                          <span className="text-[9px] font-black text-slate-400 group-hover:text-[#F58220] transition-colors">{member.id}</span>
                          <h4 className="text-xs font-black text-slate-800 mb-0.5">{member.name}</h4>
                        </div>
                        <div className="flex flex-col items-end gap-1.5">
                          <span className={`text-[8px] font-black px-2 py-0.5 rounded uppercase ${member.kyc === 'Verified' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
                            KYC: {member.kyc}
                          </span>
                          <span className={`text-[8px] font-black px-2 py-0.5 rounded uppercase ${member.paymentStatus === 'Verified' ? 'bg-green-50 text-green-600' : member.paymentStatus === 'Pending' ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'}`}>
                            Pay: {member.paymentStatus}
                          </span>
                        </div>
                      </div>

                      <div className={`p-2.5 rounded-lg flex items-center justify-between border ${member.ticketStatus === 'Generated' ? 'bg-teal-50 border-teal-200' :
                          member.ticketStatus === 'Used' ? 'bg-slate-50 border-slate-200 opacity-70' :
                            'bg-red-50 border-red-100'
                        }`}>
                        <div className="flex items-center gap-2">
                          {member.ticketStatus === 'Generated' ? <TicketCheck size={16} className="text-[#008f72]" /> :
                            member.ticketStatus === 'Used' ? <Lock size={16} className="text-slate-400" /> :
                              <Ticket size={16} className="text-red-400" />}
                          <span className="text-[9px] font-black text-slate-700 uppercase tracking-widest">Auction Ticket</span>
                        </div>
                        <span className={`text-[9px] font-black uppercase ${member.ticketStatus === 'Generated' ? 'text-[#008f72]' :
                            member.ticketStatus === 'Used' ? 'text-slate-400' :
                              'text-red-500'
                          }`}>
                          {member.ticketStatus}
                        </span>
                      </div>

                      {/* INLINE PAYMENT VERIFICATION ENGINE */}
                      {member.paymentStatus === 'Pending' && (
                        <div className="mt-1 pt-3 border-t border-slate-100 cursor-default" onClick={e => e.stopPropagation()}>
                          <div className="flex justify-between items-center mb-3">
                            <div className="flex items-center gap-2">
                              <Receipt size={14} className="text-[#F58220]" />
                              <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Pending Receipt</span>
                            </div>
                            <span className="text-[9px] font-bold text-slate-400 border border-slate-200 px-1.5 py-0.5 rounded bg-slate-50 uppercase tracking-widest">{member.txnId}</span>
                          </div>

                          <div className="h-24 bg-slate-50 rounded-lg flex flex-col items-center justify-center text-[10px] font-bold text-slate-400 mb-3 border border-dashed border-slate-200">
                            <FileText size={20} className="mb-1 opacity-50" />
                            [Receipt Preview]
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={() => handleVerifyPayment(member.id)}
                              disabled={lifecycleStatus !== 'COLLECTION' && lifecycleStatus !== 'IDLE'}
                              className={`flex-[2] py-2.5 rounded-lg flex items-center justify-center gap-1.5 text-[9px] font-black uppercase tracking-widest shadow-sm transition-all active:scale-[0.98] ${(lifecycleStatus === 'COLLECTION' || lifecycleStatus === 'IDLE') ? 'bg-[#008f72] hover:bg-teal-700 text-white' : 'bg-slate-200 text-slate-400 shadow-none'}`}
                            >
                              <TicketCheck size={12} /> Verify & Mint
                            </button>
                            <button
                              onClick={() => handleRejectPayment(member.id)}
                              disabled={lifecycleStatus !== 'COLLECTION' && lifecycleStatus !== 'IDLE'}
                              className={`flex-1 py-2.5 rounded-lg flex items-center justify-center gap-1 text-[9px] font-black uppercase transition-all active:scale-[0.98] ${(lifecycleStatus === 'COLLECTION' || lifecycleStatus === 'IDLE') ? 'bg-red-50 text-red-600 border border-red-100 hover:bg-red-600 hover:text-white' : 'bg-slate-50 text-slate-400 border border-slate-100'}`}
                            >
                              <XCircle size={12} /> Reject
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {manageTab === 'payments' && (
                <div className="space-y-3">
                  <div className="bg-slate-800 text-white p-3 rounded-xl shadow-md flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <ShieldCheck size={16} className="text-[#00dfbd]" />
                      <span className="text-[9px] font-bold tracking-widest uppercase">Verification Engine</span>
                    </div>
                    <span className="text-[8px] bg-slate-700 px-2 py-1 rounded font-black uppercase">Auto-mints Tickets</span>
                  </div>

                  {lifecycleStatus !== 'IDLE' && lifecycleStatus !== 'COLLECTION' && (
                    <div className="bg-orange-50 border border-orange-200 text-orange-700 p-3 rounded-xl text-[9px] font-black uppercase tracking-widest text-center flex items-center justify-center gap-2 mb-3">
                      <Lock size={14} /> Payments Locked for Current Phase
                    </div>
                  )}

                  {pendingPayments.length === 0 ? (
                    <div className="text-center py-10 bg-white rounded-xl border border-slate-100 shadow-sm">
                      <CheckCircle2 size={32} className="mx-auto text-[#008f72] mb-3 opacity-50" />
                      <h3 className="text-[11px] font-black text-slate-700 uppercase tracking-widest">All Caught Up</h3>
                      <p className="text-[9px] text-slate-400 font-bold mt-1">No pending receipts to verify.</p>
                    </div>
                  ) : (
                    pendingPayments.map(member => (
                      <div key={member.id} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm relative mb-3">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] font-black text-[#F58220]">{member.id}</span>
                              <span className="text-[8px] font-bold text-slate-400 border border-slate-200 px-1 rounded bg-slate-50 uppercase tracking-widest">{member.txnId}</span>
                            </div>
                            <h4 className="text-xs font-black text-slate-800 mt-0.5">{member.name}</h4>
                          </div>
                          <div className="text-right">
                            <span className="block text-xs font-black text-[#1e3a8a]">₹{parseInt(group.contribution).toLocaleString()}</span>
                            <span className="text-[8px] font-bold text-slate-400 uppercase">Month: {group.current_month || 1}</span>
                          </div>
                        </div>

                        <div className="h-28 bg-slate-50 rounded-lg flex flex-col items-center justify-center text-[10px] font-bold text-slate-400 mb-4 border border-dashed border-slate-200">
                          <FileText size={24} className="mb-2 opacity-50" />
                          [Receipt Image Preview]
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => handleVerifyPayment(member.id)}
                            disabled={lifecycleStatus !== 'COLLECTION' && lifecycleStatus !== 'IDLE'}
                            className={`flex-[2] py-3 rounded-xl flex items-center justify-center gap-1.5 text-[9px] font-black uppercase tracking-widest shadow-md transition-all active:scale-[0.98] ${(lifecycleStatus === 'COLLECTION' || lifecycleStatus === 'IDLE') ? 'bg-[#008f72] hover:bg-teal-700 text-white' : 'bg-slate-200 text-slate-400 shadow-none'}`}
                          >
                            <TicketCheck size={14} /> Verify & Mint Ticket
                          </button>
                          <button
                            onClick={() => handleRejectPayment(member.id)}
                            disabled={lifecycleStatus !== 'COLLECTION' && lifecycleStatus !== 'IDLE'}
                            className={`flex-1 py-3 rounded-xl flex items-center justify-center gap-1 text-[9px] font-black uppercase transition-all active:scale-[0.98] ${(lifecycleStatus === 'COLLECTION' || lifecycleStatus === 'IDLE') ? 'bg-red-50 text-red-600 border border-red-100 hover:bg-red-600 hover:text-white' : 'bg-slate-50 text-slate-400 border border-slate-100'}`}
                          >
                            <XCircle size={14} /> Reject
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Main Manage Groups View (List & Create)
 */
export const ManageGroupsView = ({ isActive }) => {
  const [subTab, setSubTab] = useState('current');
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [userId, setUserId] = useState(null);
  const [groups, setGroups] = useState([]);

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUserId(user.uid);
        const userGroups = await getChitsByForeman(user.uid);
        setGroups(userGroups);
      } else {
        setUserId(null);
        setGroups([]);
      }
    });
    return () => unsubscribe();
  }, []);

  const [formData, setFormData] = useState({
    name: '', value: '', members: '', duration: '',
    contributionMode: 'Auto', auctionMode: 'Live', auctionSchedule: '',
    minBid: '500', commission: '5', penaltyType: '%', penaltyValue: '2',
    deadline: '5', autoLock: true, allowLateJoin: false, notes: ''
  });

  const maxBid = useMemo(() => formData.value ? Math.floor(parseInt(formData.value) * 0.4) : 0, [formData.value]);

  const applyDefaults = () => {
    setFormData(prev => ({
      ...prev,
      duration: prev.members || '20',
      contributionMode: 'Auto',
      auctionMode: 'Live',
      auctionSchedule: '10th of Month',
      minBid: '500',
      commission: '5',
      penaltyType: '%',
      penaltyValue: '2',
      deadline: '5',
      autoLock: true,
      allowLateJoin: false
    }));
  };

  const handleCreate = async () => {
    if (!formData.name || !formData.value || !userId) return;
    
    const chitData = {
      name: formData.name,
      totalValue: parseInt(formData.value) || 0,
      maxMembers: parseInt(formData.members) || 20,
      minBidPercentage: parseInt(formData.minBid) / parseInt(formData.value) || 0.05,
      foremanCommissionPercentage: parseInt(formData.commission) / 100 || 0.05,
    };
    
    try {
      const newChitId = await createChitFund(userId, chitData);
      
      const newGroup = {
        id: newChitId,
        chitId: newChitId,
        name: chitData.name,
        totalValue: chitData.totalValue,
        maxMembers: chitData.maxMembers,
        monthlyContribution: Math.floor(chitData.totalValue / chitData.maxMembers),
        status: 'OPEN',
        currentMembers: 0,
        currentMonth: 1
      };

      setGroups([newGroup, ...groups]);
      
      setSubTab('current');
      setFormData({
        name: '', value: '', members: '', duration: '',
        contributionMode: 'Auto', auctionMode: 'Live', auctionSchedule: '',
        minBid: '500', commission: '5', penaltyType: '%', penaltyValue: '2',
        deadline: '5', autoLock: true, allowLateJoin: false, notes: ''
      });
    } catch (error) {
       console.error("Error creating chit fund:", error);
    }
  };

  if (!isActive) return null;

  if (selectedGroup) {
    return <GroupDetailView group={selectedGroup} onBack={() => setSelectedGroup(null)} />;
  }

  return (
    <div className="flex-1 flex flex-col animate-fluid bg-slate-50 overflow-hidden h-full">
      <div className="bg-[#F58220] px-6 pt-10 pb-8 shadow-sm flex flex-col items-center relative z-20 border-b border-orange-600">
        <h1 className="text-white text-[14px] font-black uppercase tracking-[0.3em]">Manage Groups</h1>
        <div className="w-8 h-1 bg-white/40 rounded-full mt-2" />
      </div>

      <div className="px-5 pt-5 pb-3 relative z-30 bg-slate-50">
        <div className="bg-white p-1 rounded-xl flex gap-1 shadow-sm border border-slate-200">
          <button
            onClick={() => setSubTab('current')}
            className={`flex-1 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${subTab === 'current' ? 'bg-[#F58220] text-white shadow-sm' : 'text-slate-400'
              }`}
          >
            Chit Groups
          </button>
          <button
            onClick={() => setSubTab('create')}
            className={`flex-1 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${subTab === 'create' ? 'bg-[#F58220] text-white shadow-sm' : 'text-slate-400'
              }`}
          >
            Create Chit
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide px-4 pt-2 pb-32">
        {subTab === 'current' ? (
          <div className="space-y-3">
            {groups.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-3xl border border-slate-100">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">No Created Groups</p>
              </div>
            ) : groups.map((group, idx) => (
              <div key={group.id || idx} className="bg-white rounded-[20px] p-4 shadow-sm border border-slate-200 relative">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <BuildingIcon />
                    <div>
                      <h3 className="text-slate-800 font-black text-[12px] uppercase leading-tight mb-0.5">{group.name}</h3>
                      <span className="text-[9px] font-black text-[#F58220] tracking-tight">{group.id}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="bg-slate-100 text-slate-500 text-[8px] font-black px-2 py-0.5 rounded-sm uppercase">
                      {group.status}
                    </span>
                    <div className="text-[10px] font-black text-slate-300 mt-0.5">0%</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="p-2.5 bg-slate-50/80 rounded-xl border border-slate-100/50">
                    <span className="block text-[7px] font-black text-slate-400 uppercase tracking-widest mb-1">Joined Members</span>
                    <span className="text-[11px] font-black text-slate-800">{group.currentMembers || 0} / {group.maxMembers || 0}</span>
                  </div>
                  <div className="p-2.5 bg-slate-50/80 rounded-xl border border-slate-100/50">
                    <span className="block text-[7px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Value</span>
                    <span className="text-[11px] font-black text-[#008f72]">₹{group.totalValue?.toLocaleString() || 0}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-50">
                  <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-50 rounded text-[7px] font-black text-slate-600 uppercase">
                    Auction: {group.auction_status || 'NOT STARTED'}
                  </div>
                  <div className="flex items-center gap-1.5 px-2 py-1 bg-teal-50 rounded text-[7px] font-black text-[#008f72] uppercase">
                    Ledger: {group.ledger_initialized ? 'ACTIVE' : 'READY'}
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="text-[9px] font-bold text-slate-500">Month: <span className="text-slate-800 font-black">{group.currentMonth || 1}</span></div>
                  <button
                    onClick={() => setSelectedGroup(group)}
                    className="bg-orange-50 hover:bg-[#F58220] hover:text-white text-[#F58220] px-4 py-1.5 rounded-full font-black text-[9px] uppercase tracking-widest active:scale-95 transition-all shadow-sm"
                  >
                    VIEW DETAILS
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-[24px] p-5 shadow-sm border border-slate-100 mb-8">
            <div className="flex justify-between items-center mt-2 mb-4">
              <SectionHeader number="1" title="Basic Details" />
              <button onClick={applyDefaults} className="flex items-center gap-1 text-[8px] font-black bg-teal-50 text-[#008f72] px-2 py-1.5 rounded uppercase tracking-widest active:scale-95 transition-all">
                <Zap size={10} /> Auto-Fill Standard
              </button>
            </div>
            <FormField label="Chit Name" placeholder="e.g. Monthly Savings Fund" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Total Value" placeholder="100000" type="number" suffix="₹" value={formData.value} onChange={e => setFormData({ ...formData, value: e.target.value })} />
              <FormField label="Members" placeholder="20" type="number" value={formData.members} onChange={e => setFormData({ ...formData, members: e.target.value, duration: e.target.value })} />
            </div>
            <FormField label="Duration (Months)" placeholder="20" type="number" value={formData.duration} onChange={e => setFormData({ ...formData, duration: e.target.value })} />

            <SectionHeader number="2" title="Contribution" />
            <div className="flex gap-2 mb-3">
              {['Auto', 'Manual'].map(mode => (
                <button
                  key={mode}
                  onClick={() => setFormData({ ...formData, contributionMode: mode })}
                  className={`flex-1 py-2.5 rounded-lg text-[9px] font-black uppercase tracking-widest border transition-all ${formData.contributionMode === mode ? 'border-[#F58220] text-[#F58220] bg-orange-50' : 'border-slate-100 text-slate-400'
                    }`}
                >
                  {mode}
                </button>
              ))}
            </div>

            <SectionHeader number="3" title="Auction Config" />
            <div className="grid grid-cols-2 gap-2 mb-3">
              {['Live', 'Assisted'].map(mode => (
                <button
                  key={mode}
                  onClick={() => setFormData({ ...formData, auctionMode: mode })}
                  className={`flex-1 py-2.5 rounded-lg text-[9px] font-black uppercase tracking-widest border transition-all ${formData.auctionMode === mode ? 'border-[#F58220] text-[#F58220] bg-orange-50' : 'border-slate-100 text-slate-400'
                    }`}
                >
                  {mode}
                </button>
              ))}
            </div>
            <FormField label="Schedule (e.g. 10th)" placeholder="Every 10th" value={formData.auctionSchedule} onChange={e => setFormData({ ...formData, auctionSchedule: e.target.value })} />
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Minimum Bid" placeholder="500" type="number" suffix="₹" value={formData.minBid} onChange={e => setFormData({ ...formData, minBid: e.target.value })} />
              <div className="mb-3">
                <label className="block text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1.5 ml-1">Max Bid (40%)</label>
                <div className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-xs font-black text-[#008f72] shadow-sm flex justify-between">
                  <span>₹{maxBid.toLocaleString()}</span>
                  <Lock size={14} className="text-slate-300" />
                </div>
              </div>
            </div>

            <SectionHeader number="4" title="Financial Rules" />
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Foreman Comm." placeholder="5" type="number" suffix="%" value={formData.commission} onChange={e => setFormData({ ...formData, commission: e.target.value })} />
              <FormField label="Penalty Value" placeholder="2" type="number" suffix={formData.penaltyType} value={formData.penaltyValue} onChange={e => setFormData({ ...formData, penaltyValue: e.target.value })} />
            </div>

            <SectionHeader number="5" title="Payment" />
            <div className="grid grid-cols-2 gap-2 mb-3">
              {['UPI', 'Bank'].map(mode => (
                <div key={mode} className="flex items-center gap-1.5 p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <input type="checkbox" defaultChecked className="w-3 h-3 accent-[#F58220]" />
                  <span className="text-[9px] font-black text-slate-600">{mode}</span>
                </div>
              ))}
            </div>
            <FormField label="Deadline" placeholder="5" type="number" suffix="Day" value={formData.deadline} onChange={e => setFormData({ ...formData, deadline: e.target.value })} />

            <SectionHeader number="6" title="System" />
            <div className="flex gap-2">
              <button onClick={() => setFormData({ ...formData, autoLock: !formData.autoLock })} className={`flex-1 p-3 rounded-xl border text-[9px] font-black uppercase transition-all ${formData.autoLock ? 'border-[#F58220] bg-orange-50 text-[#F58220]' : 'border-slate-100 text-slate-400'}`}>Auto-lock</button>
              <button onClick={() => setFormData({ ...formData, allowLateJoin: !formData.allowLateJoin })} className={`flex-1 p-3 rounded-xl border text-[9px] font-black uppercase transition-all ${formData.allowLateJoin ? 'border-[#F58220] bg-orange-50 text-[#F58220]' : 'border-slate-100 text-slate-400'}`}>Late Join</button>
            </div>

            <button
              onClick={handleCreate}
              className="w-full mt-8 bg-[#F58220] py-4 rounded-xl text-white text-[11px] font-black uppercase tracking-[0.2em] shadow-lg shadow-orange-100 active:scale-[0.98] transition-all flex items-center justify-center gap-2 hover:bg-orange-600"
            >
              Initialize Chit
              <ChevronRight size={14} strokeWidth={3} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

