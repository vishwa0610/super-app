import { useState } from 'react'
import { Eye, EyeOff, User, Mail, ArrowRight, ChevronLeft, Loader2, Sun, Moon, Fingerprint } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'

export default function RegisterScreen() {
  const { submitRegister, goToLogin } = useAuth()
  const { darkMode, toggleDarkMode }  = useTheme()

  const [form,         setForm]        = useState({ name: '', phone: '', email: '', password: '', confirm: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm,  setShowConfirm]  = useState(false)
  const [agreed,       setAgreed]       = useState(false)
  const [errors,       setErrors]       = useState({})
  const [apiError,     setApiError]     = useState('')
  const [loading,      setLoading]      = useState(false)
  const [focusField,   setFocusField]   = useState(null)

  const set = (field) => (e) => {
    const val = field === 'phone' ? e.target.value.replace(/\D/g, '') : e.target.value
    setForm(prev => ({ ...prev, [field]: val }))
    setErrors(prev => ({ ...prev, [field]: '' }))
    setApiError('')
  }

  const validate = () => {
    const e = {}
    if (form.name.trim().length < 2)           e.name     = 'Enter your full name'
    if (!/^\d{10}$/.test(form.phone))           e.phone    = 'Enter a valid 10-digit number'
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (form.password.length < 8)              e.password = 'Minimum 8 characters'
    if (form.password !== form.confirm)        e.confirm  = 'Passwords do not match'
    if (!agreed)                               e.agreed   = 'You must accept the terms'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true); setApiError('')
    try { await submitRegister(form.name.trim(), form.phone, form.password) }
    catch (err) { setApiError(err.message || 'Registration failed. Please try again.') }
    finally { setLoading(false) }
  }

  const strengthScore = () => {
    const p = form.password; if (!p) return 0
    let s = 0
    if (p.length >= 8) s++; if (/[A-Z]/.test(p)) s++
    if (/[0-9]/.test(p)) s++; if (/[^A-Za-z0-9]/.test(p)) s++
    return s
  }
  const strength      = strengthScore()
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strength]
  const strengthColor = ['', 'bg-red-400', 'bg-yellow-400', 'bg-blue-400', 'bg-green-500'][strength]
  const strengthText  = ['', 'text-red-500', 'text-yellow-500', 'text-blue-500', 'text-green-500'][strength]

  const inputCls = (field) => `flex items-center gap-3 rounded-2xl px-4 py-4 border-2 transition-all duration-200 ${
    errors[field]       ? 'border-red-400 bg-red-50 dark:bg-red-900/10'
    : focusField===field ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
    : 'border-transparent bg-gray-100 dark:bg-gray-800'
  }`

  return (
    <div className="h-screen flex flex-col bg-white dark:bg-gray-900 transition-colors overflow-hidden">

      {/* ── Header ── */}
      <div className="bg-gradient-to-br from-blue-700 via-indigo-600 to-violet-700 relative overflow-hidden flex flex-col justify-end px-6 pb-8 pt-12 flex-shrink-0" style={{ minHeight: 240 }}>

        {/* Blobs */}
        <div className="absolute -top-8 -right-8 w-44 h-44 rounded-full bg-white/10 animate-blob-a" />
        <div className="absolute bottom-0 -left-6 w-32 h-32 rounded-full bg-white/10 animate-blob-b" />

        {/* Dark mode + back */}
        <div className="absolute top-11 left-5 right-5 flex items-center justify-between">
          <button onClick={goToLogin}
            className="flex items-center gap-1 text-white/70 hover:text-white active:scale-95 transition-all">
            <ChevronLeft size={20} />
            <span className="text-sm font-medium">Back</span>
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
            <h1 className="text-white text-[1.75rem] font-black leading-tight">Create Account</h1>
            <p className="text-blue-200 text-sm mt-0.5">Join millions on PayZ</p>
          </div>
          {/* Step indicator */}
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
              <span className="text-blue-600 text-xs font-black">1</span>
            </div>
            <div className="w-8 h-0.5 bg-white/30 rounded-full" />
            <div className="w-6 h-6 rounded-full bg-white/25 border border-white/40 flex items-center justify-center">
              <span className="text-white/60 text-xs font-bold">2</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Form card ── */}
      <div className="flex-1 bg-white dark:bg-gray-900 rounded-t-[2rem] -mt-5 px-6 pt-7 pb-6 overflow-y-auto animate-content-up"
           style={{ boxShadow: '0 -8px 32px rgba(0,0,0,0.10)' }}>

        {apiError && (
          <div className="mb-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 rounded-2xl px-4 py-3 flex items-start gap-2">
            <span className="text-red-500 leading-none mt-0.5">⚠</span>
            <p className="text-red-600 dark:text-red-400 text-sm">{apiError}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">

          {/* Full Name */}
          <div className="animate-item-in" style={{ animationDelay: '0.05s' }}>
            <label className="text-gray-400 dark:text-gray-500 text-[11px] font-bold uppercase tracking-widest mb-2 block">Full Name</label>
            <div className={inputCls('name')}>
              <User size={17} className={`flex-shrink-0 transition-colors duration-200 ${focusField==='name' ? 'text-blue-500' : 'text-gray-400'}`} />
              <input type="text" value={form.name} onChange={set('name')}
                onFocus={() => setFocusField('name')} onBlur={() => setFocusField(null)}
                placeholder="Vishwak Kumar"
                className="flex-1 bg-transparent text-gray-800 dark:text-gray-100 text-sm font-medium focus:outline-none placeholder-gray-400" />
              {form.name.trim().length >= 2 && <span className="text-green-500 font-bold text-sm flex-shrink-0">✓</span>}
            </div>
            {errors.name && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.name}</p>}
          </div>

          {/* Mobile */}
          <div className="animate-item-in" style={{ animationDelay: '0.09s' }}>
            <label className="text-gray-400 dark:text-gray-500 text-[11px] font-bold uppercase tracking-widest mb-2 block">Mobile Number</label>
            <div className={inputCls('phone')}>
              <div className="flex items-center gap-1.5 pr-3 border-r border-gray-300 dark:border-gray-600 flex-shrink-0">
                <span className="text-base">🇮🇳</span>
                <span className="text-gray-600 dark:text-gray-300 text-sm font-bold">+91</span>
              </div>
              <input type="tel" maxLength={10} value={form.phone} onChange={set('phone')}
                onFocus={() => setFocusField('phone')} onBlur={() => setFocusField(null)}
                placeholder="10-digit number"
                className="flex-1 bg-transparent text-gray-800 dark:text-gray-100 text-sm font-medium focus:outline-none placeholder-gray-400" />
              {form.phone.length === 10 && <span className="text-green-500 font-bold text-sm flex-shrink-0">✓</span>}
            </div>
            {errors.phone && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.phone}</p>}
          </div>

          {/* Email */}
          <div className="animate-item-in" style={{ animationDelay: '0.13s' }}>
            <label className="text-gray-400 dark:text-gray-500 text-[11px] font-bold uppercase tracking-widest mb-2 block">
              Email <span className="text-gray-400 font-normal normal-case tracking-normal text-[10px]">— optional</span>
            </label>
            <div className={inputCls('email')}>
              <Mail size={17} className={`flex-shrink-0 transition-colors duration-200 ${focusField==='email' ? 'text-blue-500' : 'text-gray-400'}`} />
              <input type="email" value={form.email} onChange={set('email')}
                onFocus={() => setFocusField('email')} onBlur={() => setFocusField(null)}
                placeholder="you@email.com"
                className="flex-1 bg-transparent text-gray-800 dark:text-gray-100 text-sm font-medium focus:outline-none placeholder-gray-400" />
            </div>
            {errors.email && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.email}</p>}
          </div>

          {/* Password */}
          <div className="animate-item-in" style={{ animationDelay: '0.17s' }}>
            <label className="text-gray-400 dark:text-gray-500 text-[11px] font-bold uppercase tracking-widest mb-2 block">Password</label>
            <div className={inputCls('password')}>
              <Fingerprint size={17} className={`flex-shrink-0 transition-colors duration-200 ${focusField==='password' ? 'text-blue-500' : 'text-gray-400'}`} />
              <input type={showPassword ? 'text' : 'password'} value={form.password} onChange={set('password')}
                onFocus={() => setFocusField('password')} onBlur={() => setFocusField(null)}
                placeholder="Min. 8 characters"
                className="flex-1 bg-transparent text-gray-800 dark:text-gray-100 text-sm font-medium focus:outline-none placeholder-gray-400" />
              <button type="button" onClick={() => setShowPassword(v => !v)} className="flex-shrink-0 active:scale-90 transition-transform">
                {showPassword ? <EyeOff size={17} className="text-gray-400" /> : <Eye size={17} className="text-gray-400" />}
              </button>
            </div>
            {form.password.length > 0 && (
              <div className="mt-2 px-1">
                <div className="flex gap-1 mb-1">
                  {[1,2,3,4].map(i => (
                    <div key={i} className={`flex-1 h-1.5 rounded-full transition-all duration-300 ${i <= strength ? strengthColor : 'bg-gray-200 dark:bg-gray-700'}`} />
                  ))}
                </div>
                <p className={`text-xs font-semibold ${strengthText}`}>{strengthLabel} password</p>
              </div>
            )}
            {errors.password && <p className="text-red-500 text-xs mt-1 ml-1">{errors.password}</p>}
          </div>

          {/* Confirm */}
          <div className="animate-item-in" style={{ animationDelay: '0.21s' }}>
            <label className="text-gray-400 dark:text-gray-500 text-[11px] font-bold uppercase tracking-widest mb-2 block">Confirm Password</label>
            <div className={inputCls('confirm')}>
              <Fingerprint size={17} className={`flex-shrink-0 transition-colors duration-200 ${focusField==='confirm' ? 'text-blue-500' : 'text-gray-400'}`} />
              <input type={showConfirm ? 'text' : 'password'} value={form.confirm} onChange={set('confirm')}
                onFocus={() => setFocusField('confirm')} onBlur={() => setFocusField(null)}
                placeholder="Re-enter password"
                className="flex-1 bg-transparent text-gray-800 dark:text-gray-100 text-sm font-medium focus:outline-none placeholder-gray-400" />
              <button type="button" onClick={() => setShowConfirm(v => !v)} className="flex-shrink-0 active:scale-90 transition-transform">
                {showConfirm ? <EyeOff size={17} className="text-gray-400" /> : <Eye size={17} className="text-gray-400" />}
              </button>
            </div>
            {errors.confirm && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.confirm}</p>}
          </div>

          {/* T&C */}
          <div className="animate-item-in" style={{ animationDelay: '0.25s' }}>
            <button type="button" onClick={() => { setAgreed(v => !v); setErrors(p => ({ ...p, agreed: '' })) }}
              className="flex items-start gap-3 w-full text-left active:scale-[0.99] transition-transform">
              <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-200 ${agreed ? 'bg-blue-600 border-blue-600 scale-110' : 'border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800'}`}>
                {agreed && <span className="text-white text-[10px] font-black">✓</span>}
              </div>
              <span className="text-gray-500 dark:text-gray-400 text-xs leading-relaxed">
                I agree to PayZ's{' '}
                <span className="text-blue-600 dark:text-blue-400 font-semibold">Terms of Service</span>{' '}and{' '}
                <span className="text-blue-600 dark:text-blue-400 font-semibold">Privacy Policy</span>
              </span>
            </button>
            {errors.agreed && <p className="text-red-500 text-xs mt-1 ml-8">{errors.agreed}</p>}
          </div>

          {/* Submit */}
          <button type="submit" disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-violet-600 disabled:opacity-60 text-white font-bold py-[15px] rounded-2xl flex items-center justify-center gap-2 relative overflow-hidden active:scale-95 transition-transform animate-item-in mt-1"
            style={{ animationDelay: '0.29s', boxShadow: '0 8px 28px rgba(99,91,255,0.38)' }}>
            <span className="absolute top-0 bottom-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-btn-shimmer pointer-events-none" />
            {loading
              ? <Loader2 size={20} className="animate-spin" />
              : <><span className="relative">Create Account</span><ArrowRight size={18} className="relative" /></>}
          </button>

          {/* Sign in link */}
          <p className="text-center text-gray-500 dark:text-gray-400 text-sm animate-item-in" style={{ animationDelay: '0.33s' }}>
            Already have an account?{' '}
            <button type="button" onClick={goToLogin} className="text-blue-600 dark:text-blue-400 font-bold active:scale-95 transition-transform">
              Sign In
            </button>
          </p>

          {/* Trust */}
          <div className="flex items-center justify-center gap-5 pb-2 animate-item-in" style={{ animationDelay: '0.37s' }}>
            {['🔒 256-bit SSL', 'RBI Licensed', 'UPI Certified'].map(t => (
              <span key={t} className="text-gray-400 dark:text-gray-600 text-[10px] font-medium">{t}</span>
            ))}
          </div>

        </form>
      </div>
    </div>
  )
}
