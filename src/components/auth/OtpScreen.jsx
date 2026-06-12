import { useState, useRef, useEffect, useCallback } from 'react'
import { ChevronLeft, CheckCircle, Loader2, Sun, Moon, MessageSquare } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'

const OTP_LENGTH = 6

export default function OtpScreen() {
  const { pendingPhone, registeredName, verifyOtp, goToRegister } = useAuth()
  const { darkMode, toggleDarkMode } = useTheme()

  const [digits,   setDigits]   = useState(Array(OTP_LENGTH).fill(''))
  const [timer,    setTimer]    = useState(30)
  const [verified, setVerified] = useState(false)
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)
  const refs        = useRef([])
  const autoFired   = useRef(false)

  useEffect(() => {
    if (timer <= 0) return
    const id = setInterval(() => setTimer(t => t - 1), 1000)
    return () => clearInterval(id)
  }, [timer])

  const handleVerify = useCallback(async (overrideDigits) => {
    const code = (overrideDigits || digits).join('')
    if (code.length < OTP_LENGTH) { setError('Enter the complete 6-digit OTP'); return }
    setLoading(true); setError('')
    try {
      await verifyOtp(code)
      setVerified(true)
    } catch (err) {
      setError(err.message || 'Invalid OTP. Please try again.')
      autoFired.current = false
      setDigits(Array(OTP_LENGTH).fill(''))
      setTimeout(() => refs.current[0]?.focus(), 50)
    } finally { setLoading(false) }
  }, [digits, verifyOtp])

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return
    const updated = [...digits]
    updated[index] = value.slice(-1)
    setDigits(updated)
    setError('')
    if (value && index < OTP_LENGTH - 1) refs.current[index + 1]?.focus()
    // auto-submit when last digit filled
    if (value && index === OTP_LENGTH - 1 && !autoFired.current) {
      autoFired.current = true
      setTimeout(() => handleVerify(updated), 120)
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      refs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH)
    if (!pasted.length) return
    const updated = Array(OTP_LENGTH).fill('')
    pasted.split('').forEach((ch, i) => { updated[i] = ch })
    setDigits(updated)
    refs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus()
    if (pasted.length === OTP_LENGTH && !autoFired.current) {
      autoFired.current = true
      setTimeout(() => handleVerify(updated), 120)
    }
  }

  const resend = () => {
    setTimer(30); setDigits(Array(OTP_LENGTH).fill(''))
    setError(''); autoFired.current = false
    setTimeout(() => refs.current[0]?.focus(), 50)
  }

  const filled      = digits.filter(Boolean).length
  const maskedPhone = pendingPhone
    ? `+91 ${pendingPhone.slice(0, 2)}••••••${pendingPhone.slice(-2)}`
    : '+91 ••••••••••'

  return (
    <div className="h-screen flex flex-col bg-white dark:bg-gray-900 transition-colors overflow-hidden">

      {/* ── Header ── */}
      <div className="bg-gradient-to-br from-blue-700 via-indigo-600 to-violet-700 relative overflow-hidden flex flex-col justify-end px-6 pb-8 pt-12 flex-shrink-0"
           style={{ minHeight: 230 }}>
        <div className="absolute -top-8 -right-8 w-44 h-44 rounded-full bg-white/10 animate-blob-a" />
        <div className="absolute bottom-0 -left-6 w-32 h-32 rounded-full bg-white/10 animate-blob-b" />

        {/* Back + dark mode */}
        <div className="absolute top-11 left-5 right-5 flex items-center justify-between">
          <button onClick={goToRegister}
            className="flex items-center gap-1 text-white/70 hover:text-white active:scale-95 transition-all">
            <ChevronLeft size={20} /><span className="text-sm font-medium">Back</span>
          </button>
          <button onClick={toggleDarkMode}
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 active:scale-90 transition-all flex items-center justify-center">
            {darkMode ? <Sun size={16} className="text-yellow-300" /> : <Moon size={16} className="text-white/80" />}
          </button>
        </div>

        {/* Logo row */}
        <div className="flex items-center gap-2.5 mb-3 animate-item-in">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center"
               style={{ boxShadow: '0 0 0 4px rgba(255,255,255,0.2)' }}>
            <span className="text-blue-600 font-black text-lg leading-none">P</span>
          </div>
          <span className="text-white font-black text-lg tracking-tight">PayZ</span>
        </div>

        {/* Title + step */}
        <div className="flex items-end justify-between animate-item-in" style={{ animationDelay: '0.07s' }}>
          <div>
            <h1 className="text-white text-[1.75rem] font-black leading-tight">Verify Number</h1>
            <p className="text-blue-200 text-sm mt-0.5">OTP sent to <span className="text-white font-semibold">{maskedPhone}</span></p>
          </div>
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-6 h-6 rounded-full bg-white/30 border border-white/50 flex items-center justify-center">
              <span className="text-white/80 text-xs font-bold">1</span>
            </div>
            <div className="w-8 h-0.5 bg-white/60 rounded-full" />
            <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
              <span className="text-blue-600 text-xs font-black">2</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Card ── */}
      <div className="flex-1 bg-white dark:bg-gray-900 rounded-t-[2rem] -mt-5 flex flex-col px-6 pt-8 pb-8 overflow-hidden animate-content-up"
           style={{ boxShadow: '0 -8px 32px rgba(0,0,0,0.10)' }}>

        {verified ? (
          /* ── Success ── */
          <div className="flex-1 flex flex-col items-center justify-center gap-5">
            <div className="w-28 h-28 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center animate-check-pop">
              <CheckCircle size={60} className="text-green-500" />
            </div>
            <div className="text-center">
              <h2 className="text-gray-900 dark:text-white text-2xl font-black">All done! 🎉</h2>
              <p className="text-gray-500 dark:text-gray-400 text-base mt-2">
                Welcome to PayZ, <span className="font-bold text-blue-600 dark:text-blue-400">{registeredName?.split(' ')[0]}</span>
              </p>
              <p className="text-gray-400 text-sm mt-1">Setting up your account…</p>
            </div>
          </div>
        ) : (
          <>
            {/* ── Centered OTP section ── */}
            <div className="flex-1 flex flex-col items-center justify-center gap-6">

              {/* Icon */}
              <div className="animate-item-in" style={{ animationDelay: '0.05s' }}>
                <div className="w-20 h-20 rounded-[1.5rem] bg-gradient-to-br from-blue-100 to-violet-100 dark:from-blue-900/40 dark:to-violet-900/40 flex items-center justify-center"
                     style={{ boxShadow: '0 8px 24px rgba(99,91,255,0.18)' }}>
                  <MessageSquare size={36} className="text-blue-600 dark:text-blue-400" />
                </div>
              </div>

              {/* Heading */}
              <div className="text-center animate-item-in" style={{ animationDelay: '0.1s' }}>
                <h2 className="text-gray-900 dark:text-white text-xl font-black">Enter OTP</h2>
                <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">
                  {filled === 0
                    ? 'Type the 6-digit code below'
                    : filled < OTP_LENGTH
                    ? `${OTP_LENGTH - filled} more digit${OTP_LENGTH - filled > 1 ? 's' : ''} to go…`
                    : 'Verifying…'}
                </p>
              </div>

              {/* OTP boxes */}
              <div className="flex gap-2.5 animate-item-in" style={{ animationDelay: '0.15s' }} onPaste={handlePaste}>
                {digits.map((d, i) => (
                  <input
                    key={i}
                    ref={el => refs.current[i] = el}
                    type="tel" inputMode="numeric" maxLength={1}
                    value={d}
                    onChange={e => handleChange(i, e.target.value)}
                    onKeyDown={e => handleKeyDown(i, e)}
                    disabled={loading}
                    className={`w-12 h-14 text-center text-2xl font-black rounded-2xl border-2 transition-all duration-200 focus:outline-none select-none
                      ${error
                        ? 'border-red-400 bg-red-50 dark:bg-red-900/20 text-red-600 animate-pin-shake'
                        : d
                        ? 'bg-blue-600 border-blue-600 text-white shadow-lg scale-105'
                        : 'bg-gray-100 dark:bg-gray-800 border-transparent text-gray-900 dark:text-white focus:border-blue-400 focus:bg-blue-50 dark:focus:bg-blue-900/20'
                      }`}
                  />
                ))}
              </div>

              {/* Progress dots */}
              <div className="flex gap-1.5 animate-item-in" style={{ animationDelay: '0.18s' }}>
                {Array(OTP_LENGTH).fill(0).map((_, i) => (
                  <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i < filled ? 'w-5 bg-blue-500' : 'w-1.5 bg-gray-200 dark:bg-gray-700'}`} />
                ))}
              </div>

              {error && (
                <p className="text-red-500 text-sm font-medium text-center animate-item-in -mt-2">{error}</p>
              )}

              {/* Timer */}
              <div className="animate-item-in" style={{ animationDelay: '0.2s' }}>
                {timer > 0 ? (
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-full border-2 border-blue-200 dark:border-blue-900 flex items-center justify-center bg-blue-50 dark:bg-blue-900/20">
                      <span className="text-blue-600 dark:text-blue-400 text-xs font-black tabular-nums">
                        {String(timer).padStart(2,'0')}
                      </span>
                    </div>
                    <span className="text-gray-400 dark:text-gray-500 text-sm">Resend OTP in 0:{String(timer).padStart(2,'0')}</span>
                  </div>
                ) : (
                  <button onClick={resend}
                    className="flex items-center gap-2 text-blue-600 dark:text-blue-400 text-sm font-bold active:scale-95 transition-transform">
                    <span className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-base">↺</span>
                    Resend OTP
                  </button>
                )}
              </div>
            </div>

            {/* ── Bottom actions ── */}
            <div className="flex flex-col gap-4 mt-4">
              <button onClick={() => handleVerify()} disabled={loading || filled < OTP_LENGTH}
                className="w-full bg-gradient-to-r from-blue-600 to-violet-600 disabled:opacity-50 text-white font-bold py-[15px] rounded-2xl flex items-center justify-center gap-2 relative overflow-hidden active:scale-95 transition-all"
                style={{ boxShadow: filled === OTP_LENGTH ? '0 8px 28px rgba(99,91,255,0.38)' : 'none' }}>
                <span className="absolute top-0 bottom-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-btn-shimmer pointer-events-none" />
                {loading
                  ? <Loader2 size={20} className="animate-spin" />
                  : <span className="relative">Verify & Continue →</span>}
              </button>

              <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200/60 dark:border-amber-700/40 rounded-2xl px-4 py-3">
                <p className="text-amber-700 dark:text-amber-400 text-xs text-center font-medium">
                  Demo · OTP is in the register API response · or enter any 6 digits
                </p>
              </div>

              <div className="flex items-center justify-center gap-5">
                {['🔒 256-bit SSL', 'RBI Licensed', 'UPI Certified'].map(t => (
                  <span key={t} className="text-gray-400 dark:text-gray-600 text-[10px] font-medium">{t}</span>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
