const { success } = require('../utils/response')

const OFFERS = [
  { id: 'ofr_001', title: '10% Cashback on UPI',      description: 'Get 10% cashback (up to ₹50) on UPI payments above ₹500.',       badge: 'HOT', expires: '2026-06-30', gradient: 'from-orange-500 to-pink-500' },
  { id: 'ofr_002', title: '₹200 Off on Flights',      description: 'Book domestic flights & save ₹200. Min booking ₹2,500.',           badge: 'NEW', expires: '2026-06-25', gradient: 'from-blue-500 to-cyan-500' },
  { id: 'ofr_003', title: 'Free Recharge ₹99',        description: 'Recharge any prepaid number ₹199+ and get ₹99 cashback.',          badge: null,  expires: '2026-06-20', gradient: 'from-green-500 to-teal-500' },
  { id: 'ofr_004', title: '5% Back on Electricity',   description: 'Pay electricity bill and earn 5% back in PayZ Coins.',             badge: null,  expires: '2026-06-30', gradient: 'from-yellow-500 to-orange-500' },
  { id: 'ofr_005', title: 'Refer & Earn ₹200',        description: 'Invite a friend to PayZ. Both of you earn ₹200 on first payment.', badge: 'HOT', expires: '2026-07-31', gradient: 'from-purple-500 to-pink-500' },
]

// GET /api/offers
exports.list = (req, res) => success(res, { offers: OFFERS })
