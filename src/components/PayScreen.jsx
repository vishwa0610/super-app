import { useState } from 'react'
import { QrCode, Phone, Search, Zap, ChevronRight } from 'lucide-react'

const CONTACTS = [
  { name: 'Priya Sharma', upi: 'priya@payz',     initial: 'PS', bg: 'bg-pink-500'   },
  { name: 'Rahul Gupta',  upi: 'rahul@axisbank', initial: 'RG', bg: 'bg-blue-500'   },
  { name: 'Ananya K',     upi: 'ananya@oksbi',   initial: 'AK', bg: 'bg-violet-500' },
  { name: 'Arjun Mehta',  upi: 'arjun@ibl',      initial: 'AM', bg: 'bg-green-500'  },
  { name: 'Sneha R',      upi: 'sneha@ybl',       initial: 'SR', bg: 'bg-orange-500' },
]

const QUICK_AMOUNTS = ['100', '200', '500', '1000']

export default function PayScreen() {
  const [amount, setAmount] = useState('')
  const [note,   setNote]   = useState('')

  const canPay = amount && Number(amount) > 0

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 transition-colors">

      {/* ── Gradient hero ── */}
      <div className="bg-gradient-to-br from-violet-700 via-purple-600 to-fuchsia-600 relative overflow-hidden px-5 pt-12 pb-14">
        <div className="absolute -top-8 -right-8 w-44 h-44 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-12 -left-12 w-36 h-36 bg-fuchsia-300/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <p className="text-violet-200 text-xs uppercase tracking-widest font-medium">PayZ</p>
          <h1 className="text-white text-2xl font-bold mt-1">Send Money</h1>
          <p className="text-violet-200 text-sm mt-0.5">Instant UPI transfers · Zero fees</p>
        </div>
      </div>

      {/* ── Floating content card ── */}
      <div
        className="bg-white dark:bg-gray-900 rounded-t-[2rem] -mt-6 relative z-10 pb-10 transition-colors"
        style={{ boxShadow: '0 -6px 24px rgba(0,0,0,0.12)' }}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-0">
          <div className="w-10 h-1 bg-gray-300 dark:bg-gray-600 rounded-full" />
        </div>

        {/* ── Search bar ── */}
        <div className="px-4 pt-4">
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Enter UPI ID, phone, or name…"
              className="w-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100 placeholder-gray-400 text-sm pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-400/50 transition"
            />
          </div>
        </div>

        {/* ── Action tiles: Scan QR + Phone ── */}
        <div className="flex gap-3 px-4 mt-3">
          <button className="flex-1 flex items-center gap-3 bg-violet-50 dark:bg-violet-900/30 hover:bg-violet-100 dark:hover:bg-violet-900/50 rounded-2xl px-4 py-3.5 transition">
            <div className="w-10 h-10 rounded-xl bg-violet-500 flex items-center justify-center flex-shrink-0">
              <QrCode size={20} className="text-white" />
            </div>
            <div className="text-left">
              <p className="text-violet-700 dark:text-violet-300 text-sm font-semibold leading-tight">Scan QR</p>
              <p className="text-violet-400 dark:text-violet-500 text-xs">Camera scan</p>
            </div>
          </button>
          <button className="flex-1 flex items-center gap-3 bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded-2xl px-4 py-3.5 transition">
            <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center flex-shrink-0">
              <Phone size={20} className="text-white" />
            </div>
            <div className="text-left">
              <p className="text-blue-700 dark:text-blue-300 text-sm font-semibold leading-tight">Phone No.</p>
              <p className="text-blue-400 dark:text-blue-500 text-xs">Enter number</p>
            </div>
          </button>
        </div>

        {/* ── Recent contacts ── */}
        <div className="px-4 mt-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-gray-800 dark:text-gray-100 font-bold text-sm">Recent</p>
            <button className="flex items-center gap-1 text-violet-600 dark:text-violet-400 text-xs font-semibold">
              See all <ChevronRight size={12} />
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-1">
            {CONTACTS.map(c => (
              <button key={c.name} className="flex flex-col items-center gap-2 flex-shrink-0">
                <div className={`w-14 h-14 rounded-2xl ${c.bg} flex items-center justify-center shadow-sm`}>
                  <span className="text-white text-sm font-bold">{c.initial}</span>
                </div>
                <span className="text-gray-600 dark:text-gray-400 text-xs w-14 text-center truncate font-medium">
                  {c.name.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="mx-4 mt-5 h-px bg-gray-100 dark:bg-gray-800" />

        {/* ── Quick Pay ── */}
        <div className="px-4 mt-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-gray-800 dark:text-gray-100 font-bold text-sm">Quick Pay</p>
            <span className="bg-violet-50 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 text-xs font-semibold px-2.5 py-1 rounded-full">
              UPI
            </span>
          </div>

          {/* Amount input */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl px-4 py-4 mb-3 focus-within:ring-2 focus-within:ring-violet-400/50 transition">
            <p className="text-gray-400 dark:text-gray-500 text-xs mb-1">Amount</p>
            <div className="flex items-baseline gap-1">
              <span className="text-gray-400 dark:text-gray-500 text-2xl font-bold">₹</span>
              <input
                type="number"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="0"
                className="flex-1 text-gray-800 dark:text-gray-100 text-4xl font-bold focus:outline-none bg-transparent placeholder-gray-200 dark:placeholder-gray-700 min-w-0"
              />
            </div>
          </div>

          {/* Quick amounts */}
          <div className="flex gap-2 mb-4">
            {QUICK_AMOUNTS.map(v => (
              <button
                key={v}
                onClick={() => setAmount(v)}
                className={`flex-1 py-2 rounded-xl text-xs font-semibold transition
                  ${amount === v
                    ? 'bg-violet-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-violet-50 dark:hover:bg-violet-900/30 hover:text-violet-600 dark:hover:text-violet-400'}`}
              >
                +₹{v}
              </button>
            ))}
          </div>

          {/* Note */}
          <div className="mb-5">
            <input
              type="text"
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="Add a note (optional)"
              className="w-full bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-3 text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-400/50 transition"
            />
          </div>

          {/* CTA */}
          <button
            disabled={!canPay}
            className="w-full font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition"
            style={canPay
              ? { background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 60%, #c026d3 100%)', boxShadow: '0 8px 24px rgba(124,58,237,0.35)', color: '#fff' }
              : { background: 'var(--btn-disabled, #e5e7eb)', color: '#9ca3af', cursor: 'not-allowed' }
            }
          >
            <Zap size={18} />
            {canPay ? `Pay ₹${Number(amount).toLocaleString('en-IN')}` : 'Enter an amount'}
          </button>
        </div>
      </div>
    </div>
  )
}
