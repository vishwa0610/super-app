import { useState, useEffect, useRef } from 'react'
import {
  Eye, EyeOff, Plus, ArrowUpRight, ArrowDownLeft, Settings,
  CheckCircle, ChevronRight, Utensils, ShoppingBag, Zap, Plane, Film, MoreHorizontal, TrendingUp, TrendingDown,
} from 'lucide-react'
import AddMoneySheet from './AddMoneySheet'
import { useWallet } from '../../context/WalletContext'
import { useAuth } from '../../context/AuthContext'

const CAT_DISPLAY = [
  { label: 'Shopping',     icon: ShoppingBag,    bg: 'bg-blue-500',    ring: 'bg-blue-100   dark:bg-blue-900/40',    bar: 'bg-blue-500' },
  { label: 'Bills',        icon: Zap,            bg: 'bg-yellow-500',  ring: 'bg-yellow-100 dark:bg-yellow-900/40',  bar: 'bg-yellow-500' },
  { label: 'Travel',       icon: Plane,          bg: 'bg-indigo-500',  ring: 'bg-indigo-100 dark:bg-indigo-900/40',  bar: 'bg-indigo-500' },
  { label: 'Food',         icon: Utensils,       bg: 'bg-orange-500',  ring: 'bg-orange-100 dark:bg-orange-900/40',  bar: 'bg-orange-500' },
  { label: 'Entertainment',icon: Film,           bg: 'bg-pink-500',    ring: 'bg-pink-100   dark:bg-pink-900/40',    bar: 'bg-pink-500' },
  { label: 'Others',       icon: MoreHorizontal, bg: 'bg-gray-400',    ring: 'bg-gray-100   dark:bg-gray-700',       bar: 'bg-gray-400' },
]

const BUDGET  = 30000
const RADIUS  = 48
const CIRC    = 2 * Math.PI * RADIUS

