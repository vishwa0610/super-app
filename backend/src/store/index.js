const bcrypt = require('bcryptjs')
const { v4: uuid } = require('uuid')

// ── helpers ──────────────────────────────────────────────────────────────────
const txnId  = (n) => `TXN${String(n).padStart(10,'0')}`
const notifId = (n) => `NTF${String(n).padStart(8,'0')}`

// ── seed password hash (Demo@1234) ───────────────────────────────────────────
const DEMO_PASSWORD_HASH = bcrypt.hashSync('Demo@1234', 10)

// ── store ────────────────────────────────────────────────────────────────────
const store = {
  users:           new Map(),
  refreshTokens:   new Map(),   // token → userId
  otps:            new Map(),   // phone → { otp, otpToken, expiresAt }
  wallets:         new Map(),   // userId → wallet
  bankAccounts:    new Map(),   // userId → account[]
  savedCards:      new Map(),   // userId → card[]
  transactions:    new Map(),   // txnId  → transaction
  txnsByUser:      new Map(),   // userId → txnId[]
  notifications:   new Map(),   // notifId → notification
  notifsByUser:    new Map(),   // userId → notifId[]
  payContacts:     new Map(),   // userId → contact[]
  pendingPayments: new Map(),   // txnId  → { recipientUpi, amount, note, fromAccount, userId }
}

// ── seed user ─────────────────────────────────────────────────────────────────
const DEMO_USER_ID = 'usr_demo_001'
store.users.set(DEMO_USER_ID, {
  id:           DEMO_USER_ID,
  name:         'Vishwak Kumar',
  phone:        '9876543210',
  email:        'vishwak@email.com',
  passwordHash: DEMO_PASSWORD_HASH,
  upiId:        'vishwak@payz',
  kycStatus:    'verified',
  avatar:       null,
  createdAt:    '2026-01-15T10:00:00Z',
})

// ── seed wallet ───────────────────────────────────────────────────────────────
store.wallets.set(DEMO_USER_ID, { userId: DEMO_USER_ID, balance: 24580, currency: 'INR' })

// ── seed bank accounts ────────────────────────────────────────────────────────
store.bankAccounts.set(DEMO_USER_ID, [
  { id: 'ba_001', bank: 'HDFC Bank',  type: 'Savings', mask: '4521', color: '#2563eb', primary: true  },
  { id: 'ba_002', bank: 'State Bank', type: 'Savings', mask: '8834', color: '#0d9488', primary: false },
  { id: 'ba_003', bank: 'Axis Bank',  type: 'Salary',  mask: '2297', color: '#7c3aed', primary: false },
])

// ── seed saved cards ──────────────────────────────────────────────────────────
store.savedCards.set(DEMO_USER_ID, [
  { id: 'sc_001', bank: 'HDFC Bank',  mask: '4521', expiry: '09/27', network: 'VISA',       gradient: 'from-blue-600 to-blue-800' },
  { id: 'sc_002', bank: 'ICICI Bank', mask: '7730', expiry: '03/26', network: 'MASTERCARD', gradient: 'from-gray-700 to-gray-900' },
])

// ── seed UPI contacts ─────────────────────────────────────────────────────────
store.payContacts.set(DEMO_USER_ID, [
  { name: 'Priya Sharma', upi: 'priya@payz',     initial: 'PS', color: 'bg-pink-500' },
  { name: 'Rahul Gupta',  upi: 'rahul@axisbank', initial: 'RG', color: 'bg-blue-500' },
  { name: 'Ananya K',     upi: 'ananya@oksbi',   initial: 'AK', color: 'bg-purple-500' },
  { name: 'Arjun Mehta',  upi: 'arjun@ibl',      initial: 'AM', color: 'bg-green-500' },
  { name: 'Sneha R',      upi: 'sneha@ybl',       initial: 'SR', color: 'bg-orange-500' },
])

