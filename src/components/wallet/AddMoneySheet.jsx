import { useState } from 'react'
import { X, CreditCard, Smartphone, Building2, ArrowRight, Loader2 } from 'lucide-react'

const QUICK   = ['500', '1000', '2000', '5000']
const METHODS = [
  { id: 'upi',    icon: Smartphone, label: 'UPI' },
  { id: 'netbank',icon: Building2,  label: 'Net Banking' },
  { id: 'card',   icon: CreditCard, label: 'Card' },
]

export default function AddMoneySheet({ onClose, onAdd }) {
  const [amount,  setAmount]  = useState('')
  const [method,  setMethod]  = useState('upi')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')

  const handleAdd = async () => {
    const amt = Number(amount)
    if (!amt || amt < 1) return
    setLoading(true)
    setError('')
    try {
      if (onAdd) await onAdd(amt)
      setSuccess(true)
      setTimeout(onClose, 1600)
    } catch (e) {
      setError(e.message || 'Failed to add money')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Sheet */}
      <div className="relative w-full max-w-md bg-white dark:bg-gray-800 rounded-t-3xl px-6 pt-5 pb-10 shadow-2xl transition-colors"
        style={{ animation: 'splash-fade-up 0.3s ease both' }}>

        {/* Handle */}
        <div className="w-10 h-1 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto mb-5" />

        {success ? (
          <div className="flex flex-col items-center py-8 gap-3">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/40 rounded-full flex items-center justify-center text-3xl">✓</div>
            <p className="text-gray-800 dark:text-gray-100 font-bold text-lg">₹{Number(amount).toLocaleString('en-IN')} Added!</p>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Your wallet has been topped up.</p>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-gray-800 dark:text-gray-100 font-bold text-lg">Add Money</h2>
              <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                <X size={16} className="text-gray-500 dark:text-gray-400" />
              </button>
            </div>

            {/* Amount input */}
            <div className="flex items-center border-b-2 border-blue-500 pb-2 mb-4">
              <span className="text-gray-500 dark:text-gray-400 text-2xl font-semibold mr-2">₹</span>
              <input
                type="number"
                value={amount}
                onChange={e => { setAmount(e.target.value); setError('') }}
                placeholder="Enter amount"
                className="flex-1 text-gray-800 dark:text-gray-100 text-3xl font-bold bg-transparent focus:outline-none placeholder-gray-300 dark:placeholder-gray-600"
                autoFocus
              />
            </div>

            {/* Quick chips */}
            <div className="flex gap-2 mb-6">
              {QUICK.map(v => (
                <button
                  key={v}
                  onClick={() => setAmount(v)}
                  className={`flex-1 py-2 rounded-xl text-sm font-semibold border transition
                    ${amount === v
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-blue-400'}`}
                >
                  +₹{v}
                </button>
              ))}
            </div>

            {/* Payment method */}
            <p className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Pay via</p>
            <div className="flex gap-3 mb-6">
              {METHODS.map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => setMethod(id)}
                  className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl border-2 transition
                    ${method === id
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                      : 'border-gray-200 dark:border-gray-600'}`}
                >
                  <Icon size={18} className={method === id ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400'} />
                  <span className={`text-xs font-medium ${method === id ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}>{label}</span>
                </button>
              ))}
            </div>

            {error && <p className="text-red-500 text-sm text-center mb-3">{error}</p>}

            <button
              onClick={handleAdd}
              disabled={loading || !amount || Number(amount) < 1}
              className="w-full bg-gradient-to-r from-violet-600 to-blue-600 disabled:opacity-60 transition-all text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 relative overflow-hidden active:scale-95"
              style={{ boxShadow: '0 8px 24px rgba(99,91,255,0.35)' }}
            >
              {loading
                ? <Loader2 size={18} className="animate-spin" />
                : <>Add ₹{amount ? Number(amount).toLocaleString('en-IN') : '0'} to Wallet <ArrowRight size={18} /></>}
            </button>
          </>
        )}
      </div>
    </div>
  )
}
