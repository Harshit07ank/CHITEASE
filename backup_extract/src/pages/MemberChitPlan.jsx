import React, { useState } from 'react';
import { useFirestoreCollection, FirebaseEngine } from '../hooks/useFirebase';
import {
  ArrowLeft,
  Home,
  LayoutGrid,
  Sparkles,
  Gavel,
  BarChart3,
  ChevronRight,
  Filter,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Ticket,
  CreditCard,
  UserCheck,
  ShieldCheck,
  FileText,
  Users,
  Info,
  Calendar,
  Building2,
  PieChart,
  Award,
  ChevronUp,
  ChevronDown,
  PlusCircle,
  Receipt,
  User,
  History,
  XCircle,
  Lock,
  Star,
  Upload,
  Image as ImageIcon
} from 'lucide-react';

/**
 * BRAND COLOR SCHEME
 */
const COLORS = {
  orange: "#F58220",
  teal: "#0D9488",
  tealLight: "#f0fdfa",
  slate: "#64748b",
  bg: "#ffffff"
};

/**
 * AI Chatbot Floating Icon
 */
const AIChatbotIcon = ({ isActive }) => (
  <div className={`relative flex items-center justify-center w-[56px] h-[56px] rounded-full bg-[#0D9488] shadow-[0_4px_20px_rgba(13,148,136,0.45)] -mt-[32px] z-[60] transition-all duration-300 active:scale-95 ${isActive ? 'scale-105' : ''}`}>
    <div className="absolute inset-0 bg-gradient-to-tr from-[#0D9488] to-teal-400 rounded-full opacity-50 blur-sm animate-pulse"></div>
    <svg className="w-8 h-8 z-10" viewBox="0 0 20 20" fill="none">
      <rect x="3" y="6" width="5" height="8" rx="2.5" fill="#F97316" />
      <rect x="12" y="6" width="5" height="8" rx="2.5" fill="#F97316" />
      <circle cx="5.5" cy="10" r="1" fill="white" />
      <circle cx="14.5" cy="10" r="1" fill="white" />
    </svg>
  </div>
);

/**
 * SUB-COMPONENTS
 */
const PDFIcon = () => (
  <div className="relative w-8 h-10 bg-red-50 rounded-lg border border-red-200 flex flex-col items-center justify-center overflow-hidden mx-auto mb-2">
    <div className="absolute top-0 right-0 w-3 h-3 bg-red-100 border-b border-l border-red-200 rounded-bl" />
    <span className="text-[8px] font-black text-red-600 uppercase tracking-tighter bg-red-100 px-1 rounded mt-2">PDF</span>
  </div>
);

const DetailRow = ({ label, value, isHighlight = false }) => (
  <div className="flex flex-col gap-0.5">
    <span className="text-[9px] font-black text-slate-400 uppercase tracking-tight">{label}</span>
    <div className={`font-black text-[12px] uppercase ${isHighlight ? 'text-[#0D9488]' : 'text-slate-800'}`}>
      {value}
    </div>
  </div>
);

const getFundPhase = (status) => {
  switch (status) {
    case 'COLLECTION': return '🟢 Collection (Payments Open)';
    case 'LOCKED': return '🔒 Locked (No more payments)';
    case 'AUCTION': return '⚖️ Auction Phase (Live)';
    case 'COMPLETED': return '✅ Completed';
    case 'APPROVAL': return '⏳ Pending Approval';
    default: return status;
  }
};

/**
 * UPLOAD RECEIPT SCREEN
 */
