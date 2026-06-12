import {
  ShoppingBag, Utensils, Zap, Smartphone, Film, Plane, Gift,
  ArrowDownLeft, ArrowUpRight, HelpCircle,
} from 'lucide-react'

const META = {
  Shopping:      { icon: ShoppingBag,   iconBg: 'bg-blue-100 dark:bg-blue-900/40',    iconColor: 'text-blue-600 dark:text-blue-400' },
  Food:          { icon: Utensils,      iconBg: 'bg-orange-100 dark:bg-orange-900/40', iconColor: 'text-orange-600 dark:text-orange-400' },
  Bills:         { icon: Zap,           iconBg: 'bg-yellow-100 dark:bg-yellow-900/40', iconColor: 'text-yellow-600 dark:text-yellow-400' },
  Recharge:      { icon: Smartphone,    iconBg: 'bg-red-100 dark:bg-red-900/40',       iconColor: 'text-red-500 dark:text-red-400' },
  Entertainment: { icon: Film,          iconBg: 'bg-purple-100 dark:bg-purple-900/40', iconColor: 'text-purple-600 dark:text-purple-400' },
  Travel:        { icon: Plane,         iconBg: 'bg-indigo-100 dark:bg-indigo-900/40', iconColor: 'text-indigo-600 dark:text-indigo-400' },
  Cashback:      { icon: Gift,          iconBg: 'bg-emerald-100 dark:bg-emerald-900/40', iconColor: 'text-emerald-600 dark:text-emerald-400' },
  UPI:           { icon: ArrowDownLeft, iconBg: 'bg-green-100 dark:bg-green-900/40',   iconColor: 'text-green-600 dark:text-green-400' },
}
const FALLBACK = { icon: HelpCircle, iconBg: 'bg-gray-100 dark:bg-gray-700', iconColor: 'text-gray-500 dark:text-gray-400' }

export const CATEGORIES = Object.keys(META)

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const TODAY     = new Date().toISOString().slice(0, 10)
const YESTERDAY = new Date(Date.now() - 86400000).toISOString().slice(0, 10)

export function isoToLabel(isoDate) {
  const [, m, d] = isoDate.split('-')
  return `${MONTHS[parseInt(m, 10) - 1]} ${parseInt(d, 10)}`
}

export function groupLabel(isoDate) {
  if (isoDate === TODAY)     return 'Today'
  if (isoDate === YESTERDAY) return 'Yesterday'
  return isoToLabel(isoDate)
}

export function transformTxn(t) {
  const meta = META[t.category] || FALLBACK
  return {
    ...t,
    upi:     t.upiId,
    isoDate: t.date,
    date:    isoToLabel(t.date),
    status:  t.status.charAt(0).toUpperCase() + t.status.slice(1),
    ...meta,
  }
}
