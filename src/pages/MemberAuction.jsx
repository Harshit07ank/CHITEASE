import React, { useState, useEffect, useRef } from 'react';
import { auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { getUserMemberships } from '../services/chitService';
import { getActiveAuction, submitBid } from '../services/auctionService';
import { 
  Home, 
  LayoutGrid, 
  Sparkles, 
  Gavel, 
  BarChart3, 
  ArrowLeft,
  Clock,
  Users,
  ShieldCheck,
  Zap,
  TrendingDown,
  Activity,
  AlertTriangle,
  Wallet,
  CheckCircle2,
  ChevronRight,
  Info,
  Lock,
  Ticket,
  Trophy,
  XCircle,
  History,
  LogOut,
  CalendarDays,
  FileText,
  Landmark
} from 'lucide-react';

/**
 * BRAND COLOR SCHEME
 */
const COLORS = {
  orange: "#F58220",
  teal: "#0D9488",
  tealLight: "#f0fdfa",
  slate: "#64748b",
  bg: "#ffffff",
  black: "#0f172a"
};

// Formatting helper
const formatCurrency = (num) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(num);

/**
 * 1. AUCTION LISTING & ENTRY GATE
 */
const AuctionListing = ({ auctions, memberState, onEnterAuction, onClaim, onViewResult }) => {
  const [tab, setTab] = useState('live_scheduled');

  const liveScheduled = auctions.filter(a => a.status === 'LIVE' || a.status === 'SCHEDULED');
  const pastAuctions = auctions.filter(a => a.status === 'COMPLETED');

  return (
    <div className="flex-1 flex flex-col bg-slate-100 overflow-hidden h-full relative animate-fluid">
      {/* Header Block */}
      <div className="bg-[#0D9488] px-5 pt-8 pb-8 relative z-10 shrink-0 shadow-lg shadow-teal-900/20 text-center">
        <h2 className="text-2xl font-black tracking-tight text-white mb-1">Auction Center</h2>
        <p className="text-[9px] font-black text-teal-200 tracking-[0.2em] uppercase mb-5">Member Access Hub</p>
        
        {/* Stat Cards */}
        <div className="grid grid-cols-2 gap-3 text-left">
          <div className="bg-teal-700/50 backdrop-blur-md rounded-2xl p-3 border border-teal-600 shadow-inner">
            <span className="block text-[8px] font-black text-teal-200 uppercase tracking-widest mb-1.5">Active Rooms</span>
            <div className="flex items-center gap-1.5 text-white font-black text-base">
              <Activity size={14} className="text-[#F58220]" />
              {liveScheduled.filter(a => a.status === 'LIVE').length}
            </div>
          </div>
          <div className="bg-teal-700/50 backdrop-blur-md rounded-2xl p-3 border border-teal-600 shadow-inner">
            <span className="block text-[8px] font-black text-teal-200 uppercase tracking-widest mb-1.5">Scheduled Today</span>
            <div className="flex items-center gap-1.5 text-white font-black text-base">
              <CalendarDays size={14} className="text-[#F58220]" />
              {liveScheduled.filter(a => a.status === 'SCHEDULED').length}
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 -mt-4 relative z-20 flex flex-col overflow-hidden pb-4">
        {/* Sub-Nav Overlapping Header */}
        <div className="px-5 mb-3 shrink-0">
          <div className="bg-white p-1.5 flex rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100">
            <button onClick={() => setTab('live_scheduled')} className={`flex-1 py-3 text-[9px] font-black uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-1.5 ${tab === 'live_scheduled' ? 'bg-[#0D9488] text-white shadow-md' : 'text-slate-400 hover:text-slate-700'}`}>
              <Activity size={12} /> Live & Scheduled
            </button>
            <button onClick={() => setTab('past')} className={`flex-1 py-3 text-[9px] font-black uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-1.5 ${tab === 'past' ? 'bg-slate-800 text-white shadow-md' : 'text-slate-400 hover:text-slate-700'}`}>
              <History size={12} /> Past Auctions
            </button>
          </div>
        </div>

        {/* List Content */}
        <div className="flex-1 overflow-y-auto scrollbar-hide px-5 space-y-4 pt-2 pb-6">
          {tab === 'live_scheduled' ? (
            liveScheduled.map(auction => {
              const mState = memberState[auction.id];
              const isReady = mState.eligible && mState.ticketId && auction.status === 'LIVE';

              return (
                <div key={auction.id} className="bg-white rounded-[24px] border-2 border-slate-100 shadow-sm overflow-hidden relative pt-5 pb-4 px-4">
                  {/* Status Badge */}
                  {auction.status === 'LIVE' ? (
                    <div className="absolute top-0 right-0 bg-[#F58220] text-white px-3 py-1.5 text-[9px] font-black uppercase rounded-bl-2xl flex items-center gap-1 animate-pulse shadow-sm">
                      <Activity size={10} /> LIVE NOW
                    </div>
                  ) : (
                    <div className="absolute top-0 right-0 bg-slate-200 text-slate-600 px-3 py-1.5 text-[8px] font-black uppercase rounded-bl-2xl flex items-center gap-1">
                      {auction.nextDate}
                    </div>
                  )}

                  <h3 className="text-base font-black text-slate-900 uppercase tracking-tight">{auction.chitName}</h3>
                  <p className="text-[10px] text-slate-500 font-black uppercase mb-4 flex items-center gap-1.5">
                    <span className="text-[#F58220]">MONTH {auction.month || 1}</span> 
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span> 
                    {formatCurrency(auction.value)}
                  </p>
                  
                  {/* Pills Area */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className={`flex items-center justify-between p-2.5 rounded-xl border ${mState.ticketId ? 'bg-teal-50 border-teal-100 text-teal-800' : 'bg-slate-50 border-slate-200 text-slate-500'}`}>
                      <div className="flex items-center gap-1.5 text-[8px] font-black uppercase tracking-widest">
                        <Ticket size={12} className={mState.ticketId ? "text-[#0D9488]" : "text-slate-400"} /> Tickets
                      </div>
                      <span className="text-[10px] font-black">{mState.ticketId ? 'YES' : 'NO'}</span>
                    </div>
                    <div className={`flex items-center justify-between p-2.5 rounded-xl border ${mState.eligible ? 'bg-teal-50 border-teal-100 text-teal-800' : 'bg-orange-50 border-orange-100 text-orange-800'}`}>
                      <div className="flex items-center gap-1.5 text-[8px] font-black uppercase tracking-widest">
                        <ShieldCheck size={12} className={mState.eligible ? "text-[#0D9488]" : "text-[#F58220]"} /> Status
                      </div>
                      <span className="text-[9px] font-black uppercase">{mState.eligible ? 'Ready' : 'Pending'}</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button 
                    onClick={() => onEnterAuction(auction)}
                    disabled={!isReady}
                    className={`w-full py-3.5 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-1.5 ${isReady ? 'bg-[#0D9488] text-white shadow-md shadow-teal-200 border-b-[3px] border-teal-700 active:scale-95' : 'bg-slate-100 text-slate-400 cursor-not-allowed border-b-[3px] border-slate-200'}`}
                  >
                    {isReady ? <>Enter Auction Room <ArrowLeft className="rotate-180" size={14} /></> : !mState.eligible ? 'Clear Dues to Enter' : 'Awaiting Start'}
                  </button>
                </div>
              );
            })
          ) : (
            pastAuctions.map(auction => {
              const mState = memberState[auction.id];
              return (
                <div key={auction.id} className="bg-white p-5 rounded-[24px] border-2 border-slate-100 shadow-sm flex flex-col">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">{auction.chitName}</h3>
                      <p className="text-[9px] text-slate-500 font-black uppercase">{auction.date || `Month ${auction.month}`}</p>
                    </div>
                    <span className="bg-slate-900 text-white text-[8px] font-black px-2 py-1 rounded uppercase tracking-widest">Completed</span>
                  </div>
                  
                  <div className="bg-slate-50 rounded-xl p-3 flex justify-between items-center mb-3 border border-slate-100">
                    <div>
                      <span className="text-[8px] font-black text-slate-500 uppercase block mb-1">Winning Bid</span>
                      <span className="text-xs font-black text-slate-900">{formatCurrency(auction.winBid)}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[8px] font-black text-slate-500 uppercase block mb-1">Winner</span>
                      <span className="text-[10px] font-black text-[#0D9488]">{auction.winner}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[9px] font-black uppercase">
                    <span className={mState.won ? 'text-[#F58220]' : 'text-slate-600'}>
                      {mState.won ? <span className="flex items-center gap-1.5"><Trophy size={12}/> You Won</span> : <span className="flex items-center gap-1.5"><XCircle size={12}/> You Did Not Win</span>}
                    </span>
                    <span className="text-[#0D9488]">Dividend: {formatCurrency(auction.dividend)}</span>
                  </div>

                  {/* Dynamic Post-Auction Button */}
                  <button 
                    onClick={() => {
                      if (mState.won && mState.claimStatus !== 'SUBMITTED') onClaim(auction);
                      else onViewResult(auction);
                    }}
                    className={`w-full py-3 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-1.5 mt-4 border-b-[3px] active:scale-95 ${mState.won && mState.claimStatus !== 'SUBMITTED' ? 'bg-[#F58220] text-white border-orange-700 shadow-md shadow-orange-200' : 'bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200'}`}
                  >
                    {mState.won ? (mState.claimStatus === 'SUBMITTED' ? 'Claim Processing' : 'Proceed to Claim') : 'View Result'}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

/**
 * 2. LIVE AUCTION ROOM 
 */
const LiveAuctionRoom = ({ auction, onLeave, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState(45); // 45 second demo timer
  
  // Dynamic Start Values based on ACTUAL Auction Value
  const initialBid = auction.value - 5000;
  
  const [currentBid, setCurrentBid] = useState(initialBid);
  const [inputBid, setInputBid] = useState(initialBid - 5000);
  const [leadingBidder, setLeadingBidder] = useState('Vikram Singh');
  const [isLeading, setIsLeading] = useState(false);
  const [tab, setTab] = useState('monitor');
  const userLeadingRef = useRef(false); 
  
  const [feed, setFeed] = useState([
    { id: 1, user: 'System', amount: auction.value, time: 'Now', ticket: 'SYS', type: 'system', msg: 'Auction Started' },
    { id: 2, user: 'Vikram Singh', amount: initialBid, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'}), ticket: 'M-105', type: 'bid' }
  ]);

  const feedRef = useRef(null);

  useEffect(() => {
    if (feedRef.current) feedRef.current.scrollTop = feedRef.current.scrollHeight;
  }, [feed, tab]);

  // Timer & Bot Engine
  useEffect(() => {
    if (timeLeft <= 0) {
      onComplete({ 
        winner: userLeadingRef.current ? 'YOU' : leadingBidder, 
        winningBid: currentBid, 
        isWinner: userLeadingRef.current 
      });
      return;
    }

    const timer = setInterval(() => setTimeLeft(p => p - 1), 1000);

    const botBidding = setInterval(() => {
      if (userLeadingRef.current) return; // Bots stop if you take the lead!

      setCurrentBid((prev) => {
        const drop = Math.floor(Math.random() * 2) * 5000 + 5000; // 5k or 10k drops
        const newBid = prev - drop;
        
        if (newBid >= auction.minBid) {
          const botNames = ['Vikram Singh', 'Arjun Patel', 'Neha Sharma', 'Rohan Gupta'];
          const botName = botNames[Math.floor(Math.random() * botNames.length)];
          const tkt = `M-${Math.floor(Math.random() * 100) + 100}`;
          
          const timeStr = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'});
          
          setFeed(f => [...f, { id: Date.now(), user: botName, amount: newBid, time: timeStr, ticket: tkt, type: 'bid' }]);
          
          setLeadingBidder(botName);
          setIsLeading(false);
          setInputBid(newBid - 5000); // Auto-suggest next bid for user
          return newBid;
        }
        return prev;
      });
    }, 4500); 

    return () => { clearInterval(timer); clearInterval(botBidding); };
  }, [timeLeft, currentBid, auction.minBid, leadingBidder, isLeading, onComplete]);

  const handlePlaceBid = async () => {
    if (inputBid < currentBid && inputBid >= auction.minBid) {
      setCurrentBid(inputBid);
      setIsLeading(true);
      setLeadingBidder('YOU');
      userLeadingRef.current = true; 
      
      const timeStr = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'});
      setFeed(f => [...f, { id: Date.now(), user: 'YOU', amount: inputBid, time: timeStr, ticket: 'TKT-8820', type: 'my_bid' }]);
      setInputBid(inputBid - 5000);

      // Bot hesitation message
      setTimeout(() => {
        setFeed(f => [...f, { 
          id: Date.now() + 1, user: 'System', amount: inputBid, time: 'Now', ticket: 'SYS', type: 'system', 
          msg: 'Other bidders are hesitating...' 
        }]);
      }, 2500);
      
      try {
        await submitBid(auction.id, auth.currentUser?.uid, inputBid);
      } catch (err) {
        console.error("Bid error:", err);
      }
    }
  };

  const currentDiscount = auction.value - currentBid;

  return (
    <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden h-full relative z-50">
      
      {/* Background layer prevents ANY z-index overlap issues with children naturally scrolling */}
      <div className="absolute top-0 left-0 w-full h-[140px] bg-[#0D9488] z-0"></div>

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col relative z-10 overflow-hidden">
        
        {/* Info Header (Inside flow) */}
        <div className="px-4 pt-4 pb-2 shrink-0 text-white">
          <button onClick={onLeave} className="flex items-center gap-1.5 text-white font-black text-[10px] uppercase tracking-widest mb-4 active:scale-95 transition-transform">
            <ArrowLeft size={14} /> Back To Hub
          </button>

          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="bg-[#F58220] text-white text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-widest shadow-sm">Month {auction.month || 4}</span>
                <span className="border border-teal-200 text-teal-100 text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-widest">Active</span>
              </div>
              <h2 className="text-lg font-black text-white tracking-tight">{auction.chitName}</h2>
              <p className="text-[10px] font-black text-teal-200 mt-0.5 uppercase tracking-widest">Limit: {formatCurrency(auction.value)}</p>
            </div>

            <div className="text-right">
              <span className="block text-[8px] font-black text-teal-100 uppercase tracking-widest mb-1">Timer</span>
              <div className="bg-teal-700/80 border border-teal-500 rounded-lg px-2.5 py-1 flex items-center gap-1.5 shadow-inner">
                <Clock size={12} className={timeLeft <= 10 ? 'text-red-400 animate-bounce' : 'text-white'} />
                <span className={`font-black text-sm tracking-widest ${timeLeft <= 10 ? 'text-red-400' : 'text-white'}`}>
                  {Math.floor(timeLeft / 60).toString().padStart(2, '0')}:{(timeLeft % 60).toString().padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable Center Area */}
        <div className="flex-1 overflow-y-auto scrollbar-hide flex flex-col relative z-10 px-4 pt-2 pb-6">
          
          {/* White Card naturally sits correctly in document flow */}
          <div className="bg-white rounded-[24px] p-4 shadow-lg shadow-slate-200/50 text-center border border-slate-100 shrink-0 mt-3">
             <div className="flex justify-between items-center mb-1">
               <span className="text-[8px] font-black text-slate-400 uppercase tracking-[0.2em]">Current Highest Claim</span>
               <div className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[7px] font-black uppercase tracking-widest ${isLeading ? 'bg-teal-50 text-[#0D9488]' : 'bg-orange-50 text-[#F58220]'}`}>
                 <TrendingDown size={8} /> Discount: {formatCurrency(currentDiscount)}
               </div>
             </div>
             
             <div className={`text-3xl font-black tracking-tighter leading-none mb-3 ${isLeading ? 'text-[#0D9488]' : 'text-slate-900'}`}>
               <span className="text-lg text-teal-600 mr-1">₹</span>{currentBid.toLocaleString()}
             </div>
             
             <div className={`mx-auto inline-flex items-center gap-2 px-2.5 py-1 rounded-xl ${isLeading ? 'bg-orange-50 border border-orange-100' : 'bg-slate-50 border border-slate-100'}`}>
               <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white font-black text-[9px] shadow-sm bg-[#F58220]`}>
                 {isLeading ? 'Y' : leadingBidder.charAt(0)}
               </div>
               <div className="text-left">
                 <span className="block text-[6px] font-black text-slate-400 uppercase tracking-widest leading-none mb-0.5">Leading Bidder</span>
                 <span className={`text-[9px] font-black uppercase leading-none ${isLeading ? 'text-[#F58220]' : 'text-slate-800'}`}>
                   {leadingBidder}
                 </span>
               </div>
             </div>
          </div>

          {/* Room Tabs */}
          <div className="flex border-b border-slate-200 mt-3 shrink-0">
             <button onClick={() => setTab('monitor')} className={`flex-1 pb-2 text-[9px] font-black uppercase tracking-widest transition-all border-b-[3px] ${tab === 'monitor' ? 'text-[#F58220] border-[#F58220]' : 'text-slate-400 border-transparent'}`}>
               Bid Monitor
             </button>
             <button onClick={() => setTab('eligible')} className={`flex-1 pb-2 text-[9px] font-black uppercase tracking-widest transition-all border-b-[3px] ${tab === 'eligible' ? 'text-[#F58220] border-[#F58220]' : 'text-slate-400 border-transparent'}`}>
               Eligible ({auction.participants})
             </button>
          </div>

          {/* Compact Live Feed */}
          <div className="mt-3 shrink-0">
            {tab === 'monitor' ? (
              <div ref={feedRef} className="space-y-1.5">
                {feed.slice().reverse().map((item, idx) => {
                  if (item.type === 'system') return null;
                  const isItemLeading = idx === 0; 
                  
                  return (
                    <div key={item.id} className={`p-2 rounded-[14px] border ${isItemLeading ? (item.user === 'YOU' ? 'bg-orange-50/50 border-[#F58220] shadow-sm' : 'bg-white border-[#0D9488] shadow-sm') : 'bg-white border-slate-200'}`}>
                      <div className="flex items-center gap-2">
                        <div className={`w-7 h-7 shrink-0 rounded-lg flex items-center justify-center text-white font-black text-[9px] shadow-sm ${item.user === 'YOU' ? 'bg-[#F58220]' : 'bg-[#0D9488]'}`}>
                          {item.user === 'YOU' ? 'Y' : <Ticket size={12} />}
                        </div>
                        
                        <div className="flex-1 flex flex-col">
                           <div className="flex justify-between items-center leading-tight">
                              <div className="flex items-center gap-1.5">
                                 <span className={`text-[10px] font-black uppercase tracking-tight ${item.user === 'YOU' ? 'text-[#F58220]' : 'text-slate-900'}`}>{item.user}</span>
                                 {isItemLeading && <span className={`text-[6px] font-black uppercase px-1 py-0.5 rounded tracking-widest text-white ${item.user === 'YOU' ? 'bg-[#F58220]' : 'bg-[#0D9488]'}`}>Leading</span>}
                              </div>
                              <span className={`text-xs font-black ${item.user === 'YOU' ? 'text-[#F58220]' : 'text-[#0D9488]'}`}>
                                {formatCurrency(item.amount)}
                              </span>
                           </div>
                           
                           <div className="flex justify-between items-center mt-0.5">
                              <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">TKT: {item.ticket}</span>
                              <span className="text-[7px] font-black text-slate-400 flex items-center gap-0.5 uppercase tracking-widest">
                                <Clock size={8}/> {item.time}
                              </span>
                           </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
               <div className="text-center py-6 text-slate-400 font-black text-[9px] uppercase tracking-widest border border-dashed border-slate-200 rounded-xl">
                 Members list hidden for privacy during auction.
               </div>
            )}
          </div>
        </div>

        {/* Enhanced Bidding Controls Container */}
        <div className="shrink-0 bg-white border-t border-slate-200 p-3 z-20 shadow-[0_-5px_15px_rgba(0,0,0,0.03)]">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[8px] font-black uppercase tracking-widest text-slate-500">Suggested Winning Claims</span>
            <span className="text-[7px] font-black uppercase text-teal-600 bg-teal-50 px-1.5 py-0.5 rounded">Min Valid: {formatCurrency(auction.minBid)}</span>
          </div>
          
          {/* Quick Drops - Helps user easily calculate higher discount */}
          <div className="grid grid-cols-3 gap-2 mb-2">
            {[1000, 5000, 10000].map(drop => {
               const targetAmount = currentBid - drop;
               const isValid = targetAmount >= auction.minBid;
               
               return (
                 <button 
                   key={drop}
                   disabled={!isValid}
                   onClick={() => setInputBid(targetAmount)}
                   className={`py-1.5 rounded border text-[9px] font-black tracking-widest uppercase transition-all ${!isValid ? 'opacity-30 cursor-not-allowed border-slate-200 text-slate-400' : inputBid === targetAmount ? 'bg-teal-50 border-[#0D9488] text-[#0D9488]' : 'bg-slate-50 border-slate-200 text-slate-500'}`}
                 >
                   -₹{(drop/1000)}k Drop
                 </button>
               );
            })}
          </div>

          <div className="flex items-center gap-2 mb-2.5">
            <button onClick={() => setInputBid(p => Math.max(auction.minBid, p - 1000))} className="w-8 h-8 rounded-md bg-slate-50 border border-slate-200 flex items-center justify-center text-[#0D9488] font-black text-lg active:scale-95 active:bg-slate-100 transition-all shadow-sm">-</button>
            <div className="flex-1 h-8 bg-slate-50 border border-slate-200 rounded-md flex items-center justify-center shadow-inner">
              <span className="text-base font-black text-slate-900 tracking-tighter">₹{inputBid.toLocaleString()}</span>
            </div>
            <button onClick={() => setInputBid(p => Math.min(currentBid - 1000, p + 1000))} className="w-8 h-8 rounded-md bg-slate-50 border border-slate-200 flex items-center justify-center text-[#0D9488] font-black text-lg active:scale-95 active:bg-slate-100 transition-all shadow-sm">+</button>
          </div>

          <button 
            onClick={handlePlaceBid}
            disabled={inputBid >= currentBid || inputBid < auction.minBid}
            className={`w-full py-2.5 rounded-md font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-1.5 shadow-sm ${inputBid < currentBid && inputBid >= auction.minBid ? 'bg-[#0D9488] text-white shadow-teal-200 border-b-2 border-teal-800 active:translate-y-px active:border-b-0' : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none border-b-2 border-slate-200'}`}
          >
            {inputBid < auction.minBid 
              ? 'Below Minimum Claim' 
              : inputBid >= currentBid 
                ? 'Claim Must Be Lower' 
                : <>Place Bid at {formatCurrency(inputBid)} <ChevronRight size={12} /></>}
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * 3. POST AUCTION RESULT (Enhanced & Compact)
 */
const AuctionResult = ({ result, auction, onBack, onClaim }) => {
  const dividend = Math.floor((auction.value - result.winningBid) / auction.participants);

  return (
    <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden h-full relative z-50 animate-fluid">
      <div className="bg-[#0D9488] px-4 pt-5 pb-4 shadow-md text-center shrink-0">
        <h2 className="text-xs font-black tracking-[0.2em] uppercase text-white leading-tight">Auction Concluded</h2>
      </div>

      <div className="flex-1 p-5 flex flex-col items-center justify-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center shadow-inner border-[3px] border-white mb-2">
          <Gavel size={28} className="text-[#0D9488]" />
        </div>

        <div className="text-center w-full">
          <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">{auction.chitName}</h3>
          <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1">Month {auction.month || 4} Results</p>
        </div>

        <div className="w-full bg-white p-5 rounded-[24px] border border-slate-100 shadow-lg shadow-slate-200/50">
          <div className="text-center mb-5 border-b border-slate-100 pb-5">
            <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Winning Bid</span>
            <span className="text-4xl font-black text-slate-900 tracking-tighter">{formatCurrency(result.winningBid)}</span>
            <span className="block text-xs font-black text-[#0D9488] mt-2 flex items-center justify-center gap-1.5"><Trophy size={14}/> Winner: {result.winner}</span>
          </div>

          <div className="space-y-3">
             <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
               <span className="text-[10px] font-black uppercase text-slate-800">Your Result</span>
               <span className={`text-[10px] font-black uppercase flex items-center gap-1.5 ${result.isWinner ? 'text-[#F58220]' : 'text-slate-500'}`}>
                 {result.isWinner ? <><Trophy size={14}/> You Won</> : <><XCircle size={14}/> Did Not Win</>}
               </span>
             </div>
             <div className="flex justify-between items-center bg-teal-50 p-4 rounded-xl border border-teal-100">
               <span className="text-[10px] font-black uppercase text-teal-900 flex items-center gap-1.5"><Zap size={14} className="text-[#0D9488]"/> Dividend Earned</span>
               <span className="text-sm font-black text-[#0D9488]">{formatCurrency(dividend)}</span>
             </div>
          </div>
        </div>

        {/* Dynamic Action Button */}
        {result.isWinner ? (
          <button onClick={onClaim} className="w-full py-4 rounded-xl bg-[#F58220] text-white font-black text-[11px] uppercase tracking-[0.2em] mt-auto active:scale-95 border-b-[3px] border-orange-700 transition-all shadow-md flex items-center justify-center gap-2">
            Proceed to Claim <ChevronRight size={14} />
          </button>
        ) : (
          <button onClick={onBack} className="w-full py-4 rounded-xl bg-slate-800 text-white font-black text-[11px] uppercase tracking-[0.2em] mt-auto active:scale-95 border-b-[3px] border-slate-900 transition-all shadow-md">
            Return to Dashboard
          </button>
        )}
      </div>
    </div>
  );
};

/**
 * 4. CLAIM MODULE
 */
const ClaimModule = ({ auction, onBack, onSubmit }) => {
  return (
    <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden h-full relative z-50 animate-fluid">
      <div className="bg-[#F58220] px-4 pt-5 pb-4 shadow-md flex items-center gap-3 shrink-0">
        <button onClick={onBack} className="text-white active:scale-95 transition-transform"><ArrowLeft size={18} /></button>
        <h2 className="text-xs font-black tracking-[0.2em] uppercase text-white leading-tight">Claim Prize Amount</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-5 pb-24">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm mb-5 text-center">
           <span className="block text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Total Claim Value</span>
           <span className="text-3xl font-black text-[#F58220]">{formatCurrency(auction.winBid || auction.value)}</span>
           <span className="block text-[10px] font-black text-slate-800 uppercase mt-2">{auction.chitName}</span>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Disbursement Method</label>
            <div className="grid grid-cols-2 gap-2">
              <button className="py-3 rounded-xl border-2 border-[#0D9488] bg-teal-50 text-[#0D9488] text-[10px] font-black uppercase flex flex-col items-center gap-1"><Landmark size={16}/> Bank Transfer</button>
              <button className="py-3 rounded-xl border border-slate-200 bg-white text-slate-400 text-[10px] font-black uppercase flex flex-col items-center gap-1"><FileText size={16}/> Cheque</button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Select Bank Account</label>
            <div className="p-4 border border-slate-200 bg-white rounded-xl flex items-center justify-between">
               <div>
                 <span className="block text-xs font-black text-slate-800 uppercase">HDFC Bank **** 1234</span>
                 <span className="text-[9px] font-bold text-slate-400">Primary Account</span>
               </div>
               <CheckCircle2 size={16} className="text-[#0D9488]" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full p-4 bg-white border-t border-slate-100">
         <button onClick={() => onSubmit(auction.id)} className="w-full py-4 rounded-xl bg-[#0D9488] text-white font-black text-[11px] uppercase tracking-[0.2em] active:scale-95 border-b-[3px] border-teal-800 transition-all shadow-md">
            Submit Claim Request
         </button>
      </div>
    </div>
  );
};


/**
 * MAIN MODULE EXPORT
 */
export const MemberAuctionModule = ({ isActive }) => {
  // Flow State: 'list' | 'live' | 'result' | 'claim'
  const [flowState, setFlowState] = useState('list');
  const [selectedAuction, setSelectedAuction] = useState(null);
  const [auctionResult, setAuctionResult] = useState(null);
  const [userId, setUserId] = useState(null);

  // Dynamic Data States
  const [auctions, setAuctions] = useState([]);
  const [memberState, setMemberState] = useState({});

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUserId(user.uid);
        const memberships = await getUserMemberships(user.uid);
        
        const loadedAuctions = [];
        const loadedMemberState = {};

        for (const m of memberships) {
          const chit = m.chitDetails;
          if (!chit) continue;

          // Check if there's an active auction for this chit
          const activeAuction = await getActiveAuction(chit.chitId);
          if (activeAuction) {
            loadedAuctions.push({
              id: activeAuction.id,
              chitId: chit.chitId,
              chitName: chit.name,
              foreman: chit.foremanId, // would ideally map to name
              month: activeAuction.month,
              value: chit.totalValue,
              status: activeAuction.status.toUpperCase(),
              nextDate: activeAuction.auctionDate ? new Date(activeAuction.auctionDate.seconds * 1000).toLocaleString() : 'TBD',
              participants: chit.currentMembers,
              minBid: chit.totalValue * (1 - (chit.minBidPercentage || 0.05)),
              bids: activeAuction.bids || []
            });

            loadedMemberState[activeAuction.id] = {
              eligible: m.status === 'active',
              ticketId: m.id,
              participated: false,
              claimStatus: 'NOT_STARTED',
              won: false
            };
          }
        }
        setAuctions(loadedAuctions);
        setMemberState(loadedMemberState);
      } else {
        setUserId(null);
        setAuctions([]);
        setMemberState({});
      }
    });
    return () => unsubscribe();
  }, []);

  if (!isActive) return null;

  const handleAuctionComplete = async (res) => {
    setAuctionResult(res);
    setFlowState('result');

    setMemberState(prev => ({
      ...prev,
      [selectedAuction.id]: {
        ...prev[selectedAuction.id],
        won: res.isWinner,
        claimStatus: 'NOT_STARTED'
      }
    }));

    setAuctions(prev => prev.map(a =>
      a.id === selectedAuction.id
        ? { 
            ...a, 
            status: 'COMPLETED', 
            winner: res.winner, 
            winBid: res.winningBid,
            dividend: Math.floor((a.value - res.winningBid) / a.participants)
          }
        : a
    ));
  };

  const handleClaimSubmit = (auctionId) => {
    setMemberState(prev => ({
      ...prev,
      [auctionId]: {
        ...prev[auctionId],
        claimStatus: 'SUBMITTED'
      }
    }));
    setFlowState('list');
  };

  return (
    <div className="absolute inset-0 z-30 bg-slate-50 flex flex-col overflow-hidden animate-fluid pointer-events-auto pb-[70px]">
      {flowState === 'list' && (
        <AuctionListing 
          auctions={auctions} 
          memberState={memberState}
          onEnterAuction={(auc) => {
            setSelectedAuction(auc);
            setFlowState('live');
          }}
          onClaim={(auc) => {
            setSelectedAuction(auc);
            setFlowState('claim');
          }}
          onViewResult={(auc) => {
            setSelectedAuction(auc);
            setAuctionResult({
                winner: auc.winner,
                winningBid: auc.winBid,
                isWinner: memberState[auc.id].won
            });
            setFlowState('result');
          }}
        />
      )}
      {flowState === 'live' && selectedAuction && (
        <LiveAuctionRoom 
          auction={selectedAuction} 
          onLeave={() => setFlowState('list')}
          onComplete={handleAuctionComplete}
        />
      )}
      {flowState === 'result' && selectedAuction && auctionResult && (
        <AuctionResult 
          result={auctionResult} 
          auction={selectedAuction} 
          onBack={() => {
            setFlowState('list');
            setSelectedAuction(null);
            setAuctionResult(null);
          }}
          onClaim={() => {
            setFlowState('claim');
          }}
        />
      )}
      {flowState === 'claim' && selectedAuction && (
        <ClaimModule 
          auction={selectedAuction}
          onBack={() => setFlowState('list')}
          onSubmit={handleClaimSubmit}
        />
      )}
    </div>
  );
};