const UploadReceiptScreen = ({ plan, onCancel, onSubmit }) => {
  const [method, setMethod] = useState('UPI');
  const [uploaded, setUploaded] = useState(false);

  return (
    <div className="absolute inset-0 z-[100] bg-slate-50 flex flex-col animate-fluid">
      {/* Header */}
      <div className="bg-[#0D9488] px-4 py-5 flex items-center gap-3 shadow-md z-20">
        <button onClick={onCancel} className="text-white p-2 -ml-2 rounded-full hover:bg-white/20 active:scale-90 transition-all">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-sm font-black text-white uppercase tracking-[0.2em]">Upload Receipt</h2>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide pb-24">
        {/* Payment Summary */}
        <div className="bg-white p-6 border-b border-slate-100 mb-2">
          <span className="text-[9px] font-black text-[#F58220] uppercase tracking-[0.2em] block mb-1">Payment For</span>
          <h3 className="font-black text-xl text-slate-800 uppercase tracking-tight">{plan.name}</h3>
          <div className="flex justify-between items-end mt-4">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Amount Due</span>
              <div className="text-2xl font-black text-[#0D9488]">₹{plan.monthly}</div>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Month</span>
              <div className="text-sm font-black text-slate-800">{plan.month} / {plan.duration}</div>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Method Selector */}
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Payment Method</label>
            <div className="grid grid-cols-3 gap-2">
              {['UPI', 'Bank Transfer', 'Cash'].map(m => (
                <button
                  key={m}
                  onClick={() => setMethod(m)}
                  className={`py-3 rounded-2xl text-[10px] font-black uppercase border transition-all ${method === m ? 'bg-teal-50 border-[#0D9488] text-[#0D9488]' : 'bg-white border-slate-200 text-slate-500'}`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Upload Area */}
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Attach Receipt Image</label>
            <div
              onClick={() => setUploaded(!uploaded)} // Toggles state for demonstration
              className={`border-2 border-dashed rounded-[32px] p-8 flex flex-col items-center justify-center cursor-pointer transition-all ${uploaded ? 'border-[#0D9488] bg-teal-50 shadow-inner' : 'border-slate-300 bg-white hover:bg-slate-50'}`}
            >
              {uploaded ? (
                <>
                  <div className="w-14 h-14 bg-[#0D9488] rounded-full flex items-center justify-center mb-3 shadow-lg shadow-teal-200">
                    <CheckCircle2 size={28} className="text-white" />
                  </div>
                  <span className="text-sm font-black text-[#0D9488] uppercase tracking-tight">Image Attached</span>
                  <span className="text-[10px] font-bold text-teal-600 mt-1">payment_ss_441.jpg • 1.2MB</span>
                </>
              ) : (
                <>
                  <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mb-3 text-slate-400">
                    <ImageIcon size={28} />
                  </div>
                  <span className="text-sm font-black text-slate-800 uppercase tracking-tight">Tap to Upload</span>
                  <span className="text-[10px] font-bold text-slate-400 mt-1">JPEG, PNG, PDF up to 5MB</span>
                </>
              )}
            </div>
          </div>

          {/* Reference ID */}
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Transaction ID (Optional)</label>
            <input
              type="text"
              placeholder="e.g. UTR123456789"
              className="w-full bg-white border border-slate-200 rounded-2xl p-4 text-sm font-black text-slate-800 placeholder-slate-300 focus:outline-none focus:border-[#0D9488] focus:ring-1 focus:ring-[#0D9488] transition-all"
            />
          </div>

          {/* Comments */}
          <div className="space-y-3">
            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Additional Notes</label>
            <textarea
              placeholder="Any message for the foreman..."
              className="w-full bg-white border border-slate-200 rounded-2xl p-4 text-sm font-bold text-slate-800 placeholder-slate-300 focus:outline-none focus:border-[#0D9488] focus:ring-1 focus:ring-[#0D9488] min-h-[100px] resize-none transition-all"
            />
          </div>
        </div>
      </div>

      {/* Action Area */}
      <div className="absolute bottom-0 left-0 w-full bg-white p-4 border-t border-slate-100 shadow-[0_-10px_25px_rgba(0,0,0,0.05)] z-50">
        <button
          onClick={() => onSubmit(plan.id)}
          disabled={!uploaded}
          className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${uploaded ? 'bg-[#0D9488] text-white shadow-lg shadow-teal-100 border-b-4 border-[#F58220] active:scale-95' : 'bg-slate-100 text-slate-400 cursor-not-allowed border-b-4 border-slate-200'}`}
        >
          Submit Receipt <Upload size={16} />
        </button>
      </div>
    </div>
  );
};

/**
 * CHIT PLAN DETAIL VIEW (OVERVIEW & STATUS)
 */
export const ChitPlanDetail = ({ plan, onBack, onJoin, onUploadReceipt, onReapply }) => {
  const [activeTab, setActiveTab] = useState(plan.isJoined ? 'status' : 'overview');
  const [isDocsOpen, setIsDocsOpen] = useState(true);
  const [showHistory, setShowHistory] = useState(false);

  const isPending = plan.joinStatus === 'PENDING';
  const isApproved = plan.joinStatus === 'APPROVED';
  const isRejected = plan.joinStatus === 'REJECTED';

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden h-full relative animate-fluid">
      {/* Detail Header */}
      <div className="bg-white px-4 py-4 flex items-center gap-3 border-b border-slate-100 relative z-20">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-600 rounded-full hover:bg-slate-50 active:scale-90 transition-all">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-xs font-black text-slate-800 uppercase tracking-[0.2em]">Plan Detail</h2>
      </div>

      {/* Internal Tabs */}
      <div className="flex bg-slate-50 border-b border-slate-100 px-4">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest border-b-2 transition-all ${activeTab === 'overview' ? 'border-[#0D9488] text-[#0D9488]' : 'border-transparent text-slate-400'}`}
        >
          Overview
        </button>
        {plan.isJoined && (
          <button
            onClick={() => setActiveTab('status')}
            className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest border-b-2 transition-all ${activeTab === 'status' ? 'border-[#0D9488] text-[#0D9488]' : 'border-transparent text-slate-400'}`}
          >
            My Status
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide pb-40 relative">
        {activeTab === 'overview' ? (
          <>
            <div className="bg-white py-10 text-center border-b border-slate-50">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-teal-50 rounded-2xl mb-3 border border-teal-100 shadow-sm shadow-teal-50">
                <PieChart size={28} className="text-[#0D9488]" />
              </div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center justify-center gap-1">
                <span className="text-lg font-bold mt-1 text-[#0D9488]">₹</span>{plan.value}
              </h1>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Total Chit Pot Value</span>
            </div>

            <div className="bg-white p-6 border-b border-slate-100 grid grid-cols-2 gap-y-6 gap-x-4">
              <DetailRow label="Monthly Contribution" value={`₹${plan.monthly}`} isHighlight />
              <DetailRow label="First Auction" value={plan.auctionStatus === 'NOT_STARTED' ? 'PENDING' : '15-Nov-2025'} />
              <DetailRow label="Duration" value={`${plan.duration} Months`} />
              <DetailRow label="Commission" value={plan.commission || '5%'} />
              <DetailRow label="PSO Number" value={plan.pso || plan.id.replace('CH-', 'PSO-')} isHighlight />
              <DetailRow label="Members" value={plan.totalMembers ? `${plan.memberPosition || '?'}/${plan.totalMembers}` : plan.members} />
              <DetailRow label="Fund Status" value={getFundPhase(plan.fundStatus)} isHighlight />
              <DetailRow label="Min Bid" value={plan.minBid || '₹5,000'} />
            </div>

            {/* Foreman Section */}
            <div className="p-6 bg-white border-b border-slate-100">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Foreman Entity</h3>
                <div className="flex gap-2">
                  {plan.foreman.trustScore && (
                    <div className="bg-orange-50 text-[#F58220] px-2.5 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border border-orange-100 flex items-center gap-1">
                      <Star size={10} fill="currentColor" /> {plan.foreman.trustScore} Trust
                    </div>
                  )}
                  {plan.foreman.verified && (
                    <div className="bg-teal-50 text-[#0D9488] px-2.5 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border border-teal-100">Verified</div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-4 mb-5">
                <div className="w-16 h-16 bg-slate-100 rounded-3xl flex items-center justify-center text-[#0D9488] font-black text-2xl tracking-tighter">
                  {plan.foreman.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-800 leading-tight">{plan.foreman.name}</h4>
                  <p className="text-[10px] font-bold text-slate-500 mt-1">{plan.foreman.reg}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="block text-[8px] font-black text-slate-400 uppercase mb-1">Compliance</span>
                  <span className="text-xs font-black text-[#0D9488] uppercase">{plan.foreman.compliance}</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="block text-[8px] font-black text-slate-400 uppercase mb-1">Experience</span>
                  <span className="text-xs font-black text-slate-800 uppercase">{plan.foreman.active || plan.foreman.completed || 'VETERAN'}</span>
                </div>
              </div>
            </div>

            <div className="bg-white">
              <button onClick={() => setIsDocsOpen(!isDocsOpen)} className="w-full px-6 py-5 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-2 text-slate-800">
                  <FileText size={18} />
                  <span className="text-sm font-black uppercase tracking-tight">Legal Documents</span>
                </div>
                {isDocsOpen ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
              </button>
              {isDocsOpen && (
                <div className="px-6 pb-8 grid grid-cols-3 gap-3 border-t border-slate-50 pt-6">
                  {['PSO Reg.', 'By-Laws', 'Agreement'].map((doc) => (
                    <div key={doc} className="text-center group cursor-pointer p-2 rounded-2xl hover:bg-slate-50">
                      <PDFIcon />
                      <span className="text-[9px] font-bold text-slate-500 group-hover:text-[#0D9488]">{doc}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="p-6 space-y-6">
            {/* Member Identity Card - Teal & Orange Theme */}
            <div className={`rounded-[32px] p-6 text-white relative overflow-hidden transition-all duration-500 ${isRejected ? 'bg-red-900 border-b-4 border-red-500' : 'bg-gradient-to-br from-[#0D9488] to-teal-900 border-b-4 border-[#F58220] shadow-xl shadow-teal-900/20'}`}>
              <div className="relative z-10">
                <span className={`text-[9px] font-black uppercase tracking-[0.2em] block mb-2 ${isRejected ? 'text-red-200' : 'text-[#F58220]'}`}>Member Identity</span>
                <h4 className="text-lg font-black uppercase mb-1 text-white">
                  {isApproved ? `Member #${plan.memberPosition}` : isRejected ? 'Unapproved Identity' : 'Membership: Awaiting Approval'}
                </h4>
                <p className={`text-[10px] font-bold uppercase ${isRejected ? 'text-red-100' : 'text-teal-100'}`}>
                  {isApproved ? `Active participant in ${plan.name}` : isRejected ? `Request Rejected for ${plan.name}` : `Waiting for Foreman in ${plan.name}`}
                </p>
              </div>
              {isRejected ? <XCircle className="absolute -right-4 -bottom-4 w-24 h-24 text-white/5" /> : <User className="absolute -right-4 -bottom-4 w-24 h-24 text-white/10" />}
            </div>

            {/* Real Ticket Representation (Only if generated) */}
            {plan.ticketStatus === 'GENERATED' && isApproved && (
              <div className="relative bg-gradient-to-r from-teal-500 to-[#0D9488] p-5 rounded-2xl text-white shadow-lg shadow-teal-900/20 flex flex-col justify-between overflow-hidden">
                <div className="absolute -right-6 -top-6 w-24 h-24 border-[10px] border-white/10 rounded-full"></div>
                <div className="flex justify-between items-start z-10 mb-4">
                  <div>
                    <span className="text-[8px] font-black uppercase tracking-[0.2em] text-teal-100 block mb-1">Your Auction Ticket</span>
                    <h3 className="text-lg font-black tracking-widest">{plan.ticketId || `TKT-${plan.id.split('-')[1]}-${plan.month}`}</h3>
                  </div>
                  <span className="bg-white text-[#0D9488] text-[9px] font-black px-2 py-1 rounded shadow-sm">ACTIVE</span>
                </div>
                <div className="z-10 flex items-center justify-between pt-3 border-t border-white/20">
                  <span className="text-[10px] font-bold">Valid for: {plan.nextAuctionDate} Auction</span>
                  <Ticket size={16} className="opacity-80" />
                </div>
              </div>
            )}

            {/* Participation Status Engine */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-[11px] font-black uppercase text-[#0D9488] tracking-[0.2em]">Participation Eligibility</h4>
                {isPending && <span className="text-[8px] font-black text-[#F58220] uppercase bg-orange-50 border border-orange-100 px-2 py-0.5 rounded">Awaiting Approval</span>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* KYC Status */}
                <div className={`p-4 rounded-2xl border flex flex-col gap-1 transition-all ${plan.kycStatus === 'VERIFIED' ? 'bg-teal-50 border-teal-100' : 'bg-slate-50 border-slate-100'}`}>
                  <span className={`text-[8px] font-black uppercase ${plan.kycStatus === 'VERIFIED' ? 'text-[#0D9488]' : 'text-slate-400'}`}>KYC Status</span>
                  <span className={`text-[10px] font-black uppercase flex items-center gap-1 ${plan.kycStatus === 'VERIFIED' ? 'text-[#0D9488]' : 'text-slate-400'}`}>
                    {plan.kycStatus === 'VERIFIED' ? <CheckCircle2 size={12} /> : plan.kycStatus === 'IN_PROGRESS' ? <Clock size={12} /> : <Lock size={12} />}
                    {plan.kycStatus}
                  </span>
                </div>

                {/* Payment Status - High Contrast Orange when Pending */}
                <div className={`p-4 rounded-2xl border flex flex-col gap-1 transition-all ${plan.paymentStatus === 'VERIFIED' ? 'bg-teal-50 border-teal-100' : plan.paymentStatus === 'SUBMITTED' ? 'bg-slate-50 border-slate-200' : plan.paymentStatus === 'LOCKED' ? 'bg-slate-50 border-slate-100' : 'bg-orange-50 border-[#F58220] shadow-[0_0_15px_rgba(245,130,32,0.15)]'}`}>
                  <div className="flex justify-between items-start">
                    <span className={`text-[8px] font-black uppercase ${plan.paymentStatus === 'VERIFIED' ? 'text-[#0D9488]' : plan.paymentStatus === 'LOCKED' || plan.paymentStatus === 'SUBMITTED' ? 'text-slate-400' : 'text-[#F58220]'}`}>Payment</span>
                    {plan.paymentStatus === 'PENDING' && <span className="text-[7px] font-black text-red-500 uppercase">Due: {plan.paymentDeadline}</span>}
                  </div>
                  <span className={`text-[10px] font-black uppercase flex items-center gap-1 ${plan.paymentStatus === 'VERIFIED' ? 'text-[#0D9488]' : plan.paymentStatus === 'LOCKED' || plan.paymentStatus === 'SUBMITTED' ? 'text-slate-500' : 'text-[#F58220]'}`}>
                    {plan.paymentStatus}
                  </span>
                </div>

                {/* Ticket Status Label (if no ticket card generated) */}
                {plan.ticketStatus !== 'GENERATED' && (
                  <div className={`p-4 rounded-2xl border flex flex-col gap-1 transition-all bg-slate-50 border-slate-100`}>
                    <span className="text-[8px] font-black uppercase text-slate-400">Ticket Status</span>
                    <span className="text-[10px] font-black uppercase flex items-center gap-1 text-slate-400">
                      {plan.ticketStatus}
                    </span>
                  </div>
                )}

                {/* Auction Access */}
                <div className={`p-4 rounded-2xl border flex flex-col gap-1 transition-all ${plan.eligible ? 'bg-teal-50 border-teal-100' : 'bg-slate-50 border-slate-100'}`}>
                  <span className={`text-[8px] font-black uppercase ${plan.eligible ? 'text-[#0D9488]' : 'text-slate-400'}`}>Auction Access</span>
                  <div className="flex flex-col">
                    <span className={`text-[10px] font-black uppercase flex items-center gap-1 ${plan.eligible ? 'text-[#0D9488]' : 'text-slate-500'}`}>
                      {plan.eligible ? <ShieldCheck size={12} /> : <Lock size={12} />} {plan.eligible ? 'ELIGIBLE' : 'LOCKED'}
                    </span>
                    {!plan.eligible && plan.eligibilityReason && (
                      <span className="text-[7px] font-bold text-red-500 uppercase mt-0.5 leading-tight">→ {plan.eligibilityReason}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Auction Context Area */}
            {isApproved && (
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mt-2">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-black uppercase text-slate-400">Next Auction Detail</span>
                  <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${plan.auctionStatus === 'LIVE' ? 'bg-orange-500 text-white animate-pulse' : 'bg-teal-100 text-[#0D9488]'}`}>
                    {plan.auctionStatus || 'SCHEDULED'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-black text-slate-800">{plan.nextAuctionDate}</span>
                  <span className="text-[9px] font-bold text-slate-500 flex items-center gap-1">
                    <Users size={12} /> {plan.eligibleParticipants || 0} Eligible Members
                  </span>
                </div>
              </div>
            )}

            {/* History Link - Orange Highlighted */}
            {isApproved && (
              <div onClick={() => setShowHistory(!showHistory)} className="p-5 bg-white border border-slate-100 rounded-[32px] flex items-center justify-between shadow-sm active:bg-orange-50 cursor-pointer group transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-[#F58220] group-hover:bg-[#F58220] group-hover:text-white transition-colors">
                    <History size={18} />
                  </div>
                  <span className="text-[11px] font-black uppercase text-slate-800">Payment History</span>
                </div>
                <ChevronRight size={18} className={`text-[#F58220] transition-transform ${showHistory ? 'rotate-90' : 'group-hover:translate-x-1'}`} />
              </div>
            )}

            {/* Payment History Expandable List */}
            {showHistory && plan.paymentHistory && (
              <div className="px-2 space-y-2 animate-fluid">
                {plan.paymentHistory.map((hist, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <div>
                      <span className="text-[10px] font-black text-slate-700 uppercase block">Month {hist.month}</span>
                      <span className="text-[8px] font-bold text-slate-400">₹{plan.monthly}</span>
                    </div>
                    <span className={`text-[9px] font-black uppercase px-2 py-1 rounded ${hist.status === 'PAID' ? 'bg-teal-100 text-[#0D9488]' : hist.status === 'SUBMITTED' ? 'bg-slate-200 text-slate-600' : 'bg-orange-100 text-[#F58220]'}`}>
                      {hist.status}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {isRejected && (
              <div className="p-5 bg-red-50 border border-red-100 rounded-[32px] text-center">
                <p className="text-[10px] font-bold text-red-800 uppercase">The Foreman has declined your request to join this group. Please contact support for clarification.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Primary Action Button - State Driven */}
      <div className="absolute bottom-20 left-0 w-full bg-white p-4 border-t border-slate-100 flex gap-3 shadow-[0_-10px_25px_rgba(0,0,0,0.05)] z-50">
        {!plan.isJoined ? (
          <button onClick={() => { onJoin(plan); onBack(); }} className="flex-1 py-4 bg-[#0D9488] text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] active:scale-95 transition-all shadow-lg shadow-teal-100 border-b-4 border-[#F58220]">
            Apply to Join
          </button>
        ) : isApproved ? (
          <>
            {plan.paymentStatus === 'PENDING' ? (
              <button onClick={() => onUploadReceipt(plan.id)} className="flex-1 py-4 bg-[#0D9488] text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] active:scale-95 transition-all shadow-lg shadow-teal-100 border-b-4 border-[#F58220] flex items-center justify-center gap-2">
                <Receipt size={16} /> Upload Receipt
              </button>
            ) : plan.paymentStatus === 'SUBMITTED' ? (
              <button className="flex-1 py-4 bg-slate-200 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-[0.2em] cursor-not-allowed border-b-4 border-slate-300">
                Verifying Payment...
              </button>
            ) : plan.paymentStatus === 'VERIFIED' && plan.auctionStatus === 'LIVE' && plan.eligible && plan.ticketStatus === 'GENERATED' ? (
              <button className="flex-1 py-4 bg-orange-600 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] active:scale-95 transition-all shadow-lg shadow-orange-200 border-b-4 border-orange-800 animate-pulse flex items-center justify-center gap-2">
                <Gavel size={16} /> Enter Auction
              </button>
            ) : (
              <button className="flex-1 py-4 bg-[#0D9488] text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] active:scale-95 transition-all shadow-lg shadow-teal-100 border-b-4 border-teal-900">
                Open Digital Ledger
              </button>
            )}
          </>
        ) : isPending ? (
          <button className="flex-1 py-4 bg-slate-100 text-slate-400 rounded-2xl font-black text-xs uppercase tracking-[0.2em] cursor-not-allowed border-b-4 border-slate-200">
            Awaiting Approval...
          </button>
        ) : (
          <button onClick={() => { onReapply(plan); onBack(); }} className="flex-1 py-4 bg-slate-800 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] border-b-4 border-slate-900 active:scale-95 transition-all">
            Apply Again
          </button>
        )}
      </div>
    </div>
  );
};

/**
 * MAIN LIST PAGE
 */
export const ChitPlanPage = ({ joinedChits, exploreChits, onSelect, onJoin, onUploadReceipt }) => {
  const [activeTab, setActiveTab] = useState('joined');

  const getActionButton = (chit) => {
    if (!chit.isJoined) {
      if (chit.joinStatus === 'PENDING') return { label: 'Awaiting...', icon: <Clock size={14} />, color: 'bg-slate-300 text-slate-500 cursor-not-allowed', disabled: true };
      return { label: 'Request to Join', icon: <PlusCircle size={14} />, color: 'bg-[#F58220] text-white' };
    }

    // Status Logic for Joined
    if (chit.joinStatus === 'PENDING') return { label: 'View Status', icon: <Clock size={14} />, color: 'bg-slate-100 text-slate-500' };
    if (chit.joinStatus === 'REJECTED') return { label: 'Action Required', icon: <AlertCircle size={14} />, color: 'bg-red-50 text-red-600 border border-red-200' };
    if (chit.paymentStatus === 'PENDING') return { label: 'Upload Receipt', icon: <Receipt size={14} />, color: 'bg-[#0D9488] text-white', action: 'upload' };
    if (chit.paymentStatus === 'SUBMITTED') return { label: 'Verifying', icon: <Clock size={14} />, color: 'bg-slate-200 text-slate-600', disabled: true };
    if (chit.paymentStatus === 'VERIFIED') {
      if (chit.auctionStatus === 'LIVE' && chit.eligible && chit.ticketStatus === 'GENERATED') return { label: 'Enter Auction', icon: <Gavel size={14} />, color: 'bg-orange-600 text-white animate-pulse' };
      if (chit.ticketStatus === 'GENERATED') return { label: 'View Ticket', icon: <Ticket size={14} />, color: 'bg-[#0D9488] text-white' };
    }
    return { label: 'View Details', icon: null, color: 'bg-slate-50 text-slate-500' };
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-50/50 overflow-hidden h-full relative animate-fluid">
      {/* Header */}
      <div className="bg-[#0D9488] px-5 pt-6 pb-12 shadow-md relative z-20 shrink-0 flex items-center justify-center">
        <h2 className="text-lg font-black tracking-tight uppercase text-white">Chit Plans</h2>
      </div>

      <div className="flex-1 -mt-6 relative z-30 flex flex-col overflow-hidden pb-32">
        <div className="px-5 mb-4 shrink-0">
          <div className="bg-white p-1.5 flex rounded-3xl shadow-lg border border-slate-100">
            <button onClick={() => setActiveTab('joined')} className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-2xl transition-all ${activeTab === 'joined' ? 'bg-[#0D9488] text-white shadow-md shadow-teal-100' : 'text-slate-400'}`}>
              Joined
            </button>
            <button onClick={() => setActiveTab('explore')} className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest rounded-2xl transition-all ${activeTab === 'explore' ? 'bg-[#F58220] text-white shadow-md shadow-orange-100' : 'text-slate-400'}`}>
              Explore
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-hide px-5 space-y-4 pt-2 pb-10">
          {activeTab === 'joined' && (
            <div className="bg-gradient-to-br from-[#0D9488] to-teal-700 p-6 rounded-[32px] shadow-lg shadow-teal-100 text-white relative overflow-hidden flex justify-between items-center mb-2">
              <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
              <div className="relative z-10">
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-teal-100 block mb-1">Total Family Assets</span>
                <span className="text-2xl font-black tracking-tight">₹15,00,000</span>
              </div>
              <div className="text-right relative z-10">
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-teal-100 block mb-1">Active</span>
                <span className="text-2xl font-black">{joinedChits.length.toString().padStart(2, '0')}</span>
              </div>
            </div>
          )}

          {(activeTab === 'joined' ? joinedChits : exploreChits).map((chit) => {
            const btn = getActionButton(chit);
            return (
              <div
                key={chit.id}
                onClick={() => onSelect(chit)}
                className="bg-white p-5 rounded-[32px] border border-slate-100 shadow-sm active:scale-[0.99] transition-all relative overflow-hidden group cursor-pointer"
              >
                {/* Status Badge */}
                <div className="absolute top-0 right-0">
                  <div className={`px-4 py-1.5 text-[8px] font-black uppercase rounded-bl-2xl ${chit.isJoined ? (chit.joinStatus === 'REJECTED' ? 'bg-red-500 text-white' : 'bg-teal-500 text-white') : 'bg-slate-800 text-white'}`}>
                    {chit.isJoined ? (chit.joinStatus === 'PENDING' ? 'PENDING APPROVAL' : chit.joinStatus === 'REJECTED' ? 'REJECTED' : chit.fundStatus) : chit.status}
                  </div>
                </div>

                <div className="flex justify-between items-start mb-4 pr-16">
                  <div>
                    <h3 className="text-[13px] font-black text-slate-800 uppercase tracking-tight group-hover:text-[#0D9488] transition-colors">{chit.name}</h3>
                    <p className="text-[9px] text-slate-400 font-bold uppercase">{chit.id} • {chit.foreman.name}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-slate-50 p-3 rounded-2xl">
                    <span className="text-[8px] font-black text-slate-400 uppercase block mb-1">Total Value</span>
                    <span className="text-sm font-black text-slate-800">₹{chit.value}</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-2xl">
                    <span className="text-[8px] font-black text-slate-400 uppercase block mb-1">Monthly</span>
                    <span className="text-sm font-black text-[#0D9488]">₹{chit.monthly}</span>
                  </div>
                </div>

                {activeTab === 'joined' ? (
                  <>
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      <div className="flex items-center gap-2 p-2 bg-slate-50 rounded-xl border border-slate-100/50">
                        <CheckCircle2 size={12} className={chit.kycStatus === 'VERIFIED' ? 'text-teal-500' : 'text-slate-300'} />
                        <span className="text-[9px] font-black text-slate-600 uppercase tracking-tighter">KYC: {chit.kycStatus}</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-slate-50 rounded-xl border border-slate-100/50">
                        <AlertCircle size={12} className={chit.paymentStatus === 'VERIFIED' ? 'text-teal-500' : chit.paymentStatus === 'LOCKED' ? 'text-slate-300' : 'text-orange-500'} />
                        <span className="text-[9px] font-black text-slate-600 uppercase tracking-tighter">PMT: {chit.paymentStatus}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between py-3 border-t border-slate-50 text-[10px] font-black uppercase text-slate-400">
                      <span className="text-slate-700">Next Auction: {chit.nextAuctionDate}</span>
                      <span>{chit.joinStatus === 'PENDING' ? 'ID PENDING' : `ID: #${chit.memberPosition}`}</span>
                    </div>
                  </>
                ) : (
                  <div className="grid grid-cols-3 gap-2 mb-4 border-y border-slate-50 py-3">
                    <div className="text-center">
                      <span className="block text-[8px] font-black text-slate-400 uppercase mb-0.5">Comm.</span>
                      <span className="text-[10px] font-black text-slate-800">{chit.commission}</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-[8px] font-black text-slate-400 uppercase mb-0.5">Min Bid</span>
                      <span className="text-[10px] font-black text-slate-800">{chit.minBid}</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-[8px] font-black text-slate-400 uppercase mb-0.5">Penalty</span>
                      <span className="text-[10px] font-black text-orange-600">{chit.penalty}</span>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <button className="flex-1 py-3 bg-slate-50 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-600">
                    View Specs
                  </button>
                  <button
                    disabled={btn.disabled}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!btn.disabled) {
                        if (btn.action === 'upload') onUploadReceipt(chit.id);
                        else onJoin(chit);
                      }
                    }}
                    className={`flex-1 py-3 ${btn.color} rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-sm transition-all`}
                  >
                    {btn.icon} {btn.label}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const MemberChitPlanModule = ({ isActive }) => {
  const [selectedChit, setSelectedChit] = useState(null);
  const [uploadingChitId, setUploadingChitId] = useState(null);

  // DATA ENGINE
  const [joinedChits, setJoinedChits] = useState([
    {
      id: 'CH-8820',
      name: 'Wealth Builder Pro',
      foreman: { name: 'Safe Hands Chits Pvt Ltd', reg: 'CH/2025/TRUST-881', compliance: '100% SECURE', verified: true, trustScore: '9.8' },
      value: '5,00,000',
      monthly: '10,000',
      duration: 50,
      month: 12,
      fundStatus: 'COLLECTION',
      joinStatus: 'APPROVED',
      kycStatus: 'VERIFIED',
      paymentStatus: 'PENDING',
      ticketStatus: 'NOT_GENERATED',
      eligible: false,
      eligibilityReason: 'Payment not verified',
      memberPosition: 12,
      totalMembers: 50,
      nextAuctionDate: '15 FEB',
      auctionStatus: 'SCHEDULED',
      eligibleParticipants: 18,
      paymentDeadline: '05 FEB',
      commission: '5%',
      minBid: '₹5,000',
      isJoined: true,
      paymentHistory: [
        { month: 11, status: 'PAID' },
        { month: 10, status: 'PAID' },
        { month: 9, status: 'PAID' }
      ]
    }
  ]);

  const { data: dbGroups } = useFirestoreCollection('chitGroups');
  
  // SAFEGUARD: Use real-time db if exists, otherwise fallback to local mock array
  const MOCK_EXPLORE_CHITS = [
    {
      id: 'CH-DRAFT-188',
      name: 'Family Investment Group',
      foreman: { name: 'Family Wealth Managers', reg: 'CH/2025/FWM-001', compliance: '100% CLEAR', verified: true, trustScore: '9.2' },
      value: '2,40,000',
      monthly: '10,000',
      duration: 24,
      members: '15/24',
      status: 'DRAFT',
      joinStatus: 'NONE',
      commission: '5%',
      minBid: '₹2,500',
      penalty: '₹250',
      isJoined: false
    },
    {
      id: 'EX-501',
      name: 'Fortune 500 Plus',
      foreman: { name: 'TrustValue Foremen', reg: 'CH/2025/TV-99', compliance: 'VERIFIED', verified: false, trustScore: '8.5' },
      value: '25,00,000',
      monthly: '50,000',
      duration: 50,
      members: '15/20',
      status: 'FILLING',
      joinStatus: 'NONE',
      commission: '7%',
      minBid: '₹10,000',
      penalty: '₹1,000',
      isJoined: false
    }
  ];

  // Dynamically map cloud groups or fallback
  const exploreChits = (dbGroups && dbGroups.length > 0) ? dbGroups.map(group => ({
    id: group.id || 'EX-NEW',
    name: group.name || 'Unnamed Group',
    foreman: { name: 'Independent Foreman', reg: 'CH-2026/REG', compliance: '100% CLEAR', verified: true, trustScore: '9.0' },
    value: group.value || '0',
    monthly: group.contribution || '0',
    duration: group.members || 20,
    members: `0/${group.members || 20}`,
    status: group.status || 'DRAFT',
    joinStatus: 'NONE',
    commission: `${group.commission || 5}%`,
    minBid: `₹${group.minBid || 500}`,
    penalty: '₹500',
    isJoined: false
  })) : MOCK_EXPLORE_CHITS;

  // Handle Requesting to Join a new Chit
  const handleJoin = async (chit) => {
    // Write Join intent to Firebase
    await FirebaseEngine.joinGroup(chit.id, { memberId: 'USER_123', status: 'PENDING' });
    
    setJoinedChits(prev => {
      if (prev.some(c => c.id === chit.id)) return prev;
      const pendingChit = {
        ...chit,
        isJoined: true,
        joinStatus: 'PENDING',
        fundStatus: 'APPROVAL',
        kycStatus: 'IN_PROGRESS',
        paymentStatus: 'LOCKED',
        ticketStatus: 'LOCKED',
        eligible: false,
        memberPosition: null,
        totalMembers: chit.members?.split('/')[1]?.trim() || '20',
        nextAuctionDate: 'WAITING',
        month: 1
      };
      return [pendingChit, ...prev];
    });
  };

  // Upload Logic Engine: Open Screen
  const handleOpenUpload = (chitId) => {
    setUploadingChitId(chitId);
  };

  // Submit Receipt and update state
  const confirmUploadReceipt = (chitId) => {
    setJoinedChits(prev => prev.map(chit => {
      if (chit.id === chitId) {
        const updatedChit = {
          ...chit,
          paymentStatus: 'SUBMITTED',
          eligibilityReason: 'Awaiting payment verification',
          paymentHistory: [
            { month: chit.month, status: 'SUBMITTED' },
            ...(chit.paymentHistory || [])
          ]
        };
        if (selectedChit && selectedChit.id === chitId) {
          setSelectedChit(updatedChit);
        }
        return updatedChit;
      }
      return chit;
    }));
    setUploadingChitId(null);
  };

  // Recovery Logic for Rejected applications
  const handleReapply = (chit) => {
    setJoinedChits(prev => prev.map(c =>
      c.id === chit.id ? { ...c, joinStatus: 'PENDING' } : c
    ));
    if (selectedChit && selectedChit.id === chit.id) {
      setSelectedChit({ ...selectedChit, joinStatus: 'PENDING' });
    }
  };

  const uploadingChit = joinedChits.find(c => c.id === uploadingChitId);

  if (!isActive) return null;

  return (
    <div className="flex-1 flex flex-col overflow-hidden relative w-full h-full pb-[70px]">
      {selectedChit ? (
        <ChitPlanDetail
          plan={selectedChit}
          onBack={() => setSelectedChit(null)}
          onJoin={handleJoin}
          onUploadReceipt={handleOpenUpload}
          onReapply={handleReapply}
        />
      ) : (
        <ChitPlanPage
          joinedChits={joinedChits}
          exploreChits={exploreChits}
          onSelect={(chit) => setSelectedChit(chit)}
          onJoin={handleJoin}
          onUploadReceipt={handleOpenUpload}
        />
      )}

      {/* Upload Receipt Modal */}
      {uploadingChit && (
        <UploadReceiptScreen
          plan={uploadingChit}
          onCancel={() => setUploadingChitId(null)}
          onSubmit={confirmUploadReceipt}
        />
      )}
    </div>
  );
};

export default function MemberChitPlan() {
  const [activeNav, setActiveNav] = useState('Plan');
  const [selectedChit, setSelectedChit] = useState(null);

  const navItems = [
    { id: 'Home', icon: Home, label: 'Home' },
    { id: 'Plan', icon: LayoutGrid, label: 'Chit Plan' },
    { id: 'AI', icon: Sparkles, label: 'Chat' },
    { id: 'Auction', icon: Gavel, label: 'Auction' },
    { id: 'Reports', icon: BarChart3, label: 'Reports' },
  ];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-0 sm:p-4 font-sans antialiased overflow-hidden">
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes slideInFluid { 0% { transform: translateY(12px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
        .animate-fluid { animation: slideInFluid 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
      `}</style>

      <div className="w-full max-w-[412px] h-[892px] sm:h-[840px] relative mx-auto overflow-hidden bg-white flex flex-col shadow-2xl border-x border-slate-100">
        <div className="flex-1 flex flex-col overflow-hidden relative z-10">
          {activeNav === 'Plan' ? (
            <MemberChitPlanModule isActive={true} />
          ) : (
            <div className="flex-1 flex items-center justify-center bg-slate-50 text-slate-400 flex-col gap-4 animate-fluid">
              <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center shadow-sm">
                <LayoutGrid size={32} />
              </div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em]">{activeNav} Screen</p>
            </div>
          )}
        </div>

        {/* BOTTOM NAV BAR */}
        <div className="absolute bottom-0 left-0 w-full flex items-center justify-around px-2 pt-2 pb-6 sm:pb-8 border-t border-slate-100 bg-white/95 backdrop-blur-md z-[80]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isAI = item.id === 'AI';
            const isActive = activeNav === item.id;

            if (isAI) {
              return (
                <button key={item.id} onClick={() => { setActiveNav('AI'); setSelectedChit(null); }} className="flex flex-col items-center justify-center w-[20%] outline-none">
                  <AIChatbotIcon isActive={isActive} />
                </button>
              );
            }

            return (
              <button
                key={item.id}
                onClick={() => { setActiveNav(item.id); setSelectedChit(null); }}
                className="flex flex-col items-center gap-1 relative outline-none py-1"
                style={{ width: '20%' }}
              >
                <div className={`p-1.5 transition-all duration-300 rounded-2xl ${isActive ? 'bg-teal-50 scale-110' : 'bg-transparent'} ${isActive ? 'text-[#F58220]' : 'text-[#0D9488]'}`}>
                  <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className={`text-[8px] font-black uppercase tracking-[0.1em] ${isActive ? 'text-[#F58220]' : 'text-slate-400'}`}>
                  {item.label}
                </span>
                {isActive && <div className="absolute -top-1.5 w-1 h-1 rounded-full bg-[#F58220]" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
