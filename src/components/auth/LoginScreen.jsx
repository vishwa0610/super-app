import { useState } from 'react'
import { Eye, EyeOff, ArrowRight, Loader2, Sun, Moon, Fingerprint } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'

export default function LoginScreen() {
  const { submitLogin, goToRegister } = useAuth()
  const { darkMode, toggleDarkMode }  = useTheme()

  const [phone,        setPhone]        = useState('')
  const [password,     setPassword]     = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [forgotSent,   setForgotSent]   = useState(false)
  const [errors,       setErrors]       = useState({})
  const [apiError,     setApiError]     = useState('')
  const [loading,      setLoading]      = useState(false)
  const [phoneFocus,   setPhoneFocus]   = useState(false)
  const [passFocus,    setPassFocus]    = useState(false)

  const validate = () => {
    const e = {}
    if (!/^\d{10}$/.test(phone)) e.phone    = 'Enter a valid 10-digit number'
    if (password.length < 6)     e.password = 'At least 6 characters required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true); setApiError('')
    try { await submitLogin(phone, password) }
    catch (err) { setApiError(err.message || 'Login failed. Please try again.') }
    finally { setLoading(false) }
  }

  return (
    <div className="h-screen flex flex-col bg-white dark:bg-gray-900 transition-colors overflow-hidden">

      {/* ── Hero header ── */}
      <div className="bg-gradient-to-br from-blue-700 via-indigo-600 to-violet-700 relative overflow-hidden flex flex-col items-center justify-center gap-5 py-10 flex-shrink-0" style={{ minHeight: 300 }}>

        {/* Drifting blobs */}
        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/10 animate-blob-a" />
        <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-white/10 animate-blob-b" />
        <div className="absolute top-1/2 left-1/3 w-20 h-20 rounded-full bg-white/5 animate-blob-a" style={{ animationDelay: '4s' }} />

        {/* Dark mode toggle */}
        <button onClick={toggleDarkMode}
          className="absolute top-11 right-5 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 active:scale-90 transition-all flex items-center justify-center">
          {darkMode ? <Sun size={16} className="text-yellow-300" /> : <Moon size={16} className="text-white/80" />}
        </button>

        {/* Logo */}
        <div className="flex flex-col items-center animate-item-in">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center"
               style={{ boxShadow: '0 0 0 8px rgba(255,255,255,0.15), 0 16px 40px rgba(0,0,0,0.25)' }}>
            <span className="text-blue-600 font-black text-3xl leading-none">P</span>
          </div>
          <span className="text-white font-black text-lg mt-2 tracking-tight">PayZ</span>
        </div>

        {/* Greeting */}
        <div className="text-center px-6 animate-item-in" style={{ animationDelay: '0.08s' }}>
          <h1 className="text-white text-[2rem] font-black leading-tight">Welcome back 👋</h1>
          <p className="text-blue-200 text-sm mt-1">Sign in to continue to PayZ</p>
        </div>
      </div>

      {/* ── Form card ── */}
      <div className="flex-1 bg-white dark:bg-gray-900 rounded-t-[2rem] -mt-5 flex flex-col px-6 pt-8 pb-6 overflow-y-auto animate-content-up"
           style={{ boxShadow: '0 -8px 32px rgba(0,0,0,0.10)' }}>

        {/* API error */}
        {apiError && (
          <div className="mb-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 rounded-2xl px-4 py-3 flex items-start gap-2">
            <span className="text-red-500 leading-none mt-0.5">⚠</span>
            <p className="text-red-600 dark:text-red-400 text-sm">{apiError}</p>
          </div>
        )}

        <form onSubmit={handleLogin} noValidate className="flex flex-col gap-5">

          {/* Phone */}
          <div className="animate-item-in" style={{ animationDelay: '0.06s' }}>
            <label className="text-gray-400 dark:text-gray-500 text-[11px] font-bold uppercase tracking-widest mb-2 block">
              Mobile Number
            </label>
            <div className={`flex items-center gap-3 rounded-2xl px-4 py-4 border-2 transition-all duration-200 ${
              errors.phone ? 'border-red-400 bg-red-50 dark:bg-red-900/10'
              : phoneFocus  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
              : 'border-transparent bg-gray-100 dark:bg-gray-800'
            }`}>
              <div className="flex items-center gap-1.5 pr-3 border-r border-gray-300 dark:border-gray-600 flex-shrink-0">
                <span className="text-base">🇮🇳</span>
                <span className="text-gray-600 dark:text-gray-300 text-sm font-bold">+91</span>
              </div>
              <input
                type="tel" maxLength={10} value={phone}
                onFocus={() => setPhoneFocus(true)}
                onBlur={() => setPhoneFocus(false)}
                onChange={e => { setPhone(e.target.value.replace(/\D/g, '')); setApiError(''); setErrors(v => ({ ...v, phone: '' })) }}
                placeholder="Enter mobile number"
                className="flex-1 bg-transparent text-gray-800 dark:text-gray-100 text-sm font-medium focus:outline-none placeholder-gray-400"
              />
              {phone.length === 10 && <span className="text-green-500 font-bold text-sm flex-shrink-0">✓</span>}
            </div>
            {errors.phone && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.phone}</p>}
          </div>

          {/* Password */}
          <div className="animate-item-in" style={{ animationDelay: '0.11s' }}>
            <label className="text-gray-400 dark:text-gray-500 text-[11px] font-bold uppercase tracking-widest mb-2 block">
              Password
            </label>
            <div className={`flex items-center gap-3 rounded-2xl px-4 py-4 border-2 transition-all duration-200 ${
              errors.password ? 'border-red-400 bg-red-50 dark:bg-red-900/10'
              : passFocus      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
              : 'border-transparent bg-gray-100 dark:bg-gray-800'
            }`}>
              <Fingerprint size={18} className={`flex-shrink-0 transition-colors duration-200 ${passFocus ? 'text-blue-500' : 'text-gray-400'}`} />
              <input
                type={showPassword ? 'text' : 'password'} value={password}
                onFocus={() => setPassFocus(true)}
                onBlur={() => setPassFocus(false)}
                onChange={e => { setPassword(e.target.value); setApiError(''); setErrors(v => ({ ...v, password: '' })) }}
                placeholder="Enter your password"
                className="flex-1 bg-transparent text-gray-800 dark:text-gray-100 text-sm font-medium focus:outline-none placeholder-gray-400"
              />
              <button type="button" onClick={() => setShowPassword(v => !v)} className="flex-shrink-0 active:scale-90 transition-transform">
                {showPassword ? <EyeOff size={17} className="text-gray-400" /> : <Eye size={17} className="text-gray-400" />}
              </button>
            </div>
            {errors.password && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.password}</p>}
          </div>

          {/* Forgot */}
          <div className="flex justify-end -mt-2 animate-item-in" style={{ animationDelay: '0.15s' }}>
            <button type="button" onClick={() => setForgotSent(true)}
              className={`text-xs font-semibold active:scale-95 transition-all ${forgotSent ? 'text-green-600 dark:text-green-400' : 'text-blue-600 dark:text-blue-400'}`}>
              {forgotSent ? '✓ Reset link sent' : 'Forgot Password?'}
            </button>
          </div>

          {/* Login CTA */}
          <button type="submit" disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-violet-600 disabled:opacity-60 text-white font-bold py-[15px] rounded-2xl flex items-center justify-center gap-2 relative overflow-hidden active:scale-95 transition-transform animate-item-in"
            style={{ animationDelay: '0.19s', boxShadow: '0 8px 28px rgba(99,91,255,0.38)' }}>
            <span className="absolute top-0 bottom-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-btn-shimmer pointer-events-none" />
            {loading
              ? <Loader2 size={20} className="animate-spin" />
              : <><span className="relative">Login to PayZ</span><ArrowRight size={18} className="relative" /></>}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 animate-item-in" style={{ animationDelay: '0.23s' }}>
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
            <span className="text-gray-400 text-xs font-medium">or</span>
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
          </div>

          {/* Google */}
          <button type="button"
            className="w-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 active:scale-95 transition-all rounded-2xl py-[14px] flex items-center justify-center gap-3 animate-item-in"
            style={{ animationDelay: '0.27s' }}>
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span className="text-gray-700 dark:text-gray-200 text-sm font-semibold">Continue with Google</span>
          </button>

        </form>

        {/* Feature row — fills middle space */}
        <div className="grid grid-cols-3 gap-3 mt-6 animate-item-in" style={{ animationDelay: '0.3s' }}>
          {[
            { icon: '⚡', label: 'Instant UPI' },
            { icon: '🔒', label: 'Bank-grade\nsecurity' },
            { icon: '🎁', label: 'Cashback\nrewards' },
          ].map(f => (
            <div key={f.label} className="bg-gray-50 dark:bg-gray-800 rounded-2xl py-3 flex flex-col items-center gap-1.5">
              <span className="text-xl">{f.icon}</span>
              <span className="text-gray-500 dark:text-gray-400 text-[10px] font-semibold text-center leading-tight whitespace-pre-line">{f.label}</span>
            </div>
          ))}
        </div>

        {/* ── Footer ── */}
        <div className="mt-auto pt-5 flex flex-col gap-4">
          <p className="text-center text-gray-500 dark:text-gray-400 text-sm animate-item-in" style={{ animationDelay: '0.31s' }}>
            New to PayZ?{' '}
            <button type="button" onClick={goToRegister}
              className="text-blue-600 dark:text-blue-400 font-bold active:scale-95 transition-transform">
              Create Account
            </button>
          </p>

          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200/60 dark:border-amber-700/40 rounded-2xl px-4 py-3 animate-item-in" style={{ animationDelay: '0.35s' }}>
            <p className="text-amber-700 dark:text-amber-400 text-xs text-center font-medium">
              Demo ·{' '}
              <span className="font-mono bg-amber-100 dark:bg-amber-900/40 px-1 rounded">9876543210</span>
              {' '}·{' '}
              <span className="font-mono bg-amber-100 dark:bg-amber-900/40 px-1 rounded">Demo@1234</span>
            </p>
          </div>

          <div className="flex items-center justify-center gap-5 animate-item-in" style={{ animationDelay: '0.39s' }}>
            {['🔒 256-bit SSL', 'RBI Licensed', 'UPI Certified'].map(t => (
              <span key={t} className="text-gray-400 dark:text-gray-600 text-[10px] font-medium">{t}</span>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
