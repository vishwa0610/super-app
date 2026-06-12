import { Home, QrCode, Wallet, BarChart2, User } from 'lucide-react'

const tabs = [
  { id: 'home',    icon: Home,     label: 'Home' },
  { id: 'wallet',  icon: Wallet,   label: 'Wallet' },
  { id: 'pay',     icon: QrCode,   label: 'Pay' },
  { id: 'history', icon: BarChart2, label: 'History' },
  { id: 'profile', icon: User,     label: 'Profile' },
]

export default function BottomNav({ activeTab, setActiveTab }) {
  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 shadow-xl z-50 transition-colors">
      <div className="flex items-center justify-around px-2 py-2">
        {tabs.map(({ id, icon: Icon, label }) => {
          const isActive = activeTab === id
          const isPay    = id === 'pay'
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className="flex flex-col items-center gap-1 flex-1 py-1 active:scale-90 transition-transform duration-100"
            >
              {isPay ? (
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center -mt-6 animate-pay-glow">
                  <Icon size={22} className="text-white" />
                </div>
              ) : (
                <div
                  key={isActive ? `${id}-on` : `${id}-off`}
                  className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors duration-200 ${isActive ? 'bg-blue-100 dark:bg-blue-900/40 animate-nav-active' : ''}`}
                >
                  <Icon size={20} className={`transition-colors duration-200 ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500'}`} />
                </div>
              )}
              <span className={`text-xs transition-colors duration-200 ${isPay ? 'text-blue-600 dark:text-blue-400 font-semibold' : isActive ? 'text-blue-600 dark:text-blue-400 font-medium' : 'text-gray-400 dark:text-gray-500'}`}>
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
