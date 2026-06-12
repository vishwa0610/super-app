import { useState } from 'react'
import { ArrowLeft, ArrowDown, Shield, ChevronDown } from 'lucide-react'

const ACCOUNTS = [
  { id: 'wallet', label: 'PayZ Wallet',   sub: 'Balance: ₹24,580',  color: 'bg-blue-600' },
  { id: 'hdfc',   label: 'HDFC Bank',     sub: '•••• 4521 · Savings', color: 'bg-blue-700' },
  { id: 'sbi',    label: 'State Bank',    sub: '•••• 8834 · Savings', color: 'bg-teal-600' },
]

export default function PayReviewScreen({ recipient, amount, note, onConfirm, onBack }) {
  const [fromAccount, setFromAccount]   = useState('wallet')
  const [showAccPicker, setShowAccPicker] = useState(false)

  const selected = ACCOUNTS.find(a => a.id === fromAccount)
  const fmt = n => '₹' + Number(n).toLocaleString('en-IN')

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 transition-colors">
      {/* Header */}
      <div className="bg-blue-600 px-4 pt-12 pb-6">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 transition flex items-center justify-center">
            <ArrowLeft size={18} className="text-white" />
          </button>
          <div>
            <h1 className="text-white text-xl font-bold">Review Payment</h1>
            <p className="text-blue-200 text-sm">Confirm before proceeding</p>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-2 space-y-4 pb-8">
        {/* Amount card */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm text-center transition-colors"
          style={{ animation: 'splash-fade-up 0.3s ease both' }}>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-1">You're paying</p>
          <p className="text-gray-900 dark:text-gray-50 text-4xl font-black tracking-tight">{fmt(amount)}</p>
          {note && (
            <span className="inline-block mt-2 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-xs px-3 py-1 rounded-full">
              "{note}"
            </span>
          )}
        </div>

        {/* From → To */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-5 shadow-sm transition-colors space-y-4"
          style={{ animation: 'splash-fade-up 0.3s ease both 0.05s' }}>

          {/* From account */}
          <div>
            <p className="text-gray-400 dark:text-gray-500 text-xs font-semibold uppercase tracking-wider mb-2">From</p>
            <button
              onClick={() => setShowAccPicker(v => !v)}
              className="w-full flex items-center gap-3 p-3 rounded-2xl bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition"
            >
              <div className={`w-10 h-10 ${selected.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                <span className="text-white font-black text-sm">{selected.label[0]}</span>
              </div>
              <div className="flex-1 text-left">
                <p className="text-gray-800 dark:text-gray-100 text-sm font-semibold">{selected.label}</p>
                <p className="text-gray-400 dark:text-gray-500 text-xs">{selected.sub}</p>
              </div>
              <ChevronDown size={16} className={`text-gray-400 transition-transform ${showAccPicker ? 'rotate-180' : ''}`} />
            </button>

            {showAccPicker && (
              <div className="mt-2 space-y-1" style={{ animation: 'splash-fade-up 0.2s ease both' }}>
                {ACCOUNTS.map(acc => (
                  <button
                    key={acc.id}
                    onClick={() => { setFromAccount(acc.id); setShowAccPicker(false) }}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition ${acc.id === fromAccount ? 'bg-blue-50 dark:bg-blue-900/30' : 'hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                  >
                    <div className={`w-8 h-8 ${acc.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white font-black text-xs">{acc.label[0]}</span>
                    </div>
                    <div className="flex-1 text-left">
                      <p className={`text-sm font-medium ${acc.id === fromAccount ? 'text-blue-700 dark:text-blue-400' : 'text-gray-700 dark:text-gray-300'}`}>{acc.label}</p>
                      <p className="text-gray-400 dark:text-gray-500 text-xs">{acc.sub}</p>
                    </div>
                    {acc.id === fromAccount && <span className="text-blue-500 text-sm">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Arrow */}
          <div className="flex justify-center">
            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/40 rounded-full flex items-center justify-center">
              <ArrowDown size={16} className="text-blue-600 dark:text-blue-400" />
            </div>
          </div>

          {/* To recipient */}
          <div>
            <p className="text-gray-400 dark:text-gray-500 text-xs font-semibold uppercase tracking-wider mb-2">To</p>
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-gray-50 dark:bg-gray-700">
              <div className={`w-10 h-10 rounded-full ${recipient.color} flex items-center justify-center flex-shrink-0`}>
                <span className="text-white text-sm font-bold">{recipient.initial}</span>
              </div>
              <div>
                <p className="text-gray-800 dark:text-gray-100 text-sm font-semibold">{recipient.name}</p>
                <p className="text-gray-400 dark:text-gray-500 text-xs">{recipient.upi}</p>
              </div>
            </div>
          </div>
        </div>

        {/* UPI trust badge */}
        <div className="flex items-center justify-center gap-2 py-1">
          <Shield size={13} className="text-green-500" />
          <span className="text-gray-400 dark:text-gray-500 text-xs">Secured by NPCI UPI · 256-bit encrypted</span>
        </div>

        {/* Pay CTA */}
        <button
          onClick={() => onConfirm({ fromAccount })}
          className="w-full bg-blue-600 hover:bg-blue-700 transition text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-200 dark:shadow-blue-900"
          style={{ animation: 'splash-fade-up 0.3s ease both 0.15s' }}
        >
          Pay {`₹${Number(amount).toLocaleString('en-IN')}`} Now
        </button>
      </div>
    </div>
  )
}
