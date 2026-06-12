import { QrCode, Send, Download, Repeat, CreditCard, Smartphone, Zap, MoreHorizontal } from 'lucide-react'

const actions = [
  { icon: QrCode,         label: 'Scan & Pay',   bg: 'bg-blue-500',   ring: 'bg-blue-100   dark:bg-blue-900/40' },
  { icon: Send,           label: 'Send Money',   bg: 'bg-violet-500', ring: 'bg-violet-100 dark:bg-violet-900/40' },
  { icon: Download,       label: 'Receive',      bg: 'bg-emerald-500',ring: 'bg-emerald-100 dark:bg-emerald-900/40' },
  { icon: Repeat,         label: 'Transfer',     bg: 'bg-orange-500', ring: 'bg-orange-100 dark:bg-orange-900/40' },
  { icon: CreditCard,     label: 'Pay Bills',    bg: 'bg-red-500',    ring: 'bg-red-100    dark:bg-red-900/40' },
  { icon: Smartphone,     label: 'Recharge',     bg: 'bg-cyan-500',   ring: 'bg-cyan-100   dark:bg-cyan-900/40' },
  { icon: Zap,            label: 'Electricity',  bg: 'bg-yellow-500', ring: 'bg-yellow-100 dark:bg-yellow-900/40' },
  { icon: MoreHorizontal, label: 'More',         bg: 'bg-gray-500',   ring: 'bg-gray-100   dark:bg-gray-700' },
]

export default function QuickActions() {
  return (
    <div className="px-4 pt-5 pb-2">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-gray-900 dark:text-white font-bold text-base">Quick Actions</h2>
        <span className="text-blue-500 text-xs font-semibold bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded-full">UPI</span>
      </div>
      <div className="grid grid-cols-4 gap-y-5">
        {actions.map(({ icon: Icon, label, bg, ring }, i) => (
          <button
            key={label}
            className="flex flex-col items-center gap-2 group animate-item-in active:scale-90 transition-transform duration-100"
            style={{ animationDelay: `${i * 35}ms` }}
          >
            <div className={`w-14 h-14 rounded-2xl ${ring} flex items-center justify-center relative group-hover:scale-110 group-active:scale-90 transition-transform duration-150`}>
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center shadow-sm`}>
                <Icon size={20} className="text-white" />
              </div>
            </div>
            <span className="text-gray-600 dark:text-gray-400 text-[11px] font-medium text-center leading-tight">{label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
