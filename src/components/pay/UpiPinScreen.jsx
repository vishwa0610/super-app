import { useState, useEffect } from 'react'
import { Delete, ArrowLeft, Lock } from 'lucide-react'

const PIN_LENGTH = 6
const KEYS = [
  ['1','2','3'],
  ['4','5','6'],
  ['7','8','9'],
  ['', '0','⌫'],
]

export default function UpiPinScreen({ recipient, amount, onSuccess, onBack, externalError, onClearError }) {
  const [pin,     setPin]     = useState([])
  const [error,   setError]   = useState('')
  const [shaking, setShaking] = useState(false)
  const [loading, setLoading] = useState(false)

  // Show errors coming from parent (API failures)
  useEffect(() => {
    if (externalError) {
      setError(externalError)
      setPin([])
      setShaking(true)
      setTimeout(() => setShaking(false), 600)
      setLoading(false)
    }
  }, [externalError])

  const fmt = n => '₹' + Number(n).toLocaleString('en-IN')

  const press = (key) => {
    if (loading) return
    if (key === '⌫') {
      setPin(p => p.slice(0, -1))
      setError('')
      onClearError?.()
      return
    }
    if (pin.length >= PIN_LENGTH) return
    const next = [...pin, key]
    setPin(next)
    setError('')
    onClearError?.()

    if (next.length === PIN_LENGTH) {
      setLoading(true)
      // Pass PIN to parent; parent handles API call + success/failure
      onSuccess(next.join(''))
    }
  }

  useEffect(() => {
    const handler = (e) => {
      if (e.key >= '0' && e.key <= '9') press(e.key)
      if (e.key === 'Backspace') press('⌫')
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [pin, loading])

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col transition-colors">

      {/* Back */}
      <button
        onClick={onBack}
        className="absolute top-12 left-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center transition z-10"
      >
        <ArrowLeft size={18} className="text-white" />
      </button>

      {/* Top section */}
      <div className="flex flex-col items-center px-6 pt-20 pb-8 flex-1 justify-center">
        {/* Logo + lock */}
        <div className="relative mb-6">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-900/50">
            <span className="text-white font-black text-3xl">P</span>
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center border-2 border-gray-950">
            <Lock size={11} className="text-white" />
          </div>
        </div>

        <p className="text-gray-400 text-sm mb-1">Authorizing payment to</p>
        <p className="text-white font-bold text-base mb-1">{recipient.name}</p>
        <p className="text-gray-500 text-xs mb-5">{recipient.upi}</p>

        <p className="text-white font-black text-3xl tracking-tight mb-8">{fmt(amount)}</p>

        {/* PIN dots */}
        <div className={`flex gap-4 mb-4 ${shaking ? 'animate-pin-shake' : ''}`}>
          {Array.from({ length: PIN_LENGTH }).map((_, i) => (
            <div
              key={i}
              className={`w-4 h-4 rounded-full border-2 transition-all duration-150 ${
                i < pin.length
                  ? 'bg-blue-400 border-blue-400 scale-110'
                  : 'bg-transparent border-gray-600'
              }`}
            />
          ))}
        </div>

        {/* Error / hint */}
        <div className="h-5">
          {loading ? (
            <p className="text-blue-400 text-xs animate-pulse">Verifying…</p>
          ) : error ? (
            <p className="text-red-400 text-xs text-center">{error}</p>
          ) : (
            <p className="text-gray-600 text-xs">Enter your UPI PIN</p>
          )}
        </div>

        <button className="mt-4 text-blue-500 text-xs font-medium hover:text-blue-400 transition">
          Forgot UPI PIN?
        </button>
      </div>

      {/* Keypad */}
      <div className="px-8 pb-12">
        {KEYS.map((row, ri) => (
          <div key={ri} className="flex justify-center gap-5 mb-4">
            {row.map((key, ki) => {
              if (key === '') return <div key={ki} className="w-20 h-16" />
              const isBack = key === '⌫'
              return (
                <button
                  key={ki}
                  onPointerDown={() => press(key)}
                  disabled={loading}
                  className={`w-20 h-16 rounded-2xl flex items-center justify-center select-none transition-all active:scale-95
                    ${isBack
                      ? 'bg-transparent'
                      : 'bg-gray-800 hover:bg-gray-700 active:bg-gray-600 border border-gray-700/50'}
                    ${loading ? 'opacity-40 cursor-not-allowed' : ''}`}
                >
                  {isBack
                    ? <Delete size={22} className="text-gray-300" />
                    : <span className="text-white text-2xl font-light">{key}</span>}
                </button>
              )
            })}
          </div>
        ))}

        <div className="mt-2 bg-gray-900 border border-gray-800 rounded-xl px-4 py-2.5 text-center">
          <p className="text-gray-500 text-xs">
            Demo: any 6 digits = success · <span className="text-red-400/80">000000 or 123456</span> = wrong PIN
          </p>
        </div>
      </div>
    </div>
  )
}
