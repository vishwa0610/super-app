import { useState, useEffect, useRef } from 'react'
import { Eye, EyeOff, Plus, ArrowUpRight, ArrowDownLeft, RefreshCw } from 'lucide-react'
import { useWallet } from '../context/WalletContext'
import { useAuth } from '../context/AuthContext'

function useCountUp(target, duration = 700) {
  const [value, setValue] = useState(0)
  const prev = useRef(null)
  useEffect(() => {
    if (target === null || target === prev.current) return
    prev.current = target
    const start = Date.now()
    const from  = 0
    const tick = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(from + (target - from) * eased))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [target, duration])
  return value
}

export default function WalletCard() {
  const [balanceVisible, setBalanceVisible] = useState(true)
  const { wallet } = useWallet()
  const { user }   = useAuth()

  const balance    = wallet?.balance ?? null
  const displayed  = useCountUp(balance)
  const upiId      = user?.upiId   ?? '—'

  return (
    <div className="mx-4 -mt-1">
      <div className="bg-gradient-to-br from-blue-700 to-blue-500 rounded-2xl p-5 shadow-lg">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-blue-200 text-xs font-medium uppercase tracking-wider">PayWallet Balance</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-white text-2xl font-bold tabular-nums">
                {balanceVisible
                  ? balance !== null
                    ? '₹' + displayed.toLocaleString('en-IN', { minimumFractionDigits: 2 })
                    : '—'
                  : '₹ ••••••'}
              </span>
              <button onClick={() => setBalanceVisible(!balanceVisible)}>
                {balanceVisible
                  ? <Eye size={16} className="text-blue-200" />
                  : <EyeOff size={16} className="text-blue-200" />}
              </button>
            </div>
          </div>
          <div className="bg-white/20 rounded-xl px-3 py-1.5 max-w-[140px]">
            <p className="text-white text-xs font-medium">UPI ID</p>
            <p className="text-blue-100 text-xs truncate">{upiId}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <button className="flex-1 bg-white/15 hover:bg-white/25 transition rounded-xl py-2.5 flex items-center justify-center gap-1.5">
            <Plus size={15} className="text-white" />
            <span className="text-white text-xs font-semibold">Add Money</span>
          </button>
          <button className="flex-1 bg-white/15 hover:bg-white/25 transition rounded-xl py-2.5 flex items-center justify-center gap-1.5">
            <ArrowUpRight size={15} className="text-white" />
            <span className="text-white text-xs font-semibold">Send</span>
          </button>
          <button className="flex-1 bg-white/15 hover:bg-white/25 transition rounded-xl py-2.5 flex items-center justify-center gap-1.5">
            <ArrowDownLeft size={15} className="text-white" />
            <span className="text-white text-xs font-semibold">Request</span>
          </button>
          <button className="flex-1 bg-white/15 hover:bg-white/25 transition rounded-xl py-2.5 flex items-center justify-center gap-1.5">
            <RefreshCw size={15} className="text-white" />
            <span className="text-white text-xs font-semibold">History</span>
          </button>
        </div>
      </div>
    </div>
  )
}
