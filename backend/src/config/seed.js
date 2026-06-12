const bcrypt      = require('bcryptjs')
const User        = require('../models/User')
const Wallet      = require('../models/Wallet')
const BankAccount = require('../models/BankAccount')
const SavedCard   = require('../models/SavedCard')
const Transaction = require('../models/Transaction')
const Notification= require('../models/Notification')
const PayContact  = require('../models/PayContact')

const DEMO_PHONE = '9876543210'

module.exports = async function seed() {
  const existing = await User.findOne({ phone: DEMO_PHONE })
  if (existing) return   // already seeded

  console.log('Seeding demo data…')

  const passwordHash = await bcrypt.hash('Demo@1234', Number(process.env.BCRYPT_ROUNDS) || 10)

  const user = await User.create({
    name: 'Vishwak Kumar', phone: DEMO_PHONE,
    email: 'vishwak@email.com', passwordHash,
    upiId: 'vishwak@payz', kycStatus: 'verified',
  })
  const uid = user._id

  await Wallet.create({ userId: uid, balance: 24580, currency: 'INR' })

  await BankAccount.insertMany([
    { userId: uid, bank: 'HDFC Bank',  type: 'Savings', mask: '4521', color: '#2563eb', primary: true  },
    { userId: uid, bank: 'State Bank', type: 'Savings', mask: '8834', color: '#0d9488', primary: false },
    { userId: uid, bank: 'Axis Bank',  type: 'Salary',  mask: '2297', color: '#7c3aed', primary: false },
  ])

  await SavedCard.insertMany([
    { userId: uid, bank: 'HDFC Bank',  mask: '4521', expiry: '09/27', network: 'VISA',       gradient: 'from-blue-600 to-blue-800' },
    { userId: uid, bank: 'ICICI Bank', mask: '7730', expiry: '03/26', network: 'MASTERCARD', gradient: 'from-gray-700 to-gray-900' },
  ])

  await PayContact.insertMany([
    { userId: uid, name: 'Priya Sharma', upi: 'priya@payz',     initial: 'PS', color: 'bg-pink-500'   },
    { userId: uid, name: 'Rahul Gupta',  upi: 'rahul@axisbank', initial: 'RG', color: 'bg-blue-500'   },
    { userId: uid, name: 'Ananya K',     upi: 'ananya@oksbi',   initial: 'AK', color: 'bg-purple-500' },
    { userId: uid, name: 'Arjun Mehta',  upi: 'arjun@ibl',      initial: 'AM', color: 'bg-green-500'  },
    { userId: uid, name: 'Sneha R',      upi: 'sneha@ybl',       initial: 'SR', color: 'bg-orange-500' },
  ])

  const txns = [
    { category:'Shopping',      type:'debit',  amount:2499,  name:'Raj Electronics',    upiId:'rajelectronics@okaxis', date:'2026-06-11', time:'14:30', status:'success' },
    { category:'UPI',           type:'debit',  amount:500,   name:'Priya Sharma',        upiId:'priya@payz',            date:'2026-06-11', time:'11:15', status:'success' },
    { category:'UPI',           type:'credit', amount:55000, name:'Salary Credit',       upiId:'corp@hdfcbank',         date:'2026-06-11', time:'10:00', status:'success' },
    { category:'Food',          type:'debit',  amount:349,   name:'Swiggy Order',        upiId:'swiggy@icici',          date:'2026-06-10', time:'20:45', status:'success' },
    { category:'Bills',         type:'debit',  amount:1250,  name:'BESCOM Electricity',  upiId:null,                    date:'2026-06-10', time:'18:15', status:'success' },
    { category:'Cashback',      type:'credit', amount:120,   name:'Cashback Reward',     upiId:null,                    date:'2026-06-10', time:'12:00', status:'success' },
    { category:'Recharge',      type:'debit',  amount:799,   name:'Airtel Postpaid',     upiId:null,                    date:'2026-06-09', time:'11:00', status:'success' },
    { category:'UPI',           type:'credit', amount:2000,  name:'Rahul Gupta',         upiId:'rahul@axisbank',        date:'2026-06-09', time:'09:30', status:'success' },
    { category:'Entertainment', type:'debit',  amount:650,   name:'PVR Cinemas',         upiId:'pvr@ybl',               date:'2026-06-09', time:'16:00', status:'success' },
    { category:'Travel',        type:'debit',  amount:4599,  name:'IndiGo Airlines',     upiId:'indigo@paytm',          date:'2026-06-08', time:'15:20', status:'success' },
    { category:'Food',          type:'debit',  amount:210,   name:'Café Coffee Day',     upiId:'ccd@icici',             date:'2026-06-08', time:'10:00', status:'success' },
    { category:'Shopping',      type:'debit',  amount:1899,  name:'Amazon Pay',          upiId:'amazon@apl',            date:'2026-06-08', time:'14:10', status:'pending' },
    { category:'Travel',        type:'debit',  amount:780,   name:'IRCTC Train Ticket',  upiId:null,                    date:'2026-06-07', time:'19:00', status:'success' },
    { category:'UPI',           type:'debit',  amount:1500,  name:'Ananya K',            upiId:'ananya@oksbi',          date:'2026-06-07', time:'13:45', status:'success' },
    { category:'Entertainment', type:'debit',  amount:649,   name:'Netflix',             upiId:'netflix@icici',         date:'2026-06-06', time:'00:01', status:'success' },
    { category:'Cashback',      type:'credit', amount:500,   name:'Gift Card Redeemed',  upiId:null,                    date:'2026-06-06', time:'15:30', status:'success' },
    { category:'Food',          type:'debit',  amount:420,   name:'Zomato Order',        upiId:'zomato@paytm',          date:'2026-06-06', time:'21:15', status:'failed'  },
    { category:'Recharge',      type:'debit',  amount:299,   name:'Jio Recharge',        upiId:null,                    date:'2026-06-05', time:'17:00', status:'success' },
    { category:'Bills',         type:'debit',  amount:8450,  name:'Credit Card Bill',    upiId:null,                    date:'2026-06-05', time:'10:00', status:'success' },
    { category:'Shopping',      type:'credit', amount:1299,  name:'Refund – Flipkart',   upiId:null,                    date:'2026-06-05', time:'14:00', status:'success' },
  ]
  await Transaction.insertMany(txns.map((t, i) => ({
    userId: uid, txnRef: `TXN${String(i + 1).padStart(10, '0')}`,
    ...t,
    createdAt: new Date(`${t.date}T${t.time}:00Z`),
  })))

  const notifs = [
    { group:'Today',     category:'Transactions', read:false, title:'Money Received',           body:'₹55,000 credited from HDFC Bank (Salary)',                   time:'10:00 AM', actionLabel:'View Details'     },
    { group:'Today',     category:'Transactions', read:false, title:'Payment Successful',        body:'Paid ₹2,499 to Raj Electronics via UPI',                      time:'2:30 PM',  actionLabel:null               },
    { group:'Today',     category:'Offers',       read:false, title:'₹120 Cashback Credited!',   body:'Cashback for your UPI payment has been added to your wallet.',time:'2:31 PM',  actionLabel:'View Wallet'      },
    { group:'Today',     category:'Security',     read:false, title:'New Login Detected',         body:'Signed in from Chrome on Windows · Bengaluru, IN',            time:'9:55 AM',  actionLabel:'Review Activity'  },
    { group:'Today',     category:'Updates',      read:false, title:'Airtel Bill Due Tomorrow',   body:'Your Airtel bill of ₹799 is due on Jun 12. Pay now.',         time:'8:00 AM',  actionLabel:'Pay Now'          },
    { group:'Yesterday', category:'Offers',       read:true,  title:'New Offer Unlocked 🎉',      body:'10% cashback (up to ₹50) on every UPI payment above ₹500.',   time:'11:00 AM', actionLabel:'Claim Offer'      },
    { group:'Yesterday', category:'Transactions', read:true,  title:'BESCOM Bill Paid',           body:'Electricity bill of ₹1,250 paid successfully.',               time:'6:15 PM',  actionLabel:null               },
    { group:'Yesterday', category:'Offers',       read:true,  title:'250 PayZ Coins Earned',      body:'Earned 250 coins for paying your electricity bill.',           time:'6:16 PM',  actionLabel:'View Coins'       },
    { group:'This Week', category:'Security',     read:true,  title:'KYC Verification Complete',  body:'You can now send up to ₹1,00,000 per day via UPI.',           time:'Jun 9',    actionLabel:null               },
    { group:'This Week', category:'Transactions', read:true,  title:'Flight Booking Confirmed',   body:'IndiGo BLR→DEL on Jun 15. PNR: 6E4812.',                     time:'Jun 8',    actionLabel:'View Ticket'      },
    { group:'This Week', category:'Updates',      read:true,  title:'New Feature: Split Bills',   body:'Split bills with friends directly from the Pay screen!',      time:'Jun 8',    actionLabel:'Try It'           },
    { group:'This Week', category:'Offers',       read:true,  title:'Referral Bonus: ₹200',       body:'Your friend Priya joined PayZ using your code.',              time:'Jun 7',    actionLabel:null               },
    { group:'Earlier',   category:'Updates',      read:true,  title:'Statement Ready',            body:'Your May 2026 account statement is ready to download.',       time:'Jun 5',    actionLabel:'Download'         },
    { group:'Earlier',   category:'Security',     read:true,  title:'Password Changed',           body:'Your PayZ account password was changed on Jun 5.',           time:'Jun 5',    actionLabel:null               },
    { group:'Earlier',   category:'Updates',      read:true,  title:'Credit Card Bill Paid',      body:'HDFC bill ₹8,450 due Jun 5 – payment received. Thank you!',  time:'Jun 5',    actionLabel:null               },
  ]
  await Notification.insertMany(notifs.map(n => ({ userId: uid, ...n })))

  console.log('Demo data seeded  ✓')
}