function useCountUp(target, duration = 800) {
  const [value, setValue] = useState(0)
  const prev = useRef(null)
  useEffect(() => {
    if (target === null || target === prev.current) return
    prev.current = target
    const start = Date.now()
    const tick  = () => {
      const p    = Math.min((Date.now() - start) / duration, 1)
      const ease = 1 - Math.pow(1 - p, 3)
      setValue(Math.round(target * ease))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [target, duration])
  return value
}

function SpendingRing({ categories, totalSpent }) {
  const [animated, setAnimated] = useState(false)
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 100); return () => clearTimeout(t) }, [])

  const activeItems = categories.filter(c => c.spent > 0)
  let offset = 0
  const segments = activeItems.map(c => {
    const arc   = animated ? (c.spent / Math.max(totalSpent, 1)) * CIRC * 0.88 : 0
    const seg   = { ...c, arc, offset, gap: 4 }
    offset += arc + 4
    return seg
  })

  return (
    <svg viewBox="0 0 120 120" className="w-36 h-36" style={{ transform: 'rotate(-90deg)' }}>
      <circle cx="60" cy="60" r={RADIUS} fill="none" stroke="currentColor" strokeWidth="12"
        className="text-gray-100 dark:text-gray-700" />
      {segments.map((s, i) => (
        <circle key={s.label} cx="60" cy="60" r={RADIUS} fill="none"
          strokeWidth="12" strokeLinecap="round"
          stroke={`url(#seg-${i})`}
          strokeDasharray={`${s.arc} ${CIRC - s.arc}`}
          strokeDashoffset={-s.offset}
          style={{ transition: 'stroke-dasharray 0.9s ease, stroke-dashoffset 0.9s ease' }}
        />
      ))}
      <defs>
        {segments.map((s, i) => (
          <linearGradient key={i} id={`seg-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={SEG_COLORS[i % SEG_COLORS.length][0]} />
            <stop offset="100%" stopColor={SEG_COLORS[i % SEG_COLORS.length][1]} />
          </linearGradient>
        ))}
      </defs>
    </svg>
  )
}

const SEG_COLORS = [
  ['#3b82f6', '#6366f1'],
  ['#f59e0b', '#f97316'],
  ['#6366f1', '#8b5cf6'],
  ['#f97316', '#ef4444'],
  ['#ec4899', '#a855f7'],
  ['#9ca3af', '#6b7280'],
]

const BANK_COLORS = { H: 'bg-blue-600', S: 'bg-teal-600', A: 'bg-purple-600', I: 'bg-orange-500', K: 'bg-red-600', P: 'bg-indigo-600' }

export default function WalletDashboard() {
  const [balanceVisible, setBalanceVisible] = useState(true)
  const [showAddMoney,   setShowAddMoney]   = useState(false)
  const [revealBank,     setRevealBank]     = useState(null)

  const { wallet, bankAccounts, savedCards, stats, loading, addMoney } = useWallet()
  const { user } = useAuth()

  const balance     = wallet?.balance ?? 0
  const displayed   = useCountUp(loading ? null : balance)
  const upiId       = user?.upiId ?? '—'
  const kycVerified = user?.kycStatus === 'verified'

  const byCategory  = stats?.byCategory ?? {}
  const categories  = CAT_DISPLAY.map(c => ({ ...c, spent: byCategory[c.label] ?? 0 }))
  const totalSpent  = Object.values(byCategory).reduce((s, v) => s + v, 0)
  const spentPct    = Math.min(totalSpent / BUDGET, 1)
  const totalCredit = stats?.totalCredit ?? 0
  const totalDebit  = stats?.totalDebit  ?? 0

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 transition-colors">

      {/* ── Hero header ── */}
      <div className="bg-gradient-to-br from-violet-700 via-indigo-600 to-blue-600 relative overflow-hidden px-5 pt-12 pb-14">
        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/10 animate-blob-a pointer-events-none" />
        <div className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full bg-white/10 animate-blob-b pointer-events-none" />

        {/* Top row */}
        <div className="relative z-10 flex items-center justify-between mb-7 animate-item-in">
          <div>
            <p className="text-violet-200 text-[11px] font-bold uppercase tracking-widest">PayZ Wallet</p>
            <h1 className="text-white font-black text-xl leading-tight">My Wallet</h1>
          </div>
          <div className="flex items-center gap-2">
            {kycVerified && (
              <div className="flex items-center gap-1.5 bg-green-400/20 border border-green-400/30 rounded-full px-3 py-1">
                <CheckCircle size={12} className="text-green-300" />
                <span className="text-green-300 text-xs font-semibold">KYC ✓</span>
              </div>
            )}
            <button className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 active:scale-90 transition-all flex items-center justify-center">
              <Settings size={17} className="text-white" />
            </button>
          </div>
        </div>

        {/* Balance */}
        <div className="relative z-10 text-center mb-7 animate-item-in" style={{ animationDelay: '0.07s' }}>
          <p className="text-violet-200/80 text-[11px] font-bold uppercase tracking-widest mb-1.5">Available Balance</p>
          <div className="flex items-center justify-center gap-2.5">
            <span className="text-white font-black tabular-nums" style={{ fontSize: '2.6rem', lineHeight: 1 }}>
              {loading ? '—' : balanceVisible ? '₹' + displayed.toLocaleString('en-IN', { minimumFractionDigits: 2 }) : '₹ ••••••'}
            </span>
            <button onClick={() => setBalanceVisible(v => !v)} className="active:scale-90 transition-transform mt-1">
              {balanceVisible ? <Eye size={18} className="text-violet-200" /> : <EyeOff size={18} className="text-violet-200" />}
            </button>
          </div>
          <p className="text-violet-300 text-xs mt-2">{upiId}</p>
        </div>

        {/* Stats row */}
        <div className="relative z-10 grid grid-cols-3 gap-2 mb-5 animate-item-in" style={{ animationDelay: '0.12s' }}>
          {[
            { label: 'Total In',  value: totalCredit, icon: TrendingUp,   color: 'text-green-300',  dot: 'bg-green-400' },
            { label: 'Total Out', value: totalDebit,  icon: TrendingDown, color: 'text-red-300',    dot: 'bg-red-400' },
            { label: 'Budget',    value: BUDGET,      icon: null,          color: 'text-yellow-300', dot: 'bg-yellow-400' },
          ].map(({ label, value, icon: Icon, color, dot }) => (
            <div key={label} className="bg-white/10 backdrop-blur-sm rounded-2xl px-3 py-3 text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <div className={`w-1.5 h-1.5 rounded-full ${dot}`} />
                <p className="text-white/60 text-[10px] font-medium">{label}</p>
              </div>
              <p className={`font-black text-sm tabular-nums ${color}`}>
                ₹{(value / 1000).toFixed(1)}k
              </p>
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div className="relative z-10 grid grid-cols-3 gap-2 animate-item-in" style={{ animationDelay: '0.17s' }}>
          <button
            onClick={() => setShowAddMoney(true)}
            className="bg-white text-indigo-700 font-bold text-sm rounded-2xl py-3 flex items-center justify-center gap-1.5 active:scale-95 transition-all"
            style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}>
            <Plus size={16} /><span>Add Money</span>
          </button>
          <button className="bg-white/15 hover:bg-white/25 active:scale-95 transition-all text-white font-semibold text-sm rounded-2xl py-3 flex items-center justify-center gap-1.5">
            <ArrowUpRight size={16} /><span>Send</span>
          </button>
          <button className="bg-white/15 hover:bg-white/25 active:scale-95 transition-all text-white font-semibold text-sm rounded-2xl py-3 flex items-center justify-center gap-1.5">
            <ArrowDownLeft size={16} /><span>Withdraw</span>
          </button>
        </div>
      </div>

      {/* ── Floating content card ── */}
      <div className="bg-white dark:bg-gray-900 rounded-t-[2rem] -mt-6 relative z-10 transition-colors pb-28"
           style={{ boxShadow: '0 -6px 24px rgba(0,0,0,0.12)' }}>
        <div className="flex justify-center pt-3">
          <div className="w-10 h-1 bg-gray-200 dark:bg-gray-700 rounded-full" />
        </div>

        <div className="px-4 pt-5 space-y-5">

          {/* ── Linked Bank Accounts ── */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-gray-900 dark:text-white font-bold text-base">Linked Banks</h2>
              <button className="text-blue-500 text-xs font-semibold bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded-full">+ Add Bank</button>
            </div>
            <div className="space-y-3">
              {bankAccounts.map((bank, i) => {
                const initial  = bank.bank.charAt(0)
                const gradMap  = { H:'from-blue-600 to-blue-800', S:'from-teal-500 to-teal-700', A:'from-purple-600 to-purple-800', I:'from-orange-500 to-orange-700', K:'from-red-600 to-red-800', P:'from-indigo-600 to-indigo-800' }
                const grad     = gradMap[initial] || 'from-gray-500 to-gray-700'
                return (
                  <div key={bank.id}
                    className="relative overflow-hidden flex items-center gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700/50 active:scale-[0.98] transition-all animate-item-in"
                    style={{ animationDelay: `${i * 60}ms` }}>
                    {/* Left accent bar */}
                    <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${grad} rounded-l-2xl`} />

                    {/* Bank logo */}
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${grad} flex items-center justify-center flex-shrink-0 ml-1`}
                         style={{ boxShadow: '0 6px 16px rgba(0,0,0,0.2)' }}>
                      <span className="text-white font-black text-xl leading-none">{initial}</span>
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="text-gray-900 dark:text-white text-sm font-bold">{bank.bank}</p>
                        {bank.primary && (
                          <span className="bg-gradient-to-r from-blue-500 to-violet-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full tracking-wide">DEFAULT</span>
                        )}
                      </div>
                      <p className="text-gray-400 dark:text-gray-500 text-xs">{bank.type}</p>
                      <p className="text-gray-500 dark:text-gray-400 text-xs font-mono tracking-widest mt-0.5">
                        ••••&nbsp;&nbsp;••••&nbsp;&nbsp;{bank.mask}
                      </p>
                      {bank.primary && (
                        <p className="text-blue-500 dark:text-blue-400 text-[10px] font-semibold mt-1">⚡ UPI Enabled</p>
                      )}
                    </div>

                    {/* Arrow */}
                    <div className="w-7 h-7 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center flex-shrink-0">
                      <ChevronRight size={14} className="text-gray-400 dark:text-gray-500" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* ── Saved Cards ── */}
          {savedCards.length > 0 && (
            <div>
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-gray-900 dark:text-white font-bold text-base">Saved Cards</h2>
                <button className="text-blue-500 text-xs font-semibold bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded-full">+ Add Card</button>
              </div>
              <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4">
                {savedCards.map(card => (
                  <div key={card.id}
                    className={`min-w-[248px] h-[148px] bg-gradient-to-br ${card.gradient} rounded-3xl p-5 shadow-xl flex-shrink-0 relative overflow-hidden active:scale-[0.97] transition-transform`}>
                    {/* Background circles */}
                    <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-white/10 pointer-events-none" />
                    <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full bg-white/10 pointer-events-none" />
                    {/* Shimmer sweep */}
                    <div className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/8 to-transparent animate-btn-shimmer pointer-events-none" />

                    <div className="relative h-full flex flex-col justify-between">
                      {/* Top: bank name + network */}
                      <div className="flex justify-between items-start">
                        <p className="text-white font-bold text-[11px] tracking-wide">{card.bank}</p>
                        {card.network === 'VISA' ? (
                          <span className="text-white font-black text-base italic tracking-widest" style={{ fontFamily: 'serif' }}>VISA</span>
                        ) : (
                          <div className="flex items-center">
                            <div className="w-5 h-5 rounded-full bg-red-500/90" />
                            <div className="w-5 h-5 rounded-full bg-yellow-400/90 -ml-2.5" />
                          </div>
                        )}
                      </div>

                      {/* EMV Chip */}
                      <div className="w-10 h-8 rounded-md overflow-hidden flex-shrink-0"
                           style={{ background: 'linear-gradient(135deg, #c8960c 0%, #fde68a 40%, #b7860b 70%, #fbbf24 100%)' }}>
                        <div className="w-full h-full relative">
                          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-px bg-yellow-800/50" />
                          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-yellow-800/50" />
                          <div className="absolute inset-[3px] rounded-sm border border-yellow-700/40" />
                        </div>
                      </div>

                      {/* Bottom: number + expiry */}
                      <div>
                        <p className="text-white/90 font-mono text-[13px] tracking-[0.18em] mb-2">
                          ••••  ••••  ••••  {card.mask}
                        </p>
                        <div className="flex justify-between items-end">
                          <div>
                            <p className="text-white/50 text-[8px] font-bold uppercase tracking-widest">Valid Thru</p>
                            <p className="text-white text-xs font-bold">{card.expiry}</p>
                          </div>
                          <p className="text-white/60 text-[9px] font-bold uppercase tracking-wider">{card.type || 'DEBIT'}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Add card button */}
                <button className="min-w-[120px] h-[148px] border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-3xl flex flex-col items-center justify-center gap-3 px-4 hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/10 active:scale-95 transition-all flex-shrink-0">
                  <div className="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                    <Plus size={22} className="text-gray-400" />
                  </div>
                  <span className="text-gray-400 dark:text-gray-500 text-xs font-semibold text-center leading-tight">Add New Card</span>
                </button>
              </div>
            </div>
          )}

          {/* ── Spending Breakdown ── */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-gray-900 dark:text-white font-bold text-base">Spending Breakdown</h2>
                <p className="text-gray-400 dark:text-gray-500 text-xs mt-0.5">June 2026</p>
              </div>
              <button className="text-blue-500 text-xs font-semibold bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded-full">View Report</button>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4">
              {/* Ring + legend */}
              <div className="flex items-center gap-5 mb-5">
                <div className="relative flex-shrink-0">
                  <SpendingRing categories={categories} totalSpent={totalSpent} />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-gray-900 dark:text-white font-black text-lg leading-none">
                      ₹{(totalSpent / 1000).toFixed(1)}k
                    </p>
                    <p className="text-gray-400 dark:text-gray-500 text-[11px] mt-0.5">of ₹30k</p>
                  </div>
                </div>
                <div className="flex-1 space-y-2.5">
                  {categories.filter(c => c.spent > 0).slice(0, 4).map((c, i) => {
                    const pct = totalSpent > 0 ? Math.round((c.spent / totalSpent) * 100) : 0
                    return (
                      <div key={c.label} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full flex-shrink-0"
                             style={{ background: SEG_COLORS[i % SEG_COLORS.length][0] }} />
                        <span className="text-gray-500 dark:text-gray-400 text-xs flex-1 truncate">{c.label}</span>
                        <span className="text-gray-900 dark:text-white text-xs font-bold tabular-nums">{pct}%</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Category bars */}
              <div className="space-y-3">
                {categories.filter(c => c.spent > 0).map((c, i) => {
                  const Icon = c.icon
                  const pct  = totalSpent > 0 ? Math.round((c.spent / totalSpent) * 100) : 0
                  return (
                    <div key={c.label} className="animate-item-in" style={{ animationDelay: `${i * 60}ms` }}>
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <div className={`w-7 h-7 rounded-xl ${c.ring} flex items-center justify-center`}>
                            <Icon size={13} className={c.bg.replace('bg-', 'text-')} />
                          </div>
                          <span className="text-gray-700 dark:text-gray-300 text-xs font-medium">{c.label}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-400 dark:text-gray-500 text-xs">{pct}%</span>
                          <span className="text-gray-900 dark:text-white text-xs font-bold tabular-nums w-16 text-right">
                            ₹{c.spent.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div className={`h-full ${c.bar} rounded-full`}
                             style={{ width: `${pct}%`, transition: 'width 0.9s ease' }} />
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Monthly budget bar */}
              <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-500 dark:text-gray-400 text-xs font-medium">Monthly Budget</span>
                  <span className="text-gray-900 dark:text-white text-xs font-bold">
                    ₹{totalSpent.toLocaleString('en-IN')} <span className="text-gray-400 font-normal">/ ₹{BUDGET.toLocaleString('en-IN')}</span>
                  </span>
                </div>
                <div className="h-2.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${spentPct > 0.85 ? 'bg-red-500' : spentPct > 0.6 ? 'bg-orange-400' : 'bg-gradient-to-r from-blue-500 to-violet-500'}`}
                    style={{ width: `${spentPct * 100}%` }}
                  />
                </div>
                <div className="flex justify-between items-center mt-1.5">
                  <span className="text-gray-400 dark:text-gray-500 text-xs">
                    ₹{Math.max(BUDGET - totalSpent, 0).toLocaleString('en-IN')} remaining
                  </span>
                  <span className={`text-xs font-semibold ${spentPct > 0.85 ? 'text-red-500' : 'text-gray-400'}`}>
                    {Math.round(spentPct * 100)}% used
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {showAddMoney && <AddMoneySheet onClose={() => setShowAddMoney(false)} onAdd={addMoney} />}
    </div>
  )
}
