import {
  ArrowDownLeft, ArrowUpRight, Star, Shield, Info,
  Clock, Gift, Zap, Bell, CheckCircle, CreditCard, Smartphone, AlertCircle, Lock,
} from 'lucide-react'

export const NOTIF_CATEGORIES = ['All', 'Transactions', 'Offers', 'Security', 'Updates']

export const initialNotifications = [
  // ── Today ──────────────────────────────────────────────────────────────────
  {
    id: 1, group: 'Today', category: 'Transactions', read: false,
    icon: ArrowDownLeft, iconBg: 'bg-green-100 dark:bg-green-900/40', iconColor: 'text-green-600 dark:text-green-400',
    title: 'Money Received',
    body: '₹55,000 credited to your PayZ Wallet from HDFC Bank (Salary)',
    time: '10:00 AM',
    action: { label: 'View Details', color: 'text-blue-600 dark:text-blue-400' },
  },
  {
    id: 2, group: 'Today', category: 'Transactions', read: false,
    icon: ArrowUpRight, iconBg: 'bg-blue-100 dark:bg-blue-900/40', iconColor: 'text-blue-600 dark:text-blue-400',
    title: 'Payment Successful',
    body: 'Paid ₹2,499 to Raj Electronics via UPI',
    time: '2:30 PM',
    action: null,
  },
  {
    id: 3, group: 'Today', category: 'Offers', read: false,
    icon: Star, iconBg: 'bg-amber-100 dark:bg-amber-900/40', iconColor: 'text-amber-600 dark:text-amber-400',
    title: '₹120 Cashback Credited!',
    body: 'Cashback for your UPI payment to Raj Electronics has been added to your wallet.',
    time: '2:31 PM',
    action: { label: 'View Wallet', color: 'text-amber-600 dark:text-amber-400' },
  },
  {
    id: 4, group: 'Today', category: 'Security', read: false,
    icon: Shield, iconBg: 'bg-red-100 dark:bg-red-900/40', iconColor: 'text-red-500 dark:text-red-400',
    title: 'New Login Detected',
    body: 'Your account was signed in from Chrome on Windows · Bengaluru, IN',
    time: '9:55 AM',
    action: { label: 'Review Activity', color: 'text-red-500 dark:text-red-400' },
  },
  {
    id: 5, group: 'Today', category: 'Updates', read: false,
    icon: Bell, iconBg: 'bg-blue-100 dark:bg-blue-900/40', iconColor: 'text-blue-600 dark:text-blue-400',
    title: 'Airtel Bill Due Tomorrow',
    body: 'Your Airtel postpaid bill of ₹799 is due on Jun 12. Pay now to avoid late fees.',
    time: '8:00 AM',
    action: { label: 'Pay Now', color: 'text-blue-600 dark:text-blue-400' },
  },

  // ── Yesterday ──────────────────────────────────────────────────────────────
  {
    id: 6, group: 'Yesterday', category: 'Offers', read: true,
    icon: Gift, iconBg: 'bg-orange-100 dark:bg-orange-900/40', iconColor: 'text-orange-600 dark:text-orange-400',
    title: 'New Offer Unlocked 🎉',
    body: 'Get 10% cashback (up to ₹50) on every UPI payment above ₹500 this week.',
    time: '11:00 AM',
    action: { label: 'Claim Offer', color: 'text-orange-600 dark:text-orange-400' },
  },
  {
    id: 7, group: 'Yesterday', category: 'Transactions', read: true,
    icon: Zap, iconBg: 'bg-yellow-100 dark:bg-yellow-900/40', iconColor: 'text-yellow-600 dark:text-yellow-400',
    title: 'BESCOM Bill Paid',
    body: 'Electricity bill of ₹1,250 for account 4521 paid successfully.',
    time: '6:15 PM',
    action: null,
  },
  {
    id: 8, group: 'Yesterday', category: 'Offers', read: true,
    icon: Star, iconBg: 'bg-purple-100 dark:bg-purple-900/40', iconColor: 'text-purple-600 dark:text-purple-400',
    title: '250 PayZ Coins Earned',
    body: 'You earned 250 coins for paying your electricity bill. Redeem them for cashback.',
    time: '6:16 PM',
    action: { label: 'View Coins', color: 'text-purple-600 dark:text-purple-400' },
  },

  // ── This Week ──────────────────────────────────────────────────────────────
  {
    id: 9, group: 'This Week', category: 'Security', read: true,
    icon: CheckCircle, iconBg: 'bg-green-100 dark:bg-green-900/40', iconColor: 'text-green-600 dark:text-green-400',
    title: 'KYC Verification Complete',
    body: 'Your KYC is verified. You can now send up to ₹1,00,000 per day via UPI.',
    time: 'Jun 9',
    action: null,
  },
  {
    id: 10, group: 'This Week', category: 'Transactions', read: true,
    icon: ArrowUpRight, iconBg: 'bg-sky-100 dark:bg-sky-900/40', iconColor: 'text-sky-600 dark:text-sky-400',
    title: 'Flight Booking Confirmed',
    body: 'IndiGo Airlines booking BLR → DEL on Jun 15 confirmed. PNR: 6E4812.',
    time: 'Jun 8',
    action: { label: 'View Ticket', color: 'text-sky-600 dark:text-sky-400' },
  },
  {
    id: 11, group: 'This Week', category: 'Updates', read: true,
    icon: Info, iconBg: 'bg-indigo-100 dark:bg-indigo-900/40', iconColor: 'text-indigo-600 dark:text-indigo-400',
    title: 'New Feature: Split Bills',
    body: 'You can now split bills with friends directly from the Pay screen. Try it now!',
    time: 'Jun 8',
    action: { label: 'Try It', color: 'text-indigo-600 dark:text-indigo-400' },
  },
  {
    id: 12, group: 'This Week', category: 'Offers', read: true,
    icon: Gift, iconBg: 'bg-pink-100 dark:bg-pink-900/40', iconColor: 'text-pink-600 dark:text-pink-400',
    title: 'Referral Bonus: ₹200 Added',
    body: 'Your friend Priya Sharma joined PayZ using your code. ₹200 bonus credited.',
    time: 'Jun 7',
    action: null,
  },

  // ── Earlier ────────────────────────────────────────────────────────────────
  {
    id: 13, group: 'Earlier', category: 'Updates', read: true,
    icon: CreditCard, iconBg: 'bg-gray-100 dark:bg-gray-700', iconColor: 'text-gray-600 dark:text-gray-400',
    title: 'Account Statement Ready',
    body: 'Your May 2026 account statement is ready. Download it from Profile → Statements.',
    time: 'Jun 5',
    action: { label: 'Download', color: 'text-gray-600 dark:text-gray-400' },
  },
  {
    id: 14, group: 'Earlier', category: 'Security', read: true,
    icon: Lock, iconBg: 'bg-orange-100 dark:bg-orange-900/40', iconColor: 'text-orange-600 dark:text-orange-400',
    title: 'Password Changed',
    body: 'Your PayZ account password was changed successfully on Jun 5 at 9:42 AM.',
    time: 'Jun 5',
    action: null,
  },
  {
    id: 15, group: 'Earlier', category: 'Updates', read: true,
    icon: AlertCircle, iconBg: 'bg-red-100 dark:bg-red-900/40', iconColor: 'text-red-500 dark:text-red-400',
    title: 'Credit Card Bill Due',
    body: 'HDFC credit card bill of ₹8,450 was due on Jun 5. Payment received. Thank you!',
    time: 'Jun 5',
    action: null,
  },
  {
    id: 16, group: 'Earlier', category: 'Offers', read: true,
    icon: Smartphone, iconBg: 'bg-teal-100 dark:bg-teal-900/40', iconColor: 'text-teal-600 dark:text-teal-400',
    title: 'Jio Recharge Auto-Renewed',
    body: '₹299 Jio plan renewed for 28 days. Next renewal: Jul 3, 2026.',
    time: 'Jun 5',
    action: null,
  },
]
