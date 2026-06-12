import { useState, useRef } from 'react'
import { ArrowRight, CheckCircle, Star } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

/* ── Per-slide phone mockup screens ── */
function PayScreen() {
  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-blue-600 px-4 py-3 flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
          <span className="text-white text-xs font-bold">PS</span>
        </div>
        <div>
          <p className="text-white text-xs font-semibold">Priya Sharma</p>
          <p className="text-blue-200 text-[10px]">priya@payz</p>
        </div>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center px-4 gap-2">
        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
          <CheckCircle size={26} className="text-green-500" />
        </div>
        <p className="text-gray-800 font-black text-xl">₹2,500</p>
        <p className="text-green-600 text-xs font-semibold">Payment Successful</p>
        <div className="w-full mt-2 bg-white rounded-xl p-3 shadow-sm border border-gray-100">
          <div className="flex justify-between text-[10px] text-gray-400 mb-1">
            <span>UPI Ref</span><span className="text-gray-600 font-medium">TXN24110001</span>
          </div>
          <div className="flex justify-between text-[10px] text-gray-400">
            <span>Time</span><span className="text-gray-600 font-medium">Just now</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function BillsScreen() {
  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-orange-500 px-4 py-3">
        <p className="text-white text-xs font-semibold">Bill Payments</p>
        <p className="text-orange-100 text-[10px]">2 due this week</p>
      </div>
      <div className="flex-1 px-3 py-3 space-y-2 overflow-hidden">
        {[
          { icon: '⚡', label: 'Electricity', amt: '₹1,240', due: 'Due in 3 days', bar: 'bg-yellow-400' },
          { icon: '📱', label: 'Mobile',      amt: '₹399',   due: 'Due tomorrow',  bar: 'bg-red-400' },
          { icon: '🔥', label: 'Gas',         amt: '₹580',   due: 'Due in 10 days', bar: 'bg-orange-400' },
        ].map(b => (
          <div key={b.label} className="bg-white rounded-xl p-2.5 shadow-sm border border-gray-100 flex items-center gap-2">
            <span className="text-base">{b.icon}</span>
            <div className="flex-1 min-w-0">
              <p className="text-gray-700 text-[11px] font-semibold">{b.label}</p>
              <p className="text-gray-400 text-[9px]">{b.due}</p>
            </div>
            <div className="text-right">
              <p className="text-gray-800 text-[11px] font-bold">{b.amt}</p>
              <div className={`h-1 w-8 rounded-full ${b.bar} mt-0.5 ml-auto`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function RewardsScreen() {
  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="bg-emerald-600 px-4 py-3">
        <p className="text-white text-xs font-semibold">Your Rewards</p>
        <p className="text-emerald-100 text-[10px]">Keep paying, keep earning</p>
      </div>
      <div className="flex-1 px-3 py-3 space-y-2.5">
        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl p-3 text-white">
          <div className="flex items-center gap-1.5 mb-1">
            <Star size={12} className="fill-yellow-300 text-yellow-300" />
            <p className="text-[10px] font-semibold opacity-90">PayZ Coins</p>
          </div>
          <p className="text-2xl font-black">2,340</p>
          <p className="text-[9px] opacity-75 mt-0.5">≈ ₹234 redeemable</p>
        </div>
        <div className="bg-white rounded-xl p-2.5 shadow-sm border border-gray-100">
          <p className="text-gray-500 text-[9px] mb-1.5">Recent Rewards</p>
          {[
            { label: 'UPI Cashback', val: '+₹50' },
            { label: 'Refer Bonus',  val: '+₹100' },
          ].map(r => (
            <div key={r.label} className="flex justify-between items-center py-1">
              <p className="text-gray-600 text-[10px]">{r.label}</p>
              <p className="text-[10px] font-bold text-emerald-600">{r.val}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Slide data ── */
const slides = [
  {
    id: 0,
    tag: 'INSTANT PAYMENTS',
    title: 'Pay Anyone,\nAnywhere',
    subtitle: 'Send money via UPI in seconds. Scan QR codes or just enter a phone number — done in a tap.',
    gradient: 'from-blue-700 via-blue-600 to-violet-600',
    accentGradient: 'from-blue-600 to-violet-600',
    dotColor: 'bg-blue-600',
    badgeLeft:  { text: '✓ UPI Verified',   cls: 'bg-white text-blue-700 shadow-lg' },
    badgeRight: { text: '⚡ 2-sec transfer', cls: 'bg-blue-500 text-white shadow-lg' },
    Screen: PayScreen,
  },
  {
    id: 1,
    tag: 'BILLS & RECHARGE',
    title: 'All Bills.\nOne Tap.',
    subtitle: 'Electricity, mobile, gas, DTH — manage and pay every bill from one place, with auto-pay reminders.',
    gradient: 'from-orange-600 via-orange-500 to-amber-500',
    accentGradient: 'from-orange-500 to-amber-500',
    dotColor: 'bg-orange-500',
    badgeLeft:  { text: '🔔 Auto-reminders', cls: 'bg-white text-orange-700 shadow-lg' },
    badgeRight: { text: '₹150 saved',        cls: 'bg-orange-500 text-white shadow-lg' },
    Screen: BillsScreen,
  },
  {
    id: 2,
    tag: 'REWARDS',
    title: 'Earn While\nYou Pay',
    subtitle: 'Stack cashback, PayZ coins, and exclusive deals on every transaction. Money that pays you back.',
    gradient: 'from-emerald-700 via-emerald-600 to-teal-500',
    accentGradient: 'from-emerald-500 to-teal-600',
    dotColor: 'bg-emerald-500',
    badgeLeft:  { text: '★ 10% cashback', cls: 'bg-white text-emerald-700 shadow-lg' },
    badgeRight: { text: '2,340 coins',    cls: 'bg-emerald-500 text-white shadow-lg' },
    Screen: RewardsScreen,
  },
]

export default function OnboardingScreen() {
  const { finishOnboarding } = useAuth()
  const [current,      setCurrent]      = useState(0)
  const [direction,    setDirection]    = useState('forward')
  const [leaving,      setLeaving]      = useState(false)
  const [bgKey,        setBgKey]        = useState(0)
  const prevGradient   = useRef(slides[0].gradient)
  const touchStartX    = useRef(null)

  const isLast = current === slides.length - 1
  const slide  = slides[current]

  const goTo = (idx, dir = 'forward') => {
    prevGradient.current = slides[current].gradient
    setBgKey(k => k + 1)
    setDirection(dir)
    setCurrent(idx)
  }

  const advance = () => {
    if (isLast) { exit(); return }
    goTo(current + 1, 'forward')
  }

  const exit = () => {
    setLeaving(true)
    setTimeout(finishOnboarding, 380)
  }

  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX }
  const onTouchEnd   = (e) => {
    if (touchStartX.current === null) return
    const dx = touchStartX.current - e.changedTouches[0].clientX
    if (dx >  50 && !isLast)     goTo(current + 1, 'forward')
    if (dx < -50 && current > 0) goTo(current - 1, 'back')
    touchStartX.current = null
  }

  const enterCls = direction === 'forward' ? 'animate-onboard-enter' : 'animate-onboard-enter-back'
  const { Screen } = slide

  return (
    <div
      className={`min-h-screen flex flex-col select-none overflow-hidden ${leaving ? 'animate-screen-fade-out' : ''}`}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* ── Illustration area ── */}
      <div className={`bg-gradient-to-br ${prevGradient.current} flex-[1.3] flex flex-col items-center justify-center relative overflow-hidden`}>

        {/* Cross-fade new gradient overlay */}
        <div
          key={bgKey}
          className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} animate-bg-fade pointer-events-none`}
          style={{ zIndex: 0 }}
        />

        {/* Drifting blob circles */}
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/10 animate-blob-a" style={{ zIndex: 1 }} />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-white/10 animate-blob-b" style={{ zIndex: 1 }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-white/5 animate-blob-a" style={{ animationDelay: '4s', zIndex: 1 }} />

        {/* Skip / counter */}
        <div className="absolute top-12 left-0 right-0 flex items-center justify-between px-6" style={{ zIndex: 20 }}>
          <span key={current} className="text-white/60 text-xs font-bold animate-counter-pop">
            {current + 1} / {slides.length}
          </span>
          <button onClick={exit} className="text-white/75 hover:text-white text-sm font-semibold active:scale-90 transition-transform">
            Skip
          </button>
        </div>

        {/* Phone mockup + floating badges */}
        <div key={current} className={`relative ${enterCls}`} style={{ zIndex: 10 }}>

          {/* Left badge: pop-in wrapper + float wrapper */}
          <div className="absolute -left-8 top-10 animate-badge-pop" style={{ animationDelay: '0.18s' }}>
            <div className={`${slide.badgeLeft.cls} text-xs font-semibold px-3 py-1.5 rounded-full animate-float whitespace-nowrap`}>
              {slide.badgeLeft.text}
            </div>
          </div>

          {/* Right badge */}
          <div className="absolute -right-8 bottom-16 animate-badge-pop" style={{ animationDelay: '0.28s' }}>
            <div className={`${slide.badgeRight.cls} text-xs font-semibold px-3 py-1.5 rounded-full animate-float-alt whitespace-nowrap`}>
              {slide.badgeRight.text}
            </div>
          </div>

          {/* Phone frame */}
          <div
            className="w-44 h-80 rounded-[2rem] bg-white overflow-hidden border-4 border-white/40"
            style={{ boxShadow: '0 30px 70px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.2)' }}
          >
            {/* Status bar */}
            <div className="flex items-center justify-between px-4 py-1.5 bg-white">
              <span className="text-gray-400 text-[8px] font-bold">9:41</span>
              <div className="w-10 h-2.5 bg-gray-200 rounded-full" />
              <div className="flex gap-0.5">
                <div className="w-1.5 h-1.5 bg-gray-300 rounded-full" />
                <div className="w-1.5 h-1.5 bg-gray-300 rounded-full" />
              </div>
            </div>
            <Screen />
          </div>

          {/* Ground shadow */}
          <div className="mx-auto mt-2 w-32 h-4 bg-black/20 blur-md rounded-full" />
        </div>
      </div>

      {/* ── Content card (slides up once on mount) ── */}
      <div className="bg-white dark:bg-gray-900 flex-1 flex flex-col px-8 pt-7 pb-8 transition-colors animate-content-up">

        {/* Tag + progress dots */}
        <div className="flex items-center justify-between mb-5">
          <span
            key={`tag-${current}`}
            className={`bg-gradient-to-r ${slide.accentGradient} bg-clip-text text-transparent text-xs font-black tracking-widest animate-tag-in`}
          >
            {slide.tag}
          </span>
          <div className="flex gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i, i > current ? 'forward' : 'back')}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current ? `w-7 ${slide.dotColor}` : 'w-2 bg-gray-200 dark:bg-gray-700'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Title — each line staggers in */}
        <h1 key={`title-${current}`} className="text-gray-900 dark:text-white font-black leading-[1.1] mb-3" style={{ fontSize: '2rem' }}>
          {slide.title.split('\n').map((line, i) => (
            <span
              key={i}
              className="block animate-line-in"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              {line}
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <p
          key={`sub-${current}`}
          className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-auto animate-line-in"
          style={{ animationDelay: '0.13s' }}
        >
          {slide.subtitle}
        </p>

        {/* CTA with shimmer */}
        <button
          onClick={advance}
          className={`mt-7 w-full bg-gradient-to-r ${slide.accentGradient} text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 relative overflow-hidden active:scale-95 transition-transform`}
          style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.18)' }}
        >
          {/* Shimmer sweep */}
          <span className="absolute top-0 bottom-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-btn-shimmer pointer-events-none" />
          <span className="relative">{isLast ? 'Get Started' : 'Next'}</span>
          <ArrowRight size={18} className="relative" />
        </button>

        {/* Sign in link */}
        <p className="text-center text-gray-400 dark:text-gray-500 text-sm mt-4">
          Already have an account?{' '}
          <button onClick={exit} className="text-blue-600 dark:text-blue-400 font-bold active:scale-95 transition-transform">
            Sign In
          </button>
        </p>
      </div>
    </div>
  )
}
