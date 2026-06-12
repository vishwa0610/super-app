import { Shield, Bell, CreditCard, HelpCircle, Star, LogOut, ChevronRight, Wallet, Gift, Settings, Check } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useWallet } from '../context/WalletContext'

const MENU_GROUPS = [
  {
    group: 'Account',
    items: [
      { icon: Wallet,     label: 'Linked Bank Accounts', sublabel: '3 accounts linked',  iconBg: 'bg-blue-500',   ringBg: 'bg-blue-50   dark:bg-blue-900/30'   },
      { icon: CreditCard, label: 'Saved Cards',          sublabel: '2 cards saved',       iconBg: 'bg-violet-500', ringBg: 'bg-violet-50 dark:bg-violet-900/30' },
      { icon: Gift,       label: 'Rewards & Cashback',   sublabel: '₹340 pending',        iconBg: 'bg-orange-500', ringBg: 'bg-orange-50 dark:bg-orange-900/30' },
    ],
  },
  {
    group: 'Settings',
    items: [
      { icon: Bell,     label: 'Notifications',      sublabel: 'Manage alerts',       iconBg: 'bg-red-500',    ringBg: 'bg-red-50   dark:bg-red-900/30'   },
      { icon: Shield,   label: 'Privacy & Security', sublabel: 'UPI PIN, biometrics', iconBg: 'bg-green-500',  ringBg: 'bg-green-50 dark:bg-green-900/30' },
      { icon: Settings, label: 'App Settings',       sublabel: 'Language, theme',     iconBg: 'bg-gray-500',   ringBg: 'bg-gray-100  dark:bg-gray-700'    },
    ],
  },
  {
    group: 'Support',
    items: [
      { icon: HelpCircle, label: 'Help & Support', sublabel: '24×7 assistance',       iconBg: 'bg-teal-500',   ringBg: 'bg-teal-50   dark:bg-teal-900/30'   },
      { icon: Star,       label: 'Rate the App',   sublabel: 'Share your experience', iconBg: 'bg-yellow-500', ringBg: 'bg-yellow-50 dark:bg-yellow-900/30' },
    ],
  },
]

export default function ProfileScreen() {
  const { logout, user } = useAuth()
  const { stats } = useWallet()

  const name     = user?.name  || '—'
  const upiId    = user?.upiId || '—'
  const phone    = user?.phone ? `+91 ${user.phone.slice(0, 5)} ${user.phone.slice(5)}` : '—'
  const initials = name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
  const verified = user?.kycStatus === 'verified'

  const totalCredit = stats ? '₹' + stats.totalCredit.toLocaleString('en-IN') : '—'
  const totalDebit  = stats ? '₹' + stats.totalDebit.toLocaleString('en-IN')  : '—'

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 transition-colors pb-8">

      {/* ── Hero ── */}
      <div className="bg-gradient-to-br from-blue-700 via-indigo-600 to-blue-500 relative overflow-hidden px-5 pt-12 pb-20">
        <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-16 -left-14 w-36 h-36 bg-indigo-300/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-8 w-24 h-24 bg-blue-300/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex items-center gap-4">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div className="w-20 h-20 rounded-full bg-white/20 ring-4 ring-white/30 flex items-center justify-center backdrop-blur-sm">
              <span className="text-white font-bold text-2xl tracking-tight">{initials}</span>
            </div>
            {verified && (
              <div className="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full bg-green-400 border-2 border-white flex items-center justify-center">
                <Check size={12} className="text-white" strokeWidth={3} />
              </div>
            )}
          </div>

          {/* Name + contact */}
          <div className="min-w-0">
            <h1 className="text-white text-2xl font-bold leading-tight truncate">{name}</h1>
            <p className="text-blue-200 text-sm mt-0.5">{phone}</p>
          </div>
        </div>

        {/* UPI ID pill */}
        <div className="relative z-10 mt-4 inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 border border-white/20">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />
          <span className="text-white text-xs font-mono">{upiId}</span>
        </div>
      </div>

      {/* ── Stats card ── */}
      <div
        className="mx-4 -mt-10 relative z-10 bg-white dark:bg-gray-800 rounded-2xl overflow-hidden transition-colors"
        style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
      >
        <div className="flex divide-x divide-gray-100 dark:divide-gray-700">
          <div className="flex-1 text-center px-3 py-4">
            <p className="text-green-600 dark:text-green-400 font-bold text-lg leading-tight">{totalCredit}</p>
            <p className="text-gray-400 dark:text-gray-500 text-xs mt-0.5">Total Credit</p>
          </div>
          <div className="flex-1 text-center px-3 py-4">
            <p className="text-red-500 dark:text-red-400 font-bold text-lg leading-tight">{totalDebit}</p>
            <p className="text-gray-400 dark:text-gray-500 text-xs mt-0.5">Total Spent</p>
          </div>
          <div className="flex-1 text-center px-3 py-4">
            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold
              ${verified
                ? 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                : 'bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'}`}
            >
              {verified && <Check size={10} strokeWidth={3} />}
              {verified ? 'Verified' : 'Pending'}
            </span>
            <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">KYC Status</p>
          </div>
        </div>
      </div>

      {/* ── Menu groups ── */}
      <div className="mx-4 mt-4 space-y-4">
        {MENU_GROUPS.map(group => (
          <div key={group.group} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm transition-colors">
            {/* Section header */}
            <div className="px-4 pt-4 pb-2 flex items-center justify-between">
              <p className="text-gray-800 dark:text-gray-100 text-sm font-bold">{group.group}</p>
              <span className="bg-blue-50 dark:bg-blue-900/30 text-blue-500 dark:text-blue-400 text-[10px] font-semibold px-2 py-0.5 rounded-full">
                {group.items.length}
              </span>
            </div>

            <div className="divide-y divide-gray-50 dark:divide-gray-700/50 pb-1">
              {group.items.map(item => {
                const Icon = item.icon
                return (
                  <button
                    key={item.label}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition"
                  >
                    {/* Icon: outer ring + inner solid */}
                    <div className={`w-11 h-11 rounded-2xl ${item.ringBg} flex items-center justify-center flex-shrink-0`}>
                      <div className={`w-7 h-7 rounded-xl ${item.iconBg} flex items-center justify-center`}>
                        <Icon size={15} className="text-white" />
                      </div>
                    </div>

                    <div className="flex-1 text-left">
                      <p className="text-gray-800 dark:text-gray-100 text-sm font-semibold">{item.label}</p>
                      <p className="text-gray-400 dark:text-gray-500 text-xs mt-0.5">{item.sublabel}</p>
                    </div>

                    <div className="w-7 h-7 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center flex-shrink-0">
                      <ChevronRight size={14} className="text-gray-400 dark:text-gray-500" />
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        ))}

        {/* Sign Out */}
        <button
          onClick={logout}
          className="w-full bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm flex items-center justify-center gap-3 border border-red-100 dark:border-red-900/30 hover:bg-red-50 dark:hover:bg-red-900/20 transition group"
        >
          <div className="w-9 h-9 rounded-xl bg-red-50 dark:bg-red-900/40 group-hover:bg-red-100 dark:group-hover:bg-red-900/60 flex items-center justify-center transition">
            <LogOut size={17} className="text-red-500" />
          </div>
          <span className="text-red-500 font-bold text-sm">Sign Out</span>
        </button>
      </div>
    </div>
  )
}
