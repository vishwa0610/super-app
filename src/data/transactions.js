import {
  Send, ArrowDownLeft, ShoppingBag, Zap, Smartphone, Film,
  Utensils, Plane, Train, Gift, Coffee, CreditCard, RefreshCw, Star,
} from 'lucide-react'

export const CATEGORIES = ['UPI', 'Food', 'Shopping', 'Bills', 'Travel', 'Entertainment', 'Recharge', 'Cashback']

export const transactions = [
  // Today – Jun 11
  { id: 1,  name: 'Raj Electronics',   category: 'Shopping',     type: 'debit',  amount: 2499,  time: '2:30 PM',  date: 'Jun 11', status: 'Success', icon: ShoppingBag, iconBg: 'bg-blue-100 dark:bg-blue-900/40',    iconColor: 'text-blue-600 dark:text-blue-400',    upi: 'rajelectronics@okaxis' },
  { id: 2,  name: 'Priya Sharma',       category: 'UPI',          type: 'debit',  amount: 500,   time: '11:15 AM', date: 'Jun 11', status: 'Success', icon: Send,        iconBg: 'bg-purple-100 dark:bg-purple-900/40', iconColor: 'text-purple-600 dark:text-purple-400', upi: 'priya@payz' },
  { id: 3,  name: 'Salary Credit',      category: 'UPI',          type: 'credit', amount: 55000, time: '10:00 AM', date: 'Jun 11', status: 'Success', icon: ArrowDownLeft,iconBg: 'bg-green-100 dark:bg-green-900/40',  iconColor: 'text-green-600 dark:text-green-400',  upi: 'corp@hdfcbank' },
  // Yesterday – Jun 10
  { id: 4,  name: 'Swiggy Order',       category: 'Food',         type: 'debit',  amount: 349,   time: '8:45 PM',  date: 'Jun 10', status: 'Success', icon: Utensils,    iconBg: 'bg-orange-100 dark:bg-orange-900/40', iconColor: 'text-orange-600 dark:text-orange-400', upi: 'swiggy@icici' },
  { id: 5,  name: 'BESCOM Electricity', category: 'Bills',        type: 'debit',  amount: 1250,  time: '6:15 PM',  date: 'Jun 10', status: 'Success', icon: Zap,         iconBg: 'bg-yellow-100 dark:bg-yellow-900/40', iconColor: 'text-yellow-600 dark:text-yellow-400', upi: null },
  { id: 6,  name: 'Cashback Reward',    category: 'Cashback',     type: 'credit', amount: 120,   time: '12:00 PM', date: 'Jun 10', status: 'Success', icon: Star,        iconBg: 'bg-amber-100 dark:bg-amber-900/40',   iconColor: 'text-amber-600 dark:text-amber-400',   upi: null },
  // Jun 9
  { id: 7,  name: 'Airtel Postpaid',    category: 'Recharge',     type: 'debit',  amount: 799,   time: '11:00 AM', date: 'Jun 9',  status: 'Success', icon: Smartphone,  iconBg: 'bg-red-100 dark:bg-red-900/40',      iconColor: 'text-red-500 dark:text-red-400',       upi: null },
  { id: 8,  name: 'Rahul Gupta',        category: 'UPI',          type: 'credit', amount: 2000,  time: '9:30 AM',  date: 'Jun 9',  status: 'Success', icon: ArrowDownLeft,iconBg: 'bg-green-100 dark:bg-green-900/40',  iconColor: 'text-green-600 dark:text-green-400',  upi: 'rahul@axisbank' },
  { id: 9,  name: 'PVR Cinemas',        category: 'Entertainment',type: 'debit',  amount: 650,   time: '4:00 PM',  date: 'Jun 9',  status: 'Success', icon: Film,        iconBg: 'bg-pink-100 dark:bg-pink-900/40',    iconColor: 'text-pink-600 dark:text-pink-400',     upi: 'pvr@ybl' },
  // Jun 8
  { id: 10, name: 'IndiGo Airlines',    category: 'Travel',       type: 'debit',  amount: 4599,  time: '3:20 PM',  date: 'Jun 8',  status: 'Success', icon: Plane,       iconBg: 'bg-sky-100 dark:bg-sky-900/40',      iconColor: 'text-sky-600 dark:text-sky-400',       upi: 'indigo@paytm' },
  { id: 11, name: 'Café Coffee Day',    category: 'Food',         type: 'debit',  amount: 210,   time: '10:00 AM', date: 'Jun 8',  status: 'Success', icon: Coffee,      iconBg: 'bg-orange-100 dark:bg-orange-900/40', iconColor: 'text-orange-600 dark:text-orange-400', upi: 'ccd@icici' },
  { id: 12, name: 'Amazon Pay',         category: 'Shopping',     type: 'debit',  amount: 1899,  time: '2:10 PM',  date: 'Jun 8',  status: 'Pending', icon: ShoppingBag, iconBg: 'bg-blue-100 dark:bg-blue-900/40',    iconColor: 'text-blue-600 dark:text-blue-400',    upi: 'amazon@apl' },
  // Jun 7
  { id: 13, name: 'IRCTC Train Ticket', category: 'Travel',       type: 'debit',  amount: 780,   time: '7:00 PM',  date: 'Jun 7',  status: 'Success', icon: Train,       iconBg: 'bg-indigo-100 dark:bg-indigo-900/40', iconColor: 'text-indigo-600 dark:text-indigo-400', upi: null },
  { id: 14, name: 'Ananya K',           category: 'UPI',          type: 'debit',  amount: 1500,  time: '1:45 PM',  date: 'Jun 7',  status: 'Success', icon: Send,        iconBg: 'bg-purple-100 dark:bg-purple-900/40', iconColor: 'text-purple-600 dark:text-purple-400', upi: 'ananya@oksbi' },
  // Jun 6
  { id: 15, name: 'Netflix Subscription',category:'Entertainment',type: 'debit',  amount: 649,   time: '12:01 AM', date: 'Jun 6',  status: 'Success', icon: Film,        iconBg: 'bg-pink-100 dark:bg-pink-900/40',    iconColor: 'text-pink-600 dark:text-pink-400',     upi: 'netflix@icici' },
  { id: 16, name: 'Gift Card Redeemed', category: 'Cashback',     type: 'credit', amount: 500,   time: '3:30 PM',  date: 'Jun 6',  status: 'Success', icon: Gift,        iconBg: 'bg-amber-100 dark:bg-amber-900/40',   iconColor: 'text-amber-600 dark:text-amber-400',   upi: null },
  { id: 17, name: 'Zomato Order',       category: 'Food',         type: 'debit',  amount: 420,   time: '9:15 PM',  date: 'Jun 6',  status: 'Failed',  icon: Utensils,    iconBg: 'bg-orange-100 dark:bg-orange-900/40', iconColor: 'text-orange-600 dark:text-orange-400', upi: 'zomato@paytm' },
  // Jun 5
  { id: 18, name: 'Jio Recharge',       category: 'Recharge',     type: 'debit',  amount: 299,   time: '5:00 PM',  date: 'Jun 5',  status: 'Success', icon: Smartphone,  iconBg: 'bg-red-100 dark:bg-red-900/40',      iconColor: 'text-red-500 dark:text-red-400',       upi: null },
  { id: 19, name: 'Credit Card Bill',   category: 'Bills',        type: 'debit',  amount: 8450,  time: '10:00 AM', date: 'Jun 5',  status: 'Success', icon: CreditCard,  iconBg: 'bg-gray-100 dark:bg-gray-700',       iconColor: 'text-gray-600 dark:text-gray-400',     upi: null },
  { id: 20, name: 'Refund – Flipkart',  category: 'Shopping',     type: 'credit', amount: 1299,  time: '2:00 PM',  date: 'Jun 5',  status: 'Success', icon: RefreshCw,   iconBg: 'bg-teal-100 dark:bg-teal-900/40',    iconColor: 'text-teal-600 dark:text-teal-400',     upi: null },
]
