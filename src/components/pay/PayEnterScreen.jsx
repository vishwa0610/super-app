import { useState, useEffect } from 'react'
import { QrCode, Phone, Search, ArrowRight, X, CheckCircle, Zap, ChevronRight } from 'lucide-react'
import { api } from '../../services/api'

const QUICK_AMOUNTS = ['100', '500', '1000', '2000']

export default function PayEnterScreen({ onProceed }) {
  const [contacts,  setContacts]  = useState([])
  const [upiInput,  setUpiInput]  = useState('')
  const [recipient, setRecipient] = useState(null)
  const [amount,    setAmount]    = useState('')
  const [note,      setNote]      = useState('')

  useEffect(() => {
    api.get('/pay/contacts')
      .then(res => setContacts(res.data.contacts))
      .catch(() => {})
  }, [])

  const selectContact = (c) => { setRecipient(c); setUpiInput('') }

  const handleUpiSearch = (val) => {
    setUpiInput(val)
    if (val.includes('@') && val.length > 3) {
      setRecipient({ name: val, upi: val, initial: val[0].toUpperCase(), color: 'bg-violet-600', isManual: true })
    } else if (!val) {
      setRecipient(null)
    }
  }

  const canProceed = recipient && Number(amount) > 0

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
        className="bg-white dark:bg-gray-900 rounded-t-[2rem] -mt-6 relative z-10 pb-10 min-h-screen transition-colors"
        style={{ boxShadow: '0 -6px 24px rgba(0,0,0,0.12)' }}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-0">
          <div className="w-10 h-1 bg-gray-300 dark:bg-gray-600 rounded-full" />
        </div>

        {/* ── Search / UPI input ── */}
        <div className="px-4 pt-4">
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={upiInput}
              onChange={e => handleUpiSearch(e.target.value)}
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

        {/* ── Selected recipient banner ── */}
        {recipient && (
          <div
            className="mx-4 mt-3 bg-violet-50 dark:bg-violet-900/30 border border-violet-200 dark:border-violet-700/50 rounded-2xl p-3 flex items-center gap-3"
            style={{ animation: 'splash-fade-up 0.25s ease both' }}
          >
            <div className={`w-10 h-10 rounded-2xl ${recipient.color} flex items-center justify-center flex-shrink-0`}>
              <span className="text-white text-xs font-bold">{recipient.initial}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-gray-800 dark:text-gray-100 text-sm font-semibold truncate">{recipient.name}</p>
              <p className="text-gray-500 dark:text-gray-400 text-xs">{recipient.upi}</p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <CheckCircle size={16} className="text-violet-600 dark:text-violet-400" />
              <button onClick={() => { setRecipient(null); setUpiInput('') }}
                className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                <X size={12} className="text-gray-500 dark:text-gray-400" />
              </button>
            </div>
          </div>
        )}

        {/* ── Recent contacts ── */}
        <div className="px-4 mt-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-gray-800 dark:text-gray-100 font-bold text-sm">Recent</p>
            <button className="flex items-center gap-0.5 text-violet-600 dark:text-violet-400 text-xs font-semibold">
              See all <ChevronRight size={12} />
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-1">
            {contacts.map(c => (
              <button
                key={c.upi}
                onClick={() => selectContact(c)}
                className="flex flex-col items-center gap-2 flex-shrink-0"
              >
                <div className={`w-14 h-14 rounded-2xl ${c.color} flex items-center justify-center shadow-sm transition-all
                  ${recipient?.upi === c.upi ? 'ring-2 ring-violet-500 ring-offset-2 dark:ring-offset-gray-900' : ''}`}>
                  <span className="text-white text-sm font-bold">{c.initial}</span>
                </div>
                <span className={`text-xs w-14 text-center truncate font-medium transition
                  ${recipient?.upi === c.upi ? 'text-violet-600 dark:text-violet-400' : 'text-gray-600 dark:text-gray-400'}`}>
                  {c.name.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="mx-4 mt-5 h-px bg-gray-100 dark:bg-gray-800" />

        {/* ── Amount + note ── */}
        <div className="px-4 mt-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-gray-800 dark:text-gray-100 font-bold text-sm">Amount</p>
            <span className="bg-violet-50 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 text-xs font-semibold px-2.5 py-1 rounded-full">
              UPI
            </span>
          </div>

          {/* Big amount input */}
          <div className={`bg-gray-50 dark:bg-gray-800 rounded-2xl px-4 py-4 mb-3 transition focus-within:ring-2
            ${Number(amount) > 0
              ? 'ring-2 ring-violet-400/60'
              : 'focus-within:ring-violet-400/50'}`}
          >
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
                ₹{v}
              </button>
            ))}
          </div>

          {/* Note */}
          <input
            type="text"
            value={note}
            onChange={e => setNote(e.target.value)}
            placeholder="Add a note (optional)"
            className="w-full bg-gray-50 dark:bg-gray-800 rounded-xl px-4 py-3 text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-400/50 transition mb-5"
          />

          {/* CTA */}
          <button
            onClick={() => canProceed && onProceed({ recipient, amount, note })}
            disabled={!canProceed}
            className="w-full font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition"
            style={canProceed
              ? { background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 60%, #c026d3 100%)', boxShadow: '0 8px 24px rgba(124,58,237,0.35)', color: '#fff' }
              : { background: 'rgb(229,231,235)', color: 'rgb(156,163,175)', cursor: 'not-allowed' }
            }
          >
            {canProceed ? (
              <>
                <Zap size={18} />
                Pay {recipient.name.split(' ')[0]} · ₹{Number(amount).toLocaleString('en-IN')}
              </>
            ) : (
              <>
                <ArrowRight size={18} />
                {recipient ? 'Enter an amount' : 'Select a recipient'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