// ── seed transactions ─────────────────────────────────────────────────────────
const seedTxns = [
  { n:1,  category:'Shopping',     type:'debit',  amount:2499,  name:'Raj Electronics',    upi:'rajelectronics@okaxis', date:'2026-06-11', time:'14:30', status:'success' },
  { n:2,  category:'UPI',          type:'debit',  amount:500,   name:'Priya Sharma',        upi:'priya@payz',            date:'2026-06-11', time:'11:15', status:'success' },
  { n:3,  category:'UPI',          type:'credit', amount:55000, name:'Salary Credit',       upi:'corp@hdfcbank',         date:'2026-06-11', time:'10:00', status:'success' },
  { n:4,  category:'Food',         type:'debit',  amount:349,   name:'Swiggy Order',        upi:'swiggy@icici',          date:'2026-06-10', time:'20:45', status:'success' },
  { n:5,  category:'Bills',        type:'debit',  amount:1250,  name:'BESCOM Electricity',  upi:null,                    date:'2026-06-10', time:'18:15', status:'success' },
  { n:6,  category:'Cashback',     type:'credit', amount:120,   name:'Cashback Reward',     upi:null,                    date:'2026-06-10', time:'12:00', status:'success' },
  { n:7,  category:'Recharge',     type:'debit',  amount:799,   name:'Airtel Postpaid',     upi:null,                    date:'2026-06-09', time:'11:00', status:'success' },
  { n:8,  category:'UPI',          type:'credit', amount:2000,  name:'Rahul Gupta',         upi:'rahul@axisbank',        date:'2026-06-09', time:'09:30', status:'success' },
  { n:9,  category:'Entertainment',type:'debit',  amount:650,   name:'PVR Cinemas',         upi:'pvr@ybl',               date:'2026-06-09', time:'16:00', status:'success' },
  { n:10, category:'Travel',       type:'debit',  amount:4599,  name:'IndiGo Airlines',     upi:'indigo@paytm',          date:'2026-06-08', time:'15:20', status:'success' },
  { n:11, category:'Food',         type:'debit',  amount:210,   name:'Café Coffee Day',     upi:'ccd@icici',             date:'2026-06-08', time:'10:00', status:'success' },
  { n:12, category:'Shopping',     type:'debit',  amount:1899,  name:'Amazon Pay',          upi:'amazon@apl',            date:'2026-06-08', time:'14:10', status:'pending' },
  { n:13, category:'Travel',       type:'debit',  amount:780,   name:'IRCTC Train Ticket',  upi:null,                    date:'2026-06-07', time:'19:00', status:'success' },
  { n:14, category:'UPI',          type:'debit',  amount:1500,  name:'Ananya K',            upi:'ananya@oksbi',          date:'2026-06-07', time:'13:45', status:'success' },
  { n:15, category:'Entertainment',type:'debit',  amount:649,   name:'Netflix',             upi:'netflix@icici',         date:'2026-06-06', time:'00:01', status:'success' },
  { n:16, category:'Cashback',     type:'credit', amount:500,   name:'Gift Card Redeemed',  upi:null,                    date:'2026-06-06', time:'15:30', status:'success' },
  { n:17, category:'Food',         type:'debit',  amount:420,   name:'Zomato Order',        upi:'zomato@paytm',          date:'2026-06-06', time:'21:15', status:'failed'  },
  { n:18, category:'Recharge',     type:'debit',  amount:299,   name:'Jio Recharge',        upi:null,                    date:'2026-06-05', time:'17:00', status:'success' },
  { n:19, category:'Bills',        type:'debit',  amount:8450,  name:'Credit Card Bill',    upi:null,                    date:'2026-06-05', time:'10:00', status:'success' },
  { n:20, category:'Shopping',     type:'credit', amount:1299,  name:'Refund – Flipkart',   upi:null,                    date:'2026-06-05', time:'14:00', status:'success' },
]
const userTxnIds = []
seedTxns.forEach(t => {
  const id = txnId(t.n)
  store.transactions.set(id, {
    id, userId: DEMO_USER_ID,
    name: t.name, category: t.category, type: t.type,
    amount: t.amount, upiId: t.upi,
    date: t.date, time: t.time, status: t.status,
    createdAt: `${t.date}T${t.time}:00Z`,
  })
  userTxnIds.push(id)
})
store.txnsByUser.set(DEMO_USER_ID, userTxnIds)

