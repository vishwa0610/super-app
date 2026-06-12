import { Share2, RotateCcw, Home, Download } from 'lucide-react'

const CONFETTI_COLORS = ['bg-blue-400','bg-pink-400','bg-yellow-400','bg-green-400','bg-purple-400','bg-orange-400']

function Confetti() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 18 }).map((_, i) => (
        <div
          key={i}
          className={`absolute w-2 h-2 rounded-sm ${CONFETTI_COLORS[i % CONFETTI_COLORS.length]} animate-confetti`}
          style={{
            left: `${8 + (i * 5.2) % 84}%`,
            top: `${10 + (i * 7) % 30}%`,
            animationDelay: `${(i * 0.08).toFixed(2)}s`,
            animationDuration: `${1.2 + (i % 4) * 0.25}s`,
            transform: `rotate(${i * 23}deg)`,
          }}
        />
      ))}
    </div>
  )
}

export default function PayResultScreen({ success, amount, recipient, txnId, fromAccount, onDone, onRetry }) {
  const fmt = n => '₹' + Number(n).toLocaleString('en-IN')
  const now = new Date().toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 flex flex-col transition-colors">
      <div className={`${success ? 'bg-gradient-to-br from-green-600 to-emerald-600' : 'bg-gradient-to-br from-red-600 to-rose-600'} px-4 pt-16 pb-24 relative`}>
        {success && <Confetti />}
        <div className="flex flex-col items-center z-10 relative">
          {/* Icon */}
          <div className={`w-20 h-20 ${success ? 'bg-white' : 'bg-white/20'} rounded-full flex items-center justify-center shadow-2xl mb-4 animate-check-pop`}>
            <span className={`text-4xl ${success ? 'text-green-500' : 'text-white'}`}>
              {success ? '✓' : '✕'}
            </span>
          </div>
          <p className="text-white font-black text-2xl mb-1">
            {success ? 'Payment Successful!' : 'Payment Failed'}
          </p>
          <p className="text-white/80 text-sm">
            {success ? `${fmt(amount)} sent to ${recipient.name.split(' ')[0]}` : 'Something went wrong. Please try again.'}
          </p>
        </div>
      </div>

      <div className="mx-4 -mt-12 z-10 space-y-4 pb-8">
        {/* Receipt card */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-5 shadow-xl transition-colors"
          style={{ animation: 'splash-fade-up 0.35s ease both' }}>

          {/* Amount */}
          <div className="text-center pb-4 mb-4 border-b border-gray-100 dark:border-gray-700">
            <p className={`text-3xl font-black ${success ? 'text-gray-900 dark:text-gray-50' : 'text-red-500'}`}>
              {fmt(amount)}
            </p>
            <p className="text-gray-400 dark:text-gray-500 text-xs mt-0.5">{now}</p>
          </div>

          {/* Details */}
          {[
            { label: 'Paid to',     value: recipient.name },
            { label: 'UPI ID',      value: recipient.upi },
            { label: 'Paid from',   value: fromAccount === 'wallet' ? 'PayZ Wallet' : fromAccount === 'hdfc' ? 'HDFC Bank ••••4521' : 'State Bank ••••8834' },
            { label: 'Transaction', value: txnId, mono: true },
            { label: 'Status',      value: success ? 'Success' : 'Failed', colored: true, success },
          ].map(row => (
            <div key={row.label} className="flex justify-between items-start py-2 border-b border-gray-50 dark:border-gray-700 last:border-0">
              <span className="text-gray-400 dark:text-gray-500 text-xs">{row.label}</span>
              <span className={`text-xs text-right max-w-[55%] break-all
                ${row.mono ? 'font-mono text-gray-600 dark:text-gray-400' : ''}
                ${row.colored ? (row.success ? 'text-green-600 dark:text-green-400 font-semibold' : 'text-red-500 font-semibold') : 'text-gray-800 dark:text-gray-200 font-medium'}`}>
                {row.value}
              </span>
            </div>
          ))}
        </div>

        {/* Actions */}
        {success ? (
          <>
            <div className="flex gap-3">
              <button className="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-2xl py-3.5 flex items-center justify-center gap-2 text-gray-700 dark:text-gray-300 text-sm font-semibold hover:bg-gray-50 transition shadow-sm">
                <Download size={16} />
                Receipt
              </button>
              <button className="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-2xl py-3.5 flex items-center justify-center gap-2 text-gray-700 dark:text-gray-300 text-sm font-semibold hover:bg-gray-50 transition shadow-sm">
                <Share2 size={16} />
                Share
              </button>
            </div>
            <button
              onClick={onDone}
              className="w-full bg-blue-600 hover:bg-blue-700 transition text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-200 dark:shadow-blue-900"
            >
              <Home size={18} />
              Back to Home
            </button>
          </>
        ) : (
          <div className="flex gap-3">
            <button
              onClick={onDone}
              className="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-2xl py-4 text-gray-700 dark:text-gray-300 font-semibold text-sm hover:bg-gray-50 transition shadow-sm"
            >
              Cancel
            </button>
            <button
              onClick={onRetry}
              className="flex-1 bg-blue-600 hover:bg-blue-700 transition text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-200 dark:shadow-blue-900"
            >
              <RotateCcw size={16} />
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
