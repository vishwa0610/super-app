import { useState, useEffect } from 'react'
import { api } from '../services/api'
import { transformTxn, groupLabel } from '../utils/txnMeta'

export default function RecentTransactions() {
  const [txns,    setTxns]    = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/transactions?limit=5')
      .then(res => setTxns(res.data.map(transformTxn)))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="px-4 mt-5 mb-6">
      <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden transition-colors">
        <div className="flex justify-between items-center px-4 pt-4 pb-3 border-b border-gray-100 dark:border-gray-700">
          <h2 className="text-gray-900 dark:text-white font-bold text-base">Recent Transactions</h2>
          <button className="text-blue-500 text-xs font-semibold bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded-full">See All</button>
        </div>

        {loading ? (
          <div className="divide-y divide-gray-50 dark:divide-gray-700">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-3">
                <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse flex-shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-32" />
                  <div className="h-2.5 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-20" />
                </div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-16" />
              </div>
            ))}
          </div>
        ) : (
          <div className="divide-y divide-gray-50 dark:divide-gray-700">
            {txns.map((tx, i) => {
              const Icon = tx.icon
              return (
                <div
                  key={tx.id}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition animate-item-in"
                  style={{ animationDelay: `${i * 55}ms` }}
                >
                  <div className={`w-10 h-10 rounded-2xl ${tx.iconBg} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={18} className={tx.iconColor} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-800 dark:text-gray-100 text-sm font-semibold truncate">{tx.name}</p>
                    <p className="text-gray-400 dark:text-gray-500 text-xs mt-0.5">{groupLabel(tx.isoDate)}, {tx.time}</p>
                  </div>
                  <div className="text-right flex-shrink-0 min-w-[80px]">
                    <p className={`text-sm font-bold ${tx.type === 'credit' ? 'text-green-600 dark:text-green-400' : 'text-gray-800 dark:text-gray-100'}`}>
                      {tx.type === 'credit' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                    </p>
                    <p className={`text-xs mt-0.5 font-medium ${tx.status === 'Success' ? 'text-green-500' : tx.status === 'Failed' ? 'text-red-500' : 'text-amber-500'}`}>
                      {tx.status}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