// ── seed notifications ────────────────────────────────────────────────────────
const seedNotifs = [
  { n:1,  group:'Today',     category:'Transactions', read:false, title:'Money Received',         body:'₹55,000 credited from HDFC Bank (Salary)',                    time:'10:00 AM', actionLabel:'View Details' },
  { n:2,  group:'Today',     category:'Transactions', read:false, title:'Payment Successful',     body:'Paid ₹2,499 to Raj Electronics via UPI',                       time:'2:30 PM',  actionLabel:null },
  { n:3,  group:'Today',     category:'Offers',       read:false, title:'₹120 Cashback Credited!',body:'Cashback for your UPI payment has been added to your wallet.',  time:'2:31 PM',  actionLabel:'View Wallet' },
  { n:4,  group:'Today',     category:'Security',     read:false, title:'New Login Detected',     body:'Signed in from Chrome on Windows · Bengaluru, IN',              time:'9:55 AM',  actionLabel:'Review Activity' },
  { n:5,  group:'Today',     category:'Updates',      read:false, title:'Airtel Bill Due Tomorrow',body:'Your Airtel bill of ₹799 is due on Jun 12. Pay now.',         time:'8:00 AM',  actionLabel:'Pay Now' },
  { n:6,  group:'Yesterday', category:'Offers',       read:true,  title:'New Offer Unlocked 🎉',  body:'10% cashback (up to ₹50) on every UPI payment above ₹500.',    time:'11:00 AM', actionLabel:'Claim Offer' },
  { n:7,  group:'Yesterday', category:'Transactions', read:true,  title:'BESCOM Bill Paid',       body:'Electricity bill of ₹1,250 paid successfully.',                time:'6:15 PM',  actionLabel:null },
  { n:8,  group:'Yesterday', category:'Offers',       read:true,  title:'250 PayZ Coins Earned',  body:'Earned 250 coins for paying your electricity bill.',            time:'6:16 PM',  actionLabel:'View Coins' },
  { n:9,  group:'This Week', category:'Security',     read:true,  title:'KYC Verification Complete',body:'You can now send up to ₹1,00,000 per day via UPI.',         time:'Jun 9',    actionLabel:null },
  { n:10, group:'This Week', category:'Transactions', read:true,  title:'Flight Booking Confirmed',body:'IndiGo BLR→DEL on Jun 15. PNR: 6E4812.',                     time:'Jun 8',    actionLabel:'View Ticket' },
  { n:11, group:'This Week', category:'Updates',      read:true,  title:'New Feature: Split Bills',body:'Split bills with friends directly from the Pay screen!',      time:'Jun 8',    actionLabel:'Try It' },
  { n:12, group:'This Week', category:'Offers',       read:true,  title:'Referral Bonus: ₹200',   body:'Your friend Priya joined PayZ using your code.',               time:'Jun 7',    actionLabel:null },
  { n:13, group:'Earlier',   category:'Updates',      read:true,  title:'Statement Ready',        body:'Your May 2026 account statement is ready to download.',        time:'Jun 5',    actionLabel:'Download' },
  { n:14, group:'Earlier',   category:'Security',     read:true,  title:'Password Changed',       body:'Your PayZ account password was changed on Jun 5.',             time:'Jun 5',    actionLabel:null },
  { n:15, group:'Earlier',   category:'Updates',      read:true,  title:'Credit Card Bill Paid',  body:'HDFC bill ₹8,450 due Jun 5 – payment received. Thank you!',   time:'Jun 5',    actionLabel:null },
]
const userNotifIds = []
seedNotifs.forEach(n => {
  const id = notifId(n.n)
  store.notifications.set(id, {
    id, userId: DEMO_USER_ID,
    group: n.group, category: n.category, read: n.read,
    title: n.title, body: n.body, time: n.time,
    actionLabel: n.actionLabel,
    createdAt: new Date().toISOString(),
  })
  userNotifIds.push(id)
})
store.notifsByUser.set(DEMO_USER_ID, userNotifIds)

module.exports = store
