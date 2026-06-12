import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'

export default function SplashScreen() {
  const { finishSplash } = useAuth()
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    // Start exit animation at 2.1s, call finishSplash at 2.5s
    const exitTimer = setTimeout(() => setLeaving(true), 2100)
    const nextTimer = setTimeout(finishSplash, 2500)
    return () => { clearTimeout(exitTimer); clearTimeout(nextTimer) }
  }, [])

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 relative overflow-hidden ${leaving ? 'animate-screen-fade-out' : ''}`}>
      {/* Background decoration circles */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/3 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full translate-y-1/3 -translate-x-1/3" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 bg-white/5 rounded-full" />

      {/* Ripple rings behind logo */}
      <div className="absolute w-28 h-28 rounded-full border-2 border-white/20 animate-splash-ripple" style={{ animationDelay: '0s' }} />
      <div className="absolute w-28 h-28 rounded-full border-2 border-white/15 animate-splash-ripple" style={{ animationDelay: '0.6s' }} />
      <div className="absolute w-28 h-28 rounded-full border-2 border-white/10 animate-splash-ripple" style={{ animationDelay: '1.2s' }} />

      {/* Logo */}
      <div className="animate-splash-logo relative z-10">
        <div className="w-24 h-24 bg-white rounded-3xl shadow-2xl flex items-center justify-center" style={{ boxShadow: '0 0 60px rgba(255,255,255,0.3)' }}>
          <span className="text-blue-600 font-black text-5xl leading-none select-none">P</span>
        </div>
      </div>

      {/* App name */}
      <div className="animate-splash-text mt-6 text-center z-10">
        <h1 className="text-white font-black text-4xl tracking-tight">PayZ</h1>
      </div>

      {/* Tagline */}
      <div className="animate-splash-tagline mt-2 text-center z-10">
        <p className="text-blue-200 text-sm font-medium">India's smartest payments app</p>
      </div>

      {/* Bottom badges */}
      <div className="absolute bottom-12 flex gap-4 z-10 animate-splash-tagline">
        {['UPI Certified', 'RBI Regulated', '10Cr+ Users'].map(badge => (
          <div key={badge} className="bg-white/10 border border-white/20 rounded-full px-3 py-1">
            <span className="text-white/80 text-xs font-medium">{badge}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
