# ChitEase Technical Architecture & Data Diagram

This document dictates the absolute truth for how data moves within the ChitEase demonstration environment. Security rules are currently bypassed to prioritize a fast, hyper-responsive, and realistic demonstration context.

## 0. The Core Principle
ChitEase is a **real-time state-driven system**. 
- The UI must *never* rely on local states for critical workflows.
- Every state change exists in the database, and the UI reacts via listeners.
- **Firestore** = Persistent State
- **Realtime Database (RTDB)** = Live Auction Engine State

---

## 1. Database Schema Modules (Minimum Viable Data)

### 🔷 Firestore Collections
- **`users`**: Profiles, Roles (Foreman/Member)
- **`chitGroups`**: Master chit configuration metadata.
- **`memberships`**: The mapping table linking `userId` to `groupId` (includes KYC status, payment status for current cycle).
- **`auctions`**: Metadata for past, current, and future months.
- **`payments`**: Every receipt/transfer submitted.

### 🔷 RTDB Schema
- **`auctionRooms/{auctionId}`**: Ephemeral nodes created *only* when an auction is live.
  - Contains: `status`, `timer`, `bids[]` (array of `[userId, amount, timestamp]`).

---

## 2. System Connection Map (The Golden Flow)

This is the single source of truth for progression:
1. **Payment** → Updates `membership` to "PAID" → Enables User Auction Eligibility.
2. **Auction** → Updates `auction` table → Auto-updates the Ledger computation AND Dashboard UI.
3. **Auction Result** → Updates Firestore → Re-renders Member/Foreman Dashboards globally.

---

## 3. Complete Auction System Rules

### A. Lifecycle Phases
Every auction moves linearly through:
`COLLECTION` ➔ `LOCKED` ➔ `LIVE` ➔ `COMPLETED`

### B. Firestore Record Structure (`auctions`)
```json
{
  "auctionId": "string",
  "groupId": "string",
  "monthNumber": "number",
  "status": "string",
  "minBid": "number",
  "maxBid": "number",
  "winnerId": "string (nullable)",
  "winningBid": "number (nullable)",
  "dividendPerMember": "number (nullable)"
}
```

### C. Entry Gate Check
A Member can only enter the `LIVE` room if:
1. `payment` = `VERIFIED`
2. `ticket` exists
3. `auction.status` = `LIVE`

### D. The Live State Engine (RTDB)
During exactly the last phase, clients read/write specifically to `auctionRooms/{auctionId}` to maintain absolute synchronization without burning Firestore reads.

### E. Resolution Trigger
On Timer End (T-0:00):
- Store `winnerId` and `winningBid`.
- Push to Firestore `auctions` table.
- Change `status` = `COMPLETED`.
- Destroy empty RTDB instance.

---

## 4. Computed Ledger System (Chit Fund India Rules)

> [!WARNING]
> DO NOT STORE A MASTER LEDGER NUMBER IN THE DATABASE. 

To ensure safety and integrity during testing, the Ledger is purely **computed** locally from source tables, strictly following the **Chit Fund Act (1982) Rules of India**.

**The Mathematical Framework (Indian Rules):**
- **Foreman Commission**: Exactly 5% of the Total Chit Value (`C * 0.05`).
- **Maximum Discount (Bid)**: Capped at 40% of the Chit Value.
- **Minimum Discount (Bid)**: 5% of the Chit Value (Foreman's base commission).
- **The First Month**: Auction is bypassed. The Foreman takes the pot, and no dividend is distributed.

**Dividend & Net Balance Calculation:**
Suppose a member bids a Discount `D` on a Chit Value `C` with `M` members:
1. **Total Distributable Dividend** = `D - (C * 0.05)`
2. **Dividend Per Member** = `Total Distributable Dividend / M`
3. **Next Month's Payment Due** = `(C / M) - Dividend Per Member`

When UI renders, a specific member's `memberLedger` is computed via:
- **Net Balance** = `(Total Dividends Earned + Prize Winnings) - Total Contributions Paid`

**Where does it come from?**
- `payments`: Tells us what was contributed.
- `auctions`: Tells us what was won, and the dividends distributed that month.

---

## 5. UI Auto-Update Protocols

All application data hooks will use active snapshot polling.

### Foreman Dashboard Mapping
- **Created Chits**: `chitGroups` where `foremanId == currentUser`
- **Active Chits**: `chitGroups` where `status == ACTIVE`
- **Pending Verifications**: `payments` where `status == PENDING`
- **Live Auctions**: `auctions` where `status == LIVE`

### Member Dashboard Mapping
- **Joined Chits**: `memberships` where `userId == currentUser`
- **Eligible Auctions**: `membership` = PAID + `auction` = LIVE
- **Pending Payments**: `payments` where `status == PENDING`

---

## 6. Flash Card Intelligence Matrix

The dashboard statistic blocks will auto-compute via database listeners:

| Dashboard | Card Name | Computation Logic |
| :--- | :--- | :--- |
| **Member** | Total Paid | `SUM(payments == VERIFIED)` |
| **Member** | Pending | `COUNT(payments == PENDING)` |
| **Member** | Auctions Won | `COUNT(auctions where winnerId == currentUser)` |
| **Member** | Next Due | Lowest `monthNumber` from `auctions` |
| **Foreman** | Total Collection | `SUM(payments == VERIFIED for my groups)` |
| **Foreman** | Active Chits | `COUNT(chitGroups == ACTIVE)` |
| **Foreman** | Verifications | `COUNT(payments == PENDING)` |
| **Foreman** | Live Auctions | `COUNT(auctions == LIVE)` |

---

## 7. Event & Synchronization Hooks

**Firestore Hooks (The Foundation)**
These will wrap standard views:
- `onSnapshot(chitGroups)`
- `onSnapshot(auctions)`
- `onSnapshot(payments)`
- `onSnapshot(memberships)`

**RTDB Hooks (The Action)**
- `onValue(auctionRooms/{auctionId})` -> Yields instant Bid Streams and Timer updates.

**Global State Change Reactions:**
1. **Payment Verified**: `membership` updates ➔ Eligibility indicator turns GREEN.
2. **Auction Started**: RTDB is minted ➔ Action button activates to "Enter Auction".
3. **Auction Ended**: Firestore records closure ➔ Dashboards compute new ledger totals.
4. **New Month Cycle**: Base auction generated ➔ Requirements reset.

## User Feedback Required
This blueprint removes complex backend validation constraints to allow us to build a lightning-fast demonstration app fully reliant on client-side state manipulation bound to Firebase listeners. 

Once approved, the next step is to run `npm install firebase` and create the `firebase.js` initialization script. Do you want to proceed to initializing the Firebase project?
