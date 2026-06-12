import { useState, useEffect, useRef } from 'react'
import { Bell, Moon, Sun, Eye, EyeOff, Plus, ArrowUpRight, ArrowDownLeft, Clock } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useNotifications } from '../context/NotificationContext'
import { useWallet } from '../context/WalletContext'
import { useAuth } from '../context/AuthContext'

function useCountUp(target, duration = 800) {
  const [value, setValue] = useState(0)
  const prev = useRef(null)
  useEffect(() => {
    if (target === null || target === prev.current) return
    prev.current = target
    const start = Date.now()
    const from  = 0
    const tick  = () => {
      const p    = Math.min((Date.now() - start) / duration, 1)
      const ease = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(from + (target - from) * ease))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [target, duration])
  return value
}

export default function Header({ onBellClick }) {
  const { darkMode, toggleDarkMode } = useTheme()
  const { unreadCount }              = useNotifications()
  const { wallet }                   = useWallet()
  const { user }                     = useAuth()
  const [balanceVisible, setBalanceVisible] = useState(true)

  const balance  = wallet?.balance ?? null
  const displayed = useCountUp(balance)
  const upiId    = user?.upiId ?? '—'
  const name     = user?.name  ?? 'User'
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

  const hour     = new Date().getHours()
  const greeting = hour < 12 ? 'Good Morning ☀️' : hour < 17 ? 'Good Afternoon 🌤' : 'Good Evening 🌙'

  return (
    <div className="bg-gradient-to-br from-blue-700 via-indigo-600 to-violet-700 relative overflow-hidden px-5 pt-12 pb-14">
      {/* Decorative blobs */}
      <div className="absolute -top-12 -right-12 w-52 h-52 rounded-full bg-white/10 animate-blob-a pointer-events-none" />
      <div className="absolute -bottom-8 -left-10 w-40 h-40 rounded-full bg-white/10 animate-blob-b pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-24 h-24 rounded-full bg-white/5 animate-blob-a pointer-events-none" style={{ animationDelay: '4s' }} />

      {/* ── Top row ── */}
      <div className="relative z-10 flex items-center justify-between mb-7 animate-item-in">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center flex-shrink-0"
               style={{ boxShadow: '0 0 0 3px rgba(255,255,255,0.3), 0 4px 12px rgba(0,0,0,0.2)' }}>
            <span className="text-blue-600 font-black text-sm leading-none">{initials}</span>
          </div>
          <div>
            <p className="text-blue-200 text-xs font-medium">{greeting}</p>
            <p className="text-white font-bold text-[15px] leading-tight">{name.split(' ')[0]}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={toggleDarkMode}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 active:scale-90 transition-all flex items-center justify-center">
            {darkMode ? <Sun size={16} className="text-yellow-300" /> : <Moon size={16} className="text-white/80" />}
          </button>
          <button onClick={onBellClick}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 active:scale-90 transition-all flex items-center justify-center relative">
            <Bell size={17} className="text-white" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-red-400 rounded-full text-white text-[10px] font-bold flex items-center justify-center px-1">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* ── Balance ── */}
      <div className="relative z-10 text-center mb-7 animate-item-in" style={{ animationDelay: '0.07s' }}>
        <p className="text-blue-200/80 text-[11px] font-bold uppercase tracking-widest mb-1.5">PayWallet Balance</p>
        <div className="flex items-center justify-center gap-2.5">
          <span className="text-white font-black tabular-nums" style={{ fontSize: '2.6rem', lineHeight: 1 }}>
            {balanceVisible
              ? balance !== null
                ? '₹' + displayed.toLocaleString('en-IN', { minimumFractionDigits: 2 })
                : '—'
              : '₹ ••••••'}
          </span>
          <button onClick={() => setBalanceVisible(v => !v)}
            className="active:scale-90 transition-transform mt-1">
            {balanceVisible
              ? <Eye size={18} className="text-blue-200" />
              : <EyeOff size={18} className="text-blue-200" />}
          </button>
        </div>

        {/* UPI + verified badge */}
        <div className="mt-2.5 flex items-center justify-center gap-2">
          <span className="bg-white/15 backdrop-blur-sm text-blue-100 text-xs font-medium px-3 py-1 rounded-full max-w-[160px] truncate">
            {upiId}
          </span>
          <span className="bg-green-400/25 text-green-200 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
            <span>✓</span><span>UPI</span>
          </span>
        </div>
      </div>

      {/* ── Quick wallet actions ── */}
      <div className="relative z-10 grid grid-cols-4 gap-2 animate-item-in" style={{ animationDelay: '0.14s' }}>
        {[
          { icon: Plus,          label: 'Add Money' },
          { icon: ArrowUpRight,  label: 'Send' },
          { icon: ArrowDownLeft, label: 'Receive' },
          { icon: Clock,         label: 'History' },
        ].map(({ icon: Icon, label }, i) => (
          <button key={label}
            className="flex flex-col items-center gap-1.5 bg-white/15 hover:bg-white/25 active:scale-95 transition-all rounded-2xl py-3.5"
            style={{ animationDelay: `${0.14 + i * 0.04}s` }}>
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
              <Icon size={17} className="text-white" />
            </div>
            <span className="text-white/90 text-[10px] font-semibold leading-tight text-center">{label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
