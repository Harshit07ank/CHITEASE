import React, { useState, useEffect, useRef } from 'react';
import { auth, db } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { getChitsByForeman } from '../services/chitService';
import { getActiveAuction, closeAuction } from '../services/auctionService';
import { 
  Home, 
  LayoutGrid, 
  Sparkles, 
  Gavel, 
  BarChart3,
  Users,
  Timer,
  Play,
  Square,
  Trophy,
  ArrowRight,
  Activity,
  ShieldCheck,
  Pause,
  Ticket,
  Receipt,
  CalendarClock,
  Clock,
  History,
  ChevronRight,
  Landmark,
  CheckCircle2,
  ArrowLeft,
  CalendarDays,
  AlertTriangle
} from 'lucide-react';

/**
 * BRAND COLOR SCHEME (ORANGE PRIMARY, TEAL SECONDARY)
 */
const COLORS = {
  orange: "#F58220",
  orangeDark: "#ea580c",
  teal: "#008f72",
  tealLight: "#ccfbf1",
  bg: "#f8fafc", 
  slate: "#64748b",
  navy: "#0f172a",
  white: "#ffffff"
};

const AuctionHub = ({ onEnterRoom }) => {
  const [hubTab, setHubTab] = useState('active'); // 'active' | 'history'
  const [userId, setUserId] = useState(null);
  const [activeAuctions, setActiveAuctions] = useState([]);
  const [pastFunds, setPastFunds] = useState([]);
  const [pastAuctionsData, setPastAuctionsData] = useState([]);
  const [reschedulingAuction, setReschedulingAuction] = useState(null);
  
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUserId(user.uid);
        const chits = await getChitsByForeman(user.uid);
        
        const active = [];
        const past = [];
        const pastAuctions = [];
        
        for (const chit of chits) {
          // Check active auction
          const activeAuction = await getActiveAuction(chit.id);
          if (activeAuction) {
            active.push({
              id: activeAuction.id,
              chitId: chit.id,
              fundId: chit.id,
              fundName: chit.name,
              fundValue: chit.totalValue,
              month: activeAuction.month,
              status: activeAuction.status.toUpperCase(),
              scheduledFor: activeAuction.auctionDate ? new Date(activeAuction.auctionDate.seconds * 1000).toLocaleString() : 'TBD',
              ticketsGenerated: chit.currentMembers, // simplified
              totalMembers: chit.maxMembers,
              pendingPayments: 0,
              minBid: chit.totalValue * (1 - (chit.minBidPercentage || 0.05)),
              maxBid: chit.totalValue
            });
          }
          
          if (chit.currentMonth > 0) {
            past.push({
              id: chit.id,
              name: chit.name,
              value: chit.totalValue,
              completedMonths: chit.currentMonth - 1,
              totalMembers: chit.maxMembers
            });
          }

          // Fetch past auctions for this chit
          const q = query(
            collection(db, 'auctions'), 
            where('chitId', '==', chit.id),
            where('status', '==', 'completed')
          );
          const snapshot = await getDocs(q);
          snapshot.docs.forEach(doc => {
            const data = doc.data();
            pastAuctions.push({
               id: doc.id,
               fundId: chit.id,
               month: data.month,
               date: data.completedAt ? new Date(data.completedAt.seconds * 1000).toLocaleDateString() : 'N/A',
               winnerName: 'Member ' + data.winnerId, // Simplified without full user fetch
               winningBid: data.winningBid,
               dividendPerMember: data.dividendPerMember
            });
          });
        }
        setActiveAuctions(active);
        setPastFunds(past);
        setPastAuctionsData(pastAuctions);
      } else {
        setUserId(null);
        setActiveAuctions([]);
        setPastFunds([]);
        setPastAuctionsData([]);
      }
    });
    return () => unsubscribe();
  }, []);
  
  // History Drill-down State
  const [selectedHistoryFundId, setSelectedHistoryFundId] = useState(null);
  
  // Reschedule Form State
  const [rescheduleData, setRescheduleData] = useState({
    date: '',
    time: '',
    reason: '',
    notify: true,
    acknowledged: false
  });

  const handleRescheduleSubmit = () => {
    let formattedSchedule = "Rescheduled";
    if (rescheduleData.date && rescheduleData.time) {
      const d = new Date(`${rescheduleData.date}T${rescheduleData.time}`);
      formattedSchedule = d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
    }

    setActiveAuctions(prev => prev.map(auc => {
      if (auc.id === reschedulingAuction.id) {
        return { 
          ...auc, 
          status: 'SCHEDULED', 
          scheduledFor: formattedSchedule 
        };
      }
      return auc;
    }));

    setReschedulingAuction(null);
    setRescheduleData({ date: '', time: '', reason: '', notify: true, acknowledged: false });
  };

  if (reschedulingAuction) {
    return (
      <div className="absolute inset-0 bg-slate-50 z-50 flex flex-col animate-fade">
        <div className="bg-[#0f172a] pt-6 pb-4 px-5 flex items-center gap-3 shadow-md shrink-0 relative">
          <button 
            onClick={() => setReschedulingAuction(null)}
            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white active:scale-95 transition-transform"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <h2 className="text-white text-sm font-black tracking-widest uppercase">Reschedule</h2>
            <p className="text-[#F58220] text-[9px] font-bold uppercase tracking-widest">{reschedulingAuction.fundName}</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 pb-32 space-y-5">
          <div className="bg-teal-50 border border-teal-100 p-3 rounded-xl flex items-start gap-2 shadow-sm">
            <AlertTriangle size={16} className="text-[#008f72] shrink-0 mt-0.5" />
            <p className="text-[9px] font-bold text-teal-800 uppercase tracking-widest leading-relaxed">
              Rescheduling will automatically notify all {reschedulingAuction.totalMembers} participants and update their ticket timings.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-[10px] font-black text-slate-800 uppercase tracking-widest border-b border-slate-200 pb-2">New Date & Time</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Date</label>
                <input 
                  type="date" 
                  value={rescheduleData.date}
                  onChange={e => setRescheduleData({...rescheduleData, date: e.target.value})}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-3 text-xs font-bold text-slate-700 outline-none focus:border-[#F58220] focus:ring-2 focus:ring-orange-100 transition-all shadow-sm" 
                />
              </div>
              <div>
                <label className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Time</label>
                <input 
                  type="time" 
                  value={rescheduleData.time}
                  onChange={e => setRescheduleData({...rescheduleData, time: e.target.value})}
                  className="w-full bg-white border border-slate-200 rounded-xl px-3 py-3 text-xs font-bold text-slate-700 outline-none focus:border-[#F58220] focus:ring-2 focus:ring-orange-100 transition-all shadow-sm" 
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-[10px] font-black text-slate-800 uppercase tracking-widest border-b border-slate-200 pb-2">Reason for Delay</h3>
            <div className="relative">
              <select 
                value={rescheduleData.reason}
                onChange={e => setRescheduleData({...rescheduleData, reason: e.target.value})}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3.5 text-[11px] font-black text-slate-700 outline-none focus:border-[#F58220] focus:ring-2 focus:ring-orange-100 appearance-none shadow-sm uppercase tracking-widest"
              >
                <option value="">Select Reason...</option>
                <option value="foreman">Foreman Unavailable</option>
                <option value="quorum">Pending Member Quorum</option>
                <option value="system">System Maintenance</option>
                <option value="other">Other / Emergency</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                ▼
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <label className="flex items-start gap-3 p-3.5 bg-white border border-slate-200 rounded-xl cursor-pointer shadow-sm">
              <div className="mt-0.5 flex-shrink-0">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 accent-[#008f72] cursor-pointer" 
                  checked={rescheduleData.notify}
                  onChange={e => setRescheduleData({...rescheduleData, notify: e.target.checked})} 
                />
              </div>
              <div>
                <span className="block text-[10px] font-black text-slate-800 uppercase tracking-widest mb-0.5">Notify Members</span>
                <span className="block text-[8px] font-bold text-slate-400">Send Push Notification and SMS to all participants immediately.</span>
              </div>
            </label>

            <label className="flex items-start gap-3 p-3.5 bg-orange-50 border border-orange-200 rounded-xl cursor-pointer shadow-sm">
              <div className="mt-0.5 flex-shrink-0">
                <input 
                  type="checkbox" 
                  className="w-4 h-4 accent-[#F58220] cursor-pointer" 
                  checked={rescheduleData.acknowledged}
                  onChange={e => setRescheduleData({...rescheduleData, acknowledged: e.target.checked})} 
                />
              </div>
              <div>
                <span className="block text-[10px] font-black text-orange-800 uppercase tracking-widest mb-0.5">Acknowledgment</span>
                <span className="block text-[8px] font-bold text-orange-600/80">I understand that repeated rescheduling may negatively affect my Foreman trust score.</span>
              </div>
            </label>
          </div>
        </div>

        <div className="absolute bottom-[72px] left-0 w-full p-4 bg-white border-t border-slate-200">
            <button 
              disabled={!rescheduleData.acknowledged}
              onClick={handleRescheduleSubmit}
              className={`w-full py-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${
                rescheduleData.acknowledged 
                  ? 'bg-[#F58220] text-white shadow-[0_8px_20px_rgba(245,130,32,0.3)] active:scale-[0.98]' 
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              Confirm Reschedule <CalendarDays size={14} />
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-50 h-full animate-fade overflow-hidden pb-[70px]">
      <div className="bg-[#F58220] pt-6 pb-4 px-5 relative shadow-md shrink-0">
        <h1 className="text-white text-lg font-black tracking-tight mb-0.5">Global Auctions</h1>
        <p className="text-orange-100 text-[9px] font-bold uppercase tracking-widest">Foreman Command Center</p>
        
        <div className="grid grid-cols-2 gap-3 mt-3">
          <div className="bg-orange-600/30 p-2.5 rounded-xl border border-orange-400/30">
            <span className="block text-[8px] font-black text-orange-200 uppercase tracking-widest mb-1">Active Rooms</span>
            <div className="flex items-center gap-2">
              <Activity size={14} className="text-white" />
              <span className="text-lg font-black text-white leading-none">1</span>
            </div>
          </div>
          <div className="bg-orange-600/30 p-2.5 rounded-xl border border-orange-400/30">
            <span className="block text-[8px] font-black text-orange-200 uppercase tracking-widest mb-1">Scheduled Today</span>
            <div className="flex items-center gap-2">
              <CalendarClock size={14} className="text-white" />
              <span className="text-lg font-black text-white leading-none">1</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-3 shrink-0 bg-white border-b border-slate-100">
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button 
            onClick={() => setHubTab('active')}
            className={`flex-1 py-2 text-[9px] font-black uppercase tracking-widest transition-all rounded-lg flex justify-center items-center gap-1.5 ${
              hubTab === 'active' 
                ? 'bg-white text-[#F58220] shadow-sm' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Activity size={12} /> Live & Scheduled
          </button>
          <button 
            onClick={() => setHubTab('history')}
            className={`flex-1 py-2 text-[9px] font-black uppercase tracking-widest transition-all rounded-lg flex justify-center items-center gap-1.5 ${
              hubTab === 'history' 
                ? 'bg-white text-[#F58220] shadow-sm' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <History size={12} /> Past Auctions
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 scrollbar-hide">
        {hubTab === 'active' ? (
          <div className="space-y-4">
            {activeAuctions.map(auction => (
              <div key={auction.id} className={`bg-white rounded-2xl p-4 border shadow-sm relative overflow-hidden ${auction.status === 'LIVE' ? 'border-[#F58220]' : 'border-slate-200'}`}>
                {auction.status === 'LIVE' && (
                  <div className="absolute top-0 right-0 bg-[#F58220] text-white text-[8px] font-black px-3 py-1 rounded-bl-xl uppercase tracking-widest animate-pulse">
                    LIVE NOW
                  </div>
                )}
                {auction.status === 'SCHEDULED' && (
                  <div className="absolute top-0 right-0 bg-slate-100 text-slate-500 text-[8px] font-black px-3 py-1 rounded-bl-xl uppercase tracking-widest border-b border-l border-slate-200">
                    {auction.scheduledFor}
                  </div>
                )}

                <div className="mb-4 pr-16">
                  <h3 className="text-xs font-black text-slate-800 leading-tight mb-1">{auction.fundName}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black text-[#F58220] uppercase tracking-widest">Month {auction.month}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span className="text-[9px] font-bold text-slate-500">₹{auction.fundValue.toLocaleString()}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="bg-slate-50 p-2.5 rounded-xl flex items-center justify-between border border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <Ticket size={12} className="text-[#008f72]" />
                      <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Tickets</span>
                    </div>
                    <span className="text-[10px] font-black text-slate-800">{auction.ticketsGenerated}/{auction.totalMembers}</span>
                  </div>
                  <div className="bg-orange-50 p-2.5 rounded-xl flex items-center justify-between border border-orange-100">
                    <div className="flex items-center gap-1.5">
                      <Receipt size={12} className="text-[#F58220]" />
                      <span className="text-[8px] font-black text-orange-700 uppercase tracking-widest">Pending</span>
                    </div>
                    <span className="text-[10px] font-black text-[#F58220]">{auction.pendingPayments}</span>
                  </div>
                </div>

                {auction.status === 'LIVE' ? (
                  <button 
                    onClick={() => onEnterRoom(auction)}
                    className="w-full bg-[#F58220] text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-orange-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    Enter Auction Room <ArrowRight size={14} />
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button className="flex-1 bg-slate-100 text-slate-400 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center justify-center gap-1.5 cursor-not-allowed">
                      <Clock size={12} /> Scheduled
                    </button>
                    <button 
                      onClick={() => setReschedulingAuction(auction)}
                      className="flex-[2] bg-white border border-[#008f72] text-[#008f72] py-3 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                    >
                      Reschedule <CalendarDays size={12} />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {!selectedHistoryFundId ? (
              <div className="space-y-3">
                <div className="bg-teal-50 border border-teal-100 p-3 rounded-xl flex items-start gap-2 mb-3 shadow-sm">
                  <ShieldCheck size={16} className="text-[#008f72] shrink-0 mt-0.5" />
                  <p className="text-[9px] font-bold text-teal-800 uppercase tracking-widest leading-relaxed">
                    Select a group to view immutable past auction ledgers.
                  </p>
                </div>
                
                {pastFunds.map(fund => (
                  <div 
                    key={fund.id}
                    onClick={() => setSelectedHistoryFundId(fund.id)}
                    className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm relative cursor-pointer active:scale-[0.98] transition-all hover:border-[#F58220] group"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#F58220]">
                        <Landmark size={20} />
                      </div>
                      <div>
                        <h3 className="text-[12px] font-black text-slate-800 mb-0.5 leading-tight">{fund.name}</h3>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{fund.id}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <div className="bg-slate-50 px-3 py-2 rounded-lg">
                        <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest">Completed</span>
                        <span className="text-[11px] font-black text-slate-800">{fund.completedMonths} Auctions</span>
                      </div>
                      <div className="bg-slate-50 px-3 py-2 rounded-lg">
                        <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest">Value</span>
                        <span className="text-[11px] font-black text-[#008f72]">₹{fund.value.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-[#F58220] group-hover:text-white transition-colors">
                      <ChevronRight size={14} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4 animate-fade">
                <button 
                  onClick={() => setSelectedHistoryFundId(null)}
                  className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 transition-colors py-1 pl-1"
                >
                  <ArrowLeft size={16} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Back to Groups</span>
                </button>

                <h2 className="text-xs font-black text-[#F58220] uppercase tracking-widest border-b border-slate-200 pb-2">
                  {pastFunds.find(f => f.id === selectedHistoryFundId)?.name}
                </h2>

                {pastAuctionsData.filter(a => a.fundId === selectedHistoryFundId).length === 0 ? (
                  <div className="text-center py-10">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">No completed auctions yet.</span>
                  </div>
                ) : (
                  pastAuctionsData.filter(a => a.fundId === selectedHistoryFundId).map(history => (
                    <div key={history.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm relative">
                      <div className="absolute top-4 right-4 text-[8px] font-black text-slate-400 uppercase tracking-widest">
                        {history.date}
                      </div>
                      
                      <span className="text-[10px] font-black text-slate-800 uppercase tracking-widest bg-slate-100 px-2 py-1 rounded inline-block">Month {history.month}</span>

                      <div className="mt-4 bg-slate-50 rounded-xl p-3 border border-slate-100 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-[#008f72]" />
                        <div className="pl-2">
                          <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Winner Declared</span>
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-6 h-6 rounded-full bg-[#008f72] text-white flex items-center justify-center text-[9px] font-black shadow-sm">
                              {history.winnerName.charAt(0)}
                            </div>
                            <span className="text-sm font-black text-slate-800">{history.winnerName}</span>
                          </div>

                          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-200">
                            <div>
                              <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest">Winning Bid</span>
                              <span className="text-xs font-black text-[#008f72]">₹{history.winningBid.toLocaleString()}</span>
                            </div>
                            <div>
                              <span className="block text-[8px] font-black text-slate-400 uppercase tracking-widest">Dividend / Member</span>
                              <span className="text-xs font-black text-slate-800">₹{history.dividendPerMember.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <span className="flex items-center gap-1 text-[8px] font-black text-[#008f72] uppercase tracking-widest">
                          <CheckCircle2 size={10} /> Ledger Generated
                        </span>
                        <button className="text-[9px] font-black text-[#F58220] uppercase tracking-widest flex items-center gap-1 active:scale-95 transition-transform">
                          View Report <ChevronRight size={10} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * 2. LIVE AUCTION ROOM (FOREMAN DASHBOARD)
 */
const AuctionRoom = ({ fundDetails, onExit }) => {
  const allMembers = [
    { id: 'M-101', name: 'Rahul Sharma', ticketStatus: 'Generated', hasWon: false },
    { id: 'M-102', name: 'Priya Patel', ticketStatus: 'Generated', hasWon: false },
    { id: 'M-103', name: 'Amit Kumar', ticketStatus: 'Not Generated', hasWon: false }, 
    { id: 'M-104', name: 'Sneha Gupta', ticketStatus: 'Used', hasWon: true }, 
    { id: 'M-105', name: 'Vikram Singh', ticketStatus: 'Generated', hasWon: false },
    { id: 'M-106', name: 'Anjali Desai', ticketStatus: 'Generated', hasWon: false },
  ];
  const eligibleMembers = allMembers.filter(m => m.ticketStatus === 'Generated' && !m.hasWon);

  const [auctionStatus, setAuctionStatus] = useState('ACTIVE');
  const [bids, setBids] = useState([]);
  const [highestBid, setHighestBid] = useState(fundDetails.minBid);
  const [highestBidder, setHighestBidder] = useState(null);
  const [activeTab, setActiveTab] = useState('monitor');
  const [timeLeft, setTimeLeft] = useState(300); 

  const bidsEndRef = useRef(null);

  useEffect(() => {
    bidsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [bids]);

  useEffect(() => {
    let interval = null;
    if (auctionStatus === 'ACTIVE' && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0 && auctionStatus !== 'ENDED') {
      handleEndAuction();
    }
    return () => clearInterval(interval);
  }, [auctionStatus, timeLeft]);

  useEffect(() => {
    let bidInterval;
    if (auctionStatus === 'ACTIVE') {
      bidInterval = setInterval(() => {
        if (Math.random() > 0.4 && highestBid < fundDetails.maxBid) {
          const randomMember = eligibleMembers[Math.floor(Math.random() * eligibleMembers.length)];
          if (randomMember.id !== highestBidder?.id) {
            const increment = Math.floor(Math.random() * 5 + 1) * 5000;
            const newBidAmount = Math.min(highestBid + increment, fundDetails.maxBid);
            processBid(randomMember, newBidAmount);
          }
        }
      }, 3000);
    }
    return () => clearInterval(bidInterval);
  }, [auctionStatus, highestBid, highestBidder]);

  const processBid = (member, amount) => {
    if (amount > highestBid) {
      const newBid = {
        id: `BID-${Date.now()}`,
        memberId: member.id,
        memberName: member.name,
        amount: amount,
        time: new Date(),
      };
      setHighestBid(amount);
      setHighestBidder(member);
      setBids(prev => [...prev, newBid]);
    }
  };

  const handlePauseAuction = () => setAuctionStatus('PAUSED');
  const handleResumeAuction = () => setAuctionStatus('ACTIVE');
  const handleEndAuction = async () => {
    setAuctionStatus('ENDED');
    try {
      await closeAuction(fundDetails.id, fundDetails.chitId);
    } catch (err) {
      console.error(err);
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-50 h-[calc(100%-70px)] animate-fade overflow-hidden relative pb-[72px]">
      
      <div className="bg-gradient-to-br from-[#F58220] to-[#ea580c] pt-6 pb-12 px-5 relative shadow-md shrink-0">
        <div className="flex items-center mb-4 -ml-2">
          <button onClick={onExit} className="text-white hover:bg-white/20 p-2 rounded-xl transition-colors flex items-center gap-1.5 active:scale-95">
            <ArrowLeft size={18} />
            <span className="text-[10px] font-black uppercase tracking-widest">Back to Hub</span>
          </button>
        </div>

        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-[#008f72] text-white text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-widest shadow-sm">
                Month {fundDetails.month}
              </span>
              <span className={`text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-widest border ${
                auctionStatus === 'ACTIVE' ? 'bg-white/20 text-white border-white/50 animate-pulse' :
                auctionStatus === 'PAUSED' ? 'bg-yellow-500/20 text-yellow-100 border-yellow-500/50' :
                'bg-slate-500/20 text-slate-100 border-slate-500/50'
              }`}>
                {auctionStatus}
              </span>
            </div>
            <h1 className="text-white text-sm font-black tracking-tight">{fundDetails.fundName}</h1>
            <p className="text-orange-100 text-[10px] font-bold">Limit: ₹{fundDetails.maxBid.toLocaleString()}</p>
          </div>
          <div className="text-right">
            <span className="text-orange-100 text-[9px] font-black uppercase tracking-widest block mb-0.5">Timer</span>
            <div className="bg-[#008f72] border border-teal-400 px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-white font-mono font-bold text-sm shadow-inner">
              <Timer size={14} className={auctionStatus === 'ACTIVE' ? "animate-pulse" : "opacity-70"} />
              {formatTime(timeLeft)}
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 -mt-8 relative z-10 shrink-0">
        <div className="bg-white rounded-2xl p-4 shadow-xl border border-slate-100 flex flex-col items-center justify-center text-center">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Current Highest Bid</span>
          
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-2xl font-black text-[#008f72]">₹</span>
            <span className="text-4xl font-black text-slate-800 tracking-tighter">
              {highestBid.toLocaleString()}
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 w-full justify-center">
            {highestBidder ? (
              <>
                <div className="w-6 h-6 rounded-full bg-[#F58220] flex items-center justify-center text-white text-[10px] font-black shadow-sm">
                  {highestBidder.name.charAt(0)}
                </div>
                <div className="text-left">
                  <span className="block text-[8px] font-bold text-slate-400 uppercase tracking-widest">Leading Bidder</span>
                  <span className="block text-[11px] font-black text-slate-700 leading-none">{highestBidder.name}</span>
                </div>
              </>
            ) : (
              <span className="text-[10px] font-bold text-slate-400">Waiting for bids...</span>
            )}
          </div>
        </div>
      </div>

      <div className="flex px-4 mt-2 mb-2 shrink-0 border-b border-slate-200">
        <button 
          onClick={() => setActiveTab('monitor')}
          className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest border-b-2 transition-all flex justify-center items-center gap-2 ${activeTab === 'monitor' ? 'border-[#F58220] text-[#F58220]' : 'border-transparent text-slate-400'}`}
        >
          <Activity size={14} /> Bid Monitor
        </button>
        <button 
          onClick={() => setActiveTab('participants')}
          className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest border-b-2 transition-all flex justify-center items-center gap-2 ${activeTab === 'participants' ? 'border-[#F58220] text-[#F58220]' : 'border-transparent text-slate-400'}`}
        >
          <Users size={14} /> Eligible ({eligibleMembers.length})
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4 scrollbar-hide">
        {activeTab === 'monitor' && (
          <div className="space-y-3">
            {bids.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 opacity-50">
                <Gavel size={32} className="text-slate-400 mb-2" />
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No bids placed yet</p>
              </div>
            ) : (
              bids.map((bid, index) => {
                const isLatest = index === bids.length - 1;
                return (
                  <div key={bid.id} className={`p-4 rounded-2xl flex flex-col gap-2 border transition-all ${isLatest ? 'bg-orange-50 border-[#F58220] shadow-md scale-100' : 'bg-white border-slate-100 opacity-80 scale-[0.98]'}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-xl flex items-center justify-center ${isLatest ? 'bg-[#F58220] text-white shadow-sm' : 'bg-slate-100 text-slate-500'}`}>
                          <Ticket size={16} />
                        </div>
                        <div>
                          <span className="block text-xs font-black text-slate-800">{bid.memberName}</span>
                          <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">
                            Ticket ID: {bid.memberId}
                          </span>
                        </div>
                      </div>
                      {isLatest && <span className="text-[8px] font-black text-white bg-[#008f72] px-2 py-1 rounded uppercase tracking-widest shadow-sm">Leading</span>}
                    </div>
                    
                    <div className="flex items-end justify-between mt-2 pt-3 border-t border-slate-200/50">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1">
                          <Clock size={10} />
                          {bid.time.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'})}
                        </span>
                        <span className={`text-lg font-black ${isLatest ? 'text-[#F58220]' : 'text-slate-600'}`}>
                          ₹{bid.amount.toLocaleString()}
                        </span>
                    </div>
                  </div>
                );
              })
            )}
            <div ref={bidsEndRef} />
          </div>
        )}

        {activeTab === 'participants' && (
          <div className="space-y-3">
             <div className="bg-teal-50 border border-teal-100 p-3 rounded-xl flex items-center gap-2 mb-4">
                <ShieldCheck size={16} className="text-[#008f72]" />
                <p className="text-[9px] font-bold text-teal-800 uppercase tracking-widest">System generated ticket required for entry.</p>
             </div>
             {eligibleMembers.map(member => (
               <div key={member.id} className="bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between shadow-sm">
                 <div>
                   <span className="text-[9px] font-black text-[#F58220] block mb-0.5">{member.id}</span>
                   <span className="text-xs font-black text-slate-800">{member.name}</span>
                 </div>
                 <div className="text-right">
                   {highestBidder?.id === member.id ? (
                     <span className="bg-orange-50 text-[#F58220] px-2 py-1 rounded text-[8px] font-black uppercase tracking-widest">Leading Bidder</span>
                   ) : (
                     <span className="bg-slate-50 text-slate-400 px-2 py-1 rounded text-[8px] font-black uppercase tracking-widest">Eligible</span>
                   )}
                 </div>
               </div>
             ))}
          </div>
        )}
      </div>

      {auctionStatus !== 'ENDED' && (
        <div className="absolute bottom-[72px] left-0 w-full px-5 pb-4 pt-4 bg-white border-t border-slate-200 shadow-[0_-10px_20px_rgba(0,0,0,0.05)] z-40">
          <div className="flex gap-2">
            {auctionStatus === 'ACTIVE' ? (
              <button 
                onClick={handlePauseAuction}
                className="flex-[1] bg-white border border-slate-200 text-slate-600 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.1em] shadow-sm active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
              >
                <Pause size={14} fill="currentColor" /> Pause
              </button>
            ) : (
               <button 
                onClick={handleResumeAuction}
                className="flex-[1] bg-white border border-[#008f72] text-[#008f72] py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.1em] shadow-sm active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
              >
                <Play size={14} fill="currentColor" /> Resume
              </button>
            )}
            <button 
              onClick={handleEndAuction}
              className="flex-[2] bg-[#F58220] text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.1em] shadow-[0_8px_20px_rgba(245,130,32,0.3)] active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
            >
              <Square size={14} fill="currentColor" /> Auto-Ledger
            </button>
          </div>
        </div>
      )}

      {auctionStatus === 'ENDED' && (
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-fade">
          <div className="bg-white w-full rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-[#008f72] rounded-full flex items-center justify-center mb-4 text-white shadow-lg shadow-teal-500/30">
              <Trophy size={32} />
            </div>
            <h2 className="text-xl font-black text-slate-800 uppercase tracking-tighter mb-1">Auction Closed</h2>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Winner Declared successfully</p>
            
            <div className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 mb-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#F58220]" />
              <span className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Winning Member</span>
              <span className="block text-lg font-black text-slate-800 mb-1">{highestBidder?.name || 'No Bids'}</span>
              <div className="flex justify-between items-center mt-3 pt-3 border-t border-slate-200">
                <span className="text-[10px] font-bold text-slate-500 uppercase">Final Bid</span>
                <span className="text-sm font-black text-[#008f72]">₹{highestBid.toLocaleString()}</span>
              </div>
            </div>

            <button 
              onClick={onExit}
              className="w-full bg-[#F58220] text-white py-4 rounded-xl text-[11px] font-black uppercase tracking-[0.2em] shadow-lg shadow-orange-500/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              Generate Ledger & Exit <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const ForemanAuctionModule = ({ isActive }) => {
  const [currentScreen, setCurrentScreen] = useState('HUB'); // 'HUB' | 'ROOM'
  const [selectedAuction, setSelectedAuction] = useState(null);

  if (!isActive) return null;

  const handleEnterRoom = (auction) => {
    setSelectedAuction(auction);
    setCurrentScreen('ROOM');
  };

  const handleExitRoom = () => {
    setSelectedAuction(null);
    setCurrentScreen('HUB');
  };

  return (
    <div className="absolute inset-0 z-30 bg-slate-50 flex flex-col w-full h-full overflow-hidden animate-fluid pointer-events-auto">
      {currentScreen === 'HUB' ? (
        <AuctionHub onEnterRoom={handleEnterRoom} />
      ) : (
        <AuctionRoom fundDetails={selectedAuction} onExit={handleExitRoom} />
      )}
    </div>
  );
};
